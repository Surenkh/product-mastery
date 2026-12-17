// ============================================================================
// Supabase Edge Function: polar-webhook
// ============================================================================
// Receives Polar Standard Webhooks deliveries, verifies the HMAC-SHA256
// signature, records (provider, event_id) for idempotency, and reconciles
// public.subscriptions.
//
// Handled events:
//   subscription.created, subscription.active, subscription.updated,
//   subscription.canceled, subscription.revoked, subscription.uncanceled
// Other verified event types are recorded for idempotency and acknowledged
// with 200.
//
// Required environment variables:
//   POLAR_WEBHOOK_SECRET       - endpoint secret (whsec_...)
//   SUPABASE_URL               - injected automatically by Supabase
//   SUPABASE_SERVICE_ROLE_KEY  - injected automatically by Supabase (falls back
//                                to SUPABASE_SECRET_KEYS["default"])
//
// Deploy (Polar cannot send a Supabase JWT, so disable the platform JWT check):
//   supabase functions deploy polar-webhook --no-verify-jwt
//
// Webhook endpoint URL:
//   https://<project-ref>.supabase.co/functions/v1/polar-webhook
//
// Signature spec:
//   https://polar.sh/docs/integrate/webhooks/delivery
//   webhook-signature: v1,<base64 HMAC-SHA256(key, `${webhook-id}.${webhook-timestamp}.${rawBody}`)>
// ============================================================================

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  clientOptions,
  isRecord,
  type JsonRecord,
  jsonResponse,
  nonEmptyString,
  readSupabaseKey,
} from "../_shared/polar.ts";

const HANDLED_SUBSCRIPTION_EVENTS = new Set([
  "subscription.created",
  "subscription.active",
  "subscription.updated",
  "subscription.canceled",
  "subscription.revoked",
  "subscription.uncanceled",
]);

// Fallback only: Polar includes the complete subscription entity with
// data.status on every subscription event.
const STATUS_BY_EVENT: Record<string, string> = {
  "subscription.active": "active",
  "subscription.canceled": "canceled",
  "subscription.revoked": "canceled",
  "subscription.uncanceled": "active",
};

const BILLING_CYCLE_BY_INTERVAL: Record<string, string> = {
  day: "daily",
  week: "weekly",
  month: "monthly",
  year: "yearly",
};

const MAX_SIGNATURE_AGE_SECONDS = 300; // 5 minutes
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const encoder = new TextEncoder();

type SignatureCheck = { ok: true } | { ok: false; reason: string };

interface WebhookHeaders {
  id: string;
  timestamp: string;
  signature: string;
}

interface SubscriptionEvent {
  data: JsonRecord;
  subscriptionId: string;
  status: string;
}

interface ResolvedUserId {
  userId: string | null;
  reason: "ok" | "missing" | "invalid";
}

function decodeBase64(value: string): Uint8Array<ArrayBuffer> | null {
  const normalized = value.trim().replace(/-/g, "+").replace(/_/g, "/");
  if (!normalized) return null;
  const padded = normalized +
    "=".repeat((4 - (normalized.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(new ArrayBuffer(binary.length));
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  } catch {
    return null;
  }
}

/**
 * Endpoints whose secret was created on/after 8 Sep 2026 use Standard
 * Webhooks: strip the whsec_ prefix and base64-decode the rest to get the HMAC
 * key. Older Polar endpoints use the UTF-8 bytes of the full whsec_ string, so
 * keep that as a fallback to verify either delivery.
 */
function buildSigningKeys(secret: string): Uint8Array<ArrayBuffer>[] {
  const keys: Uint8Array<ArrayBuffer>[] = [];
  const raw = secret.trim();
  if (!raw) return keys;

  if (raw.startsWith("whsec_")) {
    const decoded = decodeBase64(raw.slice("whsec_".length));
    if (decoded) keys.push(decoded);
    keys.push(encoder.encode(raw));
  } else {
    keys.push(encoder.encode(raw));
    const decoded = decodeBase64(raw);
    if (decoded) keys.push(decoded);
  }
  return keys;
}

function parseV1Signatures(header: string): Uint8Array<ArrayBuffer>[] {
  const signatures: Uint8Array<ArrayBuffer>[] = [];
  for (const rawEntry of header.trim().split(/\s+/)) {
    if (!rawEntry) continue;
    const separator = rawEntry.indexOf(",");
    if (separator <= 0) continue;
    const scheme = rawEntry.slice(0, separator).trim();
    const signature = rawEntry.slice(separator + 1).trim();
    if (scheme !== "v1" || !signature) continue;
    const bytes = decodeBase64(signature);
    if (bytes) signatures.push(bytes);
  }
  return signatures;
}

async function verifyStandardWebhookSignature(
  rawBody: string,
  headers: WebhookHeaders,
  secret: string,
  nowMs: number = Date.now(),
): Promise<SignatureCheck> {
  if (!headers.id) return { ok: false, reason: "missing webhook-id header" };
  if (!headers.timestamp) {
    return { ok: false, reason: "missing webhook-timestamp header" };
  }
  if (!headers.signature) {
    return { ok: false, reason: "missing webhook-signature header" };
  }
  if (!/^\d+$/.test(headers.timestamp)) {
    return { ok: false, reason: "invalid webhook-timestamp header" };
  }

  const timestampSeconds = Number(headers.timestamp);
  if (!Number.isSafeInteger(timestampSeconds)) {
    return { ok: false, reason: "invalid webhook-timestamp header" };
  }
  const nowSeconds = Math.floor(nowMs / 1000);
  if (Math.abs(nowSeconds - timestampSeconds) > MAX_SIGNATURE_AGE_SECONDS) {
    return {
      ok: false,
      reason: "signature timestamp outside allowed tolerance",
    };
  }

  const signatures = parseV1Signatures(headers.signature);
  if (signatures.length === 0) {
    return { ok: false, reason: "no v1 signatures in webhook-signature" };
  }

  const signedPayload = encoder.encode(
    `${headers.id}.${headers.timestamp}.${rawBody}`,
  );
  for (const keyBytes of buildSigningKeys(secret)) {
    const key = await crypto.subtle.importKey(
      "raw",
      keyBytes,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"],
    );
    for (const signature of signatures) {
      const valid = await crypto.subtle.verify(
        "HMAC",
        key,
        signature,
        signedPayload,
      );
      if (valid) return { ok: true };
    }
  }

  return { ok: false, reason: "signature mismatch" };
}

function parseSubscriptionEvent(
  eventType: string,
  rawData: unknown,
): SubscriptionEvent | null {
  if (!isRecord(rawData)) return null;

  const subscriptionId = nonEmptyString(rawData.id);
  const status = (nonEmptyString(rawData.status) ??
    STATUS_BY_EVENT[eventType] ?? "").toLowerCase();
  if (!subscriptionId || !status) return null;

  return { data: rawData, subscriptionId, status };
}

function resolveUserId(data: JsonRecord): ResolvedUserId {
  const customer = isRecord(data.customer) ? data.customer : null;
  const customerMetadata = customer && isRecord(customer.metadata)
    ? customer.metadata
    : null;
  const metadata = isRecord(data.metadata) ? data.metadata : null;
  const customerMetadataTop = isRecord(data.customer_metadata)
    ? data.customer_metadata
    : null;

  const candidates: unknown[] = [
    data.external_customer_id,
    customer?.external_id,
    metadata?.user_id,
    customerMetadata?.user_id,
    customerMetadataTop?.user_id,
  ];

  for (const candidate of candidates) {
    const value = nonEmptyString(candidate);
    if (!value) continue;
    if (!UUID_PATTERN.test(value)) {
      return { userId: null, reason: "invalid" };
    }
    return { userId: value, reason: "ok" };
  }
  return { userId: null, reason: "missing" };
}

function readBillingCycle(data: JsonRecord): string | null {
  let interval = nonEmptyString(data.recurring_interval);
  if (!interval) {
    const product = isRecord(data.product) ? data.product : null;
    interval = product ? nonEmptyString(product.recurring_interval) : null;
  }
  if (!interval) return null;
  const normalized = interval.toLowerCase();
  return BILLING_CYCLE_BY_INTERVAL[normalized] ?? normalized;
}

function readFirstPriceId(data: JsonRecord): string | null {
  const prices = data.prices;
  if (!Array.isArray(prices)) return null;
  for (const price of prices) {
    if (!isRecord(price)) continue;
    const id = nonEmptyString(price.id);
    if (id) return id;
  }
  return null;
}

function readPurchasePrice(data: JsonRecord): {
  value: number;
  currency: string;
} | null {
  const rawAmount = data.amount;
  const amount = typeof rawAmount === "number"
    ? rawAmount
    : Number(nonEmptyString(rawAmount) ?? "");
  if (!Number.isFinite(amount) || amount < 0) return null;

  return {
    value: Number((amount / 100).toFixed(2)),
    currency: (nonEmptyString(data.currency) ?? "USD").toUpperCase(),
  };
}

/**
 * A revoked subscription loses access immediately. Polar still reports the
 * next period end in current_period_end, so store ended_at (or now) instead of
 * a future timestamp for revoked / immediately ended subscriptions.
 */
function readCurrentPeriodEnd(
  data: JsonRecord,
  eventType: string,
  status: string,
): string | null {
  const currentPeriodEnd = nonEmptyString(data.current_period_end);
  const endedAt = nonEmptyString(data.ended_at);
  const cancelAtPeriodEnd = data.cancel_at_period_end === true;

  if (eventType === "subscription.revoked") {
    return endedAt ?? new Date().toISOString();
  }
  if (status === "canceled" && !cancelAtPeriodEnd && endedAt) {
    return endedAt;
  }
  return currentPeriodEnd;
}

async function releaseEventClaim(
  supabase: SupabaseClient,
  eventId: string,
): Promise<void> {
  // If reconciliation fails, remove the idempotency row so a Polar retry is
  // processed instead of being mistaken for a duplicate.
  const { error } = await supabase
    .from("billing_webhook_events")
    .delete()
    .eq("provider", "polar")
    .eq("event_id", eventId);

  if (error) {
    console.error("Failed to release Polar webhook idempotency claim", {
      eventId,
      code: error.code,
      message: error.message,
    });
  }
}

Deno.serve(async (req: Request): Promise<Response> => {
  // Polar calls this endpoint server-to-server with POST only; no CORS layer
  // is needed for webhooks.
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "POST",
    });
  }

  const webhookSecret = Deno.env.get("POLAR_WEBHOOK_SECRET");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = readSupabaseKey(
    "SUPABASE_SERVICE_ROLE_KEY",
    "SUPABASE_SECRET_KEYS",
  );

  if (!webhookSecret || !supabaseUrl || !serviceRoleKey) {
    console.error(
      "polar-webhook is missing required environment configuration",
      {
        hasPolarWebhookSecret: Boolean(webhookSecret),
        hasSupabaseUrl: Boolean(supabaseUrl),
        hasServiceRoleKey: Boolean(serviceRoleKey),
      },
    );
    return jsonResponse({ error: "Server misconfigured" }, 500);
  }

  // Read the raw body once and verify the signature before parsing JSON.
  // Polar signs the exact request body; do not trim or re-serialize it.
  const rawBody = await req.text();
  const webhookHeaders: WebhookHeaders = {
    id: req.headers.get("webhook-id")?.trim() ?? "",
    timestamp: req.headers.get("webhook-timestamp")?.trim() ?? "",
    signature: req.headers.get("webhook-signature")?.trim() ?? "",
  };
  const signatureCheck = await verifyStandardWebhookSignature(
    rawBody,
    webhookHeaders,
    webhookSecret,
  );
  if (!signatureCheck.ok) {
    console.warn("Rejected Polar webhook", { reason: signatureCheck.reason });
    return jsonResponse({ error: "Invalid signature" }, 403);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "Invalid JSON payload" }, 400);
  }

  if (!isRecord(parsedBody)) {
    return jsonResponse({ error: "Invalid event payload" }, 400);
  }

  const eventId = webhookHeaders.id;
  const eventType = nonEmptyString(parsedBody.type);
  if (!eventId || !eventType) {
    return jsonResponse(
      { error: "Malformed event: webhook-id header and type are required" },
      400,
    );
  }

  const isHandledSubscriptionEvent = HANDLED_SUBSCRIPTION_EVENTS.has(eventType);
  const subscriptionEvent = isHandledSubscriptionEvent
    ? parseSubscriptionEvent(eventType, parsedBody.data)
    : null;

  if (isHandledSubscriptionEvent && !subscriptionEvent) {
    console.warn("Rejected malformed Polar subscription event payload", {
      eventId,
      eventType,
    });
    return jsonResponse({ error: "Malformed subscription event payload" }, 400);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, clientOptions);

  // Claim (provider, event_id) before processing. The composite primary key
  // collapses duplicate and concurrent deliveries to a single row.
  const { error: claimError } = await supabase
    .from("billing_webhook_events")
    .insert({
      provider: "polar",
      event_id: eventId,
      event_type: eventType,
      payload: parsedBody,
    });

  if (claimError) {
    if (claimError.code === "23505") {
      console.log(
        "Polar webhook event already recorded; acknowledging duplicate",
        {
          eventId,
          eventType,
        },
      );
      return jsonResponse({ ok: true, duplicate: true }, 200);
    }

    console.error("Failed to record Polar webhook event", {
      eventId,
      eventType,
      code: claimError.code,
      message: claimError.message,
    });
    return jsonResponse({ error: "Failed to record webhook event" }, 500);
  }

  try {
    if (!isHandledSubscriptionEvent || !subscriptionEvent) {
      console.log("Ignoring unhandled Polar event type", {
        eventId,
        eventType,
      });
      return jsonResponse({ ok: true, ignored: true }, 200);
    }

    const { data, subscriptionId, status } = subscriptionEvent;

    // Link by external_customer_id / customer.external_id (the Supabase auth
    // user's UUID passed from polar-checkout) or metadata.user_id. Never link
    // accounts by email.
    const resolvedUser = resolveUserId(data);
    if (!resolvedUser.userId) {
      const reason = resolvedUser.reason === "invalid"
        ? "invalid_user_id"
        : "missing_user_id";
      console.warn(
        resolvedUser.reason === "invalid"
          ? "Polar subscription event has an invalid user id; acknowledging without updating subscriptions"
          : "Polar subscription event is missing a user id; acknowledging without updating subscriptions",
        { eventId, eventType, subscriptionId, reason },
      );
      return jsonResponse({ ok: true, ignored: true, reason }, 200);
    }
    const userId = resolvedUser.userId;

    const customer = isRecord(data.customer) ? data.customer : null;
    const polarCustomerId = nonEmptyString(data.customer_id) ??
      (customer ? nonEmptyString(customer.id) : null);
    const polarProductId = nonEmptyString(data.product_id);
    const billingCycle = readBillingCycle(data);
    const currentPeriodEnd = readCurrentPeriodEnd(data, eventType, status);
    const cancelAtPeriodEnd = data.cancel_at_period_end === true;

    const row: Record<string, unknown> = {
      user_id: userId,
      billing_provider: "polar",
      polar_customer_id: polarCustomerId,
      polar_subscription_id: subscriptionId,
      polar_product_id: polarProductId,
      status,
      price_id: readFirstPriceId(data),
      billing_cycle: billingCycle,
      current_period_end: currentPeriodEnd,
      cancel_at_period_end: cancelAtPeriodEnd,
      updated_at: new Date().toISOString(),
    };

    const { error: upsertError } = await supabase
      .from("subscriptions")
      .upsert(row, { onConflict: "user_id" });

    if (upsertError) {
      if (upsertError.code === "23503") {
        // user_id is a valid UUID but has no auth.users row (for example the
        // account was deleted before this event arrived). Retrying cannot fix
        // it, so acknowledge and leave a clear log entry.
        console.warn(
          "Polar subscription references a Supabase user that does not exist; acknowledging without updating subscriptions",
          { eventId, eventType, subscriptionId, userId },
        );
        return jsonResponse(
          { ok: true, ignored: true, reason: "unknown_user" },
          200,
        );
      }

      throw new Error(
        `subscriptions upsert failed (${upsertError.code}): ${upsertError.message}`,
      );
    }

    // purchase_confirmed is the authoritative server-side conversion event.
    // The partial unique index in migration 003 makes this idempotent per
    // polar_subscription_id across activation/update retries.
    if (status === "active" || status === "trialing") {
      const purchasePrice = readPurchasePrice(data);
      const { error: productEventError } = await supabase
        .from("product_events")
        .insert({
          user_id: userId,
          event_name: "purchase_confirmed",
          event_props: {
            transaction_id: subscriptionId,
            billing_cycle: billingCycle,
            value: purchasePrice?.value ?? null,
            currency: purchasePrice?.currency ?? "USD",
            provider: "polar",
            product_id: polarProductId,
          },
          user_plan: "pro",
        });
      if (productEventError && productEventError.code !== "23505") {
        // Conversion analytics must never prevent subscription reconciliation.
        console.error("Failed to log purchase_confirmed product event", {
          eventId,
          eventType,
          subscriptionId,
          code: productEventError.code,
          message: productEventError.message,
        });
      }
    }

    console.log("Reconciled Polar subscription", {
      eventId,
      eventType,
      subscriptionId,
      userId,
      status,
    });
    return jsonResponse({ ok: true }, 200);
  } catch (error) {
    console.error("Failed to process Polar webhook event", {
      eventId,
      eventType,
      error: error instanceof Error ? error.message : String(error),
    });
    await releaseEventClaim(supabase, eventId);
    return jsonResponse({ error: "Failed to process webhook event" }, 500);
  }
});
