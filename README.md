<div align="center">
  <img src="docs/banner.svg" alt="Product Mastery Banner" width="100%" />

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

1. **Path 1 — Product Course (7 Pillars · 25 Book-Cited Lessons):** Deep, structured lessons grounded in Silicon Valley product classics (*Inspired*, *Continuous Discovery Habits*, *Escaping the Build Trap*, *Hooked*, *Good Strategy Bad Strategy*, *Measure What Matters*, *Lean Analytics*), complete with interactive visuals, Practical Examples, Quick Checks, and Pillar Capstones.
2. **Path 2 — AI Knowledge Hub (5 Tracks · 30 Visual AI Courses · 150 Mastery Gate Questions):** Step-by-step visual courses progressing from Machine Learning fundamentals, Neurons, and RAG to MCP, Agent Skills, Multi-Agent Teams, and Enterprise AI Infrastructure. Course 01 is free for everyone; Courses 02–30 unlock sequentially via 5-question mastery gates (`>= 4/5`).
3. **Path 3 — Product Quiz Arena (30 Live 5-Minute Decision Drills):** Scenario-based product judgment drills with hand-drawn clues, keyboard shortcuts (`1–4`, `Enter`), pillar pack filters, shuffled choices, and instant book-cited explanations.

---

## Visual Showcase

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/learning-hub.png" alt="Unified 3-Path Learning Hub" />
      <p align="center"><strong>Unified 3-Path Learning Hub</strong> — Shared XP, Daily Streak, Monthly Auto-Shields &amp; Progress across all paths.</p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/ai-knowledge-hub.png" alt="AI Knowledge Hub 30-Course Roadmap" />
      <p align="center"><strong>AI Knowledge Hub</strong> — 5 tracks, 30 sequential visual courses with custom mini-thumbnails &amp; mastery gates.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/ai-interactive-diagram.png" alt="Interactive AI Visual Diagram" />
      <p align="center"><strong>Interactive Visual Diagrams</strong> — Clickable layers, comparison matrices, pipeline steps &amp; fullscreen lightbox.</p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/product-quiz-arena.png" alt="Product Quiz Arena" />
      <p align="center"><strong>Product Quiz Arena</strong> — 30 book-cited scenarios, pillar filter dropdown, Focus &amp; Review modes.</p>
    </td>
  </tr>
</table>

---

## Key Capabilities

- **Equal-Weight 3-Path Workspace:** Seamless switching between **Learning Hub**, **Product Course**, **AI Knowledge Hub**, and **Product Quiz Arena** via a binder-tab sidebar and responsive mobile navigation bar.
- **Unified Gamification Engine:**
  - **XP & Product Ranks:** Earn XP from reading lessons, inspecting Practical Examples, studying AI diagrams, passing Quick Checks, clearing 5-question AI Mastery Gates, and solving Arena drills.
  - **Daily Streaks & Auto-Shields:** Tracks current and longest streaks with **2 automatic monthly Auto-Shields** (no manual activation required).
  - **18 Hand-Inked Achievement Badges:** Unlockable milestones across Product Craft, AI Systems, Quiz Arena, and Daily Consistency.
- **Interactive Notebook Visuals:** 6 reusable interactive diagram engines (Nested Hierarchy, Comparison Matrix, Flow Pipeline, Quadrant Grid, Hub-and-Spoke, Layered Stack) with dynamic color-matched inspector panels and `<dialog>` fullscreen zoom.
- **Code-Split Performance:** Track-by-track lazy loading (`track1`–`track5`), per-topic lesson bundles, and automated build auditing (`scripts/audit_ai_hub.py`).
- **SEO & Accessibility:** Structured `FAQPage` & `Course` JSON-LD metadata in `index.html`, semantic landmarks, keyboard navigation, and full Light/Dark theme support.

---

## Architecture

```mermaid
flowchart LR
  User["Learner Browser"] --> Router["Hash Router (#home / #hub / #overview / #ai / #arena / #account)"]
  Router --> Path1["Path 1: Product Course\n(Lazy Topic Chunks + Capstones)"]
  Router --> Path2["Path 2: AI Knowledge Hub\n(5 Lazy Track Bundles · 30 Courses)"]
  Router --> Path3["Path 3: Product Quiz Arena\n(30 Book-Cited Drills)"]
  Path1 & Path2 & Path3 --> Engine["Unified Gamification Engine\n(XP · Ranks · Streaks · 2 Auto-Shields · 18 Badges)"]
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

# 4. Run content & design-token integrity audit (Python 3)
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
