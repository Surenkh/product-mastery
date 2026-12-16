<div align="center">
  <img src="docs/banner.jpg" alt="Product Mastery — Big Fat Product Notes Banner" width="100%" />

  <br />

  <p>
    <a href="https://productmastery.app/">
      <img src="https://img.shields.io/badge/Production-productmastery.app-15803d?style=for-the-badge" alt="Product Mastery production site" />
    </a>
    <img src="https://img.shields.io/badge/Version-v1.0.0-6d28d9?style=for-the-badge" alt="Version v1.0.0" />
    <img src="https://img.shields.io/badge/React-19-2563eb?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-0284c7?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Vite-6-b45309?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  </p>

  <h3>
    <a href="https://productmastery.app/">Product Mastery &rarr; productmastery.app</a>
  </h3>
</div>

---

## Overview

**Product Mastery** (*Big Fat Product Notes*) is an interactive, visual-first learning platform for Product Managers and Product Builders. Designed around a crisp tactile notebook aesthetic (with both **Light Notebook** and **Dark Night Desk** themes), it unifies three equal-weight learning paths under one shared XP, Product Rank, Daily Streak, and Achievements engine:

1. **Path 1 — Product Course (7 Pillars · 25 Book-Cited Lessons · 10 Live Today across Pillars 1–3):** Deep, structured lessons grounded in canonical product books (*Inspired*, *The Lean Product Playbook*, *The Four Steps to the Epiphany*, *Empower*, *Maslow*, *The Principles of Scientific Management*, *The Design of Everyday Things*, *Don't Make Me Think*, *Hooked*, and *Hacking Growth*), complete with 30 interactive SVG visuals, Practical Examples, Quick Checks, and 3 Pillar Capstones.
2. **Path 2 — AI Knowledge Hub (5 Tracks · 30 Visual AI Courses · 150 Mastery Questions):** Visual courses progressing from Machine Learning fundamentals, Neurons, and RAG to MCP, Agent Skills, Multi-Agent Teams, and Enterprise AI Infrastructure. AI Course 01 is free; Courses 02–30 are included with Product Mastery Pro.
3. **Path 3 — Product Quiz Arena (131 Live Drills in Fast 10-Question Shuffled Sets):** Scenario-based product judgment drills combining 30 standalone scenarios and 101 verified Main Course & Capstone drills across Pillars 1–3, dealt in randomly shuffled 10-question sets (~5 min) with hand-drawn clues, keyboard shortcuts (`1–4`, `Enter`), pillar pack filters, and instant book-cited explanations.

---

## Key Capabilities

- **Equal-Weight 3-Path Workspace:** Direct switching between **Product Course**, **AI Knowledge Hub**, and **Product Quiz Arena** via a binder-tab sidebar and responsive mobile navigation bar.
- **Product Analytics:** Consent-gated GA4 value events plus a first-party, RLS-protected `product_events` ledger keyed to the opaque Supabase user id. Tracks activation, mastery, retention, paywall, checkout, and server-confirmed purchase outcomes without PII.
- **Founding Beta Access:** Accounts created before 15 Jan 2027 receive a server-granted full Pro pass through the cutoff, with a dismissible in-app banner, a permanent Account plan badge, and automatic return to Free Tier afterward while all progress and mastery stamps stay saved.
- **Unified Gamification Engine:**
  - **XP & Product Ranks:** Earn XP from reading lessons, inspecting Practical Examples, studying AI diagrams, passing Quick Checks, clearing 5-question AI Mastery Gates, and solving Arena drills.
  - **Daily Streaks & Auto-Shields:** Tracks current and longest streaks with **2 automatic monthly Auto-Shields** (no manual activation required).
  - **19 Hand-Inked Achievement Badges:** Unlockable milestones across Product Craft, AI Systems, Quiz Arena, and Daily Consistency.
- **Interactive Notebook Visuals:** 6 reusable interactive diagram engines (Nested Hierarchy, Comparison Matrix, Flow Pipeline, Quadrant Grid, Hub-and-Spoke, Layered Stack) with dynamic color-matched inspector panels and `<dialog>` fullscreen zoom.
- **Code-Split Performance:** Track-by-track lazy loading (`track1`–`track5`), per-topic lesson bundles, lightweight answer-key manifests (`arenaManifest.ts`, `capstoneManifest.ts`), and automated quality audits (`scripts/audit_main_course.py`, `scripts/audit_quiz_arena.py`, `scripts/audit_ai_hub.py`).
- **SEO & Accessibility:** `WebSite`, `EducationalOrganization`, `Course`, and `FAQPage` JSON-LD, canonical/OG/Twitter metadata, a transparent compass favicon suite plus web manifest, semantic landmarks, keyboard navigation, and full Light/Dark theme support.

---

## Architecture

```mermaid
flowchart LR
  User["Learner Browser"] --> Router["Hash Router (#home / #overview / #ai / #arena / #account)"]
  Router --> Path1["Path 1: Product Course\n(Lazy Topic Chunks + Capstones)"]
  Router --> Path2["Path 2: AI Knowledge Hub\n(5 Lazy Track Bundles · 30 Courses)"]
  Router --> Path3["Path 3: Product Quiz Arena\n(131 Drills · 10-Q Shuffled Sets)"]
  Path1 & Path2 & Path3 --> Engine["Unified Gamification Engine\n(XP · Ranks · Streaks · 2 Auto-Shields · 19 Badges)"]
  Engine --> Store["Scoped Local Progress Cache\n(Guest + Supabase Account Sessions)"]
```

### Tech Stack
- **Frontend:** React 19, TypeScript 5.7, Vite 6
- **Styling:** Custom *Big Fat Product Notebook* CSS token system (`src/styles/tokens.css`, `src/styles/notebook.css`, `src/styles/ai-hub.css`) with zero external UI frameworks
- **Icons & Graphics:** `lucide-react` + custom hand-inked SVG illustrations and interactive diagrams
- **Auth:** Supabase Auth (email/password + Google OAuth). Production deployment is Cloudflare Pages.
- **CI/CD:** GitHub Actions runs typecheck and production build (`.github/workflows/ci.yml`).

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:5173)
#    The Supabase publishable project config has a safe fallback; override it
#    with VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local if needed.
npm run dev

# 3. Run TypeScript check & production build
npm run typecheck
npm run build

# 4. Run the password-recovery detection test
npm run test:recovery

# 5. Run content & design-token integrity audits (Python 3)
python scripts/audit_main_course.py
python scripts/audit_quiz_arena.py
python scripts/audit_ai_hub.py
```

---

## Deployment

Production runs on **Cloudflare Workers Static Assets**:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Worker config: `wrangler.jsonc` (assets directory `./dist`, SPA fallback)
- Node version: 22+
- Domain: `productmastery.app` (Cloudflare-managed DNS/SSL)
- Dedicated public pricing URL for Paddle verification:
  `https://productmastery.app/pricing` (also available at `/#pricing`). Both open the landing
  page scrolled to the Pricing section.
- Supabase env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`
- Optional build-time config: `VITE_PADDLE_CLIENT_TOKEN`, `VITE_PADDLE_ENV`, and the four
  `VITE_PADDLE_PRICE_*` IDs described below. Checkout buttons stay hidden until these are set.
- Google OAuth is shown by default after enabling the provider in Supabase Auth. Set
  `VITE_ENABLE_GOOGLE_AUTH=false` to hide it.

Legal pages in `public/` are copied into `dist/` automatically (`/terms.html`, `/privacy.html`, `/refund.html`, `/contact.html`). Do not use GitHub Pages for the commercial site.

## Supabase Auth setup (required before Paddle review)

- Project URL and publishable key are read from `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_PUBLISHABLE_KEY`; the current project values are safe client defaults in
  `src/lib/supabase.ts`.
- Supabase email confirmation is temporarily disabled for Paddle review; re-enable it (with a
  custom SMTP provider) before public paid launch. Supabase's default SMTP is limited to about two
  messages per hour.
- The forgot/reset-password flow is wired in the app and now sends recovery links to
  `/reset-password`. The app handles both PKCE `?code=` callbacks and legacy implicit
  `#access_token=...&type=recovery` links; make sure `/reset-password` is covered by the
  Supabase Redirect URLs (the existing `/**` wildcard covers it).
- In Supabase, set the Site URL to `https://productmastery.app` and add the production origin to
  the redirect URLs.
- Run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql)
  in the Supabase SQL Editor before launch. It creates `profiles` (auto-created on signup),
  `user_progress`, `subscriptions` (read-only for clients), and the service-role webhook ledger,
  with RLS and the signup trigger. Cross-device progress sync and server-derived Pro access
  require this migration.
- Also run [`supabase/migrations/002_subscription_management_urls.sql`](supabase/migrations/002_subscription_management_urls.sql)
  for the subscription-management URL cache columns.
- Run [`supabase/migrations/003_product_events.sql`](supabase/migrations/003_product_events.sql) for the per-user
  product analytics ledger. Executive KPI queries are in
  [`supabase/analytics_queries.sql`](supabase/analytics_queries.sql).
- Run [`supabase/migrations/004_founding_beta_access.sql`](supabase/migrations/004_founding_beta_access.sql) for the
  server-side Founding Beta full-access pass. New signups receive a `trialing` / `beta_pass` row through
  15 Jan 2027; existing non-Paddle accounts are backfilled, and real Paddle subscription rows are never overwritten.
- Guest progress is merged monotonically into the account on signup/login. Progress is debounced
  to Supabase and flushed on page hide; a visible banner offers Retry if sync fails. Pro
  entitlement is derived only from `subscriptions` (active, trialing through `current_period_end`,
  or canceled within the paid period), never from localStorage.
- Paddle checkout is wired behind env placeholders. Map the four Paddle Price IDs as:
  `VITE_PADDLE_PRICE_MONTHLY_LAUNCH`, `VITE_PADDLE_PRICE_MONTHLY_LIST`,
  `VITE_PADDLE_PRICE_YEARLY_LAUNCH`, `VITE_PADDLE_PRICE_YEARLY_LIST`. The launch prices are used
  through the campaign window; list prices apply afterward. `VITE_PADDLE_ENV` can be `sandbox` or
  `production` (a `live_` token also implies production).
- Deploy `supabase/functions/delete-account` and `supabase/functions/paddle-webhook` after linking
  the Supabase CLI; the webhook must be deployed with `--no-verify-jwt` and configured with the
  `PADDLE_WEBHOOK_SECRET` secret. See [`supabase/README.md`](supabase/README.md) for SQL,
  deployment, webhook event, and custom-data (`user_id`) instructions. Redeploy `paddle-webhook`
  after applying migration 003 so confirmed activations write `purchase_confirmed` into
  `product_events`.
- Deploy `supabase/functions/paddle-subscription-links` and set the server-side `PADDLE_API_KEY`
  secret for fresh Paddle management/cancel links. Paddle's current webhook payloads omit
  `management_urls`; the Account page calls this function on demand for active Pro users.
- GA4 is consent-gated and uses the opaque Supabase UUID as GA4 `user_id` only when signed in.
  Value events route through `trackValueEvent` in `src/lib/analytics.ts`: `sign_up`, `login`,
  `onboarding_goal_selected`, `lesson_start`, `quiz_attempt`, `quiz_pass`, `ai_course_start`,
  `ai_course_complete`, `arena_session_complete`, `mastery_achieved`, `first_value_achieved`,
  `paywall_view`, `begin_checkout`, `purchase`, and `manage_subscription_click`. Signed-in events
  also log to `public.product_events`; `paddle-webhook` writes the authoritative
  `purchase_confirmed` row. No email, display name, or payment details are sent.

---

## Versioning

This project follows [Semantic Versioning](https://semver.org/). See [CHANGELOG.md](CHANGELOG.md) for release notes and version history.

## License

MIT — see [LICENSE](LICENSE).
