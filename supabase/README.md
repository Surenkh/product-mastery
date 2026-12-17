# Supabase backend scaffolding

This folder contains the database migrations and Supabase Edge Functions for Product Mastery. Billing is handled by **Polar (Polar Software, Inc., polar.sh)** as Merchant of Record.

- `migrations/001_initial_schema.sql` - base tables, RLS, triggers, and grants (originally Paddle-era; kept for history and fresh installs).
- `migrations/002_subscription_management_urls.sql` - legacy management-link cache columns on `subscriptions` (kept unchanged).
- `migrations/003_product_events.sql` - per-user first-party product analytics ledger with append-only RLS.
- `migrations/004_founding_beta_access.sql` - server-side Founding Beta full-access pass trigger and backfill (through 2027-01-15T23:59:59Z).
- `migrations/005_polar_billing.sql` - additive Polar migration: `billing_provider`, `polar_customer_id`, `polar_subscription_id`, `polar_product_id`, `public.billing_webhook_events`, and an updated Founding Beta guard that never overwrites a real Polar or legacy Paddle subscription.
- `analytics_queries.sql` - executive North Star, activation, retention, funnel, and per-user timeline queries.
- `functions/polar-checkout/` - creates a Polar Checkout Session for the signed-in user and returns `{ url }`.
- `functions/polar-webhook/` - verifies Polar Standard Webhooks signatures, records idempotency, and reconciles `public.subscriptions` + `purchase_confirmed`.
- `functions/polar-customer-portal/` - returns a fresh Polar customer portal URL for the signed-in user's `polar_customer_id`.
- `functions/delete-account/` - deletes the signed-in user's own account.
- `functions/_shared/polar.ts` - shared CORS, Supabase key fallback, origin validation and Polar API helpers.

Nothing here is applied automatically. No secrets or real project keys are stored in this folder.

## 1. Run the database migrations

Migrations are run by hand in the Supabase Dashboard SQL Editor (project owner / `postgres`, because 001 and 004 create triggers on `auth.users`):

1. Open the Supabase project referenced by `VITE_SUPABASE_URL`.
2. Go to **SQL Editor -> New query**.
3. On a fresh project, run `001`, `002`, `003`, `004`, then `005` in order.
4. On the existing project (001-004 already applied), run `migrations/005_polar_billing.sql`.
5. Click **Run**.

Quick check after running 005:

```sql
select column_name, data_type, column_default
from information_schema.columns
where table_schema = 'public' and table_name = 'subscriptions'
  and column_name in (
    'billing_provider', 'polar_customer_id',
    'polar_subscription_id', 'polar_product_id'
  )
order by column_name;

select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;
```

What the tables look like:

| Table | Client access (RLS) | Notes |
| --- | --- | --- |
| `public.profiles` | `authenticated`: SELECT and UPDATE own row only | No client INSERT/DELETE policy. Rows are created by the `auth.users` trigger and backfill; deletes come from the auth-user cascade. |
| `public.user_progress` | `authenticated`: SELECT, INSERT, UPDATE own row only | Supports `upsert(..., { onConflict: 'user_id' })`. No client DELETE. |
| `public.subscriptions` | `authenticated`: SELECT own row only | No client write grants or policies. Written by the service-role `polar-webhook` Function using `onConflict: 'user_id'`, and by the Founding Beta trigger/backfill (status `trialing`, `billing_cycle = beta_pass`, no Polar/Paddle ids) for accounts created before 2027-01-15T23:59:59Z. |
| `public.product_events` | `authenticated`: SELECT and INSERT own rows only | Append-only: no client UPDATE/DELETE policies. Event props contain no PII. `first_value_achieved` is unique per user; `purchase`/`purchase_confirmed` are unique per transaction. |
| `public.billing_webhook_events` | None | RLS enabled with zero policies and privileges revoked from `public`, `anon` and `authenticated`; service-role only. Primary key `(provider, event_id)` makes duplicate deliveries idempotent. |
| `public.paddle_webhook_events` | None | Legacy Paddle-era idempotency ledger, left intact and service-role only. |

Migration 005 is additive: existing rows and legacy `paddle_*` columns are preserved. `public.subscriptions.billing_provider` defaults to `'polar'` for paid rows; Founding Beta pass rows keep it `NULL`.

Also included from 001-005: a shared `updated_at` trigger on `profiles`, `user_progress`, and `subscriptions`; a profile-creation trigger and one-time backfill; partial unique indexes on `subscriptions.polar_subscription_id` and the legacy `subscriptions.paddle_subscription_id`; and defense-in-depth `REVOKE`/`GRANT` statements on top of RLS.

### Founding Beta pass

Migration 004 grants a full-access beta pass to accounts created before **2027-01-15T23:59:59Z**. It is stored as a normal server-side `subscriptions` row (`status = 'trialing'`, `billing_cycle = 'beta_pass'`, `current_period_end = 2027-01-15T23:59:59Z`, `billing_provider = null`, no Polar or Paddle ids) and never overwrites a row with a real `polar_subscription_id` or `paddle_subscription_id`. The app's entitlement check treats the row as Pro only while `current_period_end` is in the future; after that the account returns to Free Tier while `user_progress` remains untouched.

To stop granting the pass to new signups early, run:

```sql
drop trigger if exists on_auth_user_created_founding_beta on auth.users;
```

Existing beta passes remain valid through their cutoff; the migration's trigger can be recreated if needed. Migration 005 recreates the trigger function with the strengthened guard.

## 2. Environment variables and secrets

Supabase automatically injects these standard Edge Function variables:

| Variable | Used by | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | all functions | Project API URL. |
| `SUPABASE_ANON_KEY` | `delete-account`, `polar-checkout`, `polar-customer-portal` | Validates the caller's access token via `auth.getUser(token)`. |
| `SUPABASE_SERVICE_ROLE_KEY` | `polar-webhook`, `polar-customer-portal`, `delete-account` | Service-role client for RLS-bypassing reads/writes and `auth.admin.deleteUser()`. |

Newer Supabase projects may expose the newer key dictionaries instead. All functions automatically fall back to the `"default"` entry of `SUPABASE_PUBLISHABLE_KEYS` (for anon) and `SUPABASE_SECRET_KEYS` (for service role) when the legacy variable above is absent.

Set these Polar secrets manually:

| Secret | Value |
| --- | --- |
| `POLAR_ACCESS_TOKEN` | Polar organization access token (server-side secret; must have scopes for checkouts:write, customer_sessions:write and subscriptions:read if you inspect them). Never expose it in a `VITE_*` variable. |
| `POLAR_API_ENV` | `sandbox` to use `https://sandbox-api.polar.sh/v1`; `production` (default when omitted) to use `https://api.polar.sh/v1`. |
| `POLAR_WEBHOOK_SECRET` | Webhook endpoint secret from Polar (`whsec_...`). Used by `polar-webhook` for Standard Webhooks HMAC-SHA256 verification. |
| `POLAR_PRODUCT_MONTHLY_LAUNCH` | Polar product ID for Product Mastery Pro monthly at the Founding Launch price ($8.99/mo). |
| `POLAR_PRODUCT_MONTHLY_LIST` | Polar product ID for Product Mastery Pro monthly list price ($13.99/mo), used after 2027-01-31T23:59:59Z. |
| `POLAR_PRODUCT_YEARLY_LAUNCH` | Polar product ID for Product Mastery Pro yearly at the Founding Launch price ($86.28/yr). |
| `POLAR_PRODUCT_YEARLY_LIST` | Polar product ID for Product Mastery Pro yearly list price ($167.88/yr), used after 2027-01-31T23:59:59Z. |

```sh
supabase secrets set \
  POLAR_ACCESS_TOKEN="<polar-org-access-token>" \
  POLAR_API_ENV="sandbox" \
  POLAR_WEBHOOK_SECRET="whsec_<polar-webhook-secret>" \
  POLAR_PRODUCT_MONTHLY_LAUNCH="<polar-monthly-launch-product-id>" \
  POLAR_PRODUCT_MONTHLY_LIST="<polar-monthly-list-product-id>" \
  POLAR_PRODUCT_YEARLY_LAUNCH="<polar-yearly-launch-product-id>" \
  POLAR_PRODUCT_YEARLY_LIST="<polar-yearly-list-product-id>"
```

Switch `POLAR_API_ENV` to `production` and replace the token, webhook secret and product IDs with the live organization's values before enabling production checkout.

The app's publishable key (`VITE_SUPABASE_PUBLISHABLE_KEY`) and `VITE_BILLING_ENABLED` are public browser configuration and are separate from these server-side secrets. Never put the service-role/secret key, `POLAR_ACCESS_TOKEN`, or `POLAR_WEBHOOK_SECRET` in a `VITE_*` variable, client code, or version control.

## 3. Deploy the Edge Functions

Prerequisites: install the Supabase CLI, then authenticate and link the project.

```sh
supabase login
supabase link --project-ref <project-ref>
```

Deploy the current set:

```sh
supabase functions deploy polar-checkout
supabase functions deploy polar-webhook --no-verify-jwt
supabase functions deploy polar-customer-portal
supabase functions deploy delete-account
```

- `polar-webhook` must skip the platform JWT check because Polar cannot send a Supabase JWT. If the CLI asks for confirmation, confirm the deployment. It authenticates every request with the Polar signature instead.
- `polar-checkout` and `polar-customer-portal` keep the default platform JWT verification enabled and also validate the caller's token inside the function.
- `delete-account` keeps the default platform JWT verification enabled and also validates the token inside the function.

The obsolete Paddle functions are removed from this repo. If they were deployed earlier, remove them from the project:

```sh
supabase functions delete paddle-webhook
supabase functions delete paddle-subscription-links
```

Function URLs:

- Checkout: `https://<project-ref>.supabase.co/functions/v1/polar-checkout`
- Webhook: `https://<project-ref>.supabase.co/functions/v1/polar-webhook`
- Customer portal: `https://<project-ref>.supabase.co/functions/v1/polar-customer-portal`
- Delete account: `https://<project-ref>.supabase.co/functions/v1/delete-account`

## 4. Polar webhook endpoint

In Polar (**Settings -> Webhooks**), create or edit a webhook endpoint:

1. Set the URL to `https://<project-ref>.supabase.co/functions/v1/polar-webhook`.
2. Choose **Format: Raw** and **API Version: 2026-10**.
3. Subscribe at least these events:
   - `subscription.created`
   - `subscription.active`
   - `subscription.updated`
   - `subscription.canceled`
   - `subscription.revoked`
   - `subscription.uncanceled`
4. Copy the endpoint secret (`whsec_...`) into `POLAR_WEBHOOK_SECRET`.

### Checkout and user linking

`polar-checkout` verifies the caller's Supabase JWT and creates the session server-side with:

```json
{
  "products": ["<server-side Polar product id>"],
  "external_customer_id": "<Supabase user UUID>",
  "customer_email": "<user email>",
  "metadata": { "user_id": "<Supabase user UUID>", "billing_cycle": "monthly" },
  "success_url": "https://productmastery.app/?checkout=success&checkout_id={CHECKOUT_ID}"
}
```

For localhost development the `origin` sent by the browser is accepted (`http://localhost:*` / `http://127.0.0.1:*`) and used in `success_url`; production always uses `https://productmastery.app`.

`polar-webhook` resolves `user_id` from `data.external_customer_id`, `data.customer.external_id`, `data.metadata.user_id` (or customer metadata), validates it as a UUID, and upserts `public.subscriptions` on `user_id`. It never links accounts by email. If no valid user id is present, the handler logs a warning and returns `200` so Polar does not retry forever.

### What the webhook stores

- `billing_provider`: `polar`
- `polar_customer_id`: `data.customer_id`
- `polar_subscription_id`: `data.id`
- `polar_product_id`: `data.product_id`
- `status`: lowercased `data.status` (`active`, `trialing`, `canceled`, etc.)
- `price_id`: the first price id in `data.prices`, when present
- `billing_cycle`: derived from `data.recurring_interval`: `month` -> `monthly`, `year` -> `yearly` (day/week -> `daily`/`weekly`)
- `current_period_end`: `data.current_period_end` (for `subscription.revoked` or an immediately ended canceled subscription, `data.ended_at` or the current time so access is revoked immediately)
- `cancel_at_period_end`: `data.cancel_at_period_end`
- `updated_at`: server time of the reconciliation
- For active or trialing subscriptions, a server-side `purchase_confirmed` row is also inserted into `public.product_events` with the Polar subscription id as `transaction_id`, billing cycle, amount, currency, provider and product id. The partial unique index in migration 003 makes repeated activation/update deliveries idempotent per `polar_subscription_id`.

### Signature and response behavior

- Verifies the Standard Webhooks headers `webhook-id`, `webhook-timestamp` and `webhook-signature`: HMAC-SHA256 over `` `${webhook-id}.${webhook-timestamp}.${rawBody}` ``, base64 signatures, constant-time verification via Web Crypto, and a 5-minute timestamp tolerance. `whsec_...` secrets are decoded per Standard Webhooks; the older Polar full-secret HMAC scheme is also accepted as a fallback.
- `403`: missing, malformed, mismatched, or stale signature.
- `400`: invalid JSON, missing event type, or malformed subscription event payload.
- `200`: handled event, duplicate `(provider, event_id)`, ignored event type, missing/invalid user id, or a subscription for a Supabase user that no longer exists (logged).
- `500`: missing environment configuration or a transient database error. The idempotency row is removed before returning `500` so Polar's retry can be processed.

References: [Polar webhook delivery and signatures](https://polar.sh/docs/integrate/webhooks/delivery), [Polar webhook events](https://polar.sh/docs/integrate/webhooks/events), [Polar Checkout Sessions](https://polar.sh/docs/features/checkout/session), and [Polar customer sessions](https://polar.sh/docs/features/customer-portal/navigate-customers).

## 5. Customer portal

The Account page calls `polar-customer-portal` when an active Polar subscriber clicks **Manage Subscription**:

```http
POST /functions/v1/polar-customer-portal
Authorization: Bearer <supabase-user-access-token>
Content-Type: application/json

{ "origin": "https://productmastery.app" }
```

The function validates the token with an anon/publishable client using `auth.getUser(token)`, loads `polar_customer_id` from the caller's `public.subscriptions` row with the service-role client, then calls Polar's `POST /v1/customer-sessions/` with `customer_id` and `return_url` (`<origin>/#account`). It returns `{ customer_portal_url }` for the browser to open; the one-hour portal URL/token is never stored or logged. Polar's portal handles cancellation, payment-method updates and invoice downloads. Founding Beta users (`beta_pass` with no `polar_subscription_id`) do not get portal links.

## 6. Delete account

The app calls this function with the signed-in user's access token (for example, `supabase.functions.invoke('delete-account', { method: 'POST' })`):

```http
POST /functions/v1/delete-account
Authorization: Bearer <supabase-user-access-token>
```

The function validates the token with an anon/publishable client using `auth.getUser(token)`, then uses a service-role admin client to call `auth.admin.deleteUser(userId)`. The user id comes only from the validated token; any request body is ignored. Deleting the auth user cascades to `profiles`, `user_progress`, `subscriptions`, and `product_events`. CORS preflight (`OPTIONS`) is handled, with `Access-Control-Allow-Origin: *` because authentication uses a bearer token rather than cookies.

**Caveat:** this deletes the Supabase account and app rows only. It does **not** cancel an active Polar subscription. Cancel billing in the Polar customer portal first or separately, otherwise the customer may continue to be charged.

## Notes and caveats

- The six subscription lifecycle events listed in the webhook section are reconciled. Other verified Polar events are recorded in `billing_webhook_events` for idempotency, ignored, and acknowledged with `200`.
- Webhook state is applied in arrival order. Polar normally delivers in order, but events can arrive out of order; the payload's `status` and timestamps are what get stored.
- If user-linking metadata is edited or removed on a Polar subscription so no valid user id remains, later events are acknowledged with `200` and logged, and the stored row is not updated.
- The browser's billing CTAs are controlled by `VITE_BILLING_ENABLED=true`. Keep it unset or `false` in production until Polar approves the organization; test with Polar Sandbox locally.
