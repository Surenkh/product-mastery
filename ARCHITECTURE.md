# Product Mastery — Technical Architecture Blueprint

> **Author:** Staff Engineering Lead (Reviewed & Approved by Product Leader)  
> **Scope:** High-Performance Rust Modular-Monolith Backend, Animation-Rich SEO Frontend Architecture, Unified TypeScript + Rust Domain Contracts, Bundle Splitting, and Phased Commercialization Roadmap.

---

## 1. High-Performance Rust Backend Architecture

### 1.1 Pattern: Modular Monolith (Single Compiled Binary, Strict Crate Boundaries)
A single compiled Rust binary handles 10,000+ req/s per vCPU with ~30–60 MB RAM, zero inter-service network hops, and atomic SQL transactions across learner progress, spaced repetition, and Stripe entitlements. Domain isolation is enforced via a Cargo workspace:

```text
backend/
├── Cargo.toml                  # Workspace manifest
├── migrations/                 # SQLx timestamped PostgreSQL migrations
└── crates/
    ├── mastery-server/         # Axum 0.8 router, Tower middleware, OpenAPI mount, graceful shutdown
    ├── mastery-domain/         # Pure shared DTOs (1:1 mirror of src/types/course.ts), FSRS-5 math, entitlement policy
    ├── mastery-auth/           # Passwordless Magic Link + Google OAuth, EdDSA JWTs, rotating refresh sessions, Guest merge
    ├── mastery-curriculum/     # Versioned immutable JSONB content store + in-RAM ArcSwap snapshot (<2 ms reads) + paywall redaction
    ├── mastery-progress/       # Cross-device progress sync (idempotent monotonic merge from localStorage)
    ├── mastery-arena/          # Uxcel-style Quiz Arena engine, server-seeded shuffle, anti-cheat grading, FSRS-5 due queue
    └── mastery-billing/        # Stripe Checkout/Portal, HMAC-verified webhooks, $4.99/$7.99 + metered preview gate
```

### 1.2 Opinionated Crate Stack

| Layer | Crate(s) | Engineering Rationale |
| :--- | :--- | :--- |
| **Async & HTTP** | `tokio`, `axum 0.8`, `tower-http` (`cors`, `compression-br`, `trace`, `limit`, `timeout`) | Native Tower ergonomics, predictable backpressure, clean graceful shutdown. |
| **PostgreSQL** | `sqlx 0.8` (`postgres`, `tls-rustls`, `uuid`, `chrono`, `json`, `migrate`) | Compile-time verified SQL queries (`sqlx::query!`) against Postgres 16/17; zero ORM N+1 surprises. |
| **Cache / State** | `fred` (Redis 7) | Sliding-window rate limits, 60s entitlement cache (invalidated on Stripe webhook), magic-link nonces, streak & leaderboard ZSETs. |
| **Contracts / OpenAPI** | `serde`, `serde_json`, `utoipa 5` + `utoipa-axum` | Generates OpenAPI 3.1 JSON directly from Rust structs; `openapi-typescript` generates zero-drift frontend API types in CI. |
| **Auth & Crypto** | `openidconnect`, `jsonwebtoken` (Ed25519/EdDSA), `sha2`, `hmac`, `subtle` | Short-lived 15m JWT access tokens + `HttpOnly; Secure; SameSite=Lax` rotating refresh cookies (SHA-256 hashed in DB). |
| **Stripe Billing** | Lean `reqwest` client (Checkout, Portal, Subscription fetch) + constant-time `hmac`/`sha2`/`subtle` webhook verifier | Zero bloat while guaranteeing strict `Stripe-Signature` timestamp + HMAC verification and idempotent event handling. |
| **In-Process Cache** | `arc-swap` + `moka` | Keeps the active immutable curriculum snapshot in process RAM (`Arc<ContentSnapshot>`) so lesson reads return in **< 2 ms** with zero DB round-trips. |
| **Observability** | `tracing`, `tracing-subscriber` (JSON), `opentelemetry-otlp`, `metrics-exporter-prometheus` | Structured request-ID logs, p99 latency histograms, webhook dead-letter alerts. |

### 1.3 Core Service Mechanics & Security Guarantees

1. **`mastery-curriculum` (< 5 ms Reads + Server-Side Paywall Redaction):**
   - Book-grounded lessons and Quiz Arena packs publish as immutable versioned releases (`content_releases` + `lesson_documents` JSONB) loaded into `ArcSwap<ContentSnapshot>`.
   - When future paywall enforcement turns ON (`paywall_enforcement_enabled = true`), `mastery-curriculum` redacts gated blocks **server-side** (for free users on Lesson `1.1`, returning `chapters[0].blocks[0]` + redacted stubs) so inspecting network traffic cannot bypass paywalls.
2. **`mastery-progress` (Offline-First Cross-Device Sync):**
   - Preserves instant local-first UX (`src/state/progressStore.ts`). Local changes debounce to `PUT /v1/progress/sync` (800 ms + `visibilitychange` beacon) and merge monotonically (`bestScore = GREATEST`, `passed = OR`, `playbookChecks` union).
   - Anonymous learners merge their `localStorage` snapshot seamlessly on first login (`POST /v1/progress/merge-guest`).
3. **`mastery-arena` (Anti-Cheat Grading + FSRS-5 Spaced Repetition):**
   - `GET /v1/arena/packs/{slug}/session` shuffles options with the exact same deterministic FNV-1a + Mulberry32 algorithm as `src/utils/shuffleOptions.ts`, omitting `correctOptionId` and `explanation` until `POST /v1/arena/attempts` grades the submission server-side.
   - Implements **FSRS-5** (`stability`, `difficulty`, `reps`, `lapses`, `due_at`) so missed drills resurface fast while mastered decisions space out exponentially (3d → 10d → 28d).
4. **`mastery-billing` (Future `$4.99` / `$7.99` + Metered Preview, Feature-Flagged OFF Today):**
   - Controlled by `RuntimeFlags { paywall_enforcement_enabled: false }` during our open-navigation launch.
   - Future enforcement: `free` tier gets Lesson `1.1` opening concept block + **3 unique free Quiz Arena drills** (server-counted via `COUNT(DISTINCT item_id)`); `course_monthly` (**\$4.99/mo**) unlocks all 7 pillars, 25 lessons, Practical Examples & Capstones; `bundle_monthly` (**\$7.99/mo**) unlocks everything + full Quiz Arena & FSRS-5 daily queue.

### 1.4 PostgreSQL 16 Production Schema

```sql
CREATE TYPE entitlement_tier AS ENUM ('free', 'course_monthly', 'bundle_monthly');
CREATE TYPE subscription_status AS ENUM ('trialing', 'active', 'past_due', 'canceled', 'incomplete');
CREATE TYPE srs_state AS ENUM ('new', 'learning', 'review', 'relearning');

CREATE TABLE users (
    id              UUID PRIMARY KEY, -- UUIDv7 generated in Rust
    email           CITEXT UNIQUE NOT NULL,
    display_name    TEXT,
    oauth_provider  TEXT,
    oauth_subject   TEXT,
    timezone        TEXT NOT NULL DEFAULT 'UTC',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (oauth_provider, oauth_subject)
);

CREATE TABLE refresh_sessions (
    id              UUID PRIMARY KEY,
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash      BYTEA NOT NULL UNIQUE,
    expires_at      TIMESTAMPTZ NOT NULL,
    revoked_at      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE content_releases (
    version         TEXT PRIMARY KEY,
    content_hash    TEXT NOT NULL UNIQUE,
    is_active       BOOLEAN NOT NULL DEFAULT false,
    published_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX idx_content_single_active ON content_releases (is_active) WHERE is_active = true;

CREATE TABLE lesson_documents (
    release_version TEXT NOT NULL REFERENCES content_releases(version) ON DELETE CASCADE,
    topic_id        TEXT NOT NULL,
    pillar_id       TEXT NOT NULL,
    slug            TEXT NOT NULL,
    payload         JSONB NOT NULL,
    PRIMARY KEY (release_version, topic_id)
);

CREATE TABLE quiz_arena_items (
    release_version TEXT NOT NULL REFERENCES content_releases(version) ON DELETE CASCADE,
    id              TEXT NOT NULL,
    pack_id         TEXT NOT NULL,
    pillar_id       TEXT NOT NULL,
    topic_id        TEXT NOT NULL,
    difficulty      TEXT NOT NULL,
    is_free_preview BOOLEAN NOT NULL DEFAULT false,
    payload         JSONB NOT NULL,
    PRIMARY KEY (release_version, id)
);

CREATE TABLE user_lesson_progress (
    user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    topic_id          TEXT NOT NULL,
    visited_at        TIMESTAMPTZ,
    playbook_checks   JSONB NOT NULL DEFAULT '{}'::jsonb,
    quick_checks      JSONB NOT NULL DEFAULT '{}'::jsonb,
    selected_answers  JSONB NOT NULL DEFAULT '{}'::jsonb,
    checked_questions JSONB NOT NULL DEFAULT '{}'::jsonb,
    best_score        SMALLINT NOT NULL DEFAULT 0,
    total_questions   SMALLINT NOT NULL DEFAULT 0,
    passed            BOOLEAN NOT NULL DEFAULT false,
    attempt_seed      INT NOT NULL DEFAULT 0,
    revision          BIGINT NOT NULL DEFAULT 1,
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, topic_id)
);

CREATE TABLE quiz_arena_attempts (
    id                 UUID PRIMARY KEY,
    user_id            UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id            TEXT NOT NULL,
    pack_id            TEXT NOT NULL,
    selected_option_id TEXT NOT NULL,
    is_correct         BOOLEAN NOT NULL,
    response_ms        INT NOT NULL,
    attempt_seed       INT NOT NULL DEFAULT 0,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_arena_attempts_user_item ON quiz_arena_attempts (user_id, item_id);

CREATE TABLE user_srs_cards (
    user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id       TEXT NOT NULL,
    state         srs_state NOT NULL DEFAULT 'new',
    stability     REAL NOT NULL DEFAULT 0.0,
    difficulty    REAL NOT NULL DEFAULT 5.0,
    reps          INT NOT NULL DEFAULT 0,
    lapses        INT NOT NULL DEFAULT 0,
    due_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_reviewed TIMESTAMPTZ,
    PRIMARY KEY (user_id, item_id)
);
CREATE INDEX idx_srs_user_due ON user_srs_cards (user_id, due_at);

CREATE TABLE subscriptions (
    id                     UUID PRIMARY KEY,
    user_id                UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    stripe_customer_id     TEXT UNIQUE,
    stripe_subscription_id TEXT UNIQUE,
    tier                   entitlement_tier NOT NULL DEFAULT 'free',
    status                 subscription_status NOT NULL DEFAULT 'active',
    current_period_end     TIMESTAMPTZ,
    cancel_at_period_end   BOOLEAN NOT NULL DEFAULT false,
    updated_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE stripe_webhook_events (
    stripe_event_id TEXT PRIMARY KEY,
    event_type      TEXT NOT NULL,
    processed_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 2. Animation-Rich Web & Mobile-Web Frontend + SEO Architecture

### 2.1 Recommended Evolution Path (Zero Rewrite)
- **Phase 0 (Live Now):** **Vite 6 + React 19 + TypeScript** with full static SEO `<head>` metadata + `Course` & `FAQPage` JSON-LD, async route/lesson code splitting (`React.lazy` + dynamic lesson loaders + `manualChunks`), GPU-composited `transform: scaleX()` scroll progress, CSS View Transitions API, theme-aware inline SVG + CSS keyframe choreography, and our zero-dependency Web Audio stationery foley engine.
- **Phase 1.5 (Commercial SEO Scale):** Layer an **Astro 5 static marketing shell** in the same monorepo for `/`, `/pricing`, `/curriculum`, and public Lesson 1.1 SEO pages (**0 kB default JS** for 98–100 Lighthouse LCP/SEO, hydrating only interactive showcase islands with `client:visible`), while mounting our unmodified React 19 Learning Hub & Quiz Arena at `/course/*` and `/quiz-arena/*` with `ROUTER_MODE = 'history'`. Deployed to Cloudflare Pages + Rust Axum API (**zero Node.js servers in production**).

### 2.2 Animation & Tactile Ergonomics
- **Pure CSS Keyframes + Inline Theme-Aware SVGs:** Zero heavy Lottie/video bloat; every graphic inherits `tokens.css` variables for instant Light Desk & Dark Night-Desk parity and respects `@media (prefers-reduced-motion: reduce)`.
- **Optional `motion/react` (`<LazyMotion features={domAnimation}>`, ~4.6 kB gzip):** Ready for spring-damped card transitions and mobile swipe gestures as the Quiz Arena scales.
- **Native View Transitions (`startViewTransitionSafe`):** Crisp notebook page-turns between Landing (`#home`), Course Map (`#overview`), Lessons (`#topic/:id`), Capstones (`#capstone/:pillarId`), and Quiz Arena (`#arena`).
- **Web Audio Foley (`src/utils/soundEngine.ts`):** Synthesized graphite pencil scratch, rubber eraser swoosh, felt-tip highlighter chime, paper flip, gentle wooden tap, and celebratory rubber-stamp slam.

---

## 3. Unified Domain Contracts & Routing

- **Unified Data Types (`src/types/course.ts`):**
  - `PracticalExample` (attached optionally to every `ConceptBlock`, rendering structured `'quadrant-board' | 'comparison-table' | 'checklist-audit' | 'decision-memo' | 'interview-script' | 'matrix-score'` field artifacts inside a native `<dialog>`).
  - `QuizArenaItem` & `QuizArenaPack` (reusing `QuizOption`, `Citation`, and `shuffleOptions.ts`, tagged by `pillarId`, `topicId`, `difficulty`, `skillTag`, and `doodleKind`).
  - Backwards-compatible `CourseProgressState` extensions (`arenaItems`, `arenaStreak`, `syncMeta`) + `EntitlementSnapshot` (`mode: 'open_launch' | 'metered_preview'`).
- **Centralized Router (`src/routing/router.ts`):**
  - `#home` (default entry) · `#overview` · `#topic/:id` · `#topic/:id/test` · `#capstone/:pillarId` · `#arena` — designed for 1-line switch to History API paths (`/`, `/course`, `/lessons/:id`, `/quiz-arena`) in Phase 1.5.

---

## 4. Phased Delivery Roadmap

1. **Phase 0 (Shipped Now):** Unified `PracticalExample` + `QuizArena` schemas, async lesson/visual bundle splitting, SEO Landing Page with animated preview & Graphic Designer SVGs, Practical Example `<dialog>` across Pillar 1 & Pillar 2, complete Section 2 (Topics `2.1`–`2.4`), and the first 10 standalone Uxcel-style Quiz Arena drills (`PAYWALL_MODE = 'open_launch'`).
2. **Phase 1 (Weeks 2–4):** Rust Cargo workspace (`Axum 0.8` + `SQLx` + `PostgreSQL 16` + `Redis 7`), Magic Link / Google OAuth + Guest `localStorage` merge, server-side anti-cheat Arena grading, Astro 5 SEO shell.
3. **Phase 2 (Weeks 5–8):** Stripe Checkout (`$4.99` / `$7.99`) + idempotent webhooks, FSRS-5 spaced-repetition daily drills, and toggling `PAYWALL_ENFORCEMENT_ENABLED=true` (free Topic `1.1` opening block + 3 free Quiz Arena drills).
