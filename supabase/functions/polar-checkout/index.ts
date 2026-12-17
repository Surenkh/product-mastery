// ============================================================================
// Supabase Edge Function: polar-checkout
// ============================================================================
// Creates a Polar Checkout Session for the signed-in Supabase user and returns
// { url } for the browser to open. Product ids stay server-side only.
//
// Request:
//   POST /functions/v1/polar-checkout
//   Authorization: Bearer <Supabase user access token>
//   { "billingCycle": "monthly" | "yearly", "origin"?: "http://localhost:5173" }
//
// Required environment variables:
//   SUPABASE_URL
//   SUPABASE_ANON_KEY         - falls back to SUPABASE_PUBLISHABLE_KEYS["default"]
//   POLAR_ACCESS_TOKEN        - organization access token (server-side secret)
//   POLAR_API_ENV             - "sandbox" or "production" (default production)
//   POLAR_PRODUCT_MONTHLY_LAUNCH
//   POLAR_PRODUCT_YEARLY_LAUNCH
//   POLAR_PRODUCT_MONTHLY_LIST (optional fallback after 2027-01-31T23:59:59Z)
//   POLAR_PRODUCT_YEARLY_LIST  (optional fallback after 2027-01-31T23:59:59Z)
//
// Deploy (keep the default platform JWT verification):
//   supabase functions deploy polar-checkout
//
// API reference:
//   POST /v1/checkouts/  ->  https://api.polar.sh/v1/checkouts/
// ============================================================================

import { createClient } from "@supabase/supabase-js";
import {
  clientOptions,
  CORS_HEADERS,
  corsJsonResponse,
  getBearerToken,
  getPolarApiBase,
  isRecord,
  nonEmptyString,
  polarApiHeaders,
  readSupabaseKey,
  resolveRequestOrigin,
} from "../_shared/polar.ts";

type BillingCycle = "monthly" | "yearly";
type ProductTier = "launch" | "list";

// Both monthly and yearly keep the Founding Launch products through the end
// of the campaign on 31 Jan 2027 (the free Founding Beta pass ends 15 Jan
// 2027 and is unrelated to pricing). List products are the fallback after
// this cutoff in the matching environment variables.
const MONTHLY_LAUNCH_ENDS_AT_MS = Date.parse("2027-01-31T23:59:59Z");
const YEARLY_LAUNCH_ENDS_AT_MS = Date.parse("2027-01-31T23:59:59Z");

const PRODUCT_ENV_BY_CYCLE: Record<
  BillingCycle,
  { launch: string; list: string }
> = {
  monthly: {
    launch: "POLAR_PRODUCT_MONTHLY_LAUNCH",
    list: "POLAR_PRODUCT_MONTHLY_LIST",
  },
  yearly: {
    launch: "POLAR_PRODUCT_YEARLY_LAUNCH",
    list: "POLAR_PRODUCT_YEARLY_LIST",
  },
};

function selectProduct(
  cycle: BillingCycle,
  nowMs: number = Date.now(),
): { productId: string; tier: ProductTier } | null {
  const launchEndsAt = cycle === "monthly"
    ? MONTHLY_LAUNCH_ENDS_AT_MS
    : YEARLY_LAUNCH_ENDS_AT_MS;
  const launchActive = nowMs <= launchEndsAt;
  const env = PRODUCT_ENV_BY_CYCLE[cycle];
  const launch = nonEmptyString(Deno.env.get(env.launch));
  const list = nonEmptyString(Deno.env.get(env.list));

  if (launchActive) {
    if (launch) return { productId: launch, tier: "launch" };
    if (list) return { productId: list, tier: "list" };
  } else {
    if (list) return { productId: list, tier: "list" };
    if (launch) return { productId: launch, tier: "launch" };
  }
  return null;
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return corsJsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "POST",
    });
  }

  try {
    const accessToken = getBearerToken(req);
    if (!accessToken) {
      return corsJsonResponse(
        { error: "Missing or invalid Authorization header" },
        401,
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = readSupabaseKey(
      "SUPABASE_ANON_KEY",
      "SUPABASE_PUBLISHABLE_KEYS",
    );
    const polarAccessToken = nonEmptyString(
      Deno.env.get("POLAR_ACCESS_TOKEN"),
    );
    if (!supabaseUrl || !anonKey || !polarAccessToken) {
      console.error(
        "polar-checkout is missing required environment configuration",
        {
          hasSupabaseUrl: Boolean(supabaseUrl),
          hasAnonKey: Boolean(anonKey),
          hasPolarAccessToken: Boolean(polarAccessToken),
        },
      );
      return corsJsonResponse({ error: "Server misconfigured" }, 500);
    }

    const authClient = createClient(supabaseUrl, anonKey, clientOptions);
    const { data: userData, error: userError } = await authClient.auth.getUser(
      accessToken,
    );
    if (userError || !userData.user) {
      return corsJsonResponse(
        { error: "Invalid or expired access token" },
        401,
      );
    }

    let parsedBody: unknown = {};
    try {
      parsedBody = await req.json();
    } catch {
      return corsJsonResponse({ error: "Invalid JSON payload" }, 400);
    }
    if (!isRecord(parsedBody)) {
      return corsJsonResponse({ error: "Invalid request body" }, 400);
    }

    const cycle = parsedBody.billingCycle;
    if (cycle !== "monthly" && cycle !== "yearly") {
      return corsJsonResponse(
        { error: "billingCycle must be 'monthly' or 'yearly'" },
        400,
      );
    }

    const selected = selectProduct(cycle);
    if (!selected) {
      console.error(
        "polar-checkout is missing Polar product configuration for cycle",
        { cycle, tier: "launch/list" },
      );
      return corsJsonResponse(
        { error: "Checkout is not configured for this billing cycle" },
        500,
      );
    }

    const user = userData.user;
    const origin = resolveRequestOrigin(req, parsedBody.origin);
    // Keep {CHECKOUT_ID} literal so Polar replaces it after payment.
    const successUrl = `${origin}/?checkout=success&checkout_id={CHECKOUT_ID}`;
    const checkoutPayload: Record<string, unknown> = {
      products: [selected.productId],
      external_customer_id: user.id,
      metadata: {
        user_id: user.id,
        billing_cycle: cycle,
      },
      success_url: successUrl,
    };
    const customerEmail = nonEmptyString(user.email);
    if (customerEmail) checkoutPayload.customer_email = customerEmail;

    const polarResponse = await fetch(`${getPolarApiBase()}/checkouts/`, {
      method: "POST",
      headers: polarApiHeaders(polarAccessToken),
      body: JSON.stringify(checkoutPayload),
    });

    if (!polarResponse.ok) {
      const errorBody = await polarResponse.text().catch(() => "");
      console.error("Polar checkout creation failed", {
        userId: user.id,
        cycle,
        status: polarResponse.status,
        body: errorBody.slice(0, 500),
      });
      return corsJsonResponse(
        { error: "Could not create Polar checkout. Please try again." },
        502,
      );
    }

    const result: unknown = await polarResponse.json();
    const url = isRecord(result) ? nonEmptyString(result.url) : null;
    if (!url) {
      console.error("Polar checkout response did not include a checkout URL", {
        userId: user.id,
        cycle,
      });
      return corsJsonResponse(
        { error: "Polar did not return a checkout URL" },
        502,
      );
    }

    return corsJsonResponse({ url }, 200);
  } catch (error) {
    console.error("Unexpected error creating Polar checkout", {
      error: error instanceof Error ? error.message : String(error),
    });
    return corsJsonResponse({ error: "Unexpected server error" }, 500);
  }
});
