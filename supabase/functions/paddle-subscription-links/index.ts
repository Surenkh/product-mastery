// ============================================================================
// Supabase Edge Function: paddle-subscription-links
// ============================================================================
// Returns fresh Paddle management URLs for the authenticated user's
// subscription. Paddle treats these links as temporary and current webhook
// payloads omit them, so the Account page fetches them on demand.
//
// Required environment variables:
//   SUPABASE_URL
//   SUPABASE_ANON_KEY         - legacy name; falls back to
//                               SUPABASE_PUBLISHABLE_KEYS["default"]
//   SUPABASE_SERVICE_ROLE_KEY - legacy name; falls back to
//                               SUPABASE_SECRET_KEYS["default"]
//   PADDLE_API_KEY            - Paddle Billing API key (server-side secret)
// Optional:
//   PADDLE_API_ENV            - "sandbox" or "production"; inferred from the
//                               API key prefix when omitted
//
// Deploy (default platform JWT verification is fine):
//   supabase functions deploy paddle-subscription-links
// ============================================================================

import { createClient } from "npm:@supabase/supabase-js@2";

type JsonRecord = Record<string, unknown>;

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "86400",
};

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function jsonResponse(body: JsonRecord, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}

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

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

function paddleApiBase(apiKey: string): string {
  const configured = (Deno.env.get("PADDLE_API_ENV") ?? "").trim()
    .toLowerCase();
  if (configured === "sandbox") return "https://sandbox-api.paddle.com";
  if (configured === "production" || configured === "live") {
    return "https://api.paddle.com";
  }
  const lowered = apiKey.toLowerCase();
  if (lowered.includes("_sdbx_") || lowered.startsWith("pdl_test")) {
    return "https://sandbox-api.paddle.com";
  }
  return "https://api.paddle.com";
}

const clientOptions = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
} as const;

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  try {
    const authorization = req.headers.get("authorization") ?? "";
    const bearer = /^Bearer\s+(\S+)$/i.exec(authorization.trim());
    const accessToken = bearer?.[1];
    if (!accessToken) {
      return jsonResponse(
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
    const paddleApiKey = Deno.env.get("PADDLE_API_KEY");

    if (!supabaseUrl || !anonKey || !serviceRoleKey || !paddleApiKey) {
      console.error(
        "paddle-subscription-links is missing required environment configuration",
        {
          hasSupabaseUrl: Boolean(supabaseUrl),
          hasAnonKey: Boolean(anonKey),
          hasServiceRoleKey: Boolean(serviceRoleKey),
          hasPaddleApiKey: Boolean(paddleApiKey),
        },
      );
      return jsonResponse({ error: "Server misconfigured" }, 500);
    }

    const authClient = createClient(supabaseUrl, anonKey, clientOptions);
    const { data: userData, error: userError } = await authClient.auth.getUser(
      accessToken,
    );
    if (userError || !userData.user) {
      return jsonResponse({ error: "Invalid or expired access token" }, 401);
    }

    const userId = userData.user.id;
    const adminClient = createClient(
      supabaseUrl,
      serviceRoleKey,
      clientOptions,
    );
    const { data: row, error: rowError } = await adminClient
      .from("subscriptions")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (rowError) {
      console.error("Failed to load subscription row", {
        userId,
        code: rowError.code,
        message: rowError.message,
      });
      return jsonResponse({ error: "Could not load subscription" }, 500);
    }
    if (!row) {
      return jsonResponse({ error: "No Paddle subscription found" }, 404);
    }

    const subscriptionId = nonEmptyString(row.paddle_subscription_id);
    if (!subscriptionId) {
      return jsonResponse({ error: "No Paddle subscription found" }, 404);
    }

    const paddleResponse = await fetch(
      `${paddleApiBase(paddleApiKey)}/subscriptions/${
        encodeURIComponent(subscriptionId)
      }`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${paddleApiKey}`,
          Accept: "application/json",
        },
      },
    );

    if (!paddleResponse.ok) {
      console.error("Paddle subscription lookup failed", {
        userId,
        subscriptionId,
        status: paddleResponse.status,
      });
      return jsonResponse(
        { error: "Could not load Paddle subscription management links" },
        502,
      );
    }

    const payload: unknown = await paddleResponse.json();
    const data = isRecord(payload) && isRecord(payload.data)
      ? payload.data
      : null;
    const urls = data && isRecord(data.management_urls)
      ? data.management_urls
      : null;
    const updatePaymentMethod = urls
      ? nonEmptyString(urls.update_payment_method)
      : null;
    const cancel = urls ? nonEmptyString(urls.cancel) : null;

    if (!updatePaymentMethod && !cancel) {
      return jsonResponse(
        {
          error: "Paddle did not return management links for this subscription",
        },
        502,
      );
    }

    // Best-effort cache. The links are temporary, so the app requests fresh
    // ones whenever the Account page opens and does not rely on this snapshot.
    const { error: updateError } = await adminClient
      .from("subscriptions")
      .update({
        update_payment_method_url: updatePaymentMethod,
        cancel_url: cancel,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId);
    if (updateError) {
      console.warn("Could not cache fresh Paddle management links", {
        userId,
        code: updateError.code,
        message: updateError.message,
      });
    }

    return jsonResponse({
      management_urls: {
        update_payment_method: updatePaymentMethod,
        cancel,
      },
    });
  } catch (error) {
    console.error("Unexpected error loading Paddle management links", {
      error: error instanceof Error ? error.message : String(error),
    });
    return jsonResponse({ error: "Unexpected server error" }, 500);
  }
});
