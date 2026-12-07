import type { StandaloneQuizDrill } from '../../types/course';

/**
 * Product Quiz Arena — Starter Pack (20 Book-Grounded Uxcel-Style Drills: 10 Pillar 1 + 10 Pillar 2).
 * Every drill balances all 4 options tightly (~18–24 words) so option length never telegraphs answers.
 * Mapped cleanly across all 12 QuizArenaDoodleKind visuals and compatible with `shuffleOptions.ts`.
 */
export const STARTER_ARENA_DRILLS: StandaloneQuizDrill[] = [
  {
    id: 'arena-01',
    pillarId: 'pillar-1',
    topicId: '1.1',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Operating Models & 4 Risks',
    doodleKind: 'operating-model',
    estimatedSeconds: 45,
    prompt:
      'Your B2B healthcare squad wants to launch automated AI prior-authorization. You have 5 discovery days before Sprint 1. Which risk-triage sequence fits Marty Cagan’s Dual-Track Discovery best?',
    contextBox: {
      label: 'Pre-Sprint Discovery Snapshot — Clinical Ops Squad',
      content:
        'Clinics already report painful 45-minute insurer phone holds (strong value signal). However, your Tech Lead has never parsed insurer claim PDFs reliably, and General Counsel flagged HIPAA audit-logging rules that could block automated submissions.',
    },
    options: [
      {
        id: 'a',
        label:
          'Build a production-hardened claim-parsing backend across Sprints 1–4 first so clinics and General Counsel can review a real launchable product.',
        explanation:
          'Why this fails: Spending four production sprints before clearing Legal viability or technical feasibility violates Cagan’s rule that "the MVP should be a prototype, not a product" (Inspired Ch. 8, pp. 49–50).',
      },
      {
        id: 'b',
        label:
          'Run three parallel 5-day probes: a Legal HIPAA review, a throwaway claim-PDF parsing spike, and clickable workflow tests with five clinics.',
        explanation:
          'Why this works: Cagan’s Continuous Discovery (Inspired Ch. 7, p. 44; Ch. 8, pp. 46–48) tackles Value, Usability, Feasibility, and Business Viability simultaneously via cheap prototypes and spikes before writing production code.',
      },
      {
        id: 'c',
        label:
          'Have your Product Designer finalize polished high-fidelity screens first so Usability Risk is completely resolved before Engineering or Legal reviews.',
        explanation:
          'Why this fails: Sequential Design → Engineering → Legal handoffs recreate Waterfall inside discovery—if HIPAA or claim-PDF parsing blocks the flow, polished UI becomes instant waste (Inspired Ch. 6, pp. 39–40).',
      },
      {
        id: 'd',
        label:
          'Partner with Finance on a three-year ROI spreadsheet first to verify market upside justifies investing in compliance and engineering complexity.',
        explanation:
          'Why this fails: Speculative upfront ROI spreadsheets cannot prove claim-PDF feasibility or HIPAA viability; Cagan flags upfront business cases as Root Cause #2 of product waste (Inspired Ch. 6, p. 38).',
      },
    ],
    correctOptionId: 'b',
    citations: [
      {
        bookId: 'inspired',
        bookShortTitle: 'Inspired',
        location: 'Ch. 6, pp. 38–40; Ch. 7, p. 44; Ch. 8, pp. 46–50',
      },
    ],
  },
  {
    id: 'arena-02',
    pillarId: 'pillar-1',
    topicId: '1.1',
    category: 'anti-pattern',
    difficulty: 'Lead',
    skillTag: 'Empowered vs. Mercenary Teams',
    doodleKind: 'operating-model',
    estimatedSeconds: 45,
    prompt:
      'A VP of Product insists her squads are "empowered missionary teams" because each owns a metric target. What structural flaw in her note turns Squad 3 back into Taylorist mercenaries?',
    contextBox: {
      label: 'VP Operating Note — Q4 Squad Allocation',
      content:
        'Squad 3 is accountable for lifting free-to-paid conversion by 15% this quarter. To guarantee alignment, executives pre-approved the exact 4-step Paywall Modal spec—build it as drawn without wasting sprints on alternatives. On Dec 15, Squad 3’s five engineers rotate to Enterprise Reporting.',
    },
    options: [
      {
        id: 'a',
        label:
          'Holding a product squad accountable for a 15% conversion lift instead of grading engineers strictly on predictable sprint story-point velocity.',
        explanation:
          'Why this fails: Assigning a measurable outcome (15% conversion lift) is healthy; the defect is stripping away solution freedom and post-launch team durability.',
      },
      {
        id: 'b',
        label:
          'Staffing Squad 3 with only five engineers rather than assembling a 20-person cross-department committee covering every stakeholder function.',
        explanation:
          'Why this fails: Five engineers plus a Product Manager and Product Designer fits directly inside Cagan’s two-pizza team size (2–10/12 engineers, Inspired Ch. 9, p. 55).',
      },
      {
        id: 'c',
        label:
          'Locking a pre-approved solution spec top-down and rotating engineers off on launch day—killing both solution autonomy and post-launch iteration.',
        explanation:
          'Why this works: Empowered teams own problems—not pre-mandated specs—and stay durable post-launch through "time to money" iterations (Inspired Ch. 6, p. 39; Ch. 9, pp. 54–59). Separating executive thinkers from squad doers is Taylorism (Scientific Management Ch. 2, p. 20).',
      },
      {
        id: 'd',
        label:
          'Shipping the Paywall Modal without adding an independent centralized QA sign-off gate between engineering sprints and the Dec 15 launch.',
        explanation:
          'Why this fails: Inserting a siloed downstream QA gate deepens Waterfall handoffs rather than restoring squad autonomy and post-launch ownership.',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 38–41; Ch. 9, pp. 54–59' },
      { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, p. 20' },
    ],
  },
  {
    id: 'arena-03',
    pillarId: 'pillar-1',
    topicId: '1.2',
    category: 'scenario',
    difficulty: 'Foundational',
    skillTag: 'Engineering Boundaries',
    doodleKind: 'competencies',
    estimatedSeconds: 40,
    prompt:
      'In discovery grooming, your skeptical Staff Engineer asks whether your real-time sync requirement breaks your Postgres write throughput. You do not know the database limit. What response builds lasting trust per Marty Cagan?',
    options: [
      {
        id: 'a',
        label:
          'Estimate confidently that Postgres handles the load to maintain executive authority, then verify actual limits privately with another engineer afterward.',
        explanation:
          'Why this fails: Cagan warns that engineers are smart and skeptical—bluffing about technical realities destroys credibility faster than anything else (Inspired Ch. 12, pp. 60–61).',
      },
      {
        id: 'b',
        label:
          'Clarify that you own product requirements and direct the Staff Engineer to stand up Kafka event streaming before next Tuesday’s sprint.',
        explanation:
          'Why this fails: You are nobody’s boss, and dictating technical "how" violates engineering autonomy—developers own architecture because they get paged at 3 AM (Inspired Ch. 10, p. 49; Ch. 12, p. 61).',
      },
      {
        id: 'c',
        label:
          'Admit you do not know the throughput ceiling, share exact customer latency needs and constraints, and explore architecture options together.',
        explanation:
          'Why this works: Respects Cagan’s core Product Manager–Engineer partnership (Inspired Ch. 10, pp. 43–45; Ch. 12, pp. 60–61): never bluff, bring Customer/Data/Business constraints on the "what," and co-invent the "how" with Engineering.',
      },
      {
        id: 'd',
        label:
          'Escalate the database disagreement immediately to the VP of Engineering and CEO so senior executives can mandate the architecture choice.',
        explanation:
          'Why this fails: Escalating everyday discovery trade-offs to executives is Cagan’s failed Mode 1 backlog-administrator behavior (Inspired Ch. 10, p. 41).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–45, 49; Ch. 12, pp. 60–61' },
    ],
  },
  {
    id: 'arena-04',
    pillarId: 'pillar-1',
    topicId: '1.2',
    category: 'anti-pattern',
    difficulty: 'Practitioner',
    skillTag: 'Anti-Role Audit',
    doodleKind: 'competencies',
    estimatedSeconds: 45,
    prompt:
      'Audit this 40-hour calendar for a Product Manager at a 60-engineer Growth-Stage SaaS firm. Which anti-role diagnosis from Mkrtchyan and Cagan explains why their launches keep missing adoption?',
    contextBox: {
      label: 'Weekly Time Log — Checkout Product Manager (40 hrs)',
      content:
        '18 hrs (45%): Writing Jira sub-tasks & grooming velocity charts.\n10 hrs (25%): Manual staging click-testing to catch bugs.\n8 hrs (20%): Stakeholder status slide decks.\n4 hrs (10%): Reading researcher/analyst PDF decks (0 live sessions, 0 direct dashboard time).',
    },
    options: [
      {
        id: 'a',
        label:
          'Allocating too few hours to stakeholder status decks and failing to write granular engineering acceptance criteria inside every Jira ticket.',
        explanation:
          'Why this fails: Backlog administration and delivery coordination are already wildly bloated (65% combined vs. Mkrtchyan’s 20%–25% ceiling, Empower Part B, pp. 26, 38).',
      },
      {
        id: 'b',
        label:
          'Slipping into Backlog Manager, manual QA tester, and status clerk while delegating non-delegable live customer sessions and daily analytics inspection.',
        explanation:
          'Why this works: Matches Mkrtchyan’s anti-role boundaries (Empower Part B, pp. 25–31, 38: ≥75% discovery, ≤10% backlog admin) and Cagan’s rule against delegating Customer/Data understanding to PDF summaries or acting as manual QA (Inspired Ch. 10, p. 44; Ch. 14, pp. 68–69).',
      },
      {
        id: 'c',
        label:
          'Skipping high-fidelity Figma wireframing during the 10% discovery block instead of handing pixel-ready checkout layouts directly to the Product Designer.',
        explanation:
          'Why this fails: Handing high-fidelity wireframes to a Product Designer is another anti-role—doing the designer’s craft instead of partnering on Day-1 discovery (Inspired Ch. 11, pp. 56–58).',
      },
      {
        id: 'd',
        label:
          'Operating at 60 engineers without hiring a separate Delivery Product Owner to absorb all 18 weekly hours of Jira backlog grooming.',
        explanation:
          'Why this fails: Both Cagan (Ch. 10, p. 50) and Mkrtchyan (Part B, pp. 26–27) warn splitting Product Manager and Product Owner kills innovation; instead add test automation, a Delivery Manager for cross-team coordination, and lean tickets.',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 25–31, 38' },
      {
        bookId: 'inspired',
        bookShortTitle: 'Inspired',
        location: 'Ch. 10, pp. 44, 50; Ch. 14, pp. 68–69; Ch. 19, pp. 91–92',
      },
    ],
  },
  {
    id: 'arena-05',
    pillarId: 'pillar-1',
    topicId: '1.3',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'Monday Commitments & OKRs',
    doodleKind: 'strategy-okr',
    estimatedSeconds: 50,
    prompt:
      'It is Week 5 of Q3 at your Monday Commitments whiteboard review. Inspect the squad board below—what is the most disciplined outcome-driven move right now?',
    contextBox: {
      label: 'Monday Commitments Board — Growth Onboarding Squad (Week 5)',
      content:
        'KR1 (Activation): Lift Day-7 activation 28% → 42% — Confidence: 8/10 ↑\nKR2 (Revenue): Convert 15 self-serve teams to Enterprise — Confidence: 2/10 ↓ (8 prospects rejected self-serve checkout; demand security questionnaires)\nHealth Metrics: Team Mood = YELLOW | Customer Satisfaction = GREEN | Code Health = RED (3 hotfix rollbacks after skipping tests for KR2)',
    },
    options: [
      {
        id: 'a',
        label:
          'Keep pushing KR2 with weekend engineering sprints through Week 12 so the squad hits 1.0 across both quarterly Key Results.',
        explanation:
          'Why this fails: Violates non-negotiable Health Metrics (RED Code Health, YELLOW Mood) and ignores Mkrtchyan’s <30% confidence cancel/readjust trigger (Empower Part E, pp. 11, 25–26).',
      },
      {
        id: 'b',
        label:
          'Leave Code Health off Friday’s leadership deck and quietly trim KR2 from 15 teams to 2 teams to protect team morale.',
        explanation:
          'Why this fails: Retroactive sandbagging and hiding red health signals destroys mutual trust and transparency with leadership (Empower Part E, pp. 22–24).',
      },
      {
        id: 'c',
        label:
          'Trigger the <30% confidence gate to halt/readjust KR2 transparently with leadership, keep ≤3 P1s, and prioritize stabilizing RED Code Health.',
        explanation:
          'Why this works: Enforces all three Empower Part E disciplines: <30% confidence triggers stop/readjust (p. 11), RED Health Metrics cannot be violated to chase a KR (p. 25), and honest learning preserves executive trust (pp. 22–24).',
      },
      {
        id: 'd',
        label:
          'Hold KR2 completely unchanged until Week 12 end-of-quarter scoring so mid-quarter volatility does not derail the squad’s quarterly OKR discipline.',
        explanation:
          'Why this fails: Mkrtchyan explicitly criticizes "set-and-forget" quarter-end OKR reviews—Monday Commitments exist specifically to catch failing paths in Week 5 (Empower Part E, pp. 25–26).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 10–11, 22–26' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, pp. 139–140' },
    ],
  },
  {
    id: 'arena-06',
    pillarId: 'pillar-1',
    topicId: '1.3',
    category: 'conceptual',
    difficulty: 'Practitioner',
    skillTag: 'Vision vs. Discovery Pivot',
    doodleKind: 'strategy-okr',
    estimatedSeconds: 45,
    prompt:
      'Your 3-year Product Vision is "Eliminate manual invoice chasing for independent contractors." Your first prototype (an SMS reminder bot) fails usability and value tests with 8 contractors. How do Cagan and Mkrtchyan separate a Discovery Pivot from a Vision Pivot?',
    options: [
      {
        id: 'a',
        label:
          'Abandon the three-year contractor-payments vision right away after eight failed tests and redirect the company toward a totally unrelated market.',
        explanation:
          'Why this fails: That is a premature Vision Pivot—both Cagan (Ch. 25, pp. 129–131) and Mkrtchyan (Part C, pp. 48–49) warn that abandoning vision after one failed tactic shatters team psychology.',
      },
      {
        id: 'b',
        label:
          'Keep building and refining the exact SMS reminder bot for three more quarters because Amazon succeeded by never giving up.',
        explanation:
          'Why this fails: Misreads Jeff Bezos’s rule ("stubborn on vision, flexible on details")—Amazon tried three DIFFERENT approaches to its third-party seller vision instead of shipping a broken v1 (Empower Part C, p. 49).',
      },
      {
        id: 'c',
        label:
          'Stay stubborn on the three-year contractor-payments vision while executing a fast Discovery Pivot—ditching the SMS bot to test escrow links.',
        explanation:
          'Why this works: Embodies Bezos’s rule cited by both Cagan (Inspired Ch. 25, pp. 129–131) and Mkrtchyan (Empower Part B, p. 6; Part C, pp. 48–49): hold steady on vision while pivoting rapidly on solution details.',
      },
      {
        id: 'd',
        label:
          'Empower each of your three product squads to author its own independent three-year vision so competing directions hedge market uncertainty.',
        explanation:
          'Why this fails: Cagan explicitly warns against separate squad visions—one unifying vision aligns the entire organization or business unit (Inspired Ch. 24, p. 126).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, p. 126; Ch. 25, pp. 129–131' },
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 48–49' },
    ],
  },
  {
    id: 'arena-07',
    pillarId: 'pillar-2',
    topicId: '2.1',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Problem Space & Earlyvangelists',
    doodleKind: 'problem-space',
    estimatedSeconds: 50,
    prompt:
      'You are running Customer Discovery for a compliance tool targeting biotech labs. Which candidate passes Steve Blank’s Earlyvangelist test AND validates his Minimum Feature Set without custom bloat?',
    options: [
      {
        id: 'a',
        label:
          'Lab Director A: "Audits hurt yearly, so I buy team coffee during audit week; add 14 custom SAP connectors and check back next year."',
        explanation:
          'Why this fails: Level 2 symptom-papering (like handing out water cups in Blank’s bank line, Ch. 3, p. 34) paired with a custom wish-list trap.',
      },
      {
        id: 'b',
        label:
          'Innovation Scout B: "Sleek interface! Add me to your free beta list—I evaluate 30 emerging biotech tools each quarter for my newsletter."',
        explanation:
          'Why this fails: Free-beta technology hobbyist with zero burning operational pain or budget—both Blank (Ch. 3, pp. 34–35) and Cagan (Ch. 39, p. 199) warn against screening in technologists.',
      },
      {
        id: 'c',
        label:
          'Quality Lead C: "Manual errors triggered a $180K FDA warning; our fragile spreadsheet script breaks weekly, and my VP cleared $45K for core logs."',
        explanation:
          'Why this works: Hits Blank’s exact Level 4 (cobbled piece-part workaround) and Level 5 (committed budget) Earlyvangelist criteria while validating his Minimum Feature Set ("smallest painful problem they will pay to solve"—Four Steps Ch. 3, pp. 34–35, 49–50).',
      },
      {
        id: 'd',
        label:
          'Biotech CEO D: "Our lab compliance audits run fairly smoothly today—could you explain what urgent operational problem your software is trying to solve?"',
        explanation:
          'Why this fails: Level 1 Latent Need—Blank explicitly warns prospects who do not recognize a problem will not buy in years 1–2 and give misleading feedback (Four Steps Ch. 3, p. 34).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–50' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–17' },
    ],
  },
  {
    id: 'arena-08',
    pillarId: 'pillar-2',
    topicId: '2.2',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'Maslow & Market Types',
    doodleKind: 'maslow-preconditions',
    estimatedSeconds: 50,
    prompt:
      'A Series A bookkeeping app enters a market with an 86%-share incumbent. Its app suffers 7-second page loads and sync bugs—yet the founder plans head-to-head feature ads plus gamified "Hero Badges." What double diagnosis from Blank, Olsen, and Maslow exposes why this fails?',
    options: [
      {
        id: 'a',
        label:
          'Bookkeepers rarely respond to esteem motivations, and an 86% incumbent share signals strong demand ready for a faster feature-parity clone.',
        explanation:
          'Why this fails: Both halves are wrong—Esteem is a real human motivator (Maslow Section II, p. 381), and >80% share signals a monopolist where head-to-head cloning fails (Blank Ch. 3, p. 57).',
      },
      {
        id: 'b',
        label:
          'Against an >80% monopolist, head-to-head feature fighting fails (must Resegment), while 7-second lag and sync bugs break foundational Safety/Quality beneath badges.',
        explanation:
          'Why this works: Combines Blank’s >80% monopolist resegmentation rule (Four Steps Ch. 3, p. 57), Olsen’s Web User Needs pyramid (Availability→Performance→Quality→Features→UX, Ch. 4, pp. 44–45), and Maslow’s prepotency rule that threatened Safety overrides Esteem (Section II, pp. 376–382).',
      },
      {
        id: 'c',
        label:
          'Gamified recognition badges work solely in New Markets, whereas 7-second latency remains acceptable whenever demographic and firmographic targeting is tightly defined.',
        explanation:
          'Why this fails: 7-second lag and ledger sync bugs violate Tier 2 Performance and Tier 3 Quality regardless of Market Type or segmentation.',
      },
      {
        id: 'd',
        label:
          'The startup should treat bookkeeping as a brand-new category and spend five years educating buyers through heavy brand-awareness advertising campaigns.',
        explanation:
          'Why this fails: Bookkeeping is an entrenched existing market—pretending it is a New Market burns cash instead of carving a sharp Low-Cost or Niche Resegmentation.',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 24–26; Ch. 3, pp. 55–57' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 43–45' },
      { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 376–382; Section III, pp. 388–389' },
    ],
  },
  {
    id: 'arena-09',
    pillarId: 'pillar-2',
    topicId: '2.3',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Opportunity Math & Kano Hierarchy',
    doodleKind: 'value-prop',
    estimatedSeconds: 50,
    prompt:
      'You are shaping the v1 Value Proposition for a B2B travel-booking tool. Inspect the scorecard below—which prioritization integrates BOTH Dan Olsen’s Opportunity Math AND Kano Hierarchy?',
    contextBox: {
      label: 'Discovery Scorecard (0–100% Scale)',
      content:
        '1. Instant e-ticket receipt PDF (Kano: Must-Have) — MISSING in v1!\n2. One-click delay rebooking (Kano: Performance) — Importance 90%, Rival Satisfaction 25% [Opp = 0.675]\n3. Custom trip Spotify playlists (Kano: Delighter) — Importance 35%, Rival Satisfaction 10% [Opp = 0.315]\n4. Standard flight search filters (Kano: Performance) — Importance 95%, Rival Satisfaction 92% [Opp = 0.076]',
    },
    options: [
      {
        id: 'a',
        label:
          'Launch Spotify playlists and delay rebooking first while deferring PDF receipts to v2 so your initial release feels boldly differentiated.',
        explanation:
          'Why this fails: Violates Kano Hierarchy (Lean Product Playbook Ch. 4, p. 65): missing a Must-Have (expense receipts) kills adoption like GPS in a car with no seat belts.',
      },
      {
        id: 'b',
        label:
          'Spend 80% of engineering lifting standard flight search filtering from 92% to 98% satisfaction because it carries the highest Importance (95%).',
        explanation:
          'Why this fails: At 92% incumbent satisfaction, search filtering sits in the Upper-Right corner with tiny opportunity headroom (0.076—Olsen Ch. 4, pp. 54, 60–62).',
      },
      {
        id: 'c',
        label:
          'Ship Must-Have receipt PDFs to table stakes, focus offense on delay rebooking (0.675 Opp), hold search parity, and cut playlists.',
        explanation:
          'Why this works: Integrates Kano Hierarchy (cover Must-Haves first, Ch. 4 p. 65), Olsen’s I × (1 − S) Upper-Left math (0.675 on delay rebooking, pp. 60–62), and Strategy = saying "No" (Ch. 5, pp. 68, 72–74).',
      },
      {
        id: 'd',
        label:
          'Prioritize custom Spotify playlists ahead of delay rebooking because 10% rival satisfaction represents a deeper dissatisfaction gap than 25% satisfaction.',
        explanation:
          'Why this fails: Classic lowest-satisfaction fallacy—weighting by Importance proves delay rebooking (0.675) offers more than double the value headroom of playlists (0.315).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      {
        bookId: 'lean-product-playbook',
        bookShortTitle: 'Lean Product Playbook',
        location: 'Ch. 4, pp. 54–66; Ch. 5, pp. 68, 72–74',
      },
    ],
  },
  {
    id: 'arena-10',
    pillarId: 'pillar-2',
    topicId: '2.4',
    category: 'anti-pattern',
    difficulty: 'Foundational',
    skillTag: 'Unbiased Discovery Interviews',
    doodleKind: 'interviews',
    estimatedSeconds: 45,
    prompt:
      'Read this 30-second discovery excerpt from a Product Manager testing a vendor-onboarding concept. Which bundle of interviewing mistakes invalidates the positive conclusion posted in Slack?',
    contextBox: {
      label: 'Interview Excerpt + Slack Takeaway',
      content:
        'Product Manager: "Isn’t chasing W-9 tax forms by email the worst part of your week?" [3 sec pause] "Like, would an automated reminder portal solve that?"\nCustomer: "Uh, sure, sounds super helpful!"\nSlack summary: "Strong validation! Customer confirmed W-9 chasing is #1 pain and wants our portal. Zero need to check current tools—ready to code!"',
    },
    options: [
      {
        id: 'a',
        label:
          'Waiting three awkward seconds before proposing a solution instead of immediately prompting the customer with concrete options to maintain flow.',
        explanation:
          'Why this fails: Olsen Ch. 9 (pp. 158–159) teaches the opposite—silence is valuable because users need time to think; breaking silence with a suggested answer contaminates responses.',
      },
      {
        id: 'b',
        label:
          'Using a leading closed question, filling silence with your solution, trusting polite hypothetical agreement, and skipping current workaround or severity probes.',
        explanation:
          'Why this works: Catches all four core moderation traps across Olsen (Ch. 9, pp. 156–161: open vs. closed, silence discipline, politeness bias), Blank (Ch. 3, pp. 61–62: never lead/convince), and Mkrtchyan (Empower Part E, pp. 34–35: probe current workarounds and 1–5 severity).',
      },
      {
        id: 'c',
        label:
          'Interviewing one procurement buyer alone instead of moderating an eight-person focus group where peers debate W-9 pain points openly together.',
        explanation:
          'Why this fails: 1-on-1 interviews are best practice; focus groups introduce groupthink and dominant-voice distortion (Olsen Ch. 9, p. 144).',
      },
      {
        id: 'd',
        label:
          'Ending the discovery call without asking the buyer to sign a paid pilot order before verifying technical integration requirements first.',
        explanation:
          'Why this fails: Early problem discovery calls are strictly zero-pitch learning conversations, never premature sales closes (Four Steps Ch. 3, p. 61).',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 156–161' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61–62' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–35' },
    ],
  },
  {
    id: 'arena-11',
    pillarId: 'pillar-1',
    topicId: '1.1',
    category: 'conceptual',
    difficulty: 'Practitioner',
    skillTag: 'Taylorism vs. Software Discovery',
    doodleKind: 'operating-model',
    estimatedSeconds: 45,
    prompt:
      'At Bethlehem Steel, Frederick Taylor’s planning room lifted pig-iron handler Schmidt from 12.5 to 47.5 long tons/day with 60% higher pay. Why does copying that exact planner/executor split into software products backfire?',
    options: [
      {
        id: 'a',
        label:
          'Taylor paid zero performance bonuses to Bethlehem Steel workers, whereas modern software engineers require equity grants to follow detailed task specifications.',
        explanation:
          'Why this fails: Taylor explicitly raised Schmidt’s pay by 60% ($1.15 to $1.85/day) and offered 30%–100% completion bonuses; pay incentives were not the structural limit (Scientific Management Ch. 2, pp. 21, 25).',
      },
      {
        id: 'b',
        label:
          'Pig-iron handling had one deterministic physical law knowable upfront, whereas software faces deep value uncertainty where engineers are prime innovators.',
        explanation:
          'Why this works: Carl Barth’s 43%-load/57%-rest physical law was knowable upfront for 92-pound iron pigs (Scientific Management Ch. 2, pp. 20–32). In software, ≥50% of ideas fail and excluding engineers from discovery destroys half their innovative value (Inspired Ch. 6, pp. 38–40).',
      },
      {
        id: 'c',
        label:
          'Carl Barth’s 43%-load rest ratio worked only for 75-person teams, whereas two-pizza software squads have too few engineers for planning rooms.',
        explanation:
          'Why this fails: Team headcount is not the issue—even tiny software squads fail when executives separate upfront "thinkers" from coding "doers."',
      },
      {
        id: 'd',
        label:
          'Modern Agile software practices ban all empirical measurement and timing studies, whereas Taylorism succeeded solely because of stopwatch data collection.',
        explanation:
          'Why this fails: Modern empowered teams measure analytics and run 10–20 experiments weekly—they simply test uncertain customer value collaboratively instead of scripting deterministic motions upfront (Inspired Ch. 8, pp. 46–48).',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 19–32' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 38–40' },
    ],
  },
  {
    id: 'arena-12',
    pillarId: 'pillar-1',
    topicId: '1.1',
    category: 'conceptual',
    difficulty: 'Foundational',
    skillTag: 'Brand Man Roots & Non-Boss Leadership',
    doodleKind: 'competencies',
    estimatedSeconds: 45,
    prompt:
      'Neil McElroy’s 1931 P&G "Brand Man" memo birthed modern Product Management, and Marty Cagan later compared the role to a CEO. How do both sources actually tell you to operate when a regional territory is struggling?',
    options: [
      {
        id: 'a',
        label:
          'Act like a literal CEO by issuing binding engineering orders and overruling Division Leaders whenever regional adoption metrics fall behind plan.',
        explanation:
          'Why this fails: Cagan explicitly warns that unlike a CEO, a Product Manager is not the boss of anyone (Inspired Ch. 10, p. 49), and McElroy required winning the Division Manager’s authority and support (History of PM, p. 4).',
      },
      {
        id: 'b',
        label:
          'Stay inside headquarters auditing printed marketing copy and delegation reports so field sales teams handle every dealer and consumer conversation.',
        explanation:
          'Why this fails: Violates McElroy’s Item 3a ("study the territory personally at first hand—both dealers and consumers—in order to find out the trouble," History of PM, pp. 3–4).',
      },
      {
        id: 'c',
        label:
          'Study weak territories firsthand like McElroy’s Brand Man, then persuade partners without formal authority using Customer, Data, Business, and Market depth.',
        explanation:
          'Why this works: Unifies McElroy’s firsthand territory investigation and cross-functional follow-through (History of PM, pp. 3–4) with Cagan’s non-boss leadership earned through four non-delegable deep knowledges (Inspired Ch. 10, pp. 41–49).',
      },
      {
        id: 'd',
        label:
          'Call every regional executive into one committee meeting and let sales, finance, and engineering vote directly on the winning product roadmap.',
        explanation:
          'Why this fails: Cagan explicitly labels stakeholder-room voting "design by committee" (Mode 2 roadmap administrator), noting it rarely yields anything beyond mediocrity (Inspired Ch. 10, p. 41).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'The 1930s, pp. 3–4' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–49' },
    ],
  },
  {
    id: 'arena-13',
    pillarId: 'pillar-1',
    topicId: '1.2',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'Company Stages & Innovation Battles',
    doodleKind: 'stage-ladder',
    estimatedSeconds: 50,
    prompt:
      'You advise three CEOs: an 8-engineer pre-PMF Startup, a 110-engineer Series B Growth firm, and a 2,000-engineer public Enterprise. Which stage-specific diagnosis matches Cagan and Mkrtchyan across all three?',
    options: [
      {
        id: 'a',
        label:
          'Pre-PMF founders should immediately hire an external Product Manager to lead discovery, while enterprises should wall off innovation inside separate labs.',
        explanation:
          'Why this fails: Both authors advise co-founders to own Product Management through pre-PMF (Inspired Ch. 3, p. 9; Empower Part B, p. 21), and Cagan warns isolated enterprise "innovation centers" rarely work (Inspired Ch. 5, p. 14).',
      },
      {
        id: 'b',
        label:
          'Once a startup hits Product-Market Fit, founder intuition scales effortlessly into Growth-Stage without hiring a VP of Product or balancing bets.',
        explanation:
          'Why this fails: Growth-Stage (25–hundreds of engineers) triggers acute organizational stress, tech debt, and GTM mismatches—requiring strong product leadership and balanced medium + big bets (Inspired Ch. 4, pp. 11–12; Empower Part B, pp. 22–23).',
      },
      {
        id: 'c',
        label:
          'Enterprises avoid stagnation best by locking core squads strictly onto legacy value capture while acquiring outside startups to replace internal discovery.',
        explanation:
          'Why this fails: Cagan calls pure value capture plus acquisitions/labs the enterprise "slow death spiral"—lasting winners like Adobe, Amazon, and Netflix drive consistent internal innovation (Inspired Ch. 5, pp. 13–14).',
      },
      {
        id: 'd',
        label:
          'Co-founders should own discovery through pre-PMF, Growth-Stage must balance medium and big bets, and enterprises must empower core teams beyond isolated labs.',
        explanation:
          'Why this works: Captures all three exact stage battles across Inspired Ch. 3–5 (pp. 9–14) and Empower Part B (pp. 20–25): founder-led PMF race, Growth-Stage big/medium bet balance, and Enterprise consistent innovation over value-capture stagnation.',
      },
    ],
    correctOptionId: 'd',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 3–5, pp. 9–14' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 20–25' },
    ],
  },
  {
    id: 'arena-14',
    pillarId: 'pillar-1',
    topicId: '1.3',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'High-Integrity Dates & Product Principles',
    doodleKind: 'confidence-gate',
    estimatedSeconds: 50,
    prompt:
      'On your two-sided marketplace, top sellers demand sponsored search boosts that hide relevant buyer results, AND Partnerships wants a firm June 1 ship date while discovery confidence sits at 45%. What do Cagan and Mkrtchyan prescribe?',
    options: [
      {
        id: 'a',
        label:
          'Commit immediately to the June 1 launch date at 45% confidence and let sellers override buyer search clarity to hit revenue.',
        explanation:
          'Why this fails: Committing before discovery violates High-Integrity Commitments (Inspired Ch. 23, pp. 118–120), and favoring seller revenue over buyer trust repeats the trap eBay’s principle prevented (Ch. 27, pp. 135–136).',
      },
      {
        id: 'b',
        label:
          'Invoke your Buyer > Seller Principle to reject deceptive seller boosts, hold date commitments until discovery exceeds 80%, and cancel below 30%.',
        explanation:
          'Why this works: Applies eBay’s standing Product Principle ("prioritize buyers—the most important thing we can do for sellers," Inspired Ch. 27, pp. 135–136), Cagan’s post-discovery High-Integrity Commitments (Ch. 23, pp. 118–120), and Mkrtchyan’s >80% delivery / <30% cancel gates (Empower Part E, pp. 10–11).',
      },
      {
        id: 'c',
        label:
          'Refuse every external partner date permanently under Agile doctrine while letting individual engineers vote on buyer-versus-seller trade-offs each sprint.',
        explanation:
          'Why this fails: Cagan notes real businesses still require occasional dependable commitments (Ch. 23, pp. 118–120), and standing Product Principles exist specifically so squads don’t re-litigate core values ad hoc.',
      },
      {
        id: 'd',
        label:
          'Wait until discovery reaches 100% certainty before promising any delivery date, and remove all revenue Key Results from marketplace team OKRs.',
        explanation:
          'Why this fails: Mkrtchyan notes 100% certainty is unrealistic before shipping—>80% confidence is the delivery threshold (Empower Part E, p. 10)—and operational revenue outcomes remain valid alongside principles.',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 118–120; Ch. 26–27, pp. 133–136' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–11' },
    ],
  },
  {
    id: 'arena-15',
    pillarId: 'pillar-2',
    topicId: '2.1',
    category: 'conceptual',
    difficulty: 'Foundational',
    skillTag: 'Space Pen Nuance & Problem Markets',
    doodleKind: 'problem-space',
    estimatedSeconds: 45,
    prompt:
      'Dan Olsen pairs the Fisher Space Pen story (including post-Apollo 1 non-flammability rules) with Scott Cook naming "pen and paper" as TurboTax’s biggest rival. What deeper Problem-Space lesson connects both stories?',
    options: [
      {
        id: 'a',
        label:
          'Both examples prove cheap low-tech fixes always beat R&D investment and software rivals are your sole meaningful competitive benchmark.',
        explanation:
          'Why this fails: Opposite of both stories—NASA and Russia ultimately adopted Fisher’s Space Pen over flammable pencils, and TurboTax’s biggest rival was non-software pen and paper (Lean Product Playbook Ch. 2, pp. 14–15).',
      },
      {
        id: 'b',
        label:
          'Problem-Space framing reveals non-software rivals like pen and paper and widens creative options while refining real constraints like zero-gravity non-flammability.',
        explanation:
          'Why this works: Captures Olsen’s exact nuance (Ch. 2, pp. 13–17): starting in Problem Space widens creative ROI options, reveals true problem-defined markets (hand-filed IRS forms), and surfaces hidden constraints (non-flammability, no broken lead).',
      },
      {
        id: 'c',
        label:
          'Paul Fisher wasted $1M because NASA banned pressurized pens after Apollo 1, just as TurboTax lost market share to TaxCut.',
        explanation:
          'Why this fails: Factually inverted—after the 1967 Apollo 1 fire, NASA required non-flammable cabin objects and adopted Fisher’s Space Pen, and TurboTax beat manual filing and TaxCut.',
      },
      {
        id: 'd',
        label:
          'Starting in Solution Space prevents missing hardware safety risks, whereas Problem-Space thinking applies exclusively to consumer tax-preparation software markets.',
        explanation:
          'Why this fails: Olsen applies Problem Space vs. Solution Space universally across hardware, consumer software, and B2B products.',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–17' },
    ],
  },
  {
    id: 'arena-16',
    pillarId: 'pillar-2',
    topicId: '2.1',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Webvan Scaling Math & Backward Loops',
    doodleKind: 'death-spiral-loop',
    estimatedSeconds: 50,
    prompt:
      'Six months post-launch, your delivery startup mirrors Webvan’s numbers: 2,200 orders/day against 8,000 needed to break even (<30% warehouse capacity) while 71% come from repeat users rather than new acquisition. What does Steve Blank prescribe?',
    contextBox: {
      label: 'Operations Dashboard — Month 6 Post-Launch',
      content:
        'Daily Orders: 2,200 / 8,000 break-even target (28% capacity).\nAcquisition Mix: 71% repeat orders; new-customer growth stalled.\nPending Decision: Sign $200M multi-city warehouse expansion + national ad blitz to "grow into capacity."',
    },
    options: [
      {
        id: 'a',
        label:
          'Sign the 10-city warehouse expansion contract immediately so economies of scale and national TV ads push daily orders past 8,000.',
        explanation:
          'Why this fails: That is the exact Webvan mistake—signing a $1B Bechtel deal for 26 more centers before fixing unit economics led to a $612.7M deficit and bankruptcy (Four Steps Ch. 1, pp. 7–11).',
      },
      {
        id: 'b',
        label:
          'Replace the VP of Sales with a Fortune 500 executive and double regional marketing spend to hit the original business plan.',
        explanation:
          'Why this fails: Firing sales leadership while pouring cash into an unvalidated model launches Blank’s ritualized "Japanese Noh play" Death Spiral (Four Steps Ch. 1, pp. 10–11).',
      },
      {
        id: 'c',
        label:
          'Freeze scaling spend and loop backward from Customer Validation to Customer Discovery to fix customer economics before entering Customer Creation.',
        explanation:
          'Why this works: Blank’s Customer Development diagram explicitly includes a recursive backward loop from Customer Validation → Customer Discovery—treating backward iteration as cash-preserving learning before scaling Customer Creation (Four Steps Ch. 2, pp. 19–22).',
      },
      {
        id: 'd',
        label:
          'Keep operating at 28% warehouse capacity indefinitely because moving backward in a Product Development schedule signals leadership failure to investors.',
        explanation:
          'Why this fails: Blank stresses that linear left-to-right stigma is precisely what kills startups—burning cash on an unproven model guarantees collapse (Four Steps Ch. 2, p. 19).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 7–12; Ch. 2, pp. 19–22' },
    ],
  },
  {
    id: 'arena-17',
    pillarId: 'pillar-2',
    topicId: '2.2',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Maslow Preconditions & Needs-Based Tiers',
    doodleKind: 'maslow-preconditions',
    estimatedSeconds: 50,
    prompt:
      'Your smart-home camera serves parents monitoring babies and store owners deterring theft. After you quietly hide cloud-playback fees behind confusing billing settings, angry cancellations spike despite strong product love. How do Maslow (1943) and Dan Olsen explain this?',
    options: [
      {
        id: 'a',
        label:
          'Ignore the privacy anger because users must be 100% satisfied in Safety before Belonging or Esteem features can ever motivate behavior.',
        explanation:
          'Why this fails: Maslow explicitly rejects 100% all-or-none steps—normal adults are partially satisfied across all tiers simultaneously (e.g., 85/70/50/40/10, Maslow Section III, pp. 388–389).',
      },
      {
        id: 'b',
        label:
          'Restore fairness/honesty immediately (thwarted Preconditions trigger threat responses) and apply Dropcam’s Needs-Based split to monetize distinct security tiers transparently.',
        explanation:
          'Why this works: Maslow classifies honesty and fairness as immediate Preconditions whose violation triggers direct emergency threat responses (Section II, p. 383), while Olsen’s Dropcam case proves Needs-Based segmentation cleanly separates live-only parents from cloud-recording security buyers (Lean Product Playbook Ch. 3, pp. 27–28).',
      },
      {
        id: 'c',
        label:
          'Keep the hidden fee because Maslow proved satisfied users always stay motivated by prior needs, regardless of demographic or behavioral segments.',
        explanation:
          'Why this fails: Reverses Maslow’s core law—a chronically satisfied need ceases to motivate (Section II, p. 375), whereas violating Safety/fairness reactivates threat reactions immediately.',
      },
      {
        id: 'd',
        label:
          'Drop all paid tiers and target one narrow age-and-income demographic, since Needs-Based segmentation cannot serve distinct use cases cleanly.',
        explanation:
          'Why this fails: Olsen’s Dropcam case proves Needs-Based segmentation excels precisely when demographically disparate segments unite around one core need with tailored paid tiers (Ch. 3, pp. 27–28).',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 375, 383; Section III, pp. 388–393' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 26–28' },
    ],
  },
  {
    id: 'arena-18',
    pillarId: 'pillar-2',
    topicId: '2.3',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'JTBD Tie-Break, Cuil & Flip Foresight',
    doodleKind: 'kano-drift-clock',
    estimatedSeconds: 55,
    prompt:
      'Your planning committee faces three calls: Feature A (Imp 10, Sat 5) vs. Feature B (Imp 6, Sat 1); differentiating against a fast market leader; and anticipating smartphones absorbing standalone devices. Which triad of lessons from Dan Olsen Ch. 4–5 wins?',
    options: [
      {
        id: 'a',
        label:
          'Treat Feature A and B as tied (gap = 5), ship a 3× bigger feature index than leaders, and track only today’s direct rivals.',
        explanation:
          'Why this fails: Repeats all three blunders—Gap Analysis’s broken tie (Ch. 4, p. 56), Cuil’s failed 3× index play (Ch. 5, pp. 71–72), and Cisco’s static Flip Video Camera blindside (p. 75).',
      },
      {
        id: 'b',
        label:
          'Pick Feature B (lowest satisfaction = 1), beat incumbents strictly on novel delighters, and treat smartphone platforms as outside your hardware market.',
        explanation:
          'Why this fails: Chases low importance, ignores core Performance parity (Cuil trap), and misses converging platform disruption (iPhone 3GS killing Cisco’s $590M Flip acquisition within two years).',
      },
      {
        id: 'c',
        label:
          'Choose Feature A (Ulwick score 15 vs. 11), match leaders on core Performance before delighters (avoiding Cuil), and project 1-year converging rivals (Flip).',
        explanation:
          'Why this works: Synthesizes Ulwick’s JTBD formula (10 + 5 = 15 > 6 + 5 = 11, Olsen Ch. 4, p. 57), Cuil’s core-relevance/speed lesson (Ch. 5, pp. 71–72), and Flip’s "Now vs. In 1 Year" Value Proposition matrix (pp. 75–76).',
      },
      {
        id: 'd',
        label:
          'Prioritize whichever feature already has 95% satisfaction, ignore Kano Drift across categories, and rely on a static single-period competitive feature checklist.',
        explanation:
          'Why this fails: Over-investing in 95%-satisfied features wastes capacity, while ignoring Kano Drift and 1-year future columns leaves your value proposition obsolete.',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–66; Ch. 5, pp. 71–76' },
    ],
  },
  {
    id: 'arena-19',
    pillarId: 'pillar-2',
    topicId: '2.4',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Pricing Probes, Judo Move & Honesty Check',
    doodleKind: 'interviews',
    estimatedSeconds: 50,
    prompt:
      'In a live B2B prototype session, a buyer asks "Should I click Sync here?", you want their honest enterprise budget ceiling, and you suspect polite feedback bias. Which trio of moves from Blank and Olsen fits best?',
    options: [
      {
        id: 'a',
        label:
          'Point to the right button to keep the test moving, ask "Would you pay $50K?" upfront, and trust 9/10 verbal ratings.',
        explanation:
          'Why this fails: Rescuing the user masks UX bugs (Olsen Ch. 9, pp. 159–160), closed upfront pricing gets polite dodges, and verbal ratings suffer positive compensation bias.',
      },
      {
        id: 'b',
        label:
          'Explain why the UI label makes sense, skip pricing questions until after launch, and increase gift cards to $250 for warmer feedback.',
        explanation:
          'Why this fails: Explaining UI mid-test breaks non-intervention (Olsen p. 159), Blank tests budget boundaries inside Discovery (Ch. 3, p. 69), and bigger payouts amplify politeness bias.',
      },
      {
        id: 'c',
        label:
          'Deflect with "What would you expect?" (Judo Move), probe free rollout then a $1M anchor (E.piphany), and verify launch-notify receipt checkboxes.',
        explanation:
          'Why this works: Combines Olsen’s Moderator Judo Move (Ch. 9, pp. 157–158), Blank’s E.piphany "$0 free rollout → $1M anchor" budget reveal (Four Steps Ch. 3, pp. 52, 69), and Olsen’s Honest Wrap-Up receipt checkboxes (Ch. 9, p. 160).',
      },
      {
        id: 'd',
        label:
          'Move future tests into 10-person focus groups so buyers openly debate fair subscription pricing and correct each other’s navigation mistakes live.',
        explanation:
          'Why this fails: Focus groups create groupthink and dominant voices—Olsen explicitly recommends 1-on-1 sessions (Lean Product Playbook Ch. 9, p. 144).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 52, 69' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 156–161' },
    ],
  },
  {
    id: 'arena-20',
    pillarId: 'pillar-2',
    topicId: '2.4',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'Misbehavior, Two-Hand Gate & 6 References',
    doodleKind: 'misbehavior-radar',
    estimatedSeconds: 50,
    prompt:
      'Analytics show 21% of B2B users hijacking your "Notes" field to track vendor compliance expirations, while Sales claims six unpaid free betas across four industries prove Product-Market Fit. How do Cagan and Blank guide your next move?',
    options: [
      {
        id: 'a',
        label:
          'Block the off-label notes hack to reduce support load, treat six mixed-vertical free betas as PMF, and ship unaligned features anyway.',
        explanation:
          'Why this fails: Violates all three rules—blocking Customer Misbehavior kills demand signals (Inspired Ch. 43, p. 218), and unpaid mixed-vertical betas are not Reference Customers (Ch. 39, pp. 196–198).',
      },
      {
        id: 'b',
        label:
          'Charge the off-label users custom consulting fees upfront, expand across four industries simultaneously, and exit discovery once engineering finishes prototypes.',
        explanation:
          'Why this fails: Cagan warns against upfront custom-dev fees (Ch. 39, p. 200) and multi-vertical sprawl (p. 198), while Blank bars exiting discovery without matching top pains to top features (Four Steps Ch. 3, p. 73).',
      },
      {
        id: 'c',
        label:
          'Investigate the off-label hack as Customer Misbehavior, pass Blank’s Two-Hand pain-to-feature match, and earn six paid production references in one vertical.',
        explanation:
          'Why this works: Applies Cagan’s eBay "Everything Else" Customer Misbehavior principle (Inspired Ch. 43, pp. 217–219), Blank’s Left-Hand/Right-Hand verification gate (Four Steps Ch. 3, p. 73), and Cagan’s 6 paid production Reference Customers in ONE Single Target Market (Inspired Ch. 39, pp. 196–204).',
      },
      {
        id: 'd',
        label:
          'Convert the six unpaid free-trial logos into a focus group, collect every custom request, and launch full enterprise sales immediately.',
        explanation:
          'Why this fails: Unpaid trials fail Reference Customer proof, collecting every custom request yields an awful dead-end product (Inspired Ch. 39, p. 200), and launching sales early triggers premature scaling.',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204; Ch. 43, pp. 217–219' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 73' },
    ],
  },
  {
    id: 'arena-21',
    pillarId: 'pillar-1',
    topicId: '1.1',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Waterfall vs. Discovery Fit',
    doodleKind: 'waterfall-vs-loop',
    estimatedSeconds: 45,
    prompt:
      'Your fintech startup faces two Q3 initiatives: a mandatory Open Banking API schema swap with fixed bank specs, and a brand-new AI cashflow coach. How do Marty Cagan and Christian Idiodi match each project to a delivery process?',
    contextBox: {
      label: 'Q3 Engineering Allocation — 2 Initiatives',
      content:
        'Initiative A: Migrate endpoints to regulators’ exact v3.1 Open Banking JSON schema by Sept 30.\nInitiative B: Launch an AI weekly cashflow coach to cut small-business overdraft churn by 20%.',
    },
    options: [
      {
        id: 'a',
        label:
          'Force both initiatives through six-stage linear Waterfall specifications upfront so regulators and early startups share identical predictable launch dates.',
        explanation:
          'Why this fails: Linear phase-gates choke Initiative B because customer value and engagement are unvalidated upfront, turning wasted coding sprints into late surprise failures (Empower Part C, pp. 4–9).',
      },
      {
        id: 'b',
        label:
          'Use a linear milestone schedule for the fixed v3.1 API migration, and continuous Dual-Track Discovery prototypes for the AI cashflow coach.',
        explanation:
          'Why this works: Empower Part C (pp. 1–11) explains that predictable, fixed-spec migrations work cleanly with linear plans, whereas uncertain customer-facing bets demand rapid discovery prototypes first (Inspired Ch. 6–8, pp. 37–48).',
      },
      {
        id: 'c',
        label:
          'Apply chaotic Code-and-Fix shipping without tests or specifications on both initiatives to outpace incumbent competitors before the September deadline.',
        explanation:
          'Why this fails: Pure Code-and-Fix creates brittle bugs and compliance failures on regulated API migrations while skipping structured value and usability validation on Initiative B (Empower Part C, pp. 2–5).',
      },
      {
        id: 'd',
        label:
          'Freeze all coding on both initiatives for four months until designers finish 80 high-fidelity mockups and executives approve the business case.',
        explanation:
          'Why this fails: Delaying deterministic API work stalls fixed compliance milestones, while upfront executive business cases and speculative UI libraries recreate Waterfall waste (Inspired Ch. 6, pp. 38–40).',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'Things Before Agile, pp. 1–11' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6–8, pp. 37–48' },
    ],
  },
  {
    id: 'arena-22',
    pillarId: 'pillar-1',
    topicId: '1.2',
    category: 'anti-pattern',
    difficulty: 'Practitioner',
    skillTag: 'Designer Trio Partnership',
    doodleKind: 'trio-sketch-bridge',
    estimatedSeconds: 45,
    prompt:
      'Audit this Product Manager’s handoff email to her Product Designer before a new onboarding redesign. Which structural anti-pattern in Marty Cagan’s model causes weak UX and disengagement here?',
    contextBox: {
      label: 'Slack Handoff Note — Onboarding Redesign',
      content:
        '"Hey! I already drafted the 6-screen onboarding flow in Miro plus copy. Could you polish colors, spacing, and typography before Thursday? No need to join today’s customer calls—Engineering already approved this sequence."',
    },
    options: [
      {
        id: 'a',
        label:
          'Skipping Thursday color approvals with the Chief Revenue Officer before testing spacing tokens on mobile viewports.',
        explanation:
          'Why this fails: Executive visual-polish reviews are not Cagan’s core design mechanism; the structural break happens by reducing Design to cosmetic decoration without shared discovery.',
      },
      {
        id: 'b',
        label:
          'Sharing rough concept notes too early in discovery rather than drafting a 30-page Product Requirements Document with locked acceptance criteria.',
        explanation:
          'Why this fails: Heavyweight solo PRDs harden the very top-down solution lock-in that suffocates Design and Engineering co-creation (Inspired Ch. 11, pp. 56–58).',
      },
      {
        id: 'c',
        label:
          'Pre-designing solutions alone and treating the Product Designer as a visual stylist excluded from live user interviews and holistic UX.',
        explanation:
          'Why this works: Cagan teaches that strong Product Designers co-own the holistic end-to-end user experience alongside Product and Engineering from problem framing through prototyping (Inspired Ch. 11, pp. 56–58; Empower Part B, pp. 29–31).',
      },
      {
        id: 'd',
        label:
          'Involving Engineers too early during discovery sequencing instead of shielding developers behind a finished design file before sprint planning.',
        explanation:
          'Why this fails: Shielding engineers from discovery destroys half your team’s innovative firepower; developers belong right beside Product and Design during ideation (Inspired Ch. 12, pp. 60–61).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11–12, pp. 56–61' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 29–31' },
    ],
  },
  {
    id: 'arena-23',
    pillarId: 'pillar-1',
    topicId: '1.2',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'Hiring Product Character',
    doodleKind: 'trio-sketch-bridge',
    estimatedSeconds: 50,
    prompt:
      'You are hiring a Product Manager for a messy workflow squad that needs real discovery breakthroughs. Compare Candidates A and B below—who fits Marty Cagan’s hiring bar?',
    contextBox: {
      label: 'Final Loop Scorecard — Product Manager Hiring Bar',
      content:
        'Candidate A: 8 years at your biggest rival; memorized compliance jargon, waited for sales feature requests, zero experience shipping experiments.\nCandidate B: Zero fintech pedigree; independently shadowed 12 accountants at night, rebuilt a broken onboarding tool with two engineers in 3 weeks.',
    },
    options: [
      {
        id: 'a',
        label:
          'Hire Candidate B: proven curiosity, resourcefulness, intellectual honesty, and hustle can learn domain rules faster than passive pedigree learns craft.',
        explanation:
          'Why this works: Cagan explicitly warns not to hire over-indexed domain experts lacking core attributes—domain vocabulary can be learned in weeks, whereas relentless drive and discovery resourcefulness cannot (Inspired Ch. 10, pp. 46–47, 51–52; Empower Part B, pp. 31–35).',
      },
      {
        id: 'b',
        label:
          'Hire Candidate A: eight years of competitor compliance terminology outweighs discovery initiative because product regulation takes years to absorb.',
        explanation:
          'Why this fails: While regulated knowledge helps, Empower Part B (pp. 31–34) and Inspired (Ch. 10, pp. 46–47) emphasize that domain knowledge is coachable, whereas backlog-order complacency ruins empowered teams.',
      },
      {
        id: 'c',
        label:
          'Pass on both candidates and create a hybrid Project Coordinator role so Engineering Tech Leads make every product discovery choice directly.',
        explanation:
          'Why this fails: Splitting discovery ownership into admin coordination recreates Mode 1 backlog administration and leaves Customer, Data, and Viability knowledge unowned (Inspired Ch. 10, pp. 41–45).',
      },
      {
        id: 'd',
        label:
          'Hire Candidate A solely to harvest insider competitor roadmap gossip, then plan to replace them once compliance modules finish shipping.',
        explanation:
          'Why this fails: Copying competitor roadmaps is Strategy Flaw #1, and hiring mercenaries damages team continuity and coaching trust (Inspired Ch. 9, pp. 54–59).',
      },
    ],
    correctOptionId: 'a',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–47, 51–52' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 31–35' },
    ],
  },
  {
    id: 'arena-24',
    pillarId: 'pillar-1',
    topicId: '1.3',
    category: 'conceptual',
    difficulty: 'Practitioner',
    skillTag: 'Outcome Roadmap Weaning',
    doodleKind: 'roadmap-wean-scale',
    estimatedSeconds: 45,
    prompt:
      'Executives panic when you suggest deleting the 18-month quarterly feature Gantt chart overnight because Sales, Legal, and CS use dates to coordinate. How does Marty Cagan recommend weaning the organization off feature roadmaps?',
    options: [
      {
        id: 'a',
        label:
          'Refuse to discuss dates or launches completely inside QBRs so executives are forced to trust autonomous squad velocity metrics.',
        explanation:
          'Why this fails: Going cold-turkey without addressing real enterprise launch and sales readiness needs erodes executive trust instead of solving coordination (Inspired Ch. 60, p. 293).',
      },
      {
        id: 'b',
        label:
          'Publish full quarterly feature commitments for Sales internally, while secretly telling engineers to ignore half the list during sprints.',
        explanation:
          'Why this fails: Shadow commitments breed cynicism across both Sales and Engineering when external promises fail repeatedly.',
      },
      {
        id: 'c',
        label:
          'Outsource every roadmap item to an outside agency with penalty clauses so internal teams only maintain production bug backlogs.',
        explanation:
          'Why this fails: Contract penalty clauses double down on fixed output dates and sever team learning rather than transitioning to empowered problem solving.',
      },
      {
        id: 'd',
        label:
          'Translate roadmap rows into business problems/outcomes first, and share high-integrity delivery dates ONLY after discovery clears value and feasibility.',
        explanation:
          'Why this works: Cagan’s roadmap weaning sequence pairs each item with the underlying customer/business outcome and uses High-Integrity Commitments only post-discovery when Sales or regulatory dates genuinely require them (Inspired Ch. 23, pp. 118–120; Ch. 60, pp. 293–294).',
      },
    ],
    correctOptionId: 'd',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 22–23, pp. 111–120; Ch. 60, pp. 293–294' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–11' },
    ],
  },
  {
    id: 'arena-25',
    pillarId: 'pillar-1',
    topicId: '1.3',
    category: 'anti-pattern',
    difficulty: 'Lead',
    skillTag: 'Guardrail Pairs & Scaled OKRs',
    doodleKind: 'roadmap-wean-scale',
    estimatedSeconds: 50,
    prompt:
      'Review this Q2 Growth Squad OKR set for a 22-squad marketplace. Which structural defect guarantees short-term gaming and cross-team collision per Marty Cagan and Christian Idiodi?',
    contextBox: {
      label: 'Growth Acquisition Squad — Q2 OKR Draft',
      content:
        'Objective: Flood the marketplace with new sellers.\nKR 1: Add +40% new seller signups via forced auto-signup popups.\nKR 2: Ship 6 landing-page experiments.\nGuardrails tracked: None listed; Fraud Ops squad sits in another org with separate top-down feature KPIs.',
    },
    options: [
      {
        id: 'a',
        label:
          'Assigning KR popups a quantitative +40% target rather than hiding growth thresholds inside confidential leadership decks.',
        explanation:
          'Why this fails: Clear quantitative outcomes are essential for OKRs; the fatal flaw lies in counting outputs ("6 experiments") and optimizing acquisition with zero counter-metric guardrails.',
      },
      {
        id: 'b',
        label:
          'Measuring an output quota ("6 experiments") alongside forced acquisition with zero retention/fraud guardrail pairs or shared Fraud Ops alignment.',
        explanation:
          'Why this works: Single-metric growth KRs without counterweight guardrails (fraud rate, 30-day active seller quality) incentivize junk signups, output counts ("ship 6") are not outcomes, and 20+ squad orgs need coherent nested OKR boundaries (Empower Part E, pp. 12–26; Inspired Ch. 28–30, pp. 137–149).',
      },
      {
        id: 'c',
        label:
          'Using quarterly OKR check-ins instead of running a daily executive review of every individual popup headline change.',
        explanation:
          'Why this fails: Micromanaging copy daily breaks team autonomy; what teams need is outcome + guardrail accountability, not executive copy edits.',
      },
      {
        id: 'd',
        label:
          'Targeting a single growth objective for one quarter instead of giving the Growth Squad twelve simultaneous unrelated objectives.',
        explanation:
          'Why this fails: Focus on 1–2 objectives is good practice—Strategy means choosing what NOT to pursue simultaneously (Inspired Ch. 25, pp. 129–131).',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 12–26' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28–30, pp. 137–149' },
    ],
  },
  {
    id: 'arena-26',
    pillarId: 'pillar-2',
    topicId: '2.1',
    category: 'scenario',
    difficulty: 'Foundational',
    skillTag: 'Falsifiable Problem Briefs',
    doodleKind: 'waterfall-vs-loop',
    estimatedSeconds: 45,
    prompt:
      'Your Product Manager submits this charter: "Problem: Customers need an AI Chrome Extension sidebar with dark mode and PDF export." How do Dan Olsen, Steve Blank, and Christian Idiodi rewrite this into a valid Problem Space brief?',
    options: [
      {
        id: 'a',
        label:
          'Lock the Chrome sidebar and PDF export UI specs first, then survey customers afterward to rank color themes by popularity.',
        explanation:
          'Why this fails: Starting from a Chrome sidebar ("How") locks teams into Solution Space prematurely before verifying whether users actually suffer from the assumed problem (Lean Product Playbook Ch. 2, pp. 13–17).',
      },
      {
        id: 'b',
        label:
          'Expand the charter into a 25-page enterprise architecture plan covering Chrome, Safari, Edge, and offline desktop clients on day one.',
        explanation:
          'Why this fails: Expanding engineering scope upfront violates Blank’s smallest-feature-set rule and stalls discovery outside the building (Four Steps Ch. 3, pp. 34–39).',
      },
      {
        id: 'c',
        label:
          'State the specific target segment, measurable time/error pain, falsifiable disproof condition, and test the smallest workflow slice with buyers.',
        explanation:
          'Why this works: Separating "What" from "How" means naming the target customer and quantifiable pain, defining what evidence would falsify the hypothesis, and validating minimum viable value before coding (Lean Product Playbook Ch. 2, pp. 13–21; Four Steps Ch. 3, pp. 34–39; Empower Part E, pp. 4–5).',
      },
      {
        id: 'd',
        label:
          'Ask existing friends at tech startups whether having an AI Chrome Extension sounds innovative before writing sprint tickets.',
        explanation:
          'Why this fails: Asking friends if a hypothetical extension sounds cool produces fake politeness bias rather than falsifiable problem severity evidence (Four Steps Ch. 3, pp. 61–62).',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–21' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–39' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
    ],
  },
  {
    id: 'arena-27',
    pillarId: 'pillar-2',
    topicId: '2.2',
    category: 'scenario',
    difficulty: 'Practitioner',
    skillTag: 'Six-Role Influence Map',
    doodleKind: 'six-role-map',
    estimatedSeconds: 50,
    prompt:
      'Your clinic analytics pilot is loved by nurses (End Users), yet your $45K enterprise contract stalled for 9 weeks. Using Steve Blank’s Six-Role Customer Influence Map, what caused the silent freeze?',
    contextBox: {
      label: 'Enterprise Pilot Pipeline Status — Regional Hospital Network',
      content:
        'Champions: 3 clinic nurses using beta daily ("Saves us 40 mins/shift!").\nMissing from discovery: CFO holds signing authority >$25K; Chief Information Security Officer hasn’t audited PHI encryption; Clinic Director didn’t co-sign workflow KPIs.',
    },
    options: [
      {
        id: 'a',
        label:
          'You solved only End Users (nurses) while missing the Economic Buyer (CFO), Decision Maker (Director), and hidden Saboteur (CISO security gate).',
        explanation:
          'Why this works: Blank’s Six-Role Customer Map shows B2B buyers separate End User, Influencer, Recommender, Decision Maker, Economic Buyer, and Saboteur—delighting End Users alone stalls deals whenever CFO ROI and CISO blockers stay unmapped (Four Steps Ch. 3, pp. 46–55; Lean Product Playbook Ch. 3, pp. 29–33).',
      },
      {
        id: 'b',
        label:
          'Nurses represent only three active daily logins, so engineering should first rewrite reporting charts for 500 back-office hospital staff.',
        explanation:
          'Why this fails: Widening scope away from a tightly defined segment dilutes your beachhead value without resolving who actually signs off and blocks procurement.',
      },
      {
        id: 'c',
        label:
          'You priced the enterprise contract too high at $45K—lowering to $50/month allows nurses to expense it without CFO procurement.',
        explanation:
          'Why this fails: Even $50 tools handling clinical patient health information trigger CISO security veto gates; slumping price hides rather than maps enterprise buyer roles.',
      },
      {
        id: 'd',
        label:
          'Beta testers never convert cleanly to paid contracts, so your team should abandon hospital pilots and pivot to direct-to-consumer patients.',
        explanation:
          'Why this fails: Abandoning validated pain (40 mins saved per shift) instead of completing missing buyer/saboteur discovery throws away strong Product-Market Fit momentum.',
      },
    ],
    correctOptionId: 'a',
    citations: [
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 46–55' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 29–33' },
    ],
  },
  {
    id: 'arena-28',
    pillarId: 'pillar-2',
    topicId: '2.2',
    category: 'conceptual',
    difficulty: 'Foundational',
    skillTag: 'Benefit Ladders & Why Probes',
    doodleKind: 'six-role-map',
    estimatedSeconds: 40,
    prompt:
      'Five enterprise finance controllers tell you: "We desperately need an Instant Bulk CSV Export button." How does Dan Olsen’s Customer Benefit Ladder ("Peel the Onion") reveal whether exporting CSVs is actually their core need?',
    options: [
      {
        id: 'a',
        label:
          'Ship the fastest possible CSV export modal immediately because five paying customers requested that exact implementation unprompted.',
        explanation:
          'Why this fails: Taking feature requests at literal face value builds bloat when users only wanted CSVs to fix broken downstream reconciliation by hand (Lean Product Playbook Ch. 4, pp. 43–46).',
      },
      {
        id: 'b',
        label:
          'Ask "Why is exporting CSVs important right now?" repeatedly until you uncover the core outcome—often eliminating spreadsheets completely via direct sync.',
        explanation:
          'Why this works: Olsen’s Customer Benefit Ladder peels layer after layer from explicit feature requests ("CSV button") up to real functional/emotional needs ("close monthly audit in 20 minutes with zero manual errors") (Lean Product Playbook Ch. 4, pp. 43–49).',
      },
      {
        id: 'c',
        label:
          'Reject CSV requests automatically as low-tier hygiene work and redirect engineering exclusively toward flashy AI forecasting widgets.',
        explanation:
          'Why this fails: Dismissing customer cues misses serious friction in their real job-to-be-done; probing "Why?" discovers whether automation solves the root pain far better.',
      },
      {
        id: 'd',
        label:
          'Poll 500 finance managers on LinkedIn to vote between CSV export, Excel XLS download, or JSON API payloads for Sprint 1.',
        explanation:
          'Why this fails: Multiple-choice votes among solution formats stay trapped in Solution Space without understanding what breaks right after they click Export.',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 43–49' },
    ],
  },
  {
    id: 'arena-29',
    pillarId: 'pillar-2',
    topicId: '2.3',
    category: 'scenario',
    difficulty: 'Lead',
    skillTag: 'Value Risk & Opportunity Docs',
    doodleKind: 'opportunity-lens',
    estimatedSeconds: 50,
    prompt:
      'A Product Trio has spent three weeks polishing revenue projections, channel CAC tabs, and partnership slides in a Startup Canvas, yet zero customers have tested whether the core workflow solves their problem. What do Cagan and Olsen require next?',
    options: [
      {
        id: 'a',
        label:
          'Complete the remaining legal entity and PR launch timeline boxes in the Startup Canvas first so executive sign-off stays thorough.',
        explanation:
          'Why this fails: Finishing peripheral canvas boxes gives false comfort while the #1 killer—Value Risk ("will anyone use and switch to this?")—remains completely untested (Lean Product Playbook Ch. 5, pp. 68–76).',
      },
      {
        id: 'b',
        label:
          'Start production backend coding immediately because three weeks of structured Startup Canvas framing proves architectural readiness.',
        explanation:
          'Why this fails: Internal team confidence and structured slides never replace empirical customer switch proof in discovery (Inspired Ch. 29–31).',
      },
      {
        id: 'c',
        label:
          'Write a crisp Opportunity Assessment (Objective, Customer Problem, Value Risk) and spend the next two weeks proving real customer switch demand.',
        explanation:
          'Why this works: Cagan urges attacking Value Risk ahead of secondary planning boxes using a concise Opportunity Assessment + Customer Letter and rapid switch-demand proofs rather than spreadsheet theater (Inspired Ch. 29–31; Lean Product Playbook Ch. 5, pp. 68–76).',
      },
      {
        id: 'd',
        label:
          'Schedule an all-hands slide presentation so Marketing, Sales, and Finance can vote on which pricing tier feels safest.',
        explanation:
          'Why this fails: Internal applause and committee voting cannot validate whether customers value your product enough to change habits.',
      },
    ],
    correctOptionId: 'c',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 29–31, pp. 142–156' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 68–76' },
    ],
  },
  {
    id: 'arena-30',
    pillarId: 'pillar-2',
    topicId: '2.4',
    category: 'anti-pattern',
    difficulty: 'Practitioner',
    skillTag: 'Recruiting Screeners & Concierge',
    doodleKind: 'opportunity-lens',
    estimatedSeconds: 45,
    prompt:
      'Audit this user-research recruiting plan for a B2B freight-forwarding marketplace. Which bundle of recruiting mistakes from Olsen, Blank, and Cagan will corrupt every interview before you ask Question 1?',
    contextBox: {
      label: 'Proposed Interview Recruiting Plan — Freight Marketplace',
      content:
        'Cohort: 3 college friends who work in tech + 2 brokers who signed up for free swag.\nScreener email: "Building a freight AI marketplace! Do you manage international freight shipments? [Yes/No]"\nSchedule: Wait until Engineering finishes prototypes next month before running first customer call.',
    },
    options: [
      {
        id: 'a',
        label:
          'Failing to include international customs pricing tables inside the recruiting invite email before candidates sign an NDA.',
        explanation:
          'Why this fails: Blind recruiting intentionally avoids giving away your product concept upfront so candidates do not self-select to flatter your idea (Lean Product Playbook Ch. 9, pp. 142–147).',
      },
      {
        id: 'b',
        label:
          'Polling friends/swag-hunters instead of target buyers, spoiling blind screeners with "freight AI", and delaying calls until post-code.',
        explanation:
          'Why this works: Violates all three recruiting rules—screen for real target behavior blindly via open-ended screeners (Olsen Ch. 9, pp. 142–155), recruit warm target buyers instead of friends/swag-seekers (Four Steps Ch. 3, pp. 58–66), and immerse early before coding (Inspired Ch. 39, pp. 196–201).',
      },
      {
        id: 'c',
        label:
          'Running 1-on-1 interviews one participant at a time instead of assembling an eight-broker panel inside one Zoom webinar.',
        explanation:
          'Why this fails: Individual 1-on-1 interviews are essential so brokers share real confidential margin hacks without peer posturing (Olsen Ch. 9, p. 144).',
      },
      {
        id: 'd',
        label:
          'Scheduling recurring weekly customer interview blocks automatically on Wednesdays instead of waiting passively for Slack ad-hoc requests.',
        explanation:
          'Why this fails: Continuous weekly interview slots are best-in-class continuous discovery hygiene; ad-hoc scrambling causes teams to skip real buyer calls.',
      },
    ],
    correctOptionId: 'b',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 142–155' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 58–66' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–201' },
    ],
  },
];
