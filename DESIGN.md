---
name: Product Mastery — Big Fat Product Notebook (V2)
description: A tactile, ruled-notebook interactive study guide, worked workplace artifact library, SEO landing page, and standalone Uxcel-style Product Quiz Arena—combining Boogaloo marker headings, crisp Nunito 500/600/700/800 full-frame reading typography, Source Code Pro metrics, Newsreader archival book quotes, strict 3-tier color hierarchy across Light and anti-glare Dark Night-Desk themes, SVG pencil strike-through animations, and Web Audio stationery foley.
colors:
  canvas-desk: "#eef4f8"
  paper-white: "#ffffff"
  ruled-line: "#cbe5f6"
  margin-pink: "#f1a7be"
  ink: "#151a17"
  highlighter-yellow: "#ffe94a"
  lime-note: "#c8e23c"
  sky-note: "#7ad0f8"
  sticky-gold: "#ffd43b"
  blush-note: "#ffd9e5"
  marker-green: "#006633"
  marker-blue: "#005db7"
  marker-pink: "#b4236c"
  marker-purple: "#66429e"
  dark-desk: "#11151b"
  dark-paper: "#191f27"
  dark-ink: "#edf2f7"
typography:
  display:
    fontFamily: "Boogaloo, Nunito, Segoe UI, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.14
  body:
    fontFamily: "Nunito, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.76
  mono:
    fontFamily: "Source Code Pro, monospace"
    fontSize: "0.8125rem"
    fontWeight: 700
  quote:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
---

# Design System: Big Fat Product Notebook (V2)

## Overview
**Creative North Star: "Big Fat Product Notebook"**

Inspired by *Everything You Need to Ace English Language Arts in One Big Fat Notebook* and the Google Stitch **Notebook Style Course Redesign**, this learning platform feels like the sharpest product leader's color-coded study notebook brought to life—pairing high-clarity editorial legibility with tactile stationery delight.

## V2 Design Upgrades & Core Pillars
1. **Sharp, Full-Frame Four-Voice Typography:**
   - `Boogaloo` for bold marker headings, buttons, and notebook tabs.
   - `Nunito` (`500` crisp body, `600` secondary leads, `700/800` bold emphasis) replacing thin `Patrick Hand 400`, with `-webkit-font-smoothing: auto` on Light Desk and `antialiased` on Dark Night-Desk, locked cleanly to the `30px` ruled-line rhythm (`--ruled-step: 30px`).
   - Full-frame reading flow (`--measure-prose: 100%` inside `--measure-lesson: 64rem`), eliminating dead right-margin voids while keeping lines effortlessly scannable.
   - `Source Code Pro` (`600/700`) for tabular figures, badges, and keycaps; `Newsreader` italic for taped archival book quotes.
2. **Strict 3-Tier Visual & Color Hierarchy (Zero Conflict):**
   - **Tier 1 (Hero / Primary CTA / Active Selection):** Thick `2px` ink borders (`--color-ink-border`), hard sticker shadows, Highlighter Yellow (`#FFE94A`) reserved strictly for primary actions, active tabs, and chapter number stamps.
   - **Tier 2 (Reading Surfaces, Takeaways, Stories, Watch-Outs, Practical Examples):** Crisp `1.5px` quiet borders (`--color-border-card`), subtle `5px` left semantic color bars (`--slab-*-bar`), and soft translucent `--slab-*-bg` washes that completely eliminate Dark Night-Desk neon glare slabs while maintaining WCAG AA/AAA readability.
   - **Tier 3 (Metadata Pills, Citations, Secondary Tags):** Subtle `1px` quiet borders (`--color-border-quiet`) and low-noise neutral surfaces that never compete with core headings.
3. **Interactive Practical Example Field-Card Modal:**
   - Every core concept block across Pillars 1 & 2 includes a tactile **"See Practical Example"** field-tab button opening a native `<dialog>` taped at top-center, featuring bespoke `ArtifactCornerDoodle` SVG art, structured artifact renderers (4-Quadrant Whiteboard with Red/Yellow/Green health dots, Comparison Table, Scored Matrix, Decision Memo, Field Audit Checklist, Interview Script), "Why This Works & What It Prevents", and book citations.
4. **SEO Landing Page (`#home`) & Standalone Product Quiz Arena (`#arena`):**
   - Same tactile ruled-notebook visual language with custom hand-inked hero art (`LandingHeroNotebookSvg`), 6-second continuous animated learning-loop showcase (`LandingAnimatedShowcaseSvg`), transparent future `$4.99` / `$7.99` preview cards with zero paywall active today, and 6 thematic `QuizArenaDoodle` illustrations powering 10 starter Uxcel-style drills.
5. **Tactile Motion & Web Audio Foley:**
   - GPU-composited `scaleX` reading progress bar, interactive folded page-number Back-to-Top tab, marker highlight sweep on chapter headings, modal tape drop & card peel, SVG double-graphite pencil strike-through on Action Checklists, `"MASTERED!"` rubber stamp slam, and persistent Sound ON/OFF + `prefers-reduced-motion` controls.
