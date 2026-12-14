<div align="center">
  <img src="docs/banner.jpg" alt="Product Mastery — Big Fat Product Notes Banner" width="100%" />

  <br />

  <p>
    <a href="https://surenkh.github.io/product-mastery/">
      <img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-15803d?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/Version-v1.0.0-6d28d9?style=for-the-badge" alt="Version v1.0.0" />
    <img src="https://img.shields.io/badge/React-19-2563eb?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-0284c7?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Vite-6-b45309?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  </p>

  <h3>
    <a href="https://surenkh.github.io/product-mastery/">🚀 Open Live Testing App &rarr; surenkh.github.io/product-mastery</a>
  </h3>
</div>

---

## Overview

**Product Mastery** (*Big Fat Product Notes*) is an interactive, visual-first learning platform for Product Managers and Product Builders. Designed around a crisp tactile notebook aesthetic (with both **Light Notebook** and **Dark Night Desk** themes), it unifies three equal-weight learning paths under one shared XP, Product Rank, Daily Streak, and Achievements engine:

1. **Path 1 — Product Course (7 Pillars · 25 Book-Cited Lessons · 10 Live Today across Pillars 1–3):** Deep, structured lessons grounded in canonical product books (*Inspired*, *The Lean Product Playbook*, *The Four Steps to the Epiphany*, *Empower*, *Maslow*, *The Principles of Scientific Management*, *The Design of Everyday Things*, *Don't Make Me Think*, *Hooked*, and *Hacking Growth*), complete with 30 interactive SVG visuals, Practical Examples, Quick Checks, and 3 Pillar Capstones.
2. **Path 2 — AI Knowledge Hub (5 Tracks · 30 Visual AI Courses · 150 Mastery Gate Questions):** Step-by-step visual courses progressing from Machine Learning fundamentals, Neurons, and RAG to MCP, Agent Skills, Multi-Agent Teams, and Enterprise AI Infrastructure. Course 01 is free for everyone; Courses 02–30 unlock sequentially via 5-question mastery gates (`>= 4/5`).
3. **Path 3 — Product Quiz Arena (131 Live Drills in Fast 10-Question Shuffled Sets):** Scenario-based product judgment drills combining 30 standalone scenarios and 101 verified Main Course & Capstone drills across Pillars 1–3, dealt in randomly shuffled 10-question sets (~5 min) with hand-drawn clues, keyboard shortcuts (`1–4`, `Enter`), pillar pack filters, and instant book-cited explanations.

---

## Key Capabilities

- **Equal-Weight 3-Path Workspace:** Direct switching between **Product Course**, **AI Knowledge Hub**, and **Product Quiz Arena** via a binder-tab sidebar and responsive mobile navigation bar.
- **Unified Gamification Engine:**
  - **XP & Product Ranks:** Earn XP from reading lessons, inspecting Practical Examples, studying AI diagrams, passing Quick Checks, clearing 5-question AI Mastery Gates, and solving Arena drills.
  - **Daily Streaks & Auto-Shields:** Tracks current and longest streaks with **2 automatic monthly Auto-Shields** (no manual activation required).
  - **19 Hand-Inked Achievement Badges:** Unlockable milestones across Product Craft, AI Systems, Quiz Arena, and Daily Consistency.
- **Interactive Notebook Visuals:** 6 reusable interactive diagram engines (Nested Hierarchy, Comparison Matrix, Flow Pipeline, Quadrant Grid, Hub-and-Spoke, Layered Stack) with dynamic color-matched inspector panels and `<dialog>` fullscreen zoom.
- **Code-Split Performance:** Track-by-track lazy loading (`track1`–`track5`), per-topic lesson bundles, lightweight answer-key manifests (`arenaManifest.ts`, `capstoneManifest.ts`), and automated quality audits (`scripts/audit_main_course.py`, `scripts/audit_quiz_arena.py`, `scripts/audit_ai_hub.py`).
- **SEO & Accessibility:** Structured `FAQPage` & `Course` JSON-LD metadata in `index.html`, semantic landmarks, keyboard navigation, and full Light/Dark theme support.

---

## Architecture

```mermaid
flowchart LR
  User["Learner Browser"] --> Router["Hash Router (#home / #overview / #ai / #arena / #account)"]
  Router --> Path1["Path 1: Product Course\n(Lazy Topic Chunks + Capstones)"]
  Router --> Path2["Path 2: AI Knowledge Hub\n(5 Lazy Track Bundles · 30 Courses)"]
  Router --> Path3["Path 3: Product Quiz Arena\n(131 Drills · 10-Q Shuffled Sets)"]
  Path1 & Path2 & Path3 --> Engine["Unified Gamification Engine\n(XP · Ranks · Streaks · 2 Auto-Shields · 19 Badges)"]
  Engine --> Store["Scoped Local Persistence\n(Guest + Account Sessions)"]
```

### Tech Stack
- **Frontend:** React 19, TypeScript 5.7, Vite 6
- **Styling:** Custom *Big Fat Product Notebook* CSS token system (`src/styles/tokens.css`, `src/styles/notebook.css`, `src/styles/ai-hub.css`) with zero external UI frameworks
- **Icons & Graphics:** `lucide-react` + custom hand-inked SVG illustrations and interactive diagrams
- **CI/CD:** GitHub Actions automatic build, typecheck, and deployment to GitHub Pages (`.github/workflows/deploy-pages.yml`)

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:5173)
npm run dev

# 3. Run TypeScript check & production build
npm run typecheck
npm run build

# 4. Run content & design-token integrity audits (Python 3)
python scripts/audit_main_course.py
python scripts/audit_quiz_arena.py
python scripts/audit_ai_hub.py
```

---

## Deployment & Testing URL

This repository includes an automated GitHub Actions pipeline (`.github/workflows/deploy-pages.yml`) that runs `npm ci`, `npm run typecheck`, and `npm run build` on every push to `main` and publishes `dist/` directly to **GitHub Pages**:

- **Live Testing URL:** `https://surenkh.github.io/product-mastery/`
- **Production Readiness:** Configured with relative asset paths (`base: './'` in `vite.config.ts`) and hash-based routing so the exact same `dist/` build deploys cleanly to GitHub Pages, Cloudflare Pages, Netlify, Vercel, or any custom domain with zero server-side rewrite rules required.

---

## Versioning

This project follows [Semantic Versioning](https://semver.org/). See [CHANGELOG.md](CHANGELOG.md) for release notes and version history.

## License

MIT — see [LICENSE](LICENSE).
