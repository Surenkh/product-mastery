# Product

<!-- impeccable:product-schema 1 -->

## Platform

web & mobile-web (Vite 6 + React 19 + TypeScript, with Rust + Axum + PostgreSQL production architecture documented in `ARCHITECTURE.md`)

## Stack

Vite 6 + React 19 + TypeScript with code-split lazy routes (`LandingPage`, `CourseOverview`, `LessonView`, `CapstoneView`, `QuizArenaView`), per-lesson async dynamic imports (`src/data/lessons/index.ts`), modular semantic CSS custom properties (`tokens.css`, `base.css`, `animations.css`, `layout.css`, `components.css`, `platform.css`), hand-inked theme-aware SVG graphics, `lucide-react` icons, and `localStorage` persistence.

## Users

Practicing Product Managers sharpening operating judgment, engineers/designers transitioning into the Product Manager role, and founders building repeatable discovery and growth habits directly from 22 canonical books rather than recycled blog summaries.

## Product Purpose

**Product Mastery ("Big Fat Product Notebook")** unifies two interlocking engines in one open-navigation platform:
1. **Structured Product Mastery Course (7 Pillars · 25 Ordered Lessons · Pillar Capstones):** Pillars 1 & 2 (7 full lessons: `1.1`–`1.3`, `2.1`–`2.4`) and both Pillar 1 & Pillar 2 Synthesis Capstones are live today, pairing narrative chapters, 17 interactive graph-paper diagrams, side-by-side author comparisons, animated pencil Action Playbooks, and on-demand **"See Practical Example"** workplace artifacts on every core concept block (41 worked artifacts live across Pillars 1 & 2).
2. **Product Quiz Arena (`#arena`, Uxcel-Style Active Skill Training):** 10 standalone, non-duplicate, book-cited drills (`arena-01`–`arena-10`) live today across Pillars 1 & 2 with Fisher-Yates randomized answer positions, bespoke `QuizArenaDoodle` art, difficulty tags, pillar filters, keyboard shortcuts (`1–4` / `Enter`), and per-option explanations—expanding toward a full 200+ multi-pillar drill library.

## Commercial Positioning & Open Preview Policy

- **Zero Paywall Active Today:** Open navigation from the SEO-optimized `#home` Landing Page directly into every live lesson, Practical Example modal, Capstone, and all 10 Quiz Arena drills with zero login or payment required.
- **Transparent Future Pricing Preview:** Future **\$4.99/mo** Structured Product Mastery Course and **\$7.99/mo** Course + Full Product Quiz Arena Bundle (*Coming Soon · 10 Early Drills Live Now*), preserving free open sampling of Lesson 1.1's opening concept and 3 starter drills once commercial billing launches.

## Craft Guardrails

- **100% Canonical Book Grounding:** Every quote, case study, practical artifact, and quiz explanation cites exact chapters and pages verified against `.book-cache/books/` (22 canonical books, 5,244 pages).
- **Zero `"PM"` Shorthand:** Always render *Product Manager*, *Product Management*, *Product Mastery*, or *Product* across UI chrome, headings, landing copy, quizzes, and SVG diagrams.
- **SEO & Accessibility Rigor:** Valid `Course` + `FAQPage` JSON-LD in `index.html` matching visible Landing Page FAQs verbatim, WCAG AA/AAA contrast across Light and anti-glare Dark Night-Desk themes, `0px` SVG text clipping, `0px` mobile overflow at `390px`, and full `prefers-reduced-motion` + mute controls.
