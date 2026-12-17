// ============================================================================
// Supabase Edge Function: delete-account
// ============================================================================
// Deletes the authenticated caller's own Supabase Auth user. The foreign keys
// on public.profiles, public.user_progress and public.subscriptions use
// ON DELETE CASCADE, so their rows are removed with the auth user.
//
// The user id comes only from the verified access token. Any request body is
// ignored; callers cannot choose which account is deleted.
//
// Required environment variables (injected automatically by Supabase):
//   SUPABASE_URL
//   SUPABASE_ANON_KEY         - legacy name; falls back to the "default" entry
//                               of SUPABASE_PUBLISHABLE_KEYS
//   SUPABASE_SERVICE_ROLE_KEY - legacy name; falls back to the "default" entry
//                               of SUPABASE_SECRET_KEYS
//
// Deploy (keep the default platform JWT verification):
//   supabase functions deploy delete-account
//
// Request:
//   POST /functions/v1/delete-account
//   Authorization: Bearer <Supabase user access token>
//
// Responses (JSON):
//   200 { "success": true }
//   401 missing, invalid or expired access token
//   405 method not allowed
//   500 server misconfiguration or deletion failure
//
// Important: this deletes the Supabase account and app rows only. It does NOT
// cancel an active Polar subscription, so cancel billing in the Polar customer
// portal first or separately.
// ============================================================================

import { createClient } from "@supabase/supabase-js";

type JsonRecord = Record<string, unknown>;

// Authentication uses the Authorization: Bearer <user access token> header
// (no cookies), so a wildcard origin is safe for the SPA and its preview
// deployments. It can be narrowed to the production origin later.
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

    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      console.error(
        "delete-account is missing required environment configuration",
        {
          hasSupabaseUrl: Boolean(supabaseUrl),
          hasAnonKey: Boolean(anonKey),
          hasServiceRoleKey: Boolean(serviceRoleKey),
        },
      );
      return jsonResponse({ error: "Server misconfigured" }, 500);
    }

    // Validate the caller's JWT with the public (anon/publishable) key.
    const authClient = createClient(supabaseUrl, anonKey, clientOptions);
    const { data: userData, error: userError } = await authClient.auth.getUser(
      accessToken,
    );

    if (userError || !userData.user) {
      console.warn(
        "Rejected delete-account request with an invalid access token",
      );
      return jsonResponse({ error: "Invalid or expired access token" }, 401);
    }

    const userId = userData.user.id;

    // Only now, with a verified user id from the token, use the service-role
    // client (which bypasses RLS) to delete that exact auth user.
    const adminClient = createClient(
      supabaseUrl,
      serviceRoleKey,
      clientOptions,
    );
    const { error: deleteError } = await adminClient.auth.admin.deleteUser(
      userId,
    );

    if (deleteError) {
      console.error("Failed to delete user account", {
        userId,
        code: deleteError.code,
        message: deleteError.message,
      });
      return jsonResponse({ error: "Could not delete account" }, 500);
    }

    console.log("Deleted user account", { userId });
    return jsonResponse({ success: true }, 200);
  } catch (error) {
    console.error("Unexpected error while deleting account", {
      error: error instanceof Error ? error.message : String(error),
    });
    return jsonResponse({ error: "Unexpected server error" }, 500);
  }
});
