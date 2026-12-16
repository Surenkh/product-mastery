# Supabase backend scaffolding

This folder adds the database schema and three Supabase Edge Functions for Product Mastery:

- `migrations/001_initial_schema.sql` - tables, RLS, triggers, and grants.
- `migrations/002_subscription_management_urls.sql` - adds Paddle management-link cache columns to `subscriptions`.
- `migrations/003_product_events.sql` - per-user first-party product analytics ledger with append-only RLS.
- `migrations/004_founding_beta_access.sql` - server-side Founding Beta full-access pass trigger and backfill (through 2027-01-15T23:59:59Z).
- `analytics_queries.sql` - executive North Star, activation, retention, funnel, and per-user timeline queries.
- `functions/paddle-webhook/` - verifies Paddle Billing webhooks and reconciles `public.subscriptions`.
- `functions/paddle-subscription-links/` - returns fresh Paddle management URLs for the signed-in user.
- `functions/delete-account/` - deletes the signed-in user's own account.

Nothing here is applied automatically. No secrets or real project keys are stored in this folder.

## 1. Run the database migration

The migration is intended to be run by hand in the Supabase Dashboard:

1. Open the Supabase project referenced by `VITE_SUPABASE_URL`.
2. Go to **SQL Editor -> New query**.
3. Paste the full contents of `migrations/001_initial_schema.sql` and click **Run**.
4. Run `migrations/002_subscription_management_urls.sql` in the SQL Editor as well.
5. Run `migrations/003_product_events.sql` in the SQL Editor as well.
6. Run `migrations/004_founding_beta_access.sql` in the SQL Editor as well.
7. Run them as the project owner / `postgres` (the SQL Editor default), because 001 and 004 create triggers on `auth.users`.

No direct database connection is made by this repository. The script is written to be safe to re-run for the same schema, but it is meant as a one-time initial migration. It also backfills `public.profiles` for auth users that already exist.

Quick check after running:

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;
```

What it creates:

| Table | Client access (RLS) | Notes |
| --- | --- | --- |
| `public.profiles` | `authenticated`: SELECT and UPDATE own row only | No client INSERT/DELETE policy. Rows are created by the `auth.users` trigger and backfill; deletes come from the auth-user cascade. |
| `public.user_progress` | `authenticated`: SELECT, INSERT, UPDATE own row only | Supports `upsert(..., { onConflict: 'user_id' })`. No client DELETE. |
| `public.subscriptions` | `authenticated`: SELECT own row only | No client write grants or policies. Written by the service-role webhook using `onConflict: 'user_id'`, and by the Founding Beta trigger/backfill (status `trialing`, `billing_cycle = beta_pass`, no Paddle IDs) for accounts created before 2027-01-15T23:59:59Z. |
| `public.product_events` | `authenticated`: SELECT and INSERT own rows only | Append-only: no client UPDATE/DELETE policies. Event props contain no PII. `first_value_achieved` is unique per user; `purchase`/`purchase_confirmed` are unique per transaction. |
| `public.paddle_webhook_events` | None | RLS enabled with zero policies and privileges revoked from `anon` / `authenticated`; service-role only. |

Also included: a shared `updated_at` trigger on `profiles`, `user_progress`, and `subscriptions`; a profile-creation trigger and one-time backfill; a partial unique index on `subscriptions.paddle_subscription_id`; and defense-in-depth `REVOKE`/`GRANT` statements on top of RLS.

### Founding Beta pass

Migration 004 grants a full-access beta pass to accounts created before **2027-01-15T23:59:59Z**. It is stored as a normal server-side `subscriptions` row (`status = 'trialing'`, `billing_cycle = 'beta_pass'`, `current_period_end = 2027-01-15T23:59:59Z`, `paddle_customer_id = null`, `paddle_subscription_id = null`) and never overwrites a row with a real Paddle subscription id. The app's entitlement check treats the row as Pro only while `current_period_end` is in the future; after that the account returns to Free Tier while `user_progress` remains untouched.

To stop granting the pass to new signups early, run:

```sql
drop trigger if exists on_auth_user_created_founding_beta on auth.users;
```

Existing beta passes remain valid through their cutoff; the migration's trigger can be recreated if needed.

## 2. Environment variables and secrets

Supabase automatically injects these standard Edge Function variables:

| Variable | Used by | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | all functions | Project API URL. |
| `SUPABASE_ANON_KEY` | `delete-account`, `paddle-subscription-links` | Validates the caller's access token via `auth.getUser(token)`. |
| `SUPABASE_SERVICE_ROLE_KEY` | all functions | Service-role client for RLS-bypassing reads/writes and `auth.admin.deleteUser()`. |

Newer Supabase projects may expose the newer key dictionaries instead. All three functions automatically fall back to the `"default"` entry of `SUPABASE_PUBLISHABLE_KEYS` (for anon) and `SUPABASE_SECRET_KEYS` (for service role) when the legacy variable above is absent.

Set this secret manually:

| Secret | Value |
| --- | --- |
| `PADDLE_WEBHOOK_SECRET` | The endpoint secret key of the Paddle notification destination (not a Paddle API key and not the client-side token). |
| `PADDLE_API_KEY` | Paddle Billing API key used by `paddle-subscription-links` to fetch fresh subscription management URLs. |
| `PADDLE_API_ENV` (optional) | `sandbox` or `production`; inferred from the API key prefix when omitted. |

```sh
supabase secrets set PADDLE_WEBHOOK_SECRET="<paddle-endpoint-secret-key>"
supabase secrets set PADDLE_API_KEY="<paddle-billing-api-key>"
supabase secrets set PADDLE_API_ENV="sandbox"   # or production
```

The app's publishable key (`VITE_SUPABASE_PUBLISHABLE_KEY`) is a public browser key and is separate from these server-side secrets. Never put the service-role/secret key or `PADDLE_WEBHOOK_SECRET` in a `VITE_*` variable, client code, or version control.

## 3. Deploy the Edge Functions

Prerequisites: install the Supabase CLI, then authenticate and link the project.

```sh
supabase login
supabase link --project-ref <project-ref>
```

Deploy:

```sh
supabase functions deploy paddle-webhook --no-verify-jwt
supabase functions deploy paddle-subscription-links
supabase functions deploy delete-account
```

- `paddle-webhook` must skip the platform JWT check because Paddle cannot send a Supabase JWT. If the CLI version asks for confirmation, confirm the deployment (or manage `verify_jwt` through `supabase/config.toml`). It authenticates every request with the Paddle signature instead.
- `paddle-subscription-links` keeps the default platform JWT verification enabled and also validates the caller's token. It uses `PADDLE_API_KEY` to fetch temporary Paddle management URLs.
- `delete-account` keeps the default platform JWT verification enabled and also validates the token inside the function.

Function URLs:

- Paddle webhook: `https://<project-ref>.supabase.co/functions/v1/paddle-webhook`
- Subscription links: `https://<project-ref>.supabase.co/functions/v1/paddle-subscription-links`
- Delete account: `https://<project-ref>.supabase.co/functions/v1/delete-account`

**Paddle management URLs:** Paddle currently omits `management_urls` from subscription webhook payloads and treats its management links as temporary. The webhook still defensively stores these fields if a payload includes them, but the Account page calls `paddle-subscription-links` to fetch fresh links with `PADDLE_API_KEY` whenever it opens for a Pro user.

## 4. Paddle notification destination

In Paddle, create or edit a **URL notification destination** for Billing webhooks:

1. Set the destination URL to `https://<project-ref>.supabase.co/functions/v1/paddle-webhook`.
2. Subscribe at least these events:
   - `subscription.activated`
   - `subscription.trialing`
   - `subscription.updated`
   - `subscription.canceled`
   - `subscription.past_due`
   - `subscription.paused`
   - `subscription.resumed`
3. Copy the destination's secret key into `PADDLE_WEBHOOK_SECRET`.

### User linking: `custom_data.user_id`

When opening Paddle Checkout, the app must pass the signed-in Supabase user's UUID in custom data:

```ts
Paddle.Checkout.open({
  // ...items, etc.
  customData: { user_id: user.id },
});
```

Paddle copies checkout custom data onto the created transaction and subscription, and includes `custom_data` on subscription entities in webhooks. The handler reads `data.custom_data.user_id`, checks that it is a UUID, and upserts `public.subscriptions` on `user_id`. It never links accounts by email. If `user_id` is missing, the handler logs a clear warning and returns `200` so Paddle does not retry forever.

### What the webhook stores

- `paddle_customer_id`: `data.customer_id`
- `paddle_subscription_id`: `data.id`
- `status`: `data.status` (with a lifecycle-event fallback if absent)
- `price_id`: the first item's `price.id`
- `billing_cycle`: derived from `data.billing_cycle.interval` and normalized to the app's vocabulary: `month` -> `monthly`, `year` -> `yearly` (day/week -> `daily`/`weekly`)
- `current_period_end`: `data.current_billing_period.ends_at` (null in Paddle payloads for paused/canceled subscriptions)
- `cancel_at_period_end`: true when `data.scheduled_change.action === "cancel"`
- `updated_at`: server time of the reconciliation
- For active or trialing subscriptions, a server-side `purchase_confirmed` row is also inserted into `public.product_events` with the Paddle subscription id as `transaction_id`, billing cycle, amount, and currency. The partial unique index in migration 003 makes repeated activation/update deliveries idempotent.

### Signature and response behavior

- Verifies the `Paddle-Signature: ts=<unix seconds>;h1=<hex>` header using HMAC-SHA256 over `` `${ts}:${rawBody}` `` with `PADDLE_WEBHOOK_SECRET`, constant-time verification via Web Crypto, and a 5-minute timestamp tolerance. Multiple `h1` values are accepted.
- `401`: missing, malformed, mismatched, or stale signature.
- `400`: invalid JSON, missing event envelope, or malformed subscription event payload.
- `200`: handled event, duplicate `event_id`, ignored event type, missing/invalid `custom_data.user_id`, or a subscription for a Supabase user that no longer exists (logged).
- `500`: missing environment configuration or a transient database error. The idempotency row is removed before returning `500` so Paddle's retry can be processed.

References: [Paddle signature verification](https://developer.paddle.com/webhooks/about/signature-verification) and [Paddle custom data](https://developer.paddle.com/build/transactions/custom-data).

## 5. Delete account

The app calls this function with the signed-in user's access token (for example, `supabase.functions.invoke('delete-account', { method: 'POST' })`):

```http
POST /functions/v1/delete-account
Authorization: Bearer <supabase-user-access-token>
```

The function validates the token with an anon/publishable client using `auth.getUser(token)`, then uses a service-role admin client to call `auth.admin.deleteUser(userId)`. The user id comes only from the validated token; any request body is ignored. Deleting the auth user cascades to `profiles`, `user_progress`, `subscriptions`, and `product_events`. CORS preflight (`OPTIONS`) is handled, with `Access-Control-Allow-Origin: *` because authentication uses a bearer token rather than cookies.

**Caveat:** this deletes the Supabase account and app rows only. It does **not** cancel an active Paddle subscription. Cancel billing in Paddle first or separately, otherwise the customer may continue to be charged.

## Notes and caveats

- The seven subscription lifecycle events listed in the webhook section are reconciled, including `subscription.trialing`. Other verified Paddle events (including `subscription.created`) are recorded for idempotency, ignored, and acknowledged with `200`.
- Webhook state is applied in arrival order. Paddle normally delivers in order, but an out-of-order event could temporarily move a row back to an older state until the newer event arrives.
- If custom data is edited or removed on a subscription in Paddle so `user_id` disappears, later events for it are acknowledged with `200` and logged, and the stored row is not updated.
