// ============================================================================
// Supabase Edge Function: paddle-webhook
// ============================================================================
// Receives Paddle Billing webhooks, verifies the Paddle-Signature header,
// records event_id for idempotency, and reconciles public.subscriptions.
//
// Handled events:
//   subscription.activated, subscription.trialing, subscription.updated,
//   subscription.canceled, subscription.past_due, subscription.paused,
//   subscription.resumed
// Other event types are recorded and acknowledged with 200.
//
// Required environment variables:
//   PADDLE_WEBHOOK_SECRET      - endpoint secret key of the Paddle notification
//                                destination (not a Paddle API key)
//   SUPABASE_URL               - injected automatically by Supabase
//   SUPABASE_SERVICE_ROLE_KEY  - injected automatically by Supabase (legacy
//                                name). If absent, SUPABASE_SECRET_KEYS is
//                                parsed and its "default" entry is used.
//
// Deploy (Paddle does not send a Supabase JWT, so the platform JWT check must
// be disabled for this function):
//   supabase functions deploy paddle-webhook --no-verify-jwt
//
// Paddle notification destination URL:
//   https://<project-ref>.supabase.co/functions/v1/paddle-webhook
//
// Signature spec:
//   https://developer.paddle.com/webhooks/about/signature-verification
//   Paddle-Signature: ts=<unix seconds>;h1=<hex HMAC-SHA256(secret, `${ts}:${rawBody}`)>
// ============================================================================

import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2";

type JsonRecord = Record<string, unknown>;

const HANDLED_SUBSCRIPTION_EVENTS = new Set([
  "subscription.activated",
  "subscription.trialing",
  "subscription.updated",
  "subscription.canceled",
  "subscription.past_due",
  "subscription.paused",
  "subscription.resumed",
]);

// Fallback only: Paddle sends the complete subscription entity with data.status
// on every handled event, but these keep lifecycle events usable if it is absent.
const STATUS_BY_EVENT: Record<string, string> = {
  "subscription.activated": "active",
  "subscription.trialing": "trialing",
  "subscription.canceled": "canceled",
  "subscription.past_due": "past_due",
  "subscription.paused": "paused",
  "subscription.resumed": "active",
};

// The app's BillingCycle type uses "monthly" / "yearly"; Paddle sends
// billing_cycle.interval as "month" / "year". Normalize to the app vocabulary.
const BILLING_CYCLE_BY_INTERVAL: Record<string, string> = {
  day: "daily",
  week: "weekly",
  month: "monthly",
  year: "yearly",
};

const MAX_SIGNATURE_AGE_SECONDS = 300; // 5 minutes
const HEX_SHA256_PATTERN = /^[0-9a-f]{64}$/i;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const encoder = new TextEncoder();

interface SignatureParts {
  timestamp: string;
  signatures: string[];
}

type SignatureCheck = { ok: true } | { ok: false; reason: string };

interface SubscriptionEvent {
  data: JsonRecord;
  subscriptionId: string;
  status: string;
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function jsonResponse(
  body: JsonRecord,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}

// Standard Supabase Edge Function secrets are injected under the legacy names
// SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY. Newer projects also receive
// JSON dictionaries in SUPABASE_PUBLISHABLE_KEYS / SUPABASE_SECRET_KEYS, so
// fall back to their "default" entry when the legacy name is absent.
function readSupabaseKey(
  legacyEnvName: string,
  dictionaryEnvName: string,
): string | null {
  const legacy = Deno.env.get(legacyEnvName);
  if (legacy) return legacy;

  const dictionary = Deno.env.get(dictionaryEnvName);
  if (!dictionary) return null;

  try {
    const parsed: unknown = JSON.parse(dictionary);
    if (
      isRecord(parsed) &&
      typeof parsed.default === "string" &&
      parsed.default.length > 0
    ) {
      return parsed.default;
    }
  } catch {
    console.error(`${dictionaryEnvName} is not valid JSON`);
  }
  return null;
}

function parseSignatureHeader(header: string): SignatureParts | null {
  const timestamps: string[] = [];
  const signatures: string[] = [];

  // Format: ts=<timestamp>;h1=<hash>[;h1=<hash>...]. Paddle may send multiple
  // h1 values during secret rotation, so accept any matching h1.
  for (const rawPart of header.split(";")) {
    const part = rawPart.trim();
    if (!part) continue;

    const separator = part.indexOf("=");
    if (separator <= 0) return null;

    const key = part.slice(0, separator).trim();
    const value = part.slice(separator + 1).trim();
    if (!value) return null;

    if (key === "ts") timestamps.push(value);
    else if (key === "h1") signatures.push(value);
  }

  if (timestamps.length !== 1 || signatures.length === 0) return null;
  return { timestamp: timestamps[0], signatures };
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> | null {
  if (!HEX_SHA256_PATTERN.test(hex)) return null;
  const bytes = new Uint8Array(new ArrayBuffer(hex.length / 2));
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

async function verifyPaddleSignature(
  rawBody: string,
  header: string,
  secret: string,
  nowMs: number = Date.now(),
): Promise<SignatureCheck> {
  if (!header) return { ok: false, reason: "missing Paddle-Signature header" };

  const parts = parseSignatureHeader(header);
  if (!parts) return { ok: false, reason: "malformed Paddle-Signature header" };

  if (!/^\d+$/.test(parts.timestamp)) {
    return { ok: false, reason: "invalid timestamp in signature header" };
  }
  const timestampSeconds = Number(parts.timestamp);
  if (!Number.isSafeInteger(timestampSeconds)) {
    return { ok: false, reason: "invalid timestamp in signature header" };
  }

  const nowSeconds = Math.floor(nowMs / 1000);
  if (Math.abs(nowSeconds - timestampSeconds) > MAX_SIGNATURE_AGE_SECONDS) {
    return {
      ok: false,
      reason: "signature timestamp outside allowed tolerance",
    };
  }

  // Web Crypto's HMAC verify performs the comparison in constant time.
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const signedPayload = encoder.encode(`${parts.timestamp}:${rawBody}`);

  for (const signature of parts.signatures) {
    const signatureBytes = hexToBytes(signature);
    if (!signatureBytes) continue;
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes,
      signedPayload,
    );
    if (valid) return { ok: true };
  }

  return { ok: false, reason: "signature mismatch" };
}

function parseSubscriptionEvent(
  eventType: string,
  rawData: unknown,
): SubscriptionEvent | null {
  if (!isRecord(rawData)) return null;

  const subscriptionId = nonEmptyString(rawData.id);
  const status = nonEmptyString(rawData.status) ?? STATUS_BY_EVENT[eventType] ??
    null;
  if (!subscriptionId || !status) return null;

  return { data: rawData, subscriptionId, status };
}

function firstItemPriceId(data: JsonRecord): string | null {
  const items = data.items;
  if (!Array.isArray(items) || items.length === 0) return null;

  const firstItem = items[0];
  if (!isRecord(firstItem)) return null;

  const price = firstItem.price;
  if (!isRecord(price)) return null;

  return nonEmptyString(price.id);
}

function readBillingCycle(data: JsonRecord): string | null {
  let interval: string | null = null;

  const billingCycle = data.billing_cycle;
  if (isRecord(billingCycle)) {
    interval = nonEmptyString(billingCycle.interval);
  }

  // Fallback to the first item's price billing cycle when present.
  if (!interval) {
    const items = data.items;
    if (Array.isArray(items) && items.length > 0 && isRecord(items[0])) {
      const price = items[0].price;
      if (isRecord(price) && isRecord(price.billing_cycle)) {
        interval = nonEmptyString(price.billing_cycle.interval);
      }
    }
  }

  if (!interval) return null;
  const normalized = interval.toLowerCase();
  return BILLING_CYCLE_BY_INTERVAL[normalized] ?? normalized;
}

function readManagementUrls(data: JsonRecord): JsonRecord | null {
  return isRecord(data.management_urls) ? data.management_urls : null;
}

function readPurchasePrice(data: JsonRecord): {
  value: number;
  currency: string;
} | null {
  const items = data.items;
  if (!Array.isArray(items) || items.length === 0) return null;
  const firstItem = items[0];
  if (!isRecord(firstItem)) return null;

  const price = isRecord(firstItem.price) ? firstItem.price : null;
  const unitPrice = isRecord(firstItem.unit_price)
    ? firstItem.unit_price
    : price && isRecord(price.unit_price)
    ? price.unit_price
    : null;
  if (!unitPrice) return null;

  const rawAmount = unitPrice.amount;
  const amount = typeof rawAmount === "number"
    ? rawAmount
    : Number(nonEmptyString(rawAmount) ?? "");
  if (!Number.isFinite(amount) || amount < 0) return null;

  return {
    value: Number((amount / 100).toFixed(2)),
    currency: (nonEmptyString(unitPrice.currency_code) ?? "USD")
      .toUpperCase(),
  };
}

async function releaseEventClaim(
  supabase: SupabaseClient,
  eventId: string,
): Promise<void> {
  // If reconciliation fails, remove the idempotency row so a Paddle retry is
  // processed instead of being mistaken for a duplicate.
  const { error } = await supabase
    .from("paddle_webhook_events")
    .delete()
    .eq("event_id", eventId);

  if (error) {
    console.error("Failed to release Paddle webhook idempotency claim", {
      eventId,
      code: error.code,
      message: error.message,
    });
  }
}

Deno.serve(async (req: Request): Promise<Response> => {
  // Paddle calls this endpoint server-to-server with POST only; no CORS layer
  // is needed for webhooks.
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "POST",
    });
  }

  const webhookSecret = Deno.env.get("PADDLE_WEBHOOK_SECRET");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = readSupabaseKey(
    "SUPABASE_SERVICE_ROLE_KEY",
    "SUPABASE_SECRET_KEYS",
  );

  if (!webhookSecret || !supabaseUrl || !serviceRoleKey) {
    console.error(
      "paddle-webhook is missing required environment configuration",
      {
        hasPaddleWebhookSecret: Boolean(webhookSecret),
        hasSupabaseUrl: Boolean(supabaseUrl),
        hasServiceRoleKey: Boolean(serviceRoleKey),
      },
    );
    return jsonResponse({ error: "Server misconfigured" }, 500);
  }

  // Read the raw body once and verify the signature before parsing JSON.
  // Paddle signs the exact request body; do not trim or re-serialize it.
  const rawBody = await req.text();
  const signatureCheck = await verifyPaddleSignature(
    rawBody,
    req.headers.get("paddle-signature") ?? "",
    webhookSecret,
  );
  if (!signatureCheck.ok) {
    console.warn("Rejected Paddle webhook", { reason: signatureCheck.reason });
    return jsonResponse({ error: "Invalid signature" }, 401);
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

  const eventId = nonEmptyString(parsedBody.event_id);
  const eventType = nonEmptyString(parsedBody.event_type);
  if (!eventId || !eventType) {
    return jsonResponse(
      { error: "Malformed event: event_id and event_type are required" },
      400,
    );
  }

  const isHandledSubscriptionEvent = HANDLED_SUBSCRIPTION_EVENTS.has(eventType);
  const subscriptionEvent = isHandledSubscriptionEvent
    ? parseSubscriptionEvent(eventType, parsedBody.data)
    : null;

  if (isHandledSubscriptionEvent && !subscriptionEvent) {
    console.warn("Rejected malformed subscription event payload", {
      eventId,
      eventType,
    });
    return jsonResponse({ error: "Malformed subscription event payload" }, 400);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  // Claim event_id before processing. The primary key on event_id collapses
  // duplicate and concurrent deliveries to a single row.
  const { error: claimError } = await supabase
    .from("paddle_webhook_events")
    .insert({
      event_id: eventId,
      event_type: eventType,
      payload: parsedBody,
    });

  if (claimError) {
    if (claimError.code === "23505") {
      console.log(
        "Paddle webhook event already recorded; acknowledging duplicate",
        {
          eventId,
          eventType,
        },
      );
      return jsonResponse({ ok: true, duplicate: true }, 200);
    }

    console.error("Failed to record Paddle webhook event", {
      eventId,
      eventType,
      code: claimError.code,
      message: claimError.message,
    });
    return jsonResponse({ error: "Failed to record webhook event" }, 500);
  }

  try {
    if (!isHandledSubscriptionEvent || !subscriptionEvent) {
      console.log("Ignoring unhandled Paddle event type", {
        eventId,
        eventType,
      });
      return jsonResponse({ ok: true, ignored: true }, 200);
    }

    const { data, subscriptionId, status } = subscriptionEvent;

    // Link by custom_data.user_id (the Supabase auth user's UUID passed from
    // Paddle Checkout). Never link accounts by email.
    const customData = isRecord(data.custom_data) ? data.custom_data : null;
    const rawUserId = customData ? nonEmptyString(customData.user_id) : null;

    if (!rawUserId) {
      console.warn(
        "Paddle subscription event is missing custom_data.user_id; acknowledging without updating subscriptions",
        { eventId, eventType, subscriptionId },
      );
      return jsonResponse({
        ok: true,
        ignored: true,
        reason: "missing_user_id",
      }, 200);
    }

    if (!UUID_PATTERN.test(rawUserId)) {
      console.warn(
        "Paddle subscription event has a custom_data.user_id that is not a UUID; acknowledging without updating subscriptions",
        { eventId, eventType, subscriptionId },
      );
      return jsonResponse({
        ok: true,
        ignored: true,
        reason: "invalid_user_id",
      }, 200);
    }

    const scheduledChange = isRecord(data.scheduled_change)
      ? data.scheduled_change
      : null;
    const currentBillingPeriod = isRecord(data.current_billing_period)
      ? data.current_billing_period
      : null;
    const managementUrls = readManagementUrls(data);

    const row: Record<string, unknown> = {
      user_id: rawUserId,
      paddle_customer_id: nonEmptyString(data.customer_id),
      paddle_subscription_id: subscriptionId,
      status,
      price_id: firstItemPriceId(data),
      billing_cycle: readBillingCycle(data),
      current_period_end: currentBillingPeriod
        ? nonEmptyString(currentBillingPeriod.ends_at)
        : null,
      // Paddle models cancellation-at-period-end as scheduled_change.action
      // === "cancel"; there is no dedicated cancel_at_period_end field.
      cancel_at_period_end: scheduledChange?.action === "cancel",
      updated_at: new Date().toISOString(),
    };

    // Paddle's current webhook payloads typically omit management_urls; this
    // defensive extraction preserves URLs if a payload does include them,
    // while leaving previously stored values untouched when they are absent.
    if (managementUrls) {
      row.update_payment_method_url = nonEmptyString(
        managementUrls.update_payment_method,
      );
      row.cancel_url = nonEmptyString(managementUrls.cancel);
    }

    const { error: upsertError } = await supabase
      .from("subscriptions")
      .upsert(row, { onConflict: "user_id" });

    if (upsertError) {
      if (upsertError.code === "23503") {
        // custom_data.user_id is a valid UUID but has no auth.users row (for
        // example the account was deleted before this event arrived).
        // Retrying cannot fix it, so acknowledge and leave a clear log entry.
        console.warn(
          "Paddle subscription references a Supabase user that does not exist; acknowledging without updating subscriptions",
          { eventId, eventType, subscriptionId, userId: rawUserId },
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
    // The partial unique index in migration 003 makes this idempotent across
    // subscription.activated/updated/trialing retries for the same subscription.
    if (
      status.toLowerCase() === "active" || status.toLowerCase() === "trialing"
    ) {
      const purchasePrice = readPurchasePrice(data);
      const { error: productEventError } = await supabase
        .from("product_events")
        .insert({
          user_id: rawUserId,
          event_name: "purchase_confirmed",
          event_props: {
            transaction_id: subscriptionId,
            billing_cycle: nonEmptyString(row.billing_cycle),
            value: purchasePrice?.value ?? null,
            currency: purchasePrice?.currency ?? "USD",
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

    console.log("Reconciled Paddle subscription", {
      eventId,
      eventType,
      subscriptionId,
      userId: rawUserId,
      status,
    });
    return jsonResponse({ ok: true }, 200);
  } catch (error) {
    console.error("Failed to process Paddle webhook event", {
      eventId,
      eventType,
      error: error instanceof Error ? error.message : String(error),
    });
    await releaseEventClaim(supabase, eventId);
    return jsonResponse({ error: "Failed to process webhook event" }, 500);
  }
});
