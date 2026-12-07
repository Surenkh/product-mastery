# Product Mastery — Mission Statement, Product Vision & Release Charter

> **Product Leader Coordination Document** · Living North Star for Product Design, Engineering, Graphic Design, SEO Copywriting, and Book-Grounded Curriculum.

---

## 1. Mission Statement

**Help practicing and aspiring Product Managers build deep, durable product judgment—through structured, primary-source books and tactile daily drills instead of recycled blog posts.**

---

## 2. Product Vision (2–3 Year Horizon)

**Product Mastery** is the interactive **"Big Fat Product Notebook"** for modern product builders: one cohesive web and mobile-web platform where every framework, trade-off, real-world case, worked workplace artifact, and diagnostic quiz question traces directly back to **22 canonical product books**—and feels as memorable, visual, and tactile as the sharpest annotated study notebook ever printed.

Instead of passive video courses that learners forget by Monday morning, Product Mastery fuses two interlocking learning engines:

1. **The Structured Product Mastery Course (7 Pillars · 25 Ordered Lessons · Pillar Capstones)**
   - Cumulative, narrative book chapters paired with interactive graph-paper diagrams, book-cited debates across authors, animated pencil-strike team checklists, and an on-demand **"See Practical Example"** field artifact on every core concept block so learners never wonder *"what does this actually look like on Monday morning?"*
2. **The Product Quiz Arena (Uxcel-Style Active Skill Training)**
   - Fast, keyboard-friendly, single-question product drills with randomized answer positions, bespoke visual clues, and book-cited explanations for why *every* option succeeds or fails—turning product judgment into a daily 5-minute habit.

---

## 3. Product Strategy & Commercial Model

### Target Pricing Tiers (Future Commercialization — Zero Paywall Active Today)
| Tier | Future Price | Access Scope | Launch Phase Status |
| :--- | :--- | :--- | :--- |
| **Open Explorer** | Free | Open navigation across the Landing Page, Lesson 1.1 preview, and early drills | **Active Today — All built lessons & first 10 drills are 100% open & free with zero payment wall** |
| **Course Membership** | **\$4.99 / month** | Full access to all 7 Pillars, 25 Ordered Lessons, Practical Field Examples, Interactive Diagrams, and Pillar Capstones | Previewed on Landing Page (no checkout enabled yet) |
| **Mastery Bundle (Course + Quiz Arena)** | **\$7.99 / month** | Everything in Course Membership **plus** unlimited Uxcel-style Product Quiz Arena packs, streak/skill diagnostics, and scenario drills | Previewed on Landing Page (*Quiz Arena: Coming Soon / Early 10-Drill Preview Live*) |

### Future Metered Preview Model (Architected Now, Enforced Later)
- **Open-first trust:** Learners experience immediate value before any commitment—via a live animated preview right on the landing page, plus open exploration.
- **Future paywall trigger (designed into our Rust backend architecture, disabled today):** Free users will study the opening concept block of Lesson 1.1 and complete 3 Quiz Arena drills before seeing a transparent upgrade prompt. Today, **zero paywall is active** so learners can test the full experience freely.

---

## 4. Product Principles (Standing Trade-Off Rules)

1. **Primary Books Only, Zero Generic Filler:** Every claim, metric, practical case, and quiz distractor traces to exact chapters in our 22 canonical books (`Books/`). When authors disagree, we teach the trade-off explicitly.
2. **No `"PM"` Shorthand in Product Chrome:** Always use *Product Mastery*, *Product Manager*, *Product Management*, or *Product* in UI copy, navigation, landing pages, and marketing.
3. **Theory Must Meet Practice on Every Concept Block:** Every core concept block offers a **"See Practical Example"** trigger opening a concrete, realistic workplace artifact (e.g., a filled Monday Commitments whiteboard, a 4-Risk pre-flight check, an Opportunity Score matrix) rather than abstract restatement.
4. **Notebook Tactility Without Readability Compromise:** Keep the joyful *Big Fat Notebook* soul—ruled paper, pink margin, crisp ink outlines, stationery stickers, pencil cross-outs, Web Audio foley—while enforcing sharp, effortless reading legibility and disciplined visual hierarchy across Light and Dark Night-Desk themes.
5. **Show Value Before Asking for Anything:** The landing page puts an animated interactive showcase and open navigation front and center.

---

## 5. Current Iteration Scope & Cross-Functional Ownership

| Role | Core Deliverables in This Iteration | Handoff / Interconnection |
| :--- | :--- | :--- |
| **Product Manager (Coordinator)** | Mission & Vision charter, cross-agent alignment, quality & book-grounding gate, final integration & live verification | Reviews and reconciles all 5 specialist deliverables before shipping |
| **Principal Product Designer** | Full visual/UX audit of primary, secondary & tertiary components; typography sharpness & full-frame page measure fix; "See Practical Example" modal spec; Landing Page visual layout; deeper animation choreography | Feeds exact graphic slots & theme tokens to Graphic Designer; feeds UI/CSS specs to implementation |
| **Staff Engineering Lead** | Production **Rust** backend architecture (`Axum` + `SQLx` + `PostgreSQL` + `Redis` + entitlement metering) + animation-rich web/mobile-web frontend stack + SEO architecture + unified `PracticalExample` & `QuizArena` TypeScript/Rust schemas | Schemas align directly with Content Creator data & current React app |
| **Product Content Writer (SEO)** | High-converting, SEO-optimized Landing Page copy, meta/OG tags, JSON-LD `Course` & `FAQPage` schema, 2-product pricing preview copy (`$4.99` / `$7.99`), animated demo copy, "See Practical Example" microcopy | Plugs directly into Designer's Landing Page layout |
| **Graphic Designer** | Theme-aware hand-inked SVG art: Landing Page Hero illustration, looping animated Uxcel-style interactive showcase, Pillar 2 Discovery graphics, and Quiz Arena card doodles | Consumes Designer's token rules (`tokens.css`); embedded directly in Landing Page, Section 2 & Quiz Arena |
| **Curriculum & Quiz Content Creator** | Book-extracted **Practical Examples** for Pillar 1 (`1.1`–`1.3`), complete **Section 2 (Pillar 2: Topics `2.1`–`2.4`)** book-grounded curriculum content, and the **First 10 Standalone Uxcel-Style Product Quizzes** | Grounded strictly in `.book-cache/books/` & shaped to Engineering Lead's unified schema |

---

## 6. Definition of Success for This Iteration

- Sharper, effortlessly readable notebook typography filling the reading page frame cleanly with zero color-hierarchy conflicts across Light and Dark Night-Desk themes.
- Every concept block across active lessons offers an interactive **"See Practical Example"** artifact modal (including a complete worked Monday Commitments board for OKR Confidence, 4-Week Plan, and R/Y/G Health Metrics).
- SEO-optimized **Big Fat Product Notebook Landing Page** live with open navigation, looping animated demo showcase, bespoke Graphic Designer artwork, and `$4.99` / `$7.99` two-track positioning (*Quiz Arena Coming Soon / Early Preview*).
- Complete, book-grounded **Section 2 (Pillar 2: Customer Discovery, Problem Space & Value Proposition — Topics 2.1–2.4)** unlocked alongside the **Quiz Arena (First 10 Uxcel-Style Drills)** with randomized answer positions and per-option book feedback.
- Production **Rust + Animation Frontend Architecture (`ARCHITECTURE.md`)** ready for commercial scaling.
