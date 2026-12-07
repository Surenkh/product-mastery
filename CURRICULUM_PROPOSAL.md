# Product Management Mastery Course — Master Curriculum Proposal (`CURRICULUM_PROPOSAL.md`)

> **Status:** Phase 1 Deliverable — Ready for Review & Edits before Phase 2 App Build  
> **Grounding:** Every pillar, topic, framework, and chapter citation below was verified directly against the extracted Tables of Contents, chapter headings, and full-text cache in `.book-cache/` (generated via [scripts/extract_books.py](file:///e:/Antigravity%20Projects/Product%20Management%20Course/scripts/extract_books.py)).

---

## 1. Repository Book Audit (All 24 Files)

All **24 files** inside `Books/` were scanned and indexed into `.book-cache/`:
- **17 native text PDFs** extracted cleanly via `pymupdf`.
- **5 image/vector-only PDFs** (`Part A`, `Part B`, `Part D`, `Part E`, `The History and Evolution of Product Management.pdf`, totaling 178 pages) extracted cleanly via local offline Windows OCR (`Windows.Media.Ocr`).
- **2 DOCX files** (`Inspired*.docx`) parsed via stdlib XML extraction and confirmed to be **identical truncated partial copies** (~22% of the book, cutting off mid-sentence at paragraph 679). They are flagged as duplicates in `.book-cache/manifest.json`; the complete 370-page PDF of *Inspired (2nd Ed.)* is used as canonical.
- **Note on `The History and Evolution of Product Management.pdf`:** Standalone illustrated booklet by Rafayel Mkrtchyan whose timeline (Prehistory through 2000s–2010s) closely parallels pp. 42–54 of *Empower Part A* with its own introductory framing; both are indexed and cited accurately.

| # | Filename | Format | Size | Pages | Chars Extracted | Method | Canonical Status | Course Short Title |
|---|---|---|---:|---:|---:|---|---|---|
| 1 | `A Theory of Human Motivation.pdf` | `.pdf` | 1.44 MB | 27 | 61,104 | `pymupdf_text` | Canonical | `Maslow` |
| 2 | `Agile Machine Learning.pdf` | `.pdf` | 4.04 MB | 257 | 535,453 | `pymupdf_text` | Canonical | `Agile ML` |
| 3 | `Crossing the Chasm by Geoffrey Moore.pdf` | `.pdf` | 3.25 MB | 288 | 453,300 | `pymupdf_text` | Canonical | `Crossing the Chasm` |
| 4 | `Data Science for Business_ What you need to know about data mining and data-analytic thinking.pdf` | `.pdf` | 18.74 MB | 409 | 897,828 | `pymupdf_text` | Canonical | `Data Science for Business` |
| 5 | `Don’t Make Me Think by Steve Krug.pdf` | `.pdf` | 8.50 MB | 214 | 279,864 | `pymupdf_text` | Canonical | `Don't Make Me Think` |
| 6 | `Emotional Intelligence 2.0.pdf` | `.pdf` | 10.67 MB | 280 | 250,850 | `pymupdf_text` | Canonical | `EQ 2.0` |
| 7 | `Emotional Intelligence.pdf` | `.pdf` | 1.99 MB | 661 | 837,053 | `pymupdf_text` | Canonical | `Emotional Intelligence` |
| 8 | `Hacking Growth -  How Today’s Fastest-Growing Companies Drive Breakout Success by Sean Ellis.pdf` | `.pdf` | 8.41 MB | 329 | 583,907 | `pymupdf_text` | Canonical | `Hacking Growth` |
| 9 | `Hooked - How to Build Habit-Forming Products by Nir Eyal.pdf` | `.pdf` | 6.75 MB | 535 | 274,168 | `pymupdf_text` | Canonical | `Hooked` |
| 10 | `Inspired - How to Create Tech Products Customers Love by Marty Cagan.pdf` | `.pdf` | 1.89 MB | 370 | 487,039 | `pymupdf_text` | **Canonical (2nd Ed.)** | `Inspired` |
| 11 | `Inspired - How to Create Tech Products Customers Love by Marty Cagan.docx` | `.docx` | 0.10 MB | 1 | 108,201 | `docx_xml` | Duplicate / Partial (22.2%) | *(Superseded by #10)* |
| 12 | `Inspired - How to Create Tech Products Customers Love by Marty Cagan(1).docx` | `.docx` | 0.10 MB | 1 | 108,201 | `docx_xml` | Duplicate / Partial (22.2%) | *(Superseded by #10)* |
| 13 | `Part A - Empowering Product Success.pdf` | `.pdf` | 21.49 MB | 54 | 141,839 | `windows_ocr` | Canonical (*Empower*) | `Empower Part A` |
| 14 | `Part B - The Product Manager Role.pdf` | `.pdf` | 14.19 MB | 40 | 103,265 | `windows_ocr` | Canonical (*Empower*) | `Empower Part B` |
| 15 | `Part C -  The Rise of Lean and Agile.pdf` | `.pdf` | 1.35 MB | 66 | 162,072 | `pymupdf_text` | Canonical (*Empower*) | `Empower Part C` |
| 16 | `Part D - Empowering People (5).pdf` | `.pdf` | 9.28 MB | 33 | 87,911 | `windows_ocr` | Canonical (*Empower*) | `Empower Part D` |
| 17 | `Part E - Discovery Sprint -  The First Two Steps (2).pdf` | `.pdf` | 12.39 MB | 39 | 85,928 | `windows_ocr` | Canonical (*Empower*) | `Empower Part E` |
| 18 | `Sprint- How to Solve Big Problems and Test New Ideas in Just Five Days by Jake Knapp.pdf` | `.pdf` | 10.93 MB | 280 | 341,948 | `pymupdf_text` | Canonical | `Sprint` |
| 19 | `The Design of Everyday Things by Don Norman.pdf` | `.pdf` | 2.31 MB | 369 | 762,956 | `pymupdf_text` | Canonical | `Design of Everyday Things` |
| 20 | `The Four Steps to the Epiphany - Successful Strategies for Products that Win  by Steven Gary Blank.pdf` | `.pdf` | 42.34 MB | 291 | 728,620 | `pymupdf_text` | Canonical | `Four Steps` |
| 21 | `The History and Evolution of Product Management.pdf` | `.pdf` | 15.77 MB | 12 | 28,925 | `windows_ocr` | Canonical (Standalone) | `History of PM` |
| 22 | `The Lean Product Playbook - How to Innovate with Minimum Viable Products and Rapid Customer Feedback by Dan Olsen.pdf` | `.pdf` | 5.67 MB | 334 | 592,304 | `pymupdf_text` | Canonical | `Lean Product Playbook` |
| 23 | `The Lean Startup - How Today’s Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses by Eric Ries.pdf` | `.pdf` | 1.98 MB | 296 | 518,319 | `pymupdf_text` | Canonical | `Lean Startup` |
| 24 | `The Principles of Scientific Management by Frederick Winslow Taylor (z-lib.org).pdf` | `.pdf` | 0.19 MB | 76 | 220,708 | `pymupdf_text` | Canonical | `Scientific Management` |

**Total Indexed Corpus:** **22 unique canonical sources** | **5,244 pages** | **8,546,161 characters** of searchable text.

---

## 2. Knowledge Tree Architecture Overview

The curriculum is structured as **7 Pillars (Trunk)** branching into **25 Ordered Topics (Branches)**. Every topic builds explicitly on prior topics (`buildsOn`), cross-links to related branches (`connections`), and synthesizes concrete mechanics across multiple books.

```mermaid
flowchart TD
    P1["Pillar 1: Product Operating Model & PM Mandate (1.1 - 1.3)"]
    P2["Pillar 2: Customer Discovery & Value Proposition (2.1 - 2.4)"]
    P3["Pillar 3: Human-Centered UX & Habit Psychology (3.1 - 3.3)"]
    P4["Pillar 4: Lean Validation, Sprints & Agile Delivery (4.1 - 4.4)"]
    P5["Pillar 5: Product Analytics, Data Science & Agile ML (5.1 - 5.4)"]
    P6["Pillar 6: Go-To-Market, Chasm Crossing & Growth Loops (6.1 - 6.4)"]
    P7["Pillar 7: Product Leadership, Influence & EQ (7.1 - 7.3)"]

    P1 --> P2
    P1 --> P4
    P1 --> P7
    P2 --> P3
    P2 --> P4
    P2 --> P6
    P3 --> P4
    P3 --> P6
    P4 --> P5
    P4 --> P6
    P5 --> P6
    P5 --> P7
    P6 --> P7
```

| Pillar | Trunk Theme | Ordered Topics | Count |
|---|---|---|---:|
| **Pillar 1** | Product Foundations, Operating Models & The PM Mandate | `1.1`, `1.2`, `1.3` | 3 |
| **Pillar 2** | Customer Discovery, Problem Space & Value Proposition | `2.1`, `2.2`, `2.3`, `2.4` | 4 |
| **Pillar 3** | Human-Centered Design, Usability & Habit Psychology | `3.1`, `3.2`, `3.3` | 3 |
| **Pillar 4** | Lean Validation, Design Sprints & Agile Delivery | `4.1`, `4.2`, `4.3`, `4.4` | 4 |
| **Pillar 5** | Product Analytics, Data-Analytic Thinking & Agile ML | `5.1`, `5.2`, `5.3`, `5.4` | 4 |
| **Pillar 6** | Go-To-Market, Crossing the Chasm & Compounding Growth | `6.1`, `6.2`, `6.3`, `6.4` | 4 |
| **Pillar 7** | Product Leadership, Influence & Emotional Intelligence | `7.1`, `7.2`, `7.3` | 3 |
| **Total** | | | **25** |

---

## 3. Master Knowledge Tree (Pillars -> Ordered Topics)

---

### Pillar 1: Product Foundations, Operating Models & The PM Mandate
*Why modern tech product teams exist, how they invert industrial command-and-control management, what the PM owns vs. does not own, and how outcome-driven strategy replaces feature roadmaps.*

#### Topic 1.1 — From Scientific Management & Feature Factories to Empowered Product Teams *(Phase 2 First Complete Lesson)*
- **Source Books & Chapters:**
  - `[Scientific Management — Introduction; Ch. 1: Fundamentals of Scientific Management; Ch. 2: The Principles of Scientific Management]`
  - `[History of PM — Prehistory through 2000s–2010s (pp. 3–11)]`
  - `[Empower Part A — The Bad, Ugly Approach (pp. 1–9); The Anatomy of Successful Products & Ugly Truths (pp. 19–35); History & Evolution (pp. 42–54)]`
  - `[Empower Part C — Things Before Agile: Code & Fix, Waterfall, Spiral; The Rise of Agile (pp. 1–17)]`
  - `[Inspired — Ch. 1: Behind Every Great Product; Ch. 6: The Root Causes of Failed Product Efforts; Ch. 7: Beyond Lean and Agile; Ch. 8: Key Concepts; Ch. 9: Principles of Strong Product Teams]`
- **Concrete Skill / Decision Taught:**
  - Diagnose whether a team operates under Taylorist/waterfall "feature-factory" mechanics (management dictates outputs -> engineers build -> late testing) versus an empowered product team ("missionaries" solving problems via continuous dual-track discovery and delivery).
  - Evaluate any product initiative up front against the **4 Product Risks** (Value, Usability, Feasibility, Business Viability) and audit an org against Cagan's **10 Root Causes of Failed Product Efforts** (funding business cases, waterfall masked as Agile, late customer validation, output roadmaps).
  - Trace how Neil McElroy's 1931 P&G "Brand Man" memo and Toyota's *Genchi Genbutsu* / Lean manufacturing bridged industrial management into modern customer-centric PM.
- **Cross-Book Synthesis & Trade-offs:** Contrasts Frederick Taylor's deliberate separation of "planning/thinkers" from "execution/doers" (optimal for deterministic industrial pig-iron/factory tasks) with Cagan's and Mkrtchyan's core thesis that software product work is high-uncertainty discovery where separating thinkers from builders destroys innovation. Compares Cagan's "Beyond Lean and Agile" (why Scrum delivery alone still builds the wrong thing) with Mkrtchyan's historical transition from Waterfall/Spiral to Agile/Lean.
- **Prerequisites (`buildsOn`):** None *(Root Node)*
- **Cross-Branch Connections (`connections`):** `1.2`, `1.3`, `4.4`, `7.2`

#### Topic 1.2 — Defining the PM Role, Four Deep Competencies & Cross-Functional Boundaries
- **Source Books & Chapters:**
  - `[Inspired — Ch. 3–5: Startups, Growth-Stage & Enterprise; Ch. 10: The Product Manager; Ch. 11: The Product Designer; Ch. 12: The Engineers; Ch. 13: Product Marketing Managers; Ch. 14: Supporting Roles; Ch. 19: The Delivery Manager Role]`
  - `[Empower Part B — The CEO of the Product Myth (pp. 1–7); Four Domain Expertises: Customer, Market, Business, Industry (pp. 11–20); Startup/Emerging/Enterprise Stages (pp. 20–24); What a PM Is Not (pp. 25–30); The Product Organization Ladder (pp. 31–35)]`
- **Concrete Skill / Decision Taught:**
  - Audit and rebalance a PM's weekly time across the **4 non-delegable deep knowledges** (Customer, Data, Business/Stakeholders, Market/Industry) and explicit ownership of **Value + Business Viability** (while Designer owns Usability and Tech Lead owns Feasibility).
  - Draw hard operational boundaries to avoid slipping into anti-role traps: Backlog Clerk / Jira Administrator, Scrum Product Owner-only, Project/Delivery Manager, Engineering Manager, Designer, or PMM — and debunk the "CEO of the Product" myth (accountability without formal authority).
  - Adapt PM priorities and artifacts across **Startup** (finding PMF), **Growth/Emerging** (scaling repeatable teams), and **Enterprise** (overcoming the innovator's dilemma).
- **Cross-Book Synthesis & Trade-offs:** Synthesizes Cagan's 4 PM competencies (Customer, Data, Business, Market/Industry) with Mkrtchyan's 5 domain diagnostics and career-ladder progression (APM -> VP Product), explicitly comparing where Cagan warns against the "Product Owner" reduction while Agile/Scrum frameworks use PO terminology.
- **Prerequisites (`buildsOn`):** `1.1`
- **Cross-Branch Connections (`connections`):** `1.3`, `7.1`, `7.2`

#### Topic 1.3 — Product Vision, Strategy, Principles & Outcome-Driven OKRs (Replacing Feature Roadmaps)
- **Source Books & Chapters:**
  - `[Inspired — Ch. 22: The Problems with Product Roadmaps; Ch. 23: The Alternative to Roadmaps; Ch. 24: Product Vision and Product Strategy; Ch. 25: Principles of Product Vision; Ch. 26: Principles of Product Strategy; Ch. 27: Product Principles; Ch. 28: The OKR Technique; Ch. 29: Product Team Objectives; Ch. 30: Product Objectives @ Scale; Ch. 60: Weaning an Organization Off Roadmaps]`
  - `[Empower Part E — Defining The Desired Outcomes (pp. 9–26): Outcome Formula, 4 Outcome Types (Growth, Engagement, Operational, Technology), OKR Framework, Monday Commitments Meeting]`
- **Concrete Skill / Decision Taught:**
  - Separate **Product Vision** (2–5 year inspiring future state) from **Product Strategy** (sequenced target markets/bets to realize the vision) and **Product Principles** (explicit value trade-off tie-breakers, e.g., eBay buyer vs. seller).
  - Write falsifiable Desired Outcomes using Mkrtchyan's formula (`Outcome = Qualitative Objective + Quantitative Measure + Deadline`) and Cagan's OKR discipline, replacing output-based feature roadmaps while still honoring genuine **High-Integrity Commitments** when hard dates exist.
  - Execute a step-by-step migration plan to wean an executive team off feature roadmaps without triggering a trust revolt.
- **Cross-Book Synthesis & Trade-offs:** Pairs Cagan's structural distinction between Vision, Strategy, Principles, and High-Integrity Commitments with Mkrtchyan's concrete 4-category Outcome taxonomy (Growth, Engagement [Activity/Conversion/Retention], Operational, Technology) and weekly Monday Commitments cadence.
- **Prerequisites (`buildsOn`):** `1.1`, `1.2`
- **Cross-Branch Connections (`connections`):** `2.1`, `2.3`, `5.1`, `7.3`

---

### Pillar 2: Customer Discovery, Problem Space & Value Proposition
*Separating customer problems from premature solutions, grounding target segments in real human motivation, prioritizing underserved needs, and running unbiased discovery interviews.*

#### Topic 2.1 — Problem Space vs. Solution Space & The Customer Development Model
- **Source Books & Chapters:**
  - `[Lean Product Playbook — Ch. 1: Achieving Product-Market Fit with the Lean Product Process (PMF Pyramid); Ch. 2: Problem Space versus Solution Space]`
  - `[Four Steps — Ch. 1: The Path to Disaster (Product Development Model); Ch. 2: The Path to Epiphany (Customer Development Model); Ch. 3: Customer Discovery (Phases 0–1: Get Buy-In, State Hypotheses, Earlyvangelists)]`
  - `[Empower Part C — Customer Development Methodology & Business Plan vs. Business Model (pp. 26–37); Problem-Space vs. Solution-Space (pp. 46–48)]`
  - `[Empower Part E — Problem Space vs. Solution Space (pp. 3–5); The Notion of Problem Statement (pp. 27–28)]`
- **Concrete Skill / Decision Taught:**
  - Separate Problem Space (customer needs, jobs, pain) from Solution Space (features, architectures, UI) before scoping a single ticket (Space Pen vs. Pencil, Apple case).
  - Diagnose when executing the traditional Product Development sequence ("Concept -> Build -> Alpha/Beta -> Ship") triggers Blank's startup "Death Spiral" (Webvan case), and run **Customer Development** in parallel with Product Development.
  - Draft testable **Problem Statements** (`WE ASSUME THAT <target customer> FEEL <pain>...`) and identify **Earlyvangelists** (customers who recognize the problem, actively seek a fix, cobbled together a makeshift workaround, and control budget).
- **Cross-Book Synthesis & Trade-offs:** Aligns Dan Olsen's 5-layer Product-Market Fit Pyramid (Target Customer + Underserved Needs in Problem Space; Value Prop + Feature Set + UX in Solution Space) with Steve Blank's 4-Step Customer Development engine (Discovery -> Validation -> Creation -> Company Building), clarifying when the traditional Product Development model *does* work (well-known existing markets with established customers) vs. when it fails catastrophically.
- **Prerequisites (`buildsOn`):** `1.1`, `1.3`
- **Cross-Branch Connections (`connections`):** `2.2`, `2.3`, `4.1`, `6.1`

#### Topic 2.2 — Market Segmentation, Target Customers & Human Motivation Hierarchies
- **Source Books & Chapters:**
  - `[Lean Product Playbook — Ch. 3: Determine Your Target Customer (Segmentation, Users vs. Buyers, Technology Adoption Life Cycle, Personas); Ch. 4: Customer Benefit Ladders & Hierarchies of Needs (pp. 61–68)]`
  - `[Maslow — Sections I–IV: Introduction, The Basic Needs (Physiological, Safety, Love, Esteem, Self-Actualization), Further Characteristics of Basic Needs, Summary (pp. 1–26)]`
  - `[Four Steps — Ch. 3: Market Type Hypotheses — Existing, Resegmented, New Market (pp. 52–69); Appendix B: Market Type Analysis]`
  - `[Inspired — Ch. 35: Opportunity Assessment (Target Market); Ch. 39: Customer Discovery Program (Single Target Market & Reference Customers)]`
- **Concrete Skill / Decision Taught:**
  - Segment target audiences using demographic, psychographic, behavioral, and needs-based criteria while explicitly separating **Users**, **Economic Buyers**, and **Decision Influencers**.
  - Build **Customer Benefit Ladders** grounded in Maslow's actual psychological paper — applying his crucial real-world caveats (partial satisfaction rather than all-or-nothing steps, multi-motivated behavior, relative prepotency, and reversals) rather than pop-psychology pyramid caricatures.
  - Classify your **Market Type** (Existing Market, Resegmented Niche/Low-Cost Market, or New Market) because Market Type dictates customer acquisition cost, positioning, sales cycle, and launch strategy.
- **Cross-Book Synthesis & Trade-offs:** Connects Maslow's foundational motivation theory directly into Dan Olsen's Benefit Ladders and Steve Blank's Market Type matrix, contrasting B2C persona-driven segmentation with Cagan's B2B "Single Target Market / 6 Reference Customers" discipline.
- **Prerequisites (`buildsOn`):** `2.1`
- **Cross-Branch Connections (`connections`):** `2.3`, `3.3`, `6.1`

#### Topic 2.3 — Prioritizing Underserved Needs & Crafting Differentiated Value Propositions
- **Source Books & Chapters:**
  - `[Lean Product Playbook — Ch. 4: Importance vs. Satisfaction Framework, Opportunity Score, Customer Value Created, Kano Model (pp. 69–90); Ch. 5: Define Your Value Proposition (Strategy Means Saying No, Search Engines / Cuil / Flip Cases)]`
  - `[Inspired — Ch. 35: Opportunity Assessment Technique; Ch. 36: Customer Letter Technique (Amazon PR-FAQ); Ch. 37: Startup Canvas Technique]`
- **Concrete Skill / Decision Taught:**
  - Plot customer needs on the **Importance vs. Satisfaction** 2x2 to target high-importance / low-satisfaction underserved opportunities (and reject "competitive table-stakes bloodbaths" or low-importance distractions), computing Opportunity Scores (`Importance × (1 - Satisfaction)`).
  - Categorize benefits with the **Kano Model** (Must-Haves, Performance Benefits, Delighters) accounting for competitive erosion over time (yesterday's delighter becomes today's must-have).
  - Construct a crisp **Value Proposition Table** vs. named competitors ("Strategy means saying No") and frame the opportunity via Cagan's 4-question **Opportunity Assessment** or Amazon-style **Customer Letter**.
- **Cross-Book Synthesis & Trade-offs:** Combines Dan Olsen's quantitative Importance-vs-Satisfaction + Kano value proposition grid with Marty Cagan's lightweight discovery framing artifacts (Opportunity Assessment, Customer Letter, Startup Canvas), showing when quantitative need-scoring beats narrative framing and vice versa.
- **Prerequisites (`buildsOn`):** `2.1`, `2.2`
- **Cross-Branch Connections (`connections`):** `1.3`, `2.4`, `4.1`, `6.2`

#### Topic 2.4 — Conducting Unbiased Customer Discovery Interviews & Field Research
- **Source Books & Chapters:**
  - `[Empower Part E — Customer Discovery Interviews: 4 Interview Types (Idea Stage, Competitor Users, Existing, Churned), End-to-End Guide, CloudSword & PlayEngine B2B Interview Templates (pp. 29–39)]`
  - `[Inspired — Ch. 39: Customer Discovery Program; Ch. 41: Customer Interviews; Ch. 43: The Power of Customer Misbehavior]`
  - `[Lean Product Playbook — Ch. 9: Recruiting Target Customers, Open vs. Closed Questions, Avoiding Leading Questions, Capturing & Synthesizing Feedback (pp. 172–186)]`
  - `[Four Steps — Ch. 3: Phases 2–4 (Test Problem Hypotheses, Test Product Concept, Verify)]`
- **Concrete Skill / Decision Taught:**
  - Design and facilitate discovery interviews tailored to context (idea-stage, competitor-user, existing-user, churned-user) using concrete question banks without pitching solutions or asking hypothetical "would you buy?" leading questions.
  - Spot high-signal behavioral evidence — current workarounds, dollar/time cost of pain, and **Customer Misbehavior** (users hacking your product for unintended jobs) — and synthesize raw transcripts into confirmed vs. falsified problem hypotheses.
- **Cross-Book Synthesis & Trade-offs:** Synthesizes Steve Blank's strict separation of Phase 2 (Problem presentation — zero product pitching!) from Phase 3 (Product presentation), Rafayel Mkrtchyan's turnkey B2B interview scripts, Dan Olsen's open-vs-closed question discipline, and Marty Cagan's ongoing weekly customer cadence + Reference Customer partnerships.
- **Prerequisites (`buildsOn`):** `2.1`, `2.2`, `2.3`
- **Cross-Branch Connections (`connections`):** `3.2`, `4.2`, `4.3`

---

### Pillar 3: Human-Centered Design, Usability & Habit Psychology
*Turning validated value propositions into products humans effortlessly understand, rarely misuse, and return to habitually and ethically.*

#### Topic 3.1 — Mental Models, Affordances, Signifiers & Bridging the Gulfs of Execution and Evaluation
- **Source Books & Chapters:**
  - `[Design of Everyday Things — Ch. 1: Psychopathology of Everyday Things (Affordances, Signifiers, Mapping, Feedback, Conceptual Models, System Image); Ch. 2: Psychology of Everyday Actions (7 Stages of Action, Gulfs of Execution & Evaluation, Visceral/Behavioral/Reflective Processing); Ch. 3: Knowledge in the Head and in the World; Ch. 4: Constraints, Discoverability & Feedback; Ch. 7: Design in the World of Business (Incremental vs. Radical Innovation)]`
  - `[Lean Product Playbook — Ch. 8: Apply the Principles of Great UX Design (UX Design Iceberg: Conceptual Design, IA, Interaction Design, Visual Design, Copy)]`
- **Concrete Skill / Decision Taught:**
  - Diagnose interaction breakdowns using Don Norman's **7 Stages of Action** to distinguish **Gulf of Execution** failures (user cannot figure out what actions are possible) from **Gulf of Evaluation** failures (user cannot interpret system state after acting).
  - Apply **Affordances vs. Signifiers**, **Natural Mapping**, **Knowledge in the World vs. Head**, and Norman's **4 Constraints** (Physical, Cultural, Semantic, Logical + Interlocks/Lockins/Lockouts) to make the right path obvious.
  - Evaluate UX holistically across Olsen's **UX Design Iceberg** so teams fix broken Conceptual Design and Information Architecture before repainting Visual Design.
- **Cross-Book Synthesis & Trade-offs:** Connects Don Norman's deep cognitive psychology (3 levels of processing, System Image vs. Designer's Model vs. User's Mental Model) to Dan Olsen's product-team UX Iceberg, addressing Norman's Ch. 7 tension between human-centered iterative improvement (incremental) and technology-led radical leaps.
- **Prerequisites (`buildsOn`):** `2.3`
- **Cross-Branch Connections (`connections`):** `3.2`, `3.3`, `4.2`

#### Topic 3.2 — Designing for Scannability, Error Prevention & Rapid Usability Testing
- **Source Books & Chapters:**
  - `[Don't Make Me Think — Ch. 1–7: Krug's First Law, Scanning/Satisficing/Muddling Through, Billboard Design 101, Mindless Choices, Omit Needless Words, Navigation & Trunk Test, Home Page Big Bang; Ch. 8–9: Ending Usability Debates & DIY 3-User Usability Testing; Ch. 10–13: Mobile, Common Courtesy / Reservoir of Goodwill, Accessibility, Making Usability Happen]`
  - `[Design of Everyday Things — Ch. 5: Human Error? No, Bad Design (Slips vs. Mistakes, Action-Based/Memory-Lapse/Rule-Based/Knowledge-Based Errors, Designing for Error, Paradox of Automation); Ch. 6: Design Thinking & Double-Diamond Model]`
  - `[Inspired — Ch. 50: Testing Usability]`
  - `[Lean Product Playbook — Ch. 9: 5-User Testing, Ramen User Testing, Usability vs. Product-Market Fit (pp. 167–190)]`
- **Concrete Skill / Decision Taught:**
  - Audit interfaces for real-world user behavior (**scanning, satisficing, muddling through**) using Krug's **Trunk Test**, word-pruning rules, and **Reservoir of Goodwill** checklist, plus accessibility and mobile touch-ergonomics fundamentals.
  - Classify user errors using Norman's **Slips** (right goal, wrong execution) vs. **Mistakes** (wrong mental model/goal) to apply the right fix (undo/constraints for slips vs. clearer conceptual model/information for mistakes).
  - End internal opinion deadlocks ("religious debates") by running Krug's 1-day, 3-to-5-user DIY usability test — and strictly separating **Usability failures** from **Value / Product-Market Fit failures**.
- **Cross-Book Synthesis & Trade-offs:** Compares Steve Krug's pragmatic, guerrilla "3 users once a month, fix the biggest 3 issues" testing discipline with Don Norman's systematic cognitive error taxonomy and Dan Olsen's / Marty Cagan's strict diagnostic separation between Usability Risk (can they use it?) and Value Risk (do they want it?).
- **Prerequisites (`buildsOn`):** `3.1`
- **Cross-Branch Connections (`connections`):** `2.4`, `4.2`, `4.3`, `6.3`

#### Topic 3.3 — Engineering Ethical Habit-Forming Products (The Hook Model)
- **Source Books & Chapters:**
  - `[Hooked — Ch. 1: The Habit Zone; Ch. 2: Trigger (External & Internal); Ch. 3: Action (Fogg B=MAT & 6 Simplicity Factors); Ch. 4: Variable Reward (Tribe, Hunt, Self); Ch. 5: Investment (Stored Value & IKEA Effect); Ch. 6: What Are You Going to Do with This? (Manipulation Matrix); Ch. 7: Case Study — The Bible App; Ch. 8: Habit Testing (Identify, Codify, Modify)]`
  - `[Hacking Growth — Ch. 6: Ins and Outs of Triggers & Fogg Behavior Model (pp. 218–221); Ch. 7: Building Habits & Experiential Rewards (pp. 242–253)]`
  - `[Maslow — Section II: Love/Belonging, Esteem & Self-Actualization Drives (pp. 11–16)]`
  - `[Design of Everyday Things — Ch. 7: The Moral Obligations of Design (pp. 310–312)]`
- **Concrete Skill / Decision Taught:**
  - Determine if a product genuinely sits inside the **Habit Zone** (Frequency × Perceived Utility) — avoiding forced habit loops on infrequent-use products.
  - Architect complete 4-phase **Hook Loops**: pair External Triggers with recurring **Internal Triggers** (emotions/routines), remove friction across Fogg's 6 Simplicity Factors (Time, Money, Physical Effort, Brain Cycles, Social Deviance, Non-Routine), design authentic **Variable Rewards** (Tribe, Hunt, Self), and ask for small **Investments** that load the next trigger and accrue stored value.
  - Evaluate ethical legitimacy with Eyal's **Manipulation Matrix** (Facilitator vs. Peddler/Entertainer/Dealer) and measure habit formation using the **Habit Testing** 5% habitual-user benchmark.
- **Cross-Book Synthesis & Trade-offs:** Integrates Nir Eyal's Hook Model with Maslow's deeper motivational drives (explaining *why* Rewards of the Tribe/Self map to Belonging, Esteem, and Self-Actualization), Sean Ellis's growth-focused onboarding triggers, and Don Norman's ethical design mandate.
- **Prerequisites (`buildsOn`):** `2.2`, `3.1`
- **Cross-Branch Connections (`connections`):** `6.3`, `6.4`

---

### Pillar 4: Lean Validation, Design Sprints & Agile Delivery
*De-risking leap-of-faith assumptions through the cheapest possible prototypes, running structured 5-day sprints, making evidence-based pivot decisions, and executing via continuous small-batch Agile delivery.*

#### Topic 4.1 — Leap-of-Faith Assumptions, The 4 Risks & Selecting the Right MVP / Prototype
- **Source Books & Chapters:**
  - `[Lean Startup — Ch. 1–4: Start, Define, Learn, Experiment; Ch. 5: Leap (Value & Growth Hypotheses, Genchi Genbutsu); Ch. 6: Test (Video/Dropbox, Concierge, Wizard of Oz MVPs)]`
  - `[Lean Product Playbook — Ch. 6: Specify Your MVP Feature Set (ROI Prioritization, Story Points, Must-Have + Differentiator Slice); Ch. 7: Create Your MVP Prototype (Matrix of MVP Tests: Qual/Quant × Marketing/Product)]`
  - `[Inspired — Ch. 33–34: Principles & Overview of Product Discovery; Ch. 42: Concierge Test; Ch. 45–49: 4 Prototype Types (Feasibility, User, Live-Data, Hybrid); Ch. 51–56: Testing Value (Demand, Qual, Quant), Feasibility & Business Viability]`
- **Concrete Skill / Decision Taught:**
  - Decompose any product bet into its riskiest **Leap-of-Faith Assumptions** (Value Hypothesis, Growth Hypothesis, Feasibility, Usability, and Business Viability across Legal/Finance/Sales/Security).
  - Select the lowest-cost test from Olsen's **MVP Test Matrix** (Smoke Test, Landing Page, Fake Door, Wireframe, Clickable Prototype, Concierge, Wizard of Oz) and Cagan's **4 Prototype Types** (Feasibility, User, Live-Data, Hybrid) — instead of equating "MVP" with a buggy production V1 release.
  - Scope an MVP slice that cuts horizontally across Functionality, Reliability, Usability, and Delight (Olsen's pyramid slice) rather than shipping purely functional-only software.
- **Cross-Book Synthesis & Trade-offs:** Directly reconciles a major PM debate: Eric Ries's "MVP" (often misinterpreted by teams as a stripped-down shipped product) vs. Marty Cagan's explicit argument in *Inspired* that an MVP should almost always be a **prototype** (10x faster/cheaper to iterate), bridged cleanly by Dan Olsen's 2x2 Matrix of Marketing vs. Product MVP Tests.
- **Prerequisites (`buildsOn`):** `2.1`, `2.3`
- **Cross-Branch Connections (`connections`):** `4.2`, `4.3`, `4.4`, `5.2`

#### Topic 4.2 — Running 5-Day Design Sprints & Structured Discovery Sprints
- **Source Books & Chapters:**
  - `[Sprint — Set the Stage (Challenge, Team, Decider/Facilitator, Time & Space); Monday (Start at the End, Map, Ask the Experts, HMW, Target); Tuesday (Lightning Demos, 4-Step Sketch); Wednesday (Sticky Decision, Rumble, Storyboard); Thursday (Fake It / Goldilocks Prototype); Friday (5-User Small Data, Five-Act Interview, Pattern Board); Liftoff & Checklists]`
  - `[Inspired — Ch. 38: Story Map Technique; Ch. 58: Discovery Sprint Technique]`
  - `[Empower Part E — The Discovery Sprint Process: 6 Steps (pp. 5–8)]`
- **Concrete Skill / Decision Taught:**
  - Decide when a high-stakes, ambiguous, or cross-departmentally stuck problem warrants a dedicated **5-day Google Ventures Design Sprint** vs. regular continuous discovery.
  - Run Monday–Friday mechanics rigorously: replace open group brainstorming ("groupthink") with **Note-and-Vote**, individual **4-Step Sketching** (Notes -> Ideas -> Crazy 8s -> Solution Sketch), **Art Museum + Heat Map + Supervote** by the Decider, **Goldilocks-quality facade prototyping**, and **Five-Act Interviews** with 5 target users on Friday.
- **Cross-Book Synthesis & Trade-offs:** Compares Jake Knapp's canonical 5-day timeboxed Design Sprint (best for big, cross-functional, high-risk moments) with Marty Cagan's Ch. 58 advice (use Discovery Sprints strategically as a catalyst/transformation tool, not as a permanent replacement for ongoing weekly discovery) and Mkrtchyan's 6-step Outcome-anchored Discovery Sprint.
- **Prerequisites (`buildsOn`):** `2.4`, `3.2`, `4.1`
- **Cross-Branch Connections (`connections`):** `4.3`, `4.4`

#### Topic 4.3 — Innovation Accounting, Customer Validation & The Pivot-or-Persevere Decision
- **Source Books & Chapters:**
  - `[Lean Startup — Ch. 7: Measure (Innovation Accounting, Baseline -> Tuning -> Pivot/Persevere, Vanity vs. Actionable Metrics, 3 A's: Actionable/Accessible/Auditable, Cohort Analysis); Ch. 8: Pivot (or Persevere) (10 Pivot Types & Runway Measured in Pivots)]`
  - `[Lean Product Playbook — Ch. 10: Iterate and Pivot to Improve Product-Market Fit (Hypothesize-Design-Test-Learn Loop); Ch. 11: MarketingReport.com End-to-End Case Study]`
  - `[Four Steps — Ch. 4: Customer Validation (Phases 1–4: Get Ready to Sell, Sell to Visionaries, Develop Positioning, Verify or Loop Back to Discovery)]`
- **Concrete Skill / Decision Taught:**
  - Replace misleading cumulative vanity metrics with **Innovation Accounting** (establish MVP baseline -> tune the engine via cohort splits -> evaluate progress against learning milestones).
  - Run a structured **Pivot-or-Persevere** review diagnosing which of Ries's **10 Pivot Types** (Zoom-In, Zoom-Out, Customer Segment, Customer Need, Platform, Business Architecture, Value Capture, Engine of Growth, Channel, Technology) fits the evidence — or whether to loop back from Customer Validation to Customer Discovery per Blank's strict exit gate (repeatable orders before hiring a sales force).
- **Cross-Book Synthesis & Trade-offs:** Connects Eric Ries's quantitative Innovation Accounting & 10-pivot taxonomy with Steve Blank's B2B commercial proof threshold (Customer Validation = repeatable sales roadmap with real purchase orders) and Dan Olsen's qualitative-to-quantitative *Hypothesize-Design-Test-Learn* loop.
- **Prerequisites (`buildsOn`):** `4.1`
- **Cross-Branch Connections (`connections`):** `5.1`, `6.1`, `6.3`

#### Topic 4.4 — Continuous Delivery, Small Batches & Agile Execution (Scrum, Kanban, Quality & Pace)
- **Source Books & Chapters:**
  - `[Lean Product Playbook — Ch. 12: Build Your Product Using Agile Development (Scrum vs. Kanban, Story Sizing, QA, TDD, CI/CD)]`
  - `[Lean Startup — Ch. 9: Batch (Small Batch Economics & Envelope-Stuffing Proof); Ch. 11: Adapt (Andon Cord & Proportional Five Whys)]`
  - `[Empower Part C — The Rise of Agile & Lean Manufacturing / Five Whys (pp. 11–25)]`
  - `[Inspired — Ch. 8: Continuous Discovery & Delivery; Ch. 65: Top Reasons for Loss of Innovation; Ch. 66: Top Reasons for Loss of Velocity]`
  - `[Agile ML — Ch. 3: Continuous Delivery; Ch. 4: Business-Driven Scrum Cadence & Sprint Communication; Ch. 8: Sustainable Development Pace; Ch. 10: Simplicity (Avoiding Underspecified Tasks & Deadly Conjunctions); Ch. 12: Tuning and Adjusting / Five Whys]`
- **Concrete Skill / Decision Taught:**
  - Choose **Scrum** (fixed-cadence sprints for cohesive product discovery/delivery) vs. **Kanban** (WIP-limited continuous flow for ops, support, or uneven intake) using Olsen's decision criteria.
  - Shrink batch sizes to accelerate learning, isolate defects early, and cut rework; write crisp, unambiguous user stories avoiding Carter & Hurst's "deadly conjunctions" and hidden cross-task assumptions.
  - Protect long-term velocity by enforcing **Sustainable Pace**, automated CI/CD quality gates, **Andon Cord** stop-the-line norms, and **Five Whys** root-cause adjustments proportional to incident cost.
- **Cross-Book Synthesis & Trade-offs:** Unifies Ries's Lean manufacturing small-batch theory with Olsen's practical Scrum vs. Kanban mechanics, Cagan's velocity-loss diagnostics (technical debt, slow release cycles, missing PM/design prep), and Carter & Hurst's concrete engineering execution rituals (2-week sprint email transparency, pace adjustments).
- **Prerequisites (`buildsOn`):** `1.1`, `4.1`
- **Cross-Branch Connections (`connections`):** `5.3`, `5.4`, `7.2`

---

### Pillar 5: Product Analytics, Data-Analytic Thinking & Agile ML
*Moving from gut intuition and vanity dashboards to causal business equations, predictive model literacy, expected-value decision engineering, and production Agile ML operations.*

#### Topic 5.1 — Product Analytics Architecture, AARRR Funnels & The Metric That Matters Most
- **Source Books & Chapters:**
  - `[Lean Product Playbook — Ch. 13: Measure Your Key Metrics (Oprah vs. Spock Qual+Quant, AARRR Pirate Metrics, Metric That Matters Most, Retention Curves, Equation of Your Business, LTV/CAC); Ch. 14: Lean Product Analytics Process, Friendster Case Study, A/B Testing]`
  - `[Hacking Growth — Ch. 2: Determining If Your Product Is Must-Have (40% Survey Rule, Core Value / Aha Moment); Ch. 3: Identifying Your Growth Levers (Fundamental Growth Equation, North Star Metric)]`
  - `[Lean Startup — Ch. 10: Grow (Three Engines of Growth: Sticky, Viral, Paid)]`
- **Concrete Skill / Decision Taught:**
  - Verify true product-market fit before pouring fuel on growth using Sean Ellis's **Must-Have Survey** (>=40% "very disappointed") paired with cohort **Retention Curves** that flatten to a positive asymptote (never scale a leaky bucket!).
  - Formulate the **Equation of Your Business**, select a single **North Star Metric** anchored in customer value delivery, and isolate the **Metric That Matters Most (MTMM)** at the current bottleneck in the AARRR funnel.
  - Pair quantitative analytics ("Spock": what/where/how much) with qualitative research ("Oprah": why) to generate high-leverage A/B test hypotheses.
- **Cross-Book Synthesis & Trade-offs:** Integrates Dan Olsen's AARRR + Retention-First optimization order (fix Retention before Acquisition!) with Sean Ellis's North Star Metric + Must-Have Survey and Eric Ries's Three Engines of Growth (explaining why trying to optimize all three engines simultaneously dilutes focus).
- **Prerequisites (`buildsOn`):** `1.3`, `4.3`
- **Cross-Branch Connections (`connections`):** `5.2`, `6.3`, `6.4`

#### Topic 5.2 — Data-Analytic Thinking, Predictive Modeling & Avoiding Overfitting
- **Source Books & Chapters:**
  - `[Data Science for Business — Ch. 1: Data-Analytic Thinking (Data as Strategic Asset); Ch. 2: Business Problems & 9 Canonical Data Mining Tasks + CRISP-DM Process; Ch. 3: Predictive Modeling & Supervised Segmentation (Entropy, Information Gain, Decision Trees); Ch. 4: Fitting a Model to Data (Linear/Logistic Regression, Objective Functions, SVM); Ch. 5: Overfitting & Its Avoidance (Holdout Data, Fitting Graphs, Cross-Validation, Learning Curves); Ch. 6: Similarity, Neighbors & Clusters]`
- **Concrete Skill / Decision Taught:**
  - Decompose real product problems (churn, lead scoring, fraud, recommendations, segmentation) into Provost & Fawcett's **9 Canonical Data Mining Tasks** (Classification, Regression, Similarity Matching, Clustering, Co-occurrence, Profiling, Link Prediction, Data Reduction, Causal Modeling) and manage delivery iteratively via **CRISP-DM**.
  - Ask the exact sharp PM questions that catch broken ML projects early: Is this supervised or unsupervised? What is the target variable and is there target leakage? What does the training-vs-holdout **Fitting Graph** show (overfitting vs. underfitting)? Does the **Learning Curve** justify spending money to collect more training data?
- **Cross-Book Synthesis & Trade-offs:** Grounds PMs in Provost & Fawcett's conceptual foundations of predictive modeling without requiring PhD math — clarifying when simple interpretable trees/logistic regression beat black-box models for product transparency and business iteration.
- **Prerequisites (`buildsOn`):** `5.1`
- **Cross-Branch Connections (`connections`):** `5.3`, `5.4`

#### Topic 5.3 — Decision-Analytic Thinking: Expected Value, Evaluation Curves & Causal Rigor
- **Source Books & Chapters:**
  - `[Data Science for Business — Ch. 7: Decision Analytic Thinking I (Why Accuracy Fails, Confusion Matrix, Cost-Benefit Matrix, Expected Value Framework); Ch. 8: Visualizing Model Performance (Profit Curves, ROC/AUC, Cumulative Response & Lift Curves); Ch. 9: Evidence & Probabilities (Bayes' Rule, Naive Bayes, Evidence Lift); Ch. 10: Representing & Mining Text (TF-IDF, N-grams, Topic Models); Ch. 11: Decision Analytic Thinking II (Expected Value Decomposition & Selection Bias); Ch. 12: Co-occurrence Lift, Profiling, Latent Matrix Reduction, Bias-Variance & Causal Viral Explanation; Ch. 13: Data Science & Business Strategy (Data Moats & Evaluating Proposals); Ch. 14: Humans in the Loop & Ethics; Appendix A & B: Proposal Review Guide]`
- **Concrete Skill / Decision Taught:**
  - Reject plain classification accuracy on unbalanced product problems (e.g., 1% fraud or 5% churn) and optimize product thresholds using **Cost-Benefit Matrices**, **Expected Value (EV)** formulas, **Profit Curves**, **Lift Curves**, and **ROC/AUC**.
  - Apply **Expected Value Decomposition** to complex interventions (e.g., targeting retention discounts only to users whose *incremental* retention probability × LTV exceeds incentive cost, avoiding paying people who would have stayed anyway).
  - Audit incoming data-science proposals using Appendix A's **Proposal Review Guide** and identify defensible **Data Competitive Advantages** (historical data assets, unique IP, management maturity) while guarding privacy and human-in-the-loop oversight.
- **Cross-Book Synthesis & Trade-offs:** Bridges business strategy with statistical decision theory — contrasting predictive accuracy (Data Science team's default focus) with Expected Business Value & causal uplift (the Product Manager's accountability).
- **Prerequisites (`buildsOn`):** `5.2`
- **Cross-Branch Connections (`connections`):** `5.4`, `6.4`

#### Topic 5.4 — Shipping & Operating Machine Learning Products in Production (Agile ML)
- **Source Books & Chapters:**
  - `[Agile ML — Ch. 1: Early & Continuous ML Delivery (More Entities -> Attributes -> Markets -> Quality); Ch. 2: Changing Requirements (Pipelines/Models Built for Change, Data DRI, Sentinel Entities, Daily Judged Metrics, Customer DSAT Taxonomy, Data Wallows); Ch. 3: Verifying & Continuously Deploying Data; Ch. 4: Aligning ML with Business & Communicating ML Limitations; Ch. 6: Interactive Data Tools, Sampling, Pair/Parallel Labeling & Data Wallows; Ch. 7: Activity-Based Monitoring; Ch. 9: Technical Excellence for Data Projects (Versioning Training/Eval Data, Managing Models, Representing Ambiguity); Ch. 10: Baselines/Heuristics First, Managing HiPPOs, Build vs. Buy vs. Open Source]`
- **Concrete Skill / Decision Taught:**
  - Ship AI/ML products iteratively: start with a fast **heuristic/rule baseline** to establish end-to-end measurement before training complex models, then expand along Carter & Hurst's 4 axes (Entities, Attributes, Markets, Quality).
  - Run operational ML quality rituals: appoint a **Data DRI**, track **Sentinel Entities** and **Daily Judged Metrics**, run recurring **Data Wallows** (PM + engineers staring directly at real error samples), classify **Customer DSATs** into root-cause buckets, and version training/evaluation sets alongside code.
  - Manage stakeholder expectations around probabilistic ML limitations and counter **HiPPO** (Highest Paid Person's Opinion) overrides with live sampled error data.
- **Cross-Book Synthesis & Trade-offs:** Operationalizes Provost & Fawcett's analytical principles inside real-world Agile engineering teams — showing why ML products fail if managed like deterministic software (data drifts even when code does not change!) and how continuous deployment must verify *both* code and data.
- **Prerequisites (`buildsOn`):** `4.4`, `5.2`, `5.3`
- **Cross-Branch Connections (`connections`):** `7.2`

---

### Pillar 6: Go-To-Market Strategy, Crossing the Chasm & Compounding Growth
*Crossing from early adopters into mainstream markets via beachheads and the Whole Product, then building repeatable acquisition, activation, retention, and monetization engines.*

#### Topic 6.1 — Technology Adoption Life Cycle, Market Types & Crossing the Chasm
- **Source Books & Chapters:**
  - `[Crossing the Chasm — Introduction; Ch. 1: High-Tech Marketing Illusion; Ch. 2: High-Tech Marketing Enlightenment (Revised TALC & The Chasm); Ch. 3: The D-Day Analogy (Bowling Alley Beachhead); Ch. 4: Target the Point of Attack (Target Customer Characterization & Compelling Reason to Buy); Appendix 1: High-Tech Market Development Model]`
  - `[Four Steps — Ch. 2: Market Type Impact (pp. 37–40); Ch. 5: Customer Creation; Ch. 6: Phase 1 — Reach Mainstream Customers]`
- **Concrete Skill / Decision Taught:**
  - Diagnose **Chasm Stall** (when visionary early-adopter enthusiasm suddenly fails to convert mainstream pragmatist buyers because pragmatists refuse to use visionaries as references!).
  - Execute Geoffrey Moore's **D-Day Beachhead Strategy**: deliberately starve scattered opportunistic deals to concentrate overwhelming force on ONE narrow pragmatist niche ("lead bowling pin") with an urgent, broken-workflow **Compelling Reason to Buy**, then leverage references to knock down adjacent pins.
  - Tailor Go-To-Market demand creation to Blank's **Market Type** (e.g., head-to-head feature differentiation in Existing Markets vs. ecosystem evangelism & patience in New Markets).
- **Cross-Book Synthesis & Trade-offs:** Pairs Geoffrey Moore's canonical B2B chasm-crossing playbook with Steve Blank's 4 Market Types, explicitly showing where Blank extends Moore (how New vs. Resegmented vs. Existing markets behave *before* and *across* the chasm).
- **Prerequisites (`buildsOn`):** `2.2`, `4.3`
- **Cross-Branch Connections (`connections`):** `6.2`, `6.3`

#### Topic 6.2 — The Whole Product, Competitive Positioning & Launch Architecture
- **Source Books & Chapters:**
  - `[Crossing the Chasm — Ch. 5: Assemble the Invasion Force (Levitt's Whole Product Model, Partners & Allies); Ch. 6: Define the Battle (Competitive Positioning Compass, Two-Sentence Positioning Statement, Claim Validation); Ch. 7: Launch the Invasion (Distribution Channels & Value-Based Pricing); Conclusion: Leaving the Chasm Behind; Appendix 2: The Four Gears Model for Digital Consumer Adoption]`
  - `[Four Steps — Ch. 4: Phase 3 — Develop Positioning; Ch. 5: Phases 1–4 — Get Ready to Launch, Position, Launch, Create Demand]`
  - `[Empower Part A — Augmented Product Layers (pp. 16–18)]`
- **Concrete Skill / Decision Taught:**
  - Audit and close every gap in the **Whole Product** (Generic -> Expected -> Augmented -> Potential: integrations, onboarding, training, support, ecosystem partners) required so risk-averse mainstream pragmatists get their full promised outcome without DIY hacking.
  - Write Moore's crisp **Positioning Statement** (`For [target] who [pain], [product] is a [category] that [key benefit]. Unlike [primary competitive alternative], our product [key differentiation]`) — explicitly naming the mainstream competitive anchor so pragmatists can safely categorize and compare you.
  - Adapt the B2B Chasm model to B2C digital products using Moore's **Four Gears Model** (Acquire -> Engage -> Enlist -> Monetize).
- **Cross-Book Synthesis & Trade-offs:** Synthesizes Moore's Whole Product & Competitive Positioning Compass with Blank's Market-Type Positioning rules (Position the Product in Existing Markets, the Market Change in Resegmented Markets, and the New Category Vision in New Markets) and Mkrtchyan's Augmented Product anatomy.
- **Prerequisites (`buildsOn`):** `2.3`, `6.1`
- **Cross-Branch Connections (`connections`):** `6.3`, `6.4`

#### Topic 6.3 — High-Tempo Growth Experimentation, Acquisition Loops & Activation Optimization
- **Source Books & Chapters:**
  - `[Hacking Growth — Ch. 1: Building Growth Teams; Ch. 3: Identifying Growth Levers; Ch. 4: Testing at High Tempo (Analyze -> Ideate -> Prioritize via ICE -> Test, Weekly Growth Meeting Agenda); Ch. 5: Hacking Acquisition (Language-Market Fit, Channel-Product Fit, Viral Coefficient K & Virality = Payload × Conversion × Frequency, Network Effects); Ch. 6: Hacking Activation (Route to Aha Moment, Conversion Funnel Diagnostics, Desire - Friction = Conversion, Flipping the Funnel, Positive Friction)]`
  - `[Lean Startup — Ch. 10: Viral, Sticky & Paid Engines of Growth]`
- **Concrete Skill / Decision Taught:**
  - Stand up a cross-functional **Growth Team** running a disciplined weekly high-tempo testing loop scored via **ICE** (Impact, Confidence, Ease) with strict meeting timing (15m metrics review -> 10m previous week -> 15m lessons -> 15m select tests -> 5m pipeline).
  - Validate **Language-Market Fit** and focus acquisition on 1–2 high-fit channels (not unfocused "portfolio spreading"); engineer viral loops tied organically to core product value (`Virality = Payload × Conversion × Frequency`).
  - Map and compress the path to the **Aha Moment** using `Desire - Friction = Conversion`, **Flipping the Funnel** (show value before signup walls), and deliberately deploying **Positive Friction** where commitment increases downstream activation.
- **Cross-Book Synthesis & Trade-offs:** Pairs Sean Ellis & Morgan Brown's high-tempo operational growth machine with Eric Ries's Engine-of-Growth economics — stressing the hard rule shared by both books: never run acquisition scaling before validating Must-Have core value (`Topic 5.1`).
- **Prerequisites (`buildsOn`):** `3.2`, `5.1`, `6.1`
- **Cross-Branch Connections (`connections`):** `3.3`, `6.4`

#### Topic 6.4 — Compounding Retention, Resurrection, Pricing & Monetization Levers
- **Source Books & Chapters:**
  - `[Hacking Growth — Ch. 7: Hacking Retention (3 Phases: Initial/Medium/Long-Term, Cohort Tracking, Evernote's Smile Graph, Ongoing Onboarding, Feature Bloat / MS Word Toolbar, Resurrecting Zombie Users); Ch. 8: Hacking Monetization (Monetization Funnel, Cohort ARPU, Jaccard Personalization, Van Westendorp Price Sensitivity Meter, Pricing Relativity, The Penny Gap, Cialdini's 6 Persuasion Principles); Ch. 9: A Virtuous Growth Cycle (Avoiding Growth Stalls, Doubling Down vs. Moonshots)]`
  - `[Lean Product Playbook — Ch. 13: Retention Rate Mechanics & Achieving Profitability (pp. 266–282)]`
  - `[Hooked — Ch. 5: Stored Value & Switching Costs; Ch. 8: Habit Testing]`
- **Concrete Skill / Decision Taught:**
  - Diagnose and fix retention separately across **Initial**, **Medium**, and **Long-Term** cohort horizons — tracking **Smile Graphs** (resurrection/re-engagement) and defending long-term usability against feature bloat ("Microsoft Word toolbar overload").
  - Instrument the **Monetization Funnel** by cohort, run **Van Westendorp Price Sensitivity** surveys to locate acceptable pricing corridors, optimize tier anchoring (**Pricing Relativity**), and overcome the **Penny Gap** (free-to-first-dollar conversion barrier) ethically using Cialdini's principles.
  - Prevent **Growth Stalls** by mining deeper behavioral segments, opening ideation across the org, and balancing incremental optimization with reserved moonshot bets.
- **Cross-Book Synthesis & Trade-offs:** Connects Sean Ellis's tactical retention/monetization levers with Nir Eyal's stored-value habit compounding and Dan Olsen's LTV/CAC profitability math — exposing the classic trap of short-term monetization tricks that erode long-term retention and trust.
- **Prerequisites (`buildsOn`):** `3.3`, `5.1`, `6.3`
- **Cross-Branch Connections (`connections`):** `5.3`, `7.3`

---

### Pillar 7: Product Leadership, Cross-Functional Influence & Emotional Intelligence
*Mastering emotional self-regulation, empowering engineering and design partners, leading without formal authority across stakeholders, and scaling strong product culture.*

#### Topic 7.1 — Emotional Intelligence, Self-Regulation & Artful Critique in High-Stakes PM Work
- **Source Books & Chapters:**
  - `[Emotional Intelligence — Ch. 1–2: What Are Emotions For & Anatomy of an Emotional Hijacking; Ch. 3–8: When Smart Is Dumb, Know Thyself, Passion's Slaves, Master Aptitude, Roots of Empathy, The Social Arts; Ch. 10: Managing with Heart (Artful Critique, Openness, Group IQ)]`
  - `[EQ 2.0 — Ch. 1–4: The Four EQ Skills & Action Plan; Ch. 5: Self-Awareness Strategies; Ch. 6: Self-Management Strategies; Ch. 7: Social Awareness Strategies; Ch. 8: Relationship Management Strategies]`
- **Concrete Skill / Decision Taught:**
  - Detect and interrupt **Amygdala Hijackings** (defensive escalation during exec reviews, heated scoping disputes, or production outages) using concrete Self-Awareness and Self-Management strategies (cognitive reframing, pause protocols, trigger mapping).
  - Deliver Goleman's **Artful Critique** (specific incident, solution-offered, face-to-face, empathetic — never character attacks) to protect psychological safety and raise team **Group IQ** (why high-IQ groups still make terrible decisions when ego/friction dominates).
  - Practice structured Social Awareness (reading unspoken stakeholder concerns, stepping into counterparts' incentives) before trying to persuade.
- **Cross-Book Synthesis & Trade-offs:** Pairs Daniel Goleman's scientific/neurological depth (why emotional hijackings occur, what drives Group IQ, and why harsh criticism collapses motivation) with Bradberry & Greaves's 66 actionable day-to-day EQ 2.0 micro-habits across the 4 EQ quadrants.
- **Prerequisites (`buildsOn`):** `1.2`
- **Cross-Branch Connections (`connections`):** `7.2`, `7.3`

#### Topic 7.2 — Empowering Engineers, Designers & Scaling Self-Organizing Product Teams
- **Source Books & Chapters:**
  - `[Empower Part D — The Product Team & 8 Traits of Great Teams (Autonomy, Alignment, Mission, Complementary Skills, Continuous Improvement, Diversity, Psychological Safety, Co-location) (pp. 1–10); Empowering Engineers (pp. 10–15); Empowering Product Designers (pp. 15–19)]`
  - `[Inspired — Ch. 9: Principles of Strong Product Teams; Ch. 11–12: Product Designer & Engineers; Ch. 20: Principles of Structuring Product Teams @ Scale (Minimizing Dependencies, Aligning to Users/Journey/Architecture); Ch. 64: Good Product Team / Bad Product Team]`
  - `[Agile ML — Ch. 5: Motivated Individuals (Recruiting, Heart-Tree-Star-Chair Career Framework, Inner/Outer Loop Productivity, Developer NSAT); Ch. 6: Moderated Meetings & Demos; Ch. 11: Self-Organizing Teams & Conceptual Integrity]`
- **Concrete Skill / Decision Taught:**
  - Build durable cross-functional empowerment: bring engineers and designers into raw customer discovery from Day 1, share problem context rather than handed-down specs, and protect uninterrupted deep-work flow.
  - Design multi-team topologies at scale using Cagan's **Team Structuring Principles** (aligning to user types, customer journeys, or platform capabilities to minimize cross-team dependencies — recognizing no org chart is perfect, only optimized for fewest blocking handoffs).
  - Diagnose team health using **Good Team vs. Bad Team** indicators, **Developer NSAT**, and moderated technical discussions that preserve conceptual integrity.
- **Cross-Book Synthesis & Trade-offs:** Synthesizes Marty Cagan's organizational scaling trade-offs (user-aligned vs. architecture-aligned vs. journey-aligned teams) with Rafayel Mkrtchyan's day-to-day tactical playbook for empowering engineers/designers and Carter & Hurst's engineering-centric productivity & career lens (*Heart-Tree-Star-Chair*, Inner vs. Outer Loop friction).
- **Prerequisites (`buildsOn`):** `1.1`, `1.2`, `4.4`, `7.1`
- **Cross-Branch Connections (`connections`):** `5.4`, `7.3`

#### Topic 7.3 — Managing Stakeholders Without Authority, Product Evangelism & Scaling Product Culture
- **Source Books & Chapters:**
  - `[Inspired — Ch. 16–18: Role of Leadership, Head of Product & Head of Technology; Ch. 31: Product Evangelism; Ch. 59: Pilot Team Technique; Ch. 61: Managing Stakeholders (Constraints Across Marketing, Sales, CS, Finance, Legal, BD, Security, CEO); Ch. 62: Communicating Product Learnings; Ch. 67: Establishing a Strong Product Culture]`
  - `[Empower Part D — Influencing Stakeholders (Stakeholder Mapping, Listening, Doing Homework, Showing Benefits of Saying Yes, 4-Part Progress Update Template) (pp. 20–28); Role of Product Leadership (Hiring, Training, Alignment, Evangelism) (pp. 28–33)]`
  - `[Four Steps — Ch. 6: Company Building (Phases 2–4: Mission-Centric Organization, Transitioning Customer Development Team, Fast-Response Functional Departments)]`
  - `[Lean Startup — Ch. 12: Innovate (Building an Innovation Sandbox Inside Enterprises)]`
  - `[EQ 2.0 — Ch. 8: Relationship Management Strategies]`
- **Concrete Skill / Decision Taught:**
  - Earn genuine alignment from Sales, Marketing, Finance, Legal, Security, Customer Success, and Executives without formal authority: uncover their hard business constraints *before* discovery, do homework with data/prototypes, frame proposals around *their* benefits, and ship predictable outcome-focused stakeholder updates (Summary / Progress & Impediments / Achieved Outcomes / Help Needed).
  - Evangelize the product vision continuously across the company so teams pull in one direction.
  - Transform or scale an organization without triggering corporate immune rejection using Cagan's **Pilot Team** technique, Ries's **Innovation Sandbox**, and Blank's deliberate transition from startup discovery teams into mission-centric fast-response departments.
- **Cross-Book Synthesis & Trade-offs:** Combines Marty Cagan's stakeholder-constraint model (treat stakeholders as constraints-holders & co-problem-solvers, NOT order-givers!) with Rafayel Mkrtchyan's structured stakeholder persuasion/update templates, Eric Ries's enterprise Innovation Sandbox, Steve Blank's Company Building transition, and EQ 2.0's trust-building relationship tactics.
- **Prerequisites (`buildsOn`):** `1.3`, `7.1`, `7.2`
- **Cross-Branch Connections (`connections`):** `6.1`, `6.4`

---

## 4. Complete Book-to-Topic Coverage Matrix (22 / 22 Canonical Books)

Every canonical book in `Books/` plays a substantive, verified role in the Knowledge Tree:

| Canonical Book Short Title | Primary Topics Where It Appears |
|---|---|
| `Inspired` (Marty Cagan) | `1.1`, `1.2`, `1.3`, `2.2`, `2.3`, `2.4`, `3.2`, `4.1`, `4.2`, `4.4`, `7.2`, `7.3` |
| `Empower Part A` (Rafayel Mkrtchyan) | `1.1`, `6.2` |
| `Empower Part B` (Rafayel Mkrtchyan) | `1.2` |
| `Empower Part C` (Rafayel Mkrtchyan) | `1.1`, `2.1`, `4.4` |
| `Empower Part D` (Rafayel Mkrtchyan) | `7.2`, `7.3` |
| `Empower Part E` (Rafayel Mkrtchyan) | `1.3`, `2.1`, `2.4`, `4.2` |
| `History of PM` (Rafayel Mkrtchyan) | `1.1` |
| `Scientific Management` (Frederick W. Taylor) | `1.1` |
| `Lean Product Playbook` (Dan Olsen) | `2.1`, `2.2`, `2.3`, `2.4`, `3.1`, `3.2`, `4.1`, `4.3`, `4.4`, `5.1`, `6.4` |
| `Four Steps` (Steve Blank) | `2.1`, `2.2`, `2.4`, `4.3`, `6.1`, `6.2`, `7.3` |
| `Lean Startup` (Eric Ries) | `4.1`, `4.3`, `4.4`, `5.1`, `6.3`, `7.3` |
| `Maslow` (A. H. Maslow) | `2.2`, `3.3` |
| `Design of Everyday Things` (Don Norman) | `3.1`, `3.2`, `3.3` |
| `Don't Make Me Think` (Steve Krug) | `3.2` |
| `Hooked` (Nir Eyal) | `3.3`, `6.4` |
| `Sprint` (Jake Knapp et al.) | `4.2` |
| `Data Science for Business` (Provost & Fawcett) | `5.2`, `5.3` |
| `Agile ML` (Carter & Hurst) | `4.4`, `5.4`, `7.2` |
| `Crossing the Chasm` (Geoffrey Moore) | `6.1`, `6.2` |
| `Hacking Growth` (Sean Ellis & Morgan Brown) | `3.3`, `5.1`, `6.3`, `6.4` |
| `Emotional Intelligence` (Daniel Goleman) | `7.1` |
| `EQ 2.0` (Bradberry & Greaves) | `7.1`, `7.3` |

---

## 5. Review Checkpoint Before Phase 2

Please review this Knowledge Tree and let me know if you would like to:
- **Merge, split, rename, or reorder** any Pillar or Topic
- **Adjust the scope of Topic 1.1** (currently proposed as *From Scientific Management & Feature Factories to Empowered Product Teams*, synthesizing *Scientific Management*, *History of PM*, *Empower Part A & C*, and *Inspired* as the foundational root of the entire tree)
- **Exclude or de-emphasize** any book or specialized branch (for example, keeping `Data Science for Business` + `Agile ML` at 3 topics vs. 2 topics, or expanding UX/Leadership)

Once you approve `CURRICULUM_PROPOSAL.md`, I will begin **Phase 2**: running `impeccable` design setup, building the Vite + React + TypeScript course skeleton (`src/data/curriculum.ts`, Overview Tree Map, collapsible Knowledge Tree sidebar, dual-tab Lesson Engine with `localStorage` mastery tracking), authoring **Topic 1.1** in full book-cited depth directly from `.book-cache/`, creating `DESIGN.md`, and running `impeccable polish` + `audit`.
