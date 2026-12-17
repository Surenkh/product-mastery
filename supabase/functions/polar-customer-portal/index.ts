// ============================================================================
// Supabase Edge Function: polar-customer-portal
// ============================================================================
// Returns a fresh, one-hour Polar customer portal URL for the signed-in
// Supabase user. The Account page calls this when the user clicks
// "Manage Subscription"; the portal handles cancellation, card updates and
// invoice downloads.
//
// Required environment variables:
//   SUPABASE_URL
//   SUPABASE_ANON_KEY         - falls back to SUPABASE_PUBLISHABLE_KEYS["default"]
//   SUPABASE_SERVICE_ROLE_KEY - falls back to SUPABASE_SECRET_KEYS["default"]
//   POLAR_ACCESS_TOKEN        - organization access token (server-side secret)
//   POLAR_API_ENV             - "sandbox" or "production" (default production)
//
// Request:
//   POST /functions/v1/polar-customer-portal
//   Authorization: Bearer <Supabase user access token>
//   { "origin"?: "http://localhost:5173" }
//
// Response:
//   200 { "customer_portal_url": "https://polar.sh/..." }
//
// Deploy (keep the default platform JWT verification):
//   supabase functions deploy polar-customer-portal
//
// API reference:
//   POST /v1/customer-sessions/  ->  https://api.polar.sh/v1/customer-sessions/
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
    const serviceRoleKey = readSupabaseKey(
      "SUPABASE_SERVICE_ROLE_KEY",
      "SUPABASE_SECRET_KEYS",
    );
    const polarAccessToken = nonEmptyString(
      Deno.env.get("POLAR_ACCESS_TOKEN"),
    );

    if (!supabaseUrl || !anonKey || !serviceRoleKey || !polarAccessToken) {
      console.error(
        "polar-customer-portal is missing required environment configuration",
        {
          hasSupabaseUrl: Boolean(supabaseUrl),
          hasAnonKey: Boolean(anonKey),
          hasServiceRoleKey: Boolean(serviceRoleKey),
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

    const userId = userData.user.id;
    const adminClient = createClient(
      supabaseUrl,
      serviceRoleKey,
      clientOptions,
    );
    const { data: row, error: rowError } = await adminClient
      .from("subscriptions")
      .select("polar_customer_id, polar_subscription_id")
      .eq("user_id", userId)
      .maybeSingle();

    if (rowError) {
      console.error("Failed to load subscription row", {
        userId,
        code: rowError.code,
        message: rowError.message,
      });
      return corsJsonResponse({ error: "Could not load subscription" }, 500);
    }

    const polarCustomerId = row
      ? nonEmptyString(
        (row as { polar_customer_id?: unknown }).polar_customer_id,
      )
      : null;
    if (!polarCustomerId) {
      return corsJsonResponse(
        { error: "No Polar subscription found for this account" },
        404,
      );
    }

    let parsedBody: unknown = {};
    try {
      parsedBody = await req.json();
    } catch {
      // An empty body is fine; fall back to the request Origin header.
    }
    const bodyOrigin = isRecord(parsedBody) ? parsedBody.origin : undefined;
    const origin = resolveRequestOrigin(req, bodyOrigin);
    const returnUrl = `${origin}/#account`;

    const polarResponse = await fetch(
      `${getPolarApiBase()}/customer-sessions/`,
      {
        method: "POST",
        headers: polarApiHeaders(polarAccessToken),
        body: JSON.stringify({
          customer_id: polarCustomerId,
          return_url: returnUrl,
        }),
      },
    );

    if (!polarResponse.ok) {
      const errorBody = await polarResponse.text().catch(() => "");
      console.error("Polar customer session creation failed", {
        userId,
        status: polarResponse.status,
        body: errorBody.slice(0, 500),
      });
      return corsJsonResponse(
        {
          error: "Could not open the Polar subscription management portal",
        },
        502,
      );
    }

    const result: unknown = await polarResponse.json();
    const portalUrl = isRecord(result)
      ? nonEmptyString(result.customer_portal_url)
      : null;
    if (!portalUrl) {
      console.error(
        "Polar customer session response did not include a portal URL",
        { userId },
      );
      return corsJsonResponse(
        { error: "Polar did not return a customer portal URL" },
        502,
      );
    }

    return corsJsonResponse({ customer_portal_url: portalUrl }, 200);
  } catch (error) {
    console.error("Unexpected error creating Polar customer portal session", {
      error: error instanceof Error ? error.message : String(error),
    });
    return corsJsonResponse({ error: "Unexpected server error" }, 500);
  }
});
