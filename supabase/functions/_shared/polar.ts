// ============================================================================
// Shared helpers for the Polar billing Edge Functions
// ============================================================================
// Kept dependency-free so the checkout, webhook and customer-portal functions
// use the same CORS, Supabase key fallback, origin validation and Polar API
// configuration.
// ============================================================================

export type JsonRecord = Record<string, unknown>;

export const POLAR_API_VERSION = "2026-10";
export const PRODUCTION_APP_ORIGIN = "https://productmastery.app";

export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Max-Age": "86400",
};

export const clientOptions = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
} as const;

export function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function jsonResponse(
  body: JsonRecord,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}

export function corsJsonResponse(
  body: JsonRecord,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return jsonResponse(body, status, { ...CORS_HEADERS, ...extraHeaders });
}

// Standard Supabase Edge Function secrets are injected under the legacy names
// SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY. Newer projects also receive
// JSON dictionaries in SUPABASE_PUBLISHABLE_KEYS / SUPABASE_SECRET_KEYS, so
// fall back to their "default" entry when the legacy name is absent.
export function readSupabaseKey(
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

export function getBearerToken(req: Request): string | null {
  const authorization = req.headers.get("authorization") ?? "";
  const bearer = /^Bearer\s+(\S+)$/i.exec(authorization.trim());
  return bearer?.[1] ?? null;
}

export function getPolarApiBase(): string {
  const environment = (Deno.env.get("POLAR_API_ENV") ?? "").trim()
    .toLowerCase();
  if (environment === "sandbox") {
    return "https://sandbox-api.polar.sh/v1";
  }
  return "https://api.polar.sh/v1";
}

export function polarApiHeaders(accessToken: string): Record<string, string> {
  return {
    Authorization: `Bearer ${accessToken}`,
    Accept: "application/json",
    "Content-Type": "application/json",
    "Polar-Version": POLAR_API_VERSION,
  };
}

function isLocalHostname(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname === "::1"
  );
}

/**
 * Only allow the production site and local development origins as checkout /
 * customer-portal return targets. Anything else falls back to production.
 */
export function resolveAppOrigin(candidate: unknown): string {
  const raw = nonEmptyString(candidate);
  if (!raw) return PRODUCTION_APP_ORIGIN;

  try {
    const url = new URL(raw);
    const hostname = url.hostname.toLowerCase();
    if (
      url.protocol === "https:" &&
      (hostname === "productmastery.app" ||
        hostname === "www.productmastery.app")
    ) {
      return url.origin;
    }
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      isLocalHostname(hostname)
    ) {
      return url.origin;
    }
  } catch {
    // Fall through to the production origin.
  }
  return PRODUCTION_APP_ORIGIN;
}

export function resolveRequestOrigin(
  req: Request,
  bodyOrigin: unknown,
): string {
  const fromBody = resolveAppOrigin(bodyOrigin);
  if (fromBody !== PRODUCTION_APP_ORIGIN) return fromBody;
  const fromHeader = resolveAppOrigin(req.headers.get("origin"));
  if (fromHeader !== PRODUCTION_APP_ORIGIN) return fromHeader;
  return PRODUCTION_APP_ORIGIN;
}
