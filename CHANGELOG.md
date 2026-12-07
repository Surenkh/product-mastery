# Changelog

All notable changes to **Product Mastery** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-07

### Added
- **Unified 3-Path Learning Platform (`#hub`):** Equal-weight workspace connecting the **Product Course**, **AI Knowledge Hub**, and **Product Quiz Arena** with binder-tab navigation and full mobile responsiveness.
- **Product Course (Path 1):** 7-pillar curriculum map, interactive book-cited lessons (`1.1`–`1.3`, `2.1`–`2.4`), interactive notebook visuals, Practical Examples, Quick Checks, and Pillar Capstones.
- **AI Knowledge Hub (Path 2):** 30 sequential visual AI courses organized across 5 lazy-loaded tracks (`AI & Machine Learning Foundations`, `Context, Memory & Retrieval`, `Protocols, Tools & Agent Skills`, `Autonomous Agents & Multi-Agent Systems`, and `Enterprise Infrastructure & Production`), 150 Mastery Gate quiz questions (`>= 4/5` unlock rule), 6 interactive diagram renderers with fullscreen `<dialog>` lightbox, and Pro-tier access gating (Course 01 free for all users).
- **Product Quiz Arena (Path 3):** 30 book-cited 5-minute product decision drills with Focus Mode, Review All mode, pillar pack filter dropdown (`All`, `Pillar 1`, `Pillar 2`), keyboard shortcuts (`1–4`, `Enter`), and shuffled answer options.
- **Unified Gamification Engine:** Cross-path XP awards, Product Ranks, Daily Learning Streaks with 2 automatic monthly Auto-Shields, animated XP/Achievement celebration toasts, and 18 hand-inked SVG Achievement badges.
- **Account, Pricing & Auth Flows:** Local session & profile management, avatar upload, Light Notebook & Dark Night Desk themes, sound feedback toggle, promotional countdown pricing cards, and signed-in route guards (`#home` redirects authenticated learners directly to `#hub`).
- **SEO & CI/CD:** Structured `FAQPage` and `Course` JSON-LD metadata in `index.html`, automated integrity audit script (`scripts/audit_ai_hub.py`), and GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) for automatic GitHub Pages deployment.
