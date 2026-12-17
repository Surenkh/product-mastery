# Product Mastery — Launch Roadmap v5.5 (Polar Billing Swap)

**Status:** Owner decisions applied; execution plan for a January 2027 launch and the 31 January campaign  
**Date:** 17 December 2026
**Repository:** `Surenkh/product-mastery` (`main`)
**Related documents:** [README.md](README.md), [ARCHITECTURE.md](ARCHITECTURE.md), [CURRICULUM_PROPOSAL.md](CURRICULUM_PROPOSAL.md), [DESIGN.md](DESIGN.md)

**Implementation snapshot (17 Dec 2026, v5.5):** Paddle rejected our Armenia KYC application, so the Merchant of Record moved to **Polar (Polar Software, Inc., polar.sh)**. Legal pages now live in [`public/`](public/terms.html) and are built into the app at `/terms.html`, `/privacy.html`, `/refund.html`, and `/contact.html`; they name Polar as Merchant of Record and list `support@polar.sh` alongside `support@productmastery.app`, while keeping the operator details (`Suren Khachatryan, Individual / Sole Trader, Yerevan, Republic of Armenia`), the 14-day first-purchase refund policy, and the $8.99/month / $86.28/year Founding Launch pricing through 31 Jan 2027 unchanged. Migration [`005_polar_billing.sql`](supabase/migrations/005_polar_billing.sql) additively adds `billing_provider`, `polar_customer_id`, `polar_subscription_id`, `polar_product_id`, the service-role-only `billing_webhook_events` idempotency ledger, and a strengthened Founding Beta guard that never overwrites a Polar or legacy Paddle subscription. Three Edge Functions implement server-side Polar checkout (`polar-checkout`), signature-verified idempotent webhook reconciliation (`polar-webhook --no-verify-jwt`), and one-click customer portal sessions (`polar-customer-portal`). The obsolete Paddle JS helper/scripts, `@paddle/paddle-js` dependency, and Paddle Edge Functions were removed. Frontend checkout CTAs are gated behind `VITE_BILLING_ENABLED=true` (hidden until Polar approves; testable locally with Polar Sandbox). Returning from checkout (`?checkout=success`) shows “Confirming your Pro access…” until `public.subscriptions` reflects a real `polar_subscription_id` with `active` status, then fires the deduped `purchase` event and unlocks immediately. Active Polar subscribers see billing cycle, renewal date and **Manage Subscription**; Founding Beta users (`beta_pass` with no `polar_subscription_id`) keep the Founding Beta badge with no portal links. Supabase Auth, Progress Sync, Founding Beta, SEO/GEO, GA4 and first-party product analytics remain intact. Remaining owner actions: run migration 005, set the Polar secrets/product IDs, deploy the three Polar functions + `delete-account` (and delete the obsolete Paddle functions), test in Polar Sandbox, then enable `VITE_BILLING_ENABLED` after approval.

---

## 0. Owner Decisions Applied in v5

On 14 December 2026 the owner confirmed the following and asked for suggestions where the Product Lead disagrees:

- **Campaign deadline:** **31 January 2027** (assumed 23:59:59 UTC unless the owner sets another timezone).
- **Price presentation:** **$8.99/month displayed against $13.99/month**; yearly **$86.28/year ($7.19/month)** — an extra 20% off the real $8.99 monthly price — displayed against the $13.99 annual list price ($167.88/year). The Product Lead risk note remains in Section 5.
- **Pro includes all three paths:** Product Course, Product Quiz Arena, and AI Knowledge Hub.
- **Free:** Product Course block 1 (Pillar 1), AI Course 01, and 10 fixed repeatable Arena drills.
- **ICP:** Product Managers who want to improve their skills or refresh their knowledge, with AI as the high-priority learning area.
- **Product Course sequencing:** the earlier owner requirement that paid Product Course lessons unlock one by one remains in effect unless the owner changes it. Section 4.3 recommends a Skip/Test Out mitigation.

### What was accepted from V2

- Cloudflare Pages Free instead of GitHub Pages.
- Domain + legal pages + a real working product for Polar review, not a waitlist or “coming soon” site.
- Polar (Polar Software, Inc., polar.sh) as primary payment provider; Creem backup; never start on Lemon Squeezy. Paddle was rejected on Armenia KYC.
- Polar legal requirements: Terms with seller legal name/brand and Merchant of Record notice (`support@polar.sh` for order/billing support); public Terms, Privacy, Refund, Pricing, Contact; prices match catalog.
- Branded outbound email (Cloudflare routing alone is receive-only).
- Polar payout fee awareness and annual-plan efficiency.
- ICP, onboarding, acquisition channels, and numeric validation gates before Pillars 4–7.
- P0/P1 UX split.
- Post-checkout entitlement confirmation state; Supabase 7-day pause mitigation.
- Cleaner visitor/free/pro rules.
- Campaign deadline moved from 31 December 2026 to **31 January 2027** (owner adopted this after v4).

### What was rejected or overridden by the owner

- **Founding Member pricing without crossed-out $8.99** — owner chose the discount presentation; the Product Lead risk is documented but the implementation follows the owner.
- **Guided Mastery as the default** — owner has not withdrawn the sequential Product Course rule. A Skip/Test Out option is recommended to reduce the V2 rage-churn risk without removing the sequence.
- **Job-seeker/aspiring PM ICP** — owner defined the ICP as practicing PMs improving or refreshing skills with AI as high priority.

### Critical corrections retained from v3

- **Polar review needs a live, working product.** A prelaunch, waitlist-only, or placeholder site creates rejection risk. Remove mock auth and simulated paid-plan logic from the app, then submit the real app.
- Keep v1's engineering detail (schema, RLS, webhook handling, env vars, tests) alongside V2's product discipline.
- Polar is our selected Merchant of Record after Paddle rejected our Armenia KYC application; keep production checkout gated (`VITE_BILLING_ENABLED` unset/false) until Polar approves our organization, and confirm payout details/fees in the Polar dashboard.
- Validation gates need minimum sample sizes and exact definitions.

### What v1 got wrong

1. Put Cloudflare/domain in Phase 4 while asking provider verification to start earlier — a circular dependency.
2. Did not define an ICP, onboarding, acquisition channels, or numeric go/no-go gates.
3. Treated the launch price as compatible with Google Ads without testing unit economics.
4. Suggested hard sequential locks for paying adults without a skip/test-out or guided alternative.
5. Bundled UX animation polish into launch blockers.

### What v4 got wrong (corrected in v5)

1. Built a 17-day December sprint around a 31 December owner deadline; on 14 December the owner moved the campaign deadline to 31 January 2027, giving a proper January launch window.
2. Did not include a concrete willingness-to-pay test or progression plan for pricing; v5 adds a price-ladder test and economics table.
3. Kept the crossed-out price risk note but no plan for making the list price real; v5.1 ties the next campaign steps to the $13.99 standard price.

---

## 1. Launch Objective

Move from a polished front-end prototype to a live, legally compliant paid product on `productmastery.app` that:

- captures real accounts and syncs progress across devices;
- enforces Free and Pro limits server-side;
- charges through Polar with a clean checkout, webhook, cancellation, and refund lifecycle;
- measures the activation and conversion funnel with GA4;
- validates demand before investing in Product Course Pillars 4–7;
- launches in the first full week of January 2027 and runs the launch campaign through 31 January 2027.

**Explicit non-goals for this launch:** Rust backend, admin dashboard, customer chat, retention automation, corporate mailbox, Pillars 4–7, FSRS/adaptive quizzing, premium content DRM.

---

## 2. Product Position, ICP, and Acquisition

### 2.1 Proposed ICP

**Owner-confirmed ICP:** Product Managers who want to improve their skills or refresh their knowledge, with AI as the high-priority learning area.

**Primary launch wedge:** practicing Product Managers who want to sharpen their product craft and build practical AI product skills. The AI Knowledge Hub (30 courses) is the most complete and differentiated asset, so the launch message should lead with AI-for-Product-Managers, supported by the Quiz Arena and Product Course.

**Recommended current message:**

> “30 visual AI-for-Product courses, 131 product-judgment drills, and a book-grounded Product Course — with Pillars 4–7 included as they release.”

This is stronger and more honest than leading with “25 lessons” or a generic PM course. The owner's ICP wording is fixed; the channel message and landing-page hierarchy should be tested weekly.

### 2.2 First 500 users: organic, not Google Ads

At $8.99/month, Merchant of Record fees materially reduce monthly net revenue; confirm Polar's current fee schedule before modeling paid acquisition. That price is much healthier than a very low price, but Google Ads for PM/AI-course keywords would still likely have a CAC that exceeds early LTV. Therefore:

- **Do not run Google Ads at launch.** The owner's instinct to spend on ads is understandable, but the unit economics must be proven first.
- Initial channels:
  1. Founder-led LinkedIn posts: build-in-public, PM/AI teardown posts, and links to a free 10-drill challenge.
  2. Product Hunt / Indie Hackers / relevant PM communities and Slack/Discord groups — follow each community's self-promotion rules.
  3. A free Arena drill challenge page to collect emails and drive free signups.
  4. SEO landing page basics now; path-based lesson SEO is deferred.
- Track campaign source with UTM parameters and store first-touch source on the user profile.
- **Paid ads only after organic validation** and only with a hard monthly cap, a clear CAC target, and annual-plan payback math. Example: $1 CPC × 10% signup × 3% conversion → ~$333 per payer; even at 5% conversion, ~$200 per payer. Do not spend ad budget against $8.99/month revenue without proving LTV:CAC ≥ 3:1 and payback ≤ 3 months.

### 2.3 First-five-minutes onboarding

After signup, show a single-step goal selector:

- “Learn PM foundations” → Product Pillar 1 (recommended next lesson).
- “Master AI product skills” → AI Course 01.
- “Practice product judgment” → Free Arena pack.

Then land the user directly in that first experience, with a visible path to a first quick win (one Quick Check, one drill, or one AI visual). Record the selected goal in GA4 and in the user profile. Keep the onboarding source-of-truth simple so it can be iterated after launch.

---

## 3. Validation Gates (Go / No-Go Before Pillars 4–7)

Measure for **30 days after public launch**. Exclude founder/test accounts and refunded/chargeback subscriptions.

### 3.1 Gates

| Gate | Target | Definition |
|---|---:|---|
| Activation | ≥ 35% | New verified free accounts that complete at least one Practice Quiz question or one Arena drill within 24 hours. Minimum 150 new accounts before judging. |
| Day-7 return | ≥ 20% | Activated users who return on Day 7 or later within the first 30 days, among users observed for at least 7 days. |
| Willingness to pay | ≥ 3% conversion OR ≥ 15 net paying subscribers | Conversion = paying Pro accounts ÷ eligible free accounts aged 7+ days. Both rates and minimum sample (300 eligible accounts) are required for the percentage gate; otherwise use the 15-payer threshold. |
| Financial hygiene | Refund rate < 10% | Refunds and chargebacks divided by paid transactions. |
| Unit economics | CAC/LTV | No paid ads unless organic conversion is validated and LTV:CAC ≥ 3:1 with payback ≤ 3 months. |

### 3.2 Interpretation

- **Activation fails:** fix onboarding, first-run content, and CTA clarity before increasing traffic.
- **Activation passes, Day-7 return fails:** improve practice loops, email/return triggers, and course sequencing.
- **Retention passes, conversion fails:** revisit paywall value, pricing display, and Pro feature framing before adding content.
- **All gates pass:** author Pillars 4–7 and scale acquisition.
- Do not start Pillars 4–7 merely because the roadmap is finished.

### 3.3 Key funnel metrics

- landing page → signup start → signup complete → email verified;
- onboarding goal selected → first action selected → first action completed;
- free gate view → checkout start → purchase;
- monthly vs annual mix;
- lessons/drills completed per active user;
- Day 1 / Day 7 / Day 30 return;
- cancellation and refund reasons.

---

## 4. Launch Model and Access Rules

### 4.1 Access matrix (owner decisions applied)

| Content | Visitor (not signed in) | Free account | Pro paid |
|---|---|---|---|
| Product Course | Lesson 1.1 preview (recommended; see note) | Full Pillar 1: lessons 1.1–1.3 + Pillar 1 capstone | All live Product Course lessons: Pillars 1–3 now; Pillars 4–7 included as released; lessons unlock sequentially |
| AI Knowledge Hub | Sign-up modal | Course 01 | All 30 courses immediately |
| Product Quiz Arena | Sign-up modal | 10 fixed, repeatable drills (same set every time) | All 131 drills immediately |
| XP, ranks, streaks, achievements | Not saved | Saved and synced | Saved and synced |

**Owner-confirmed:** Free = Pillar 1 + AI Course 01 + 10 fixed Arena drills; Pro = all three paths.

**Still recommended, not explicitly confirmed by the owner:** visitors get only Lesson 1.1 as a preview; AI Course 01 and the 10 free drills require a free account. This increases registration capture and avoids maintaining separate visitor AI/quiz entitlements. If the owner prefers visitors to also receive AI Course 01 and 5 drills without signup, that is a small config change.

### 4.2 Free Arena drills

- One config constant `FREE_ARENA_DRILL_IDS` containing the 10 fixed drill IDs.
- Same 10 drills repeat indefinitely for free users.
- Choose 10 drills that span live pillars and give useful product-judgment value.
- Keep all other Arena drills Pro-only on the server.

### 4.3 Progression: sequential Product Course with a recommended Test Out

**Owner decisions:**

- Pro includes all three paths: Product Course, Quiz Arena, and AI Knowledge Hub.
- AI Knowledge Hub and Quiz Arena are fully open immediately for Pro.
- Product Course lessons unlock one by one (original owner requirement). Finish a lesson by passing its Practice Quiz at 80%; that unlocks the next lesson.

**Recommendation (Product Lead): add a Skip / Test Out option** to the sequential Product Course so an experienced PM can prove mastery of a lesson (for example, a challenge quiz or one-off placement pass) and unlock the next lesson without being trapped. This preserves the sequential learning path the owner wants while addressing V2's adult-learner rage-churn concern. V2's full Guided Mastery model is not adopted unless the owner chooses it.

**Edge case to resolve:** Because Free includes all of Pillar 1, a paid user who must finish 1.1 to open 1.2 would be more restricted than a free user. Recommended resolution:

- keep Pillar 1 fully open for Free;
- apply paid sequential unlocking from Pillar 2 onward (2.1 after Pillar 1 is completed; 2.2 after 2.1; etc.);
- or, if paid users must also be gated inside Pillar 1, reduce the free tier to Lesson 1.1 only.

The recommended option is the first one. This needs owner confirmation.

### 4.4 What “finish a lesson” means

Pass the Practice Quiz at 80% (the app's existing `passingPercentage = 80`). This is what awards “Mastered,” XP, and recommended-next progress. Quick Checks and playbook actions contribute to XP but are not required to unlock the next lesson.

---

## 5. Pricing, Financial Model, and Campaign

### 5.1 Owner-confirmed pricing

| Item | Amount | Display / behavior |
|---|---:|---|
| Monthly list price | $13.99/month | Crossed out beside the paid price |
| Monthly charged price | $8.99/month | “Save 36%” |
| Yearly list price | $167.88/year ($13.99/month) | Crossed out beside the yearly price |
| Yearly charged price | $86.28/year ($7.19/month) | Extra 20% off the real $8.99 monthly price; “Save 49%” |
| Merchant of Record fee | Confirm Polar's current schedule | Model both monthly and annual fees before paid acquisition |
| Payout fees | Confirm Polar's current payout schedule | Check thresholds and currency conversion for the Armenian bank |

### 5.2 Discount display implementation

- Create four Polar products: monthly list $13.99, monthly launch $8.99, yearly list $167.88, yearly launch $86.28. Their product IDs are server-side Supabase secrets (`POLAR_PRODUCT_MONTHLY_LAUNCH`, `POLAR_PRODUCT_MONTHLY_LIST`, `POLAR_PRODUCT_YEARLY_LAUNCH`, `POLAR_PRODUCT_YEARLY_LIST`), never browser config.
- The landing, pricing, auth, account, paywall, and email copy must show the list price as crossed out and the actual charge as the main price. Checkout uses the launch product ID while the campaign is active (through 2027-01-31T23:59:59Z for both monthly and yearly) and the list product ID after the cutoff. The free Founding Beta pass ends separately on 2027-01-15T23:59:59Z.
- The campaign configuration stores list price, charged price, billing label, and end timestamp. The crossed-out price is UI copy; the actual payment is always the Polar product selected server-side.
- No `localStorage` timer. The countdown comes from the configured end timestamp.
- After expiry, the site switches to the next configured campaign or to standard $13.99 / $167.88 pricing. Existing subscribers keep the price they purchased.

### 5.3 Product Lead risk note (owner decision accepted; not blocking build)

The owner has chosen the always-discounted UXcel-style presentation with a **$13.99 list price and $8.99 charged price**. The Product Lead recommendation is to make the $13.99 price real and defensible:

- **Legal/reference-price risk:** displaying a crossed-out $13.99 on day one when it has never been available can be treated as misleading in some jurisdictions. Polar reviews the storefront before approval.
- **Mitigation:** make $13.99 a genuine purchasable standard price after the launch validation period; publish clear offer terms; ensure the countdown is genuine; avoid resetting it per visitor; consider legal review for target markets.
- **Alternative if risk needs to be removed later:** call it “Launch price $8.99 vs standard $13.99 when the full curriculum launches.” The pricing UI should be configurable so the owner can switch framing without a rewrite.

This is a documented product recommendation, not a change to the owner's instruction.

### 5.4 Campaign deadline

- **Owner-confirmed (changed from 31 December):** **31 January 2027**. For implementation, use **31 January 2027, 23:59:59 UTC** unless the owner specifies another timezone.
- This resolves the main V2 deadline criticism: provider review, holidays, and launch can fit inside January, and January is a strong EdTech/career acquisition month.
- Target public launch in the **first full week of January 2027** so the campaign runs for several weeks. If Polar approval takes longer, launch as soon as approved; finish the campaign on 31 January.
- The deadline must be a fixed configured timestamp; do not reset it in localStorage.
- After the deadline, switch to the next configured campaign or standard price. Do not show an expired countdown.
- Existing subscribers keep the price they purchased.
- **Delivery risk:** 31 January is attainable, but Polar organization review/KYC and DNS propagation remain external dependencies. The Paddle Armenia KYC rejection already consumed time; keep checkout hidden until Polar approves and track the go/no-go checkpoints in Section 10.

### 5.5 Refund and cancellation terms

- Include a clear refund policy of at least 14 days (the first-purchase 14-day policy is live); ensure consumers can cancel/renew through Polar's customer portal and can contact `support@polar.sh` for order/billing support.
- Disclose auto-renewal, cancellation timing, billing cycle, taxes, and how to contact support.
- Refund handling first version: manual through the Polar dashboard, documented in the Refund Policy.

### 5.6 Price recommendation and willingness-to-pay test

**Owner-confirmed starting price: $8.99/month and $86.28/year ($7.19/month), with $13.99/month and $167.88/year shown as the crossed-out list price.**

Why $8.99 is a sound starting price:

- At $8.99/month, Polar's Merchant of Record fee still leaves room to learn whether paid acquisition can ever work and makes the annual plan genuinely valuable; recompute net revenue with Polar's live fee schedule before ads.
- It is still well below Uxcel's example (monthly $24, annual $9.38/month), so Product Mastery stays affordable.
- Annual billing should be the default selection (as in the Uxcel modal): it improves cash flow, reduces per-transaction fee drag, and locks in commitment.
- It is a launch/validation price, not a permanent ceiling; the product is still in beta, but the price should not be so low that it signals low value.

Why $13.99 still matters:

- If $13.99 is shown as the regular price, it should eventually become a real price (at least for new customers after validation); perpetual fake reference pricing is a compliance and trust risk.
- Testing higher prices later is how the owner learns willingness to pay rather than assuming it.

#### Suggested price ladder

| Window | New-customer monthly | New-customer yearly (20% off) | List price shown | Purpose |
|---|---:|---:|---:|---|
| Launch through 31 Jan 2027 | $8.99 | $86.28 ($7.19/mo) | $13.99/mo | First paying customers, checkout validation, testimonials |
| Next test (after Jan 31, until enough signal) | $9.99 | $95.88 ($7.99/mo) | $13.99/mo | Modest increase; measure conversion/refund/revenue per visitor |
| Next test (after enough signal) | $11.99 | $115.08 ($9.59/mo) | $13.99/mo | Continue finding the willingness-to-pay ceiling |
| Standard-price test (when ready) | $13.99 | $134.28 ($11.19/mo) | $13.99/mo | Make the list price real; compare against discounted cohorts |

- Existing subscribers keep their purchase price; apply higher prices only to new checkouts.
- Each test period needs enough traffic to be meaningful. With fewer than ~100–150 qualified visitors per price, treat results as directional and use longer blocks or interview non-buyers and churned users.
- Primary metrics: **revenue per 100 qualified visitors**, monthly/yearly mix, checkout completion, refund rate, 30-day retention, and which path (AI Hub, Arena, Product Course) drives payments. Do not judge by conversion rate alone.
- If a higher price causes a sharp conversion drop, settle at the highest price that still grows revenue per visitor and keeps refunds low. A common outcome is to keep $13.99 standard and run rotating campaigns below it.
- The long-term standard price can be raised later once the curriculum and outcomes justify it; do not promise a permanent lifetime price unless intended.

#### Economics at each proposed price (excluding tax/VAT/FX and payout fees)

The Paddle-era fee illustrations are superseded by Polar's Merchant of Record schedule. Before paid acquisition, model net revenue at each proposed price with the live Polar fee schedule (monthly and annual), including tax handling and payout/FX costs, and confirm annual-plan efficiency.

**Pricing display:** the owner's instruction is to show the **$13.99 list price crossed out against $8.99**. The product should also have a genuine $13.99 price in the catalog (even if later tests first charge $9.99/$11.99) so the crossed-out reference becomes defensible rather than remaining permanently fictional.

---

## 6. Architecture and Implementation Design

### 6.1 Stack

| Layer | Choice | Cost at launch |
|---|---|---|
| Front end | React 19 + TypeScript + Vite on Cloudflare Pages Free | $0 |
| Repository / CI | GitHub + GitHub Actions | $0 |
| Auth + database + functions | Supabase Free | $0; Pro $25/month when needed |
| Transactional email | Resend Free custom SMTP | $0 (3,000 emails/month, 100/day) |
| Payments | Polar (Merchant of Record) | Confirm Polar's current MoR fee schedule |
| Analytics | GA4 | $0 |
| Domain | Existing `productmastery.app` | already owned |

GitHub Pages must be disabled/removed for the commercial product. Cloudflare Pages Free: 500 builds/month, 1 concurrent build, 100 custom domains, 20,000 files, 25 MiB per file. Domain apex on Cloudflare Pages requires the domain to be a Cloudflare zone and the registrar nameservers to point to Cloudflare.

### 6.2 Live product for Polar review (critical v5.2 correction)

The current repository previously contained:

- a localStorage authentication system;
- a mock Google account chooser;
- local plan changes that grant Pro without payment;
- simulated payment records and a fake countdown.

Those paths have been removed from the active UI; Supabase email/password auth is now the sign-in source. The submission surface is the real app.

The live app for review must include:

- landing page with accurate product description and counts;
- real free sign-up and working free-tier access (Pillar 1, AI Course 01, 10 fixed Arena drills);
- pricing and Terms, Privacy, Refund, and Contact pages on `productmastery.app`;
- public contact details reachable from the homepage;
- no waitlist-only or “coming soon” pages.

The remaining launch-critical work is to finish real auth, enforce the free tier, deploy the app, and submit that live app to Polar. Polar product IDs/API tokens stay server-side; production checkout stays hidden behind `VITE_BILLING_ENABLED` until Polar approves the organization.

### 6.3 Domain, DNS, and email

- Registrar step: change nameservers for `productmastery.app` to Cloudflare (required for apex custom domain on Cloudflare Pages).
- Cloudflare Pages: connect GitHub repo, build command `npm run build`, output `dist`, environment variables for Supabase/Polar billing flag/GA4.
- Add `www.productmastery.app` and redirect to apex.
- Cloudflare Email Routing: forward `support@productmastery.app` to the owner's inbox (receive only).
- Outbound support: configure Resend SMTP and/or a branded sending identity (e.g., Gmail “Send mail as” via SMTP) so replies are sent from `support@productmastery.app`, not a personal Gmail. Alternatively use a proper mailbox provider later.
- Add SPF/DKIM/DMARC records on the domain for deliverability.
- Verify DNS and HTTPS before submitting Polar organization review.

### 6.4 Supabase Auth and progress

- Email/password with Supabase Auth. Supabase email confirmation must be temporarily disabled for the Polar review (or custom SMTP configured) so reviewers can create an account; verification and password reset must be completed before public launch.
- Google OAuth is configured in Google Cloud + Supabase Auth and shown by default; the mock chooser is removed.
- Session persistence and refresh; sign out.
- Account deletion and data export.
- Cross-device progress sync is implemented against `user_progress` with debounced upserts, page-hide flush, a visible retry banner, and local storage retained only as an offline cache. The migration and RLS must be applied in Supabase before it goes live.
- Monotonic guest merge on first sign-in: merge best quiz scores, passed flags, checked items, opened examples, and XP without double-awarding.
- Local storage may remain as an offline cache, never as the source of truth.
- Configure custom SMTP with Resend before testing registration. Supabase's default SMTP is limited to ~2 messages/hour.

### 6.5 Database draft

```sql
-- Profiles: identity mirrored from auth.users
profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  avatar_url text,
  onboarding_goal text,
  acquisition_source text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Existing CourseProgressState serialized for minimal front-end change
user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  version bigint not null default 1,
  updated_at timestamptz default now()
);

-- Server-managed subscriptions: read-only to users via RLS
subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  billing_provider text default 'polar',       -- NULL for Founding Beta beta_pass rows
  polar_customer_id text,
  polar_subscription_id text unique,
  polar_product_id text,
  paddle_customer_id text,                     -- legacy rows, preserved
  paddle_subscription_id text,                 -- legacy rows, preserved
  price_id text,
  billing_cycle text,                          -- monthly, yearly, or beta_pass
  status text,
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  updated_at timestamptz default now()
);

-- Billing webhook idempotency log (service_role only)
billing_webhook_events (
  provider text not null default 'polar',
  event_id text not null,
  event_type text not null,
  payload jsonb,
  processed_at timestamptz default now(),
  primary key (provider, event_id)
);
```

- RLS: users can select/update their own profile and progress; users can select but not update/insert/delete their subscription row. Webhook/Edge Function uses service role.
- Only the server computes entitlement: `pro` if subscription status is `active` or `trialing`, or `canceled`/updated with `current_period_end` in the future; otherwise `free`. Define a short grace period for `past_due` (recommended: 3 days) and document it.
- One email can have only one active Pro subscription. Block duplicate checkout when an active subscription exists.
- Keep `user_progress` simple for MVP; do not store plan or entitlement inside it.

### 6.6 Polar integration

- Polar Billing (Polar Software, Inc. as Merchant of Record) via REST API at `https://api.polar.sh/v1` (production) or `https://sandbox-api.polar.sh/v1` (sandbox via `POLAR_API_ENV` and `POLAR_ACCESS_TOKEN`).
- Checkout: `polar-checkout` Supabase Edge Function verifies the signed-in user's Supabase JWT, accepts `{ billingCycle: 'monthly' | 'yearly' }`, maps it to server-side product IDs (`POLAR_PRODUCT_MONTHLY_LAUNCH` / `POLAR_PRODUCT_YEARLY_LAUNCH`, with `POLAR_PRODUCT_MONTHLY_LIST` and `POLAR_PRODUCT_YEARLY_LIST` after 2027-01-31), and calls `POST /v1/checkouts/` with `external_customer_id: user.id`, `customer_email: user.email`, `metadata: { user_id, billing_cycle }`, and `success_url: 'https://productmastery.app/?checkout=success&checkout_id={CHECKOUT_ID}'` (localhost origin allowed for local testing). It returns `{ url }`; the browser never sees product IDs or the access token.
- Browser gate: Pro purchase CTAs are shown only when `VITE_BILLING_ENABLED=true`. Keep it unset/false in production until Polar approves the organization; use Polar Sandbox locally.
- Webhook endpoint: `polar-webhook` Edge Function deployed with `--no-verify-jwt`. It verifies Polar's Standard Webhooks HMAC-SHA256 signature (`webhook-id`, `webhook-timestamp`, `webhook-signature` against `POLAR_WEBHOOK_SECRET`), records the event ID in `public.billing_webhook_events` for idempotency, and handles `subscription.created`, `subscription.active`, `subscription.updated`, `subscription.canceled`, `subscription.revoked`, and `subscription.uncanceled`.
- Link user via `external_customer_id` / `customer.external_id` or `metadata.user_id` from the webhook; validate as UUID; never link accounts by email alone.
- Webhook reconciliation upserts `public.subscriptions` (`status` active/trialing/canceled, `current_period_end`, `cancel_at_period_end`, `polar_customer_id`, `polar_subscription_id`, `polar_product_id`, `billing_cycle`) and writes `purchase_confirmed` to `public.product_events` once per `polar_subscription_id`.
- Post-checkout race: returning via `?checkout=success` shows “Confirming your Pro access…” and polls `public.subscriptions` until a real `polar_subscription_id` with `active` status appears, then fires the deduped `purchase` event (keyed by `polar_subscription_id`) and unlocks Pro immediately; timeout offers retry/contact fallback.
- Active Polar subscribers see billing cycle, renewal date, and **Manage Subscription** calling `polar-customer-portal` (`POST /v1/customer-sessions/`, returns `{ customer_portal_url }` for cancellation, card updates and invoices). Founding Beta users (`beta_pass` with no `polar_subscription_id`) keep the Founding Beta badge and no portal links.
- Required secrets: `POLAR_ACCESS_TOKEN`, `POLAR_API_ENV`, `POLAR_WEBHOOK_SECRET`, and the four `POLAR_PRODUCT_*` IDs (server-side only). Browser env: `VITE_BILLING_ENABLED`.
- Build and test entirely in Polar Sandbox first. Live products, token, webhook endpoint/secret, and product IDs must be recreated in the live organization.
- Products: monthly list $13.99, monthly launch $8.99, yearly list $167.88, yearly launch $86.28. Product selection is server-side; list products are the fallback after the launch cutoffs.

### 6.7 Content protection

- v1 accepts client-side gating because paid content is in static JS chunks. This is acceptable for validation but not a security guarantee.
- Revisit at ≥ 50 paying users: serve premium payloads via authenticated Supabase Edge Function or private storage after entitlement verification.

### 6.8 Analytics and observability

- GA4 property + Measurement ID; consent handling before loading analytics where required.
- Send SPA page views on route changes.
- Events: `sign_up`, `login`, `onboarding_goal_selected`, `lesson_start`, `quiz_attempt`, `quiz_pass`, `ai_course_start`, `ai_course_complete`, `arena_session_complete`, `mastery_achieved`, `first_value_achieved`, `paywall_view`, `begin_checkout`, `purchase`, `purchase_confirmed`, `manage_subscription_click`.
- First-party, RLS-protected product analytics ledger in `public.product_events` (migration `003_product_events.sql`) with GA4 `user_id` set to the opaque Supabase UUID only after analytics consent; executive KPI queries live in `supabase/analytics_queries.sql`.
- Add Sentry or equivalent free error monitoring; at minimum log client and Edge Function errors.
- Add a daily Supabase health check or upgrade plan before public paid traffic to avoid the 7-day Free pause.

---

## 7. Polar Onboarding and Compliance Checklist

### 7.1 Before submitting Domain Review

- [ ] Domain `productmastery.app` is live over HTTPS on Cloudflare Pages (working app with real auth and legal pages).
- [ ] Pricing page shows accurate prices and product scope.
- [ ] Public Terms of Service, Privacy Policy, Refund Policy, and Contact/Support pages linked in navigation/footer.
- [ ] Terms include the seller's **legal name** (or sole-proprietor brand/legal name) and business details.
- [ ] Terms include the Polar Merchant of Record notice (live wording):
  > “Our order process is conducted by our online reseller Polar Software, Inc. (Polar, polar.sh). Polar is the Merchant of Record for all our orders. Polar provides all customer service inquiries and handles returns. For order or billing support, contact Polar at support@polar.sh.”
- [ ] Contact email reachable from homepage.
- [ ] No mock Google login, no simulated payments, no fake countdown.
- [ ] Product description clearly states what is included and what is coming (Pillars 4–7).
- [ ] Refund policy (14-day first-purchase refund is live; keep operator details and `support@polar.sh` / `support@productmastery.app` support paths).
- [ ] Clear subscription renewal, cancellation, and tax disclosure.
- [ ] Legal pages are not behind login.

### 7.2 Polar organization setup

- [ ] Create/confirm Polar organization (Polar Software, Inc. as Merchant of Record); Paddle is no longer used after its Armenia KYC rejection.
- [ ] Complete Polar organization review/verification (legal name, address, ID, proof of address as requested).
- [ ] Connect bank/payout account; confirm payout threshold, currency and fees in Polar.
- [ ] Create Sandbox products/prices for monthly/yearly launch and list, and test checkout/webhooks with `POLAR_API_ENV=sandbox`.
- [ ] Recreate products/prices/token/webhook endpoint in the live organization after approval.
- [ ] Create webhook endpoint (Raw, API version 2026-10) for `subscription.created`, `subscription.active`, `subscription.updated`, `subscription.canceled`, `subscription.revoked`, `subscription.uncanceled`; store `POLAR_WEBHOOK_SECRET`.
- [ ] Set `POLAR_ACCESS_TOKEN`, `POLAR_API_ENV`, and the four `POLAR_PRODUCT_*` secrets; deploy `polar-checkout`, `polar-webhook --no-verify-jwt`, `polar-customer-portal`, `delete-account`; remove obsolete Paddle functions.
- [ ] Keep `VITE_BILLING_ENABLED` unset/false until Polar approves; then enable it and run one real live test transaction and a refund test.

**Information needed from the owner:** legal entity type and exact legal name, business address, support email, and (if applicable) registration/tax details. These go in the legal pages and Polar verification. Never paste private API keys or card data into chat.

---

## 8. Domain, SEO, and Hosting Details

- Cloudflare Pages handles static delivery, TLS, custom domains, redirects, and headers (via `_headers`/`_redirects`).
- SEO basics are supported, but hosting alone does not produce rankings. Add canonical tags, OG image, `og:url`, `robots.txt`, `sitemap.xml`, accurate JSON-LD, Google Search Console verification, and GA4/Search Console linking.
- The `index.html` structured data was refreshed in v5.4 to the live counts (10 live lessons, 59 worked examples, 30 AI courses, 131 Arena drills), with canonical, OG/Twitter tags, `robots.txt`, sitemap, and a branded 1200×630 OG image.
- Hash routing limits indexing of individual lessons. Path-based routes + prerendering is a post-validation SEO project if organic search becomes a primary channel.
- Initial growth relies on organic social/community and paid conversion; SEO is a longer-term compounding channel.
- Disable the GitHub Pages workflow after Cloudflare Pages is live. Keep GitHub for code, pull requests, and CI.

---

## 9. UX Priorities

### 9.1 P0 — launch blockers (do before taking payments)

1. Remove mock Google authentication and localStorage password accounts.
2. Remove simulated subscription/payment logic and fake countdown reset.
3. Fix all stale claims/counts (live lessons, drills, examples, achievements, “sync automatically”).
4. Fix the notification timer dependency bug so toasts dismiss predictably.
5. Add chunk-load Error Boundary + retry for lazy lesson/capstone/AI imports.
6. Surface progress-sync failures instead of silently swallowing storage errors.
7. Guest/visitor progress merge on signup/login; prevent silent loss if signing into an existing account.
8. Add first-run onboarding goal selector and route users to a first quick win.
9. Align Arena stored progress with its session rules.

### 9.2 P1 — post-launch polish (after first 50 real users)

1. Sunday-to-Saturday current-week strip (both topbar and Account) with DST-safe date handling.
2. XP HUD burst replay, toast choreography, and achievement stacking.
3. Welcome-back/streak-at-risk animations and midnight rollover refinement.
4. Richer mobile/polish passes and onboarding refinement.

**Why this split:** the owner specifically wanted the UX fixes, and they will still be delivered. Making HUD animation polish block Polar revenue is not a good trade. P0 items affect trust, data loss, or payments.

### 9.3 Product UX recommendation

- Keep the owner-required sequential Product Course, but add a Skip / Test Out option to reduce friction for experienced PMs.
- Make “Mastered” status and 80% quiz pass meaningful, and show a “Recommended Next” action after each lesson or quiz.
- Analyze onboarding goal selection and first-action completion in GA4; do not add more onboarding steps until data shows it helps.

---

## 10. Execution Order — Milestone 1: Polar-Ready Launch Surface

**Milestone 1 scope:** real working app on `productmastery.app` (not a prelaunch/waitlist site), real Supabase email/password sign-up, free-tier enforcement, legal pages, final pricing, GA4 base, and Polar organization review submitted. Polar checkout and server-side entitlements follow while review runs.

Current date: Thursday 17 December 2026. Paddle rejected our Armenia KYC application; Polar is now the Merchant of Record. Target public paid launch: **first full week of January 2027 (Jan 5–8 target)**, with the campaign ending **31 January 2027, 23:59:59 UTC**. Dates are targets; Polar review and DNS propagation are external. Keep checkout CTAs hidden until Polar approves.

### Dec 14–15 (Mon–Tue) — unblock everything

- Legal entity is not registered yet; legal pages use **Suren Khachatryan, Individual / Sole Trader, Yerevan, Republic of Armenia**, with contact `support@productmastery.app` and Polar order/billing support `support@polar.sh`. Confirm this exact legal name/address for Polar verification; register an IE later and update the pages.
- Supabase project URL and publishable key received (`gdgxhievebeatzplwpnm`); GA4 ID received (`G-SRJ6PRJ5EE`). **Do not paste secret/service-role keys in chat.**
- Create/confirm Cloudflare, Polar, and Resend accounts. Current registrar nameservers are Spaceship (`launch1.spaceship.net`, `launch2.spaceship.net`); change to Cloudflare nameservers once the Cloudflare zone exists.
- Change `productmastery.app` nameservers at the registrar to Cloudflare (or start the DNS change).
- Begin Polar organization setup/review; collect product/price details.
- Confirm the remaining open product decisions: paid sequence start point, Skip/Test Out, and visitor preview.

### Dec 15–17 (Tue–Thu) — critical path: live app + Polar submission

- Deploy the **real app** to Cloudflare Pages: landing, working free sign-up, Pillar 1 + AI Course 01 + 10 Arena drills, pricing, Terms, Privacy, Refund, Contact.
- Include the seller legal name/brand and the Polar Merchant of Record notice in Terms (with `support@polar.sh`).
- Use `support@productmastery.app` (Cloudflare Email Routing is active).
- Add GA4 base tag + consent, Search Console, canonical/OG/sitemap basics.
- Submit Polar organization review, identity verification, and bank/payout setup.
- **Do not submit a prelaunch, waitlist-only, or mock-auth build.**

### Dec 16–23 (parallel) — auth, onboarding, progress sync

1. Supabase project, schema, RLS; Resend custom SMTP with SPF/DKIM/DMARC. (Resend SMTP is connected and password-recovery delivery was verified; migration 002 and Edge Function deployment are being applied.)
2. Supabase Auth: email/password signup + verification, password reset, sign out, deletion, export. (Signup/signin, dedicated forgot-password request, PKCE/implicit reset-password recovery, account deletion, and JSON export are implemented.)
3. Remove localStorage auth and mock Google chooser — completed in code; real Google OAuth is configured and shown by default.
4. Cloud progress sync and guest progress merge. (Implemented in code; migration still needs to be run.)
5. One-step onboarding goal selector and first-action routing. (Implemented; goal is stored in `profiles.onboarding_goal`.)
6. Remove legacy multi-plan logic and rename the paid plan to Pro.

### Dec 18–30 — entitlements, access rules, P0, Polar sandbox

1. Free/Pro entitlements from the server; free = Pillar 1 + AI 01 + 10 fixed drills; Pro = all three paths.
2. Product Course sequential unlocks (plus Skip/Test Out if approved); AI and Arena immediately open for Pro.
3. Remove the GitHub Pages workflow; production deployment through Cloudflare.
4. P0 UX fixes from Section 9 (mock removal, stale copy, notification timer, chunk-load error boundary, sync error, Arena progress alignment).
5. Polar Sandbox: products/prices, server-side `polar-checkout` Checkout Session, `polar-webhook --no-verify-jwt` with Standard Webhooks signature verification/idempotency, post-checkout confirmation state, `polar-customer-portal` Manage Subscription flow.
6. Campaign config with real end timestamp `2027-01-31T23:59:59Z`; launch/list Polar product IDs in Supabase secrets; `VITE_BILLING_ENABLED=true` only for Sandbox/local or after approval.

### Dec 31–Jan 4 — holiday buffer, QA, closed beta, production switch

- If Polar approves: switch live, recreate products/webhooks/token, run a real test purchase and refund, enable `VITE_BILLING_ENABLED` and public paid traffic.
- If pending: escalate to Polar support; use Creem only if it can be ready faster.
- End-to-end tests in sandbox: signup, verify, reset, guest merge, free gates, Pro gates, monthly/yearly checkout, webhook delay, cancellation, deletion.
- Verify GA4 events in DebugView.
- Invite 20–30 beta users; fix only P0 issues.
- Mandatory bugs: no mock auth, no local Pro grant, no data loss, checkout works, webhook updates entitlements, no stale pricing.
- Finalize support inbox monitoring and legal pages.

### Jan 5–8 — public launch target

- Open public signups and the Pro checkout; launch announce posts and organic channel activity.
- Launch campaign with countdown to 31 January 2027, 23:59:59 UTC and $8.99/$86.28 pricing for the launch cohort.
- Monitor daily: signups, email verification failures, checkout conversion, webhook status, refunds, support.

### Jan 9–31 — validate and iterate pricing

- Track activation, Day-7 return, conversion, refunds, and path value.
- If initial validation cohort reaches enough payers, run the next price test from Section 5.6 (new customers only; grandfather existing).
- Campaign ends 31 January 2027, 23:59:59 UTC. Do not reset the timer silently.

### Go/No-Go checkpoints

| Checkpoint | Requirement | If missed |
|---|---|---|
| Dec 17 | Working app live + Polar organization review submitted | At risk; submit next working day; finish Polar checkout while review runs |
| Dec 23 | Auth + entitlements happy path working | Cut non-essential scope (Google OAuth, extra GA4 events); do not cut P0/trust fixes |
| Dec 30 | Polar sandbox checkout/webhook end-to-end passing | Escalate; do not launch live checkout without test pass |
| Jan 4 | Polar live approval or clear path | Launch later in January when approved; keep campaign deadline unless owner changes it |
| Jan 8 | Public launch target | Launch ASAP after; if launch occurs after Jan 20, owner decides whether to keep or replace the Jan 31 campaign |

### Minimum paid-launch scope if the schedule slips

Must ship:

- Cloudflare Pages + legal pages + Polar approval;
- email/password auth with verification, reset, sign out, deletion;
- server-side Free/Pro entitlements;
- free/pro access rules + one Pro plan;
- checkout, webhook, entitlement sync, customer portal;
- P0 trust fixes; GA4 page views + signup + checkout events.

Can slip to v1.1 only with owner approval:

- Google OAuth (email/password first);
- advanced GA4 events/UTM source capture;
- guest merge edge cases beyond new-signup merge;
- onboarding goal selector if it threatens the payment path (but it is strongly recommended for activation).

**Critical path:** legal pages + domain → Polar organization review → Polar approval → live payments. No engineering work can shorten Polar's external review; submit immediately. The 31 January deadline provides buffer, but do not use it as an excuse to delay submission.

---

## 11. QA / Test Plan

- Unit tests: entitlement mapping, progress merge, XP dedupe, version/default seed determinism, 80% mastery rules, guest merge.
- Integration: Polar Standard Webhooks signature verification, `billing_webhook_events` idempotency, out-of-order events, subscription status transitions (`created`/`active`/`updated`/`canceled`/`revoked`/`uncanceled`).
- E2E (Playwright or equivalent):
  - visitor → Lesson 1.1 → signup → email verification → Pillar 1 access;
  - AI Course 01 access for free; AI 02 gated for free; all open for Pro;
  - Arena 10 fixed for free; full set for Pro;
  - Google OAuth signup/login;
  - monthly and yearly checkout in Polar Sandbox;
  - webhook delay shows confirmation state, then Pro unlocks;
  - cancel → access retained until period end → downgrade;
  - account deletion and export;
  - offline/slow network/Chunk-load failure handling.
- CI: typecheck, build, tests, content audits. Fix `scripts/audit_ai_hub.py`, which currently checks an old folder rather than this repo.
- Manual mobile checks (360–390px) and reduced-motion checks.

---

## 12. Content Roadmap After Validation

Current Product Course: 10/25 lessons, 3/7 capstones; Pillars 4–7 are locked and have no content. Do not author them until validation gates pass.

When gates pass:

1. Pillar 4: 4.1–4.4 + capstone + 3 visuals/lesson + 6 Practical Examples/lesson + Quick Checks + 11–12 quiz questions + Arena drills.
2. Pillar 5, then Pillar 6, then Pillar 7.
3. Update counts, structured data, pricing value, achievements, and marketing after each pillar.
4. Source books are available in the old local project folder (`e:\Antigravity Projects\Product Management Course`: `Books` and `.book-cache`), but must stay out of the public repository. Run citation verification before publishing each lesson.
5. Fix stale README/PRODUCT docs and update audit file lists.

If validation fails, iterate on positioning/onboarding/paywall before writing more content.

---

## 13. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Polar verification/review delays | Live app + legal pages on Day 1; submit early; build in parallel; backup Creem |
| Polar website rejection due to mock/demo content | Never expose mock auth/simulated payments on review domain |
| Polar legal requirements | Legal name in Terms, Polar MoR notice with `support@polar.sh`, Privacy/Refund/Pricing/Contact, accurate pricing; complete KYC after the Paddle rejection |
| Currency/payout fees erode revenue | Annual plan, payout threshold, fee-aware pricing; confirm $15 SWIFT fee |
| Supabase Free pauses | Daily health check; upgrade to Pro before public paid traffic/first paying cohort |
| Webhook race | Confirmation state + polling/Realtime + manual retry |
| Free tier bypass | Server-derived entitlement and DB RLS; client gating is UX only |
| Full content piracy | Accept for validation; upgrade content delivery at ≥50 paying users |
| Low conversion / expensive ads | Organic-only until gates; no Google Ads at launch |
| Seasonal/holiday delays | Polar submitted Dec 17, sandbox/QA during the holidays, Jan 5–8 public launch target, Jan 31 campaign end |
| Owner deadline vs external approval | Start Polar verification immediately; daily follow-up; if approval slips past Jan 4, launch as soon as approved and review campaign window with owner |
| Crossed-out reference price compliance | Make $13.99 a real standard price after validation, clear offer terms, genuine countdown, legal review as advised; switchable campaign framing |
| Two harnesses drift | Keep this ROADMAP.md as source of truth and update it before each task |

---

## 14. What I Need From You

### Already confirmed by the owner (14 December 2026)

- Campaign deadline: **31 January 2027** (changed from 31 December 2026).
- Price presentation: $8.99/month against $13.99/month; $86.28/year ($7.19/month) against the $13.99 annual list ($167.88/year).
- Pro includes all three paths: Product Course, Quiz Arena, AI Knowledge Hub.
- Free includes Product Course block 1 (Pillar 1), AI Course 01, and 10 fixed repeatable Arena drills.
- ICP: practicing Product Managers improving or refreshing their skills, with AI as the high-priority learning area.

### Remaining decisions / confirmations

1. **Sequential Product Course + free Pillar 1:** confirm paid sequential gating begins at Pillar 2 (free Pillar 1 stays fully open) — recommended — or reduce free to Lesson 1.1 so 1.1→1.2 gating applies consistently.
2. **Skip / Test Out option:** approve adding a mastery-based skip to the sequential Pro Product Course (recommended to reduce adult-learner friction).
3. **Visitor preview:** confirm visitors get only Lesson 1.1 preview and must create a free account for AI Course 01 and the 10 fixed drills. (Current code: guests get Lesson 1.1, AI Course 01, and 5 starter Arena drills; free accounts get Pillar 1, AI Course 01, and 10 fixed drills.)
4. **Fallback if Polar approval slips past Jan 4:** launch later in January as soon as approved, or run a free-account beta first; owner decides if the campaign window needs a new end date.
5. **Validation gates:** approve the targets and minimum sample sizes in Section 3.
6. **Price ladder:** approve the post-launch $9.99 → $11.99 → $13.99 new-customer tests in Section 5.6 (existing subscribers grandfathered).

### Accounts and information needed

- Confirm the legal name used in the pages (`Suren Khachatryan, Individual / Sole Trader`) and business address for Polar identity verification. No legal entity currently exists; register the IE later and replace legal pages then.
- Domain registrar/DNS access or change nameservers from Spaceship (`launch1.spaceship.net`, `launch2.spaceship.net`) to Cloudflare, required for apex custom domain on Cloudflare Pages.
- Cloudflare account/Pages access.
- GitHub push access to the repository.
- Supabase project URL and publishable key — **received**; service-role keys and other secrets configured inside Supabase, not pasted in chat.
- Supabase Auth configuration: disable “Confirm email” temporarily for Polar review OR configure custom SMTP and Site URL.
- Polar organization approval; `POLAR_ACCESS_TOKEN`, `POLAR_WEBHOOK_SECRET`, `POLAR_API_ENV`, sandbox/live product IDs; replace Paddle secrets.
- GA4 Measurement ID — **received: `G-SRJ6PRJ5EE`**.
- Google OAuth client ID/secret — configured in Google Cloud Console + Supabase Auth.
- Resend/SMTP credentials — configured; recovery email delivery verified.
- Support email: `support@productmastery.app` routing is active; outbound branded sending identity still to configure.

**Never paste private API keys, service-role keys, passwords, or card data into chat.**

---

## 15. Definition of Done — First Paid Launch

- Real working app is live on `productmastery.app` over HTTPS with legal pages, accurate pricing, and a functioning free sign-up.
- Polar organization verification approved; live products, prices, webhook, customer portal work; Paddle functions removed.
- Real email/password auth with verification and reset; Google OAuth if in launch scope; no mock auth.
- Progress sync and guest merge work across devices.
- Server-side Free/Pro entitlements; Free is Pillar 1 + AI Course 01 + 10 fixed repeatable Arena drills; Pro includes all three paths with Product Course sequential unlocking and Skip/Test Out if approved.
- Countdown is driven by the owner's 31 January 2027 deadline, not localStorage, and the post-deadline behavior is defined.
- Pro monthly and yearly checkout work; cancellation/refund path works.
- P0 UX fixes and onboarding are live.
- GA4 events + consent live; UTM and first-touch source trackable.
- No stale claims, fake timers, or simulated payment copy.
- Tests, build, typecheck, and audits pass in CI.
- Support email is monitored; legal pages include seller identity and Polar MoR notice with `support@polar.sh`.

---

## 16. Later Backlog (Not Launch Blockers)

- Pillars 4–7 (after validation gates)
- Sunday-week strip, XP animation polish, welcome-back animations (P1)
- Admin dashboard, customer chat, corporate mailbox, retention email
- Proper CRM/lifecycle email
- FSRS/adaptive quiz engine
- Path-based prerendered SEO pages
- Server-side premium content delivery
- Paid-ad acquisition experiments (only after organic validation)
- Rust backend (only if scale/architecture justifies it)

---

## 17. References

- [GitHub Pages limits and commercial-use restriction](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Polar API reference](https://polar.sh/docs/api-reference)
- [Polar Checkout Sessions](https://polar.sh/docs/features/checkout/session)
- [Polar webhook delivery and signatures](https://polar.sh/docs/integrate/webhooks/delivery)
- [Polar webhook events](https://polar.sh/docs/integrate/webhooks/events)
- [Polar customer portal](https://polar.sh/docs/features/customer-portal/navigate-customers)
- [Polar Sandbox](https://polar.sh/docs/integrate/sandbox)
- [Polar pricing](https://polar.sh/resources/pricing)
- [Lemon Squeezy wind-down notice](https://docs.lemonsqueezy.com/migration/faq)
- [Creem pricing](https://www.creem.io/pricing)
- [Creem supported countries](https://docs.creem.io/merchant-of-record/supported-countries)
- [GitHub Pages custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Supabase pricing](https://supabase.com/pricing)
- [Supabase custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
- [Resend pricing](https://resend.com/pricing)
