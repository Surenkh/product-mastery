import type { PillarCapstone } from '../../types/course';

/**
 * Registry of cross-topic Pillar Milestone Capstones.
 * Add one capstone module per pillar as soon as all lessons in that pillar are completed.
 */
export const PILLAR_CAPSTONES: Record<string, PillarCapstone> = {
  'pillar-1': {
    pillarId: 'pillar-1',
    title: 'Product Foundations, Operating Models & Strategy Synthesis',
    tagline:
      'Six integrated leadership scenarios combining Empowered Operating Models (1.1), Product Manager Competencies & Boundaries (1.2), and Vision, Strategy & Outcome-Driven OKRs (1.3).',
    passingPercentage: 80,
    questions: [
      {
        id: 'cap-1-1',
        category: 'scenario',
        prompt:
          'A 120-engineer growth-stage company runs two-week Scrum sprints, but executives hand down an annual feature roadmap, Product Managers are split from Product Owners, and engineers spend zero time with customers. Which structural diagnosis connects Lessons 1.1, 1.2, and 1.3?',
        options: [
          {
            id: 'a',
            label: 'They are running Agile delivery on top of a Taylorist feature factory—missing dual-track discovery (1.1), splitting Product Manager and Product Owner ownership (1.2), and locking output roadmaps instead of team-level business objectives (1.3).',
            explanation:
              'Correct. Cagan and Mkrtchyan show that Agile delivery alone only solves execution (~20% of value); real transformation requires unified empowered squads, unified Product Manager and Product Owner ownership, and outcome-based objectives.',
          },
          {
            id: 'b',
            label: 'They should add stricter upfront ROI business cases and lengthen sprints to six weeks.',
            explanation:
              'Incorrect. Upfront business cases rely on guesswork before discovery, and longer sprints worsen feedback loops.',
          },
          {
            id: 'c',
            label: 'They need separate Engineering, Design, and QA department OKRs to keep each function accountable.',
            explanation:
              'Incorrect. Functional department OKRs tear cross-functional product teams apart (Inspired Ch. 29).',
          },
          {
            id: 'd',
            label: 'They should hire an isolated Innovation Lab while keeping core squads on the annual roadmap.',
            explanation:
              'Incorrect. Cagan warns that isolated innovation centers rarely fix a core value-capture trap (Inspired Ch. 5).',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6–10, Ch. 22–23, Ch. 29' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 26–27' },
        ],
      },
      {
        id: 'cap-1-2',
        category: 'scenario',
        prompt:
          'You lead a squad at a 9-team B2B company. Sales demands a firm launch date for a major regulated healthcare integration, your designer sits in an isolated studio taking Jira tickets, and you spend 65% of your week chasing cross-team sign-offs. What three fixes address all three root causes?',
        options: [
          {
            id: 'a',
            label: 'Draft wireframes yourself over the weekend, lock the date on the quarterly roadmap today, and drop customer interviews.',
            explanation:
              'Incorrect. Product-Manager-authored wireframes, premature roadmap dates, and skipping discovery break core rules from 1.1–1.3.',
          },
          {
            id: 'b',
            label: 'Sit your Product Designer side-by-side from day one (1.2), partner with a Delivery Manager to clear cross-team impediments (1.2), and run discovery to validate all four risks before issuing a binary High-Integrity Commitment date (1.3).',
            explanation:
              'Correct. This resolves design agency isolation (Ch. 11), 5–10+ team coordination overload (Ch. 19), and premature date commitments on regulated Boolean outcomes (Ch. 23 & Empower Part E).',
          },
          {
            id: 'c',
            label: 'Delegate customer research to a User Researcher for a slide report and commit to a 0.7 stretch score on the regulatory launch.',
            explanation:
              'Incorrect. Qualitative learning must be shared firsthand (Ch. 14), and regulatory launches are binary, not 0.7 stretch targets (Ch. 28).',
          },
          {
            id: 'd',
            label: 'Transfer ownership of the healthcare integration to Product Marketing so Product focuses strictly on backlog grooming.',
            explanation:
              'Incorrect. Backlog grooming is ≤10% of the job, and modern Product Marketing partners on positioning/GTM rather than owning product definition.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, Ch. 19, Ch. 23, Ch. 28' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 18–19' },
        ],
      },
      {
        id: 'cap-1-3',
        category: 'anti-pattern',
        prompt:
          'A Senior Product Manager celebrates shipping a flashy social feature on schedule (100% Definition of Done) that boosted daily clicks by 25%, even though retention stayed flat and a child-privacy compliance issue emerged post-launch. Which three Pillar 1 principles were violated?',
        options: [
          {
            id: 'a',
            label: 'Confusing Definition of Done with Definition of Success (1.3), optimizing a vanity/isolated click metric without guardrail outcomes (1.2 & 1.3), and failing to validate Business Viability / legal constraints during discovery (1.1 & 1.2).',
            explanation:
              'Correct. Shipping on time is DoD, not DoS (Empower Part E, p. 11); single metrics can mask harm without complementary guardrails (p. 12); and legal/viability risk must be tested upfront to avoid disasters like YouTube’s $170M COPPA fine (Empower Part B, p. 16).',
          },
          {
            id: 'b',
            label: 'Starting discovery below 50% confidence, letting engineers design the UI, and running too many customer interviews.',
            explanation:
              'Incorrect. None of those match the compliance failure, vanity-click optimization, and DoD-vs.-DoS confusion shown here.',
          },
          {
            id: 'c',
            label: 'Focusing on one target persona at a time, using a Delivery Manager, and scoring OKRs at 0.7.',
            explanation:
              'Incorrect. All three of those are healthy best practices, not violations.',
          },
          {
            id: 'd',
            label: 'Having the CEO cover the Product Manager role at pre-seed stage and building cheap prototypes.',
            explanation:
              'Incorrect. Both are recommended practices for early startups.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, Ch. 10, pp. 44–45' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 16, 19' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 11–12' },
        ],
      },
      {
        id: 'cap-1-4',
        category: 'conceptual',
        prompt:
          'How do Cagan’s Four Product Risks (1.1), Four Deep Knowledges (1.2), and Product Vision / Strategy / OKRs (1.3) work together inside an empowered squad?',
        options: [
          {
            id: 'a',
            label: 'Executives handle all four risks, Product Managers write code, and OKRs list the exact Jira tickets for each sprint.',
            explanation:
              'Incorrect. Product teams tackle the four risks directly during discovery, and OKRs measure business results, never Jira ticket lists.',
          },
          {
            id: 'b',
            label: 'Vision, Strategy, and OKRs provide shared business context and measurable outcomes (1.3); the Product Manager brings deep Customer, Data, Business, and Market/Industry knowledge (1.2) to lead Value & Viability while Design owns Usability and Engineering owns Feasibility (1.1).',
            explanation:
              'Correct. That is the complete Pillar 1 operating loop uniting organizational context, role ownership, and continuous four-risk discovery.',
          },
          {
            id: 'c',
            label: 'Only Enterprise companies use Product Vision and OKRs, while Startups skip all four risks until Series B.',
            explanation:
              'Incorrect. Startups race to Product/Market Fit specifically by tackling value, usability, feasibility, and viability rapidly before cash runs out.',
          },
          {
            id: 'd',
            label: 'Product Principles replace the need for Customer Interviews and daily analytics reviews.',
            explanation:
              'Incorrect. Principles resolve recurring trade-offs; they never substitute for direct customer and data evidence.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8–12, Ch. 23–28' },
        ],
      },
      {
        id: 'cap-1-5',
        category: 'scenario',
        prompt:
          'An executive team wants to enter three verticals at once in a single massive 18-month release after a rival launches a competing feature. Which Pillar 1 playbook counter-move aligns with Inspired Ch. 24–26?',
        options: [
          {
            id: 'a',
            label: 'Copy the competitor’s exact feature list immediately across all three verticals to achieve feature parity.',
            explanation:
              'Incorrect. Feature parity rarely overcomes switching costs on sticky products (Ch. 10), and trying to please everybody at once pleases nobody (Ch. 24).',
          },
          {
            id: 'b',
            label: 'Ask each squad to pick whichever vertical it prefers and write its own separate 5-year Product Vision.',
            explanation:
              'Incorrect. Independent squad visions destroy alignment across sales, marketing, and product.',
          },
          {
            id: 'c',
            label: 'Obsess over customers rather than competitor panic: sequence one target vertical at a time prioritized jointly by TAM, existing GTM channel fit, and TTM, building something substantially better than parity.',
            explanation:
              'Correct. Combines Cagan’s sticky-switching rule (Ch. 10, p. 45), focused single-market sequencing via TAM/GTM/TTM (Ch. 24, pp. 124–127), and customer obsession over competitor reaction (Ch. 26, p. 134).',
          },
          {
            id: 'd',
            label: 'Execute an immediate Vision Pivot and pause all customer discovery until the rival’s launch settles.',
            explanation:
              'Incorrect. Premature vision pivots signal weak product leadership (Ch. 25, p. 130).',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 45; Ch. 24–26, pp. 124–134' },
        ],
      },
      {
        id: 'cap-1-6',
        category: 'anti-pattern',
        prompt:
          'During a discovery sprint, a squad’s confidence in hitting its Desired Outcome drops from 50% to 20% after prototype tests show users don’t care about the proposed solution. Meanwhile, the team’s quarterly KR is at risk of scoring below 1.0, so the Product Manager suggests quietly lowering the target metric so they can still ship on schedule. What should happen instead?',
        options: [
          {
            id: 'a',
            label: 'Treat the low-confidence prototype test as cheap validated learning, cancel/readjust the sprint below 30% confidence instead of shipping a post-release failure, and reject sandbagging the target metric.',
            explanation:
              'Correct. Combines Mkrtchyan’s discovery-vs.-release failure distinction (Empower Part B, pp. 39–40), the <30% sprint cancellation rule (Empower Part E, p. 11), and anti-sandbagging transparency (pp. 22–24).',
          },
          {
            id: 'b',
            label: 'Ship the prototype to production anyway so engineering effort is not wasted, and lower the target metric quietly.',
            explanation:
              'Incorrect. Shipping an unvalidated release wastes Marketing, Sales, and Support, and sandbagging destroys executive trust.',
          },
          {
            id: 'c',
            label: 'Hide the prototype failure from leadership and blame the Product Designer during the quarterly retrospective.',
            explanation:
              'Incorrect. Violates Cagan’s core accountability rule ("when a product fails, it’s the product manager’s fault") and mutual transparency.',
          },
          {
            id: 'd',
            label: 'Switch from OKRs back to a Waterfall specification document with fixed task cards.',
            explanation:
              'Incorrect. Deterministic task cards fail under market uncertainty (Lesson 1.1).',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 39–40' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 10–11, 22–24' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 43' },
        ],
      },
    ],
  },

  'pillar-2': {
    pillarId: 'pillar-2',
    title: 'Customer Discovery, Problem Space & Value Proposition Synthesis',
    tagline:
      'Six integrated discovery scenarios combining Problem Space & Earlyvangelists (2.1), Segmentation, Maslow & Market Types (2.2), Opportunity Math & Kano Framing (2.3), and Unbiased Interviews & Reference Customers (2.4).',
    passingPercentage: 80,
    questions: [
      {
        id: 'cap-2-1',
        category: 'scenario',
        prompt:
          'A seed-stage startup built an AI legal-intake tool after 15 polite Zoom demos ("Looks cool—put me on the free beta!"), hired 4 account executives timed to First Customer Ship, and targeted solo lawyers, Fortune 500 general counsels, and university clinics simultaneously. Which cross-topic diagnosis connects Lessons 2.1, 2.2, and 2.4?',
        options: [
          {
            id: 'a',
            label:
              'They mistook polite beta praise for Level 4–5 demand, scaled hiring on ship dates, and diluted target-market focus.',
            explanation:
              'Why this works: Connects Blank’s Earlyvangelist pain scale and Premature Scaling Death Spiral (2.1), Cagan’s Single Target Market rule (2.2), and Olsen’s polite-bias warning (2.4).',
          },
          {
            id: 'b',
            label:
              'They should invite all three buyer types into 12-person focus groups together and raise subscription prices 40%.',
            explanation:
              'Why this fails: Focus groups worsen groupthink bias (Olsen Ch. 9) and multi-vertical sprawl destroys referenceability.',
          },
          {
            id: 'c',
            label:
              'They skipped drafting a comprehensive 50-page Marketing Requirements Document before onboarding the four new reps.',
            explanation:
              'Why this fails: Thick business plans never survive customer contact—they needed recursive Customer Discovery and 6 paid Reference Customers in one vertical.',
          },
          {
            id: 'd',
            label:
              'They failed to polish enough Layer 5 Delighter animations inside the beta interface before First Customer Ship.',
            explanation:
              'Why this fails: Layer 5 UX polish cannot rescue missing Problem-Space pain and premature sales hiring.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12; Ch. 3, pp. 34–35' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 198–201' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 160' },
        ],
      },
      {
        id: 'cap-2-2',
        category: 'scenario',
        prompt:
          'You enter a B2B freight-audit market where one legacy vendor owns 85% share. Your pilot tool wins 90% praise from Logistics Coordinators (End Users), yet deals stall whenever IT Directors join, AND your app suffers 5-second page loads while you debate shipping gamified "Audit Champion" badges. Which unified playbook from Lessons 2.2 and 2.3 rescues the launch?',
        options: [
          {
            id: 'a',
            label:
              'Compete head-on against the 85% incumbent with a 30-row feature grid and launch Champion badges right away.',
            explanation:
              'Why this fails: Breaks Blank’s >80% monopolist rule, ignores the IT Saboteur, and polishes Tier 5 UX while Tier 2 Performance is broken.',
          },
          {
            id: 'b',
            label:
              'Niche-resegment away from the 85% giant, win over the IT Saboteur early, and fix 5-second speed first.',
            explanation:
              'Why this works: Integrates Blank’s >80% Resegmentation and 6-role Saboteur map (2.2) with Olsen’s Web User Needs dip-down rule and Kano Hierarchy (2.2/2.3).',
          },
          {
            id: 'c',
            label:
              'Treat freight auditing as a brand-new unserved market and raise 5+ years of category education capital.',
            explanation:
              'Why this fails: A market with an 85% incumbent is an entrenched existing market requiring Resegmentation, not a New Market.',
          },
          {
            id: 'd',
            label:
              'Pause direct user interviews and launch a wide 5-year firmographic market survey across logistics buyers.',
            explanation:
              'Why this fails: Demographics cannot solve IT Saboteur vetoes or 5-second page latency.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44–45, 57' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45, 64–66' },
        ],
      },
      {
        id: 'cap-2-3',
        category: 'scenario',
        prompt:
          'Quant-on-Qual synthesis across 22 interviews yields: Need 1 (Must-Have audit trail: currently missing), Need 2 (Automated reconciliation: Imp 90%, Rival Sat 25%, Opp 0.675), Need 3 (Custom dashboard colors: Imp 40%, Rival Sat 15%, Opp 0.34). Meanwhile, Support flags that 28% of existing users are stuffing contract renewal dates into your "Notes" box. How do Lessons 2.3 and 2.4 guide your Q4 roadmap?',
        options: [
          {
            id: 'a',
            label:
              'Lock down the Notes box, chase Custom Colors (lowest 15% satisfaction score), and push Audit Trail out.',
            explanation:
              'Why this fails: Violates Kano Hierarchy (skipping a Must-Have), falls for the lowest-satisfaction trap, and destroys Customer Misbehavior gold.',
          },
          {
            id: 'b',
            label:
              'Deliver Must-Have Need 1, focus Q4 on Need 2 (0.675), drop Need 3, and interview Notes "misbehavers."',
            explanation:
              'Why this works: Synthesizes Kano Hierarchy + Olsen’s I×(1−S) opportunity math + Focus = saying "No" (2.3) with Cagan’s Power of Customer Misbehavior (2.4).',
          },
          {
            id: 'c',
            label:
              'Spend Q4 refining a 9-box Startup Canvas pricing simulation before ranking Need 2 against Need 3.',
            explanation:
              'Why this fails: Repeats Cagan’s MBA Canvas Trap—procrastinating on clear Value-Risk opportunities.',
          },
          {
            id: 'd',
            label:
              'Divide Q4 equally across Needs 1, 2, 3, and contract alerts so every vocal group gets represented.',
            explanation:
              'Why this fails: Dilutes engineering across low-importance work and violates strategic focus.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 60–66; Ch. 5, p. 68' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' },
        ],
      },
      {
        id: 'cap-2-4',
        category: 'conceptual',
        prompt:
          'How do Abraham Maslow’s Benefit-Ladder roots (2.2), Dan Olsen’s Kano Drift (2.3), and Marty Cagan’s Value-Risk principle (2.3) reinforce each other over a 24-month product horizon?',
        options: [
          {
            id: 'a',
            label:
              'Once a team ships one breakthrough Delighter, users stay locked in permanently and stop looking at alternatives.',
            explanation:
              'Why this fails: Violates both Maslow ("a satisfied need stops motivating") and Kano Drift (yesterday’s delighters become tomorrow’s must-haves).',
          },
          {
            id: 'b',
            label:
              'Gratified wants fade (Maslow) and rivals copy Delighters (Kano Drift)—so beating Value Risk requires continuous "In 1 Year" discovery.',
            explanation:
              'Why this works: Connects Maslow’s gratification principle, Olsen’s Kano Drift and Gretzky "In 1 Year" Value Proposition matrix, and Cagan’s bar for demonstrably superior value.',
          },
          {
            id: 'c',
            label:
              'Maslow’s ladder shows only basic uptime motivates business buyers, making ongoing Kano Drift forecasts unnecessary.',
            explanation:
              'Why this fails: B2B buyers experience Safety (avoiding penalties/downtime), Belonging, and Esteem (competence/reputation) continuously.',
          },
          {
            id: 'd',
            label:
              'Matching competitor feature parity clears Value Risk cleanly once executives endorse your internal Customer Letter.',
            explanation:
              'Why this fails: Cagan explicitly warns feature parity never triggers switching and internal Customer Letters never prove market demand.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II–III, pp. 375, 388–393' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 64–66; Ch. 5, pp. 75–76' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36–37, pp. 184, 190' },
        ],
      },
      {
        id: 'cap-2-5',
        category: 'anti-pattern',
        prompt:
          'Read this Discovery Exit Summary from a B2B SaaS squad ready to start Sprint 1 coding. Which three Pillar 2 gates did they fail?',
        contextBox: {
          label: 'Discovery Sign-Off Memo — ComplianceFlow',
          content:
            'Our Research Intern ran 4 solo calls on our office MacBook (asking "Would an AI policy drawer save you hours?"). All 4 said "Sounds super helpful!" though 0 of 4 checked "Notify me at launch." Left Hand top pains: (1) Slow audit evidence gathering, (2) Missing vendor alerts, (3) Manual PDF signing. Right Hand v1 features: (1) AI Policy Drawer, (2) Custom Brand Themes, (3) Audit Evidence Collector. Ready to turn on paid ads!',
        },
        options: [
          {
            id: 'a',
            label:
              'They stopped after only 4 qualitative interviews instead of 400 surveys and skipped an upfront Gantt roadmap.',
            explanation: 'Why this fails: Waves of 5–8 work for qualitative testing—the failures are far deeper than raw count.',
          },
          {
            id: 'b',
            label:
              'Biased solo MacBook testing with 0/4 wrap-up opt-ins, a 1-of-3 Two-Hand mismatch, and premature ad spend.',
            explanation:
              'Why this works: Spots every interlocking Pillar 2 failure across Olsen Ch. 9, Blank Ch. 2–3, and Cagan Ch. 39 & 41.',
          },
          {
            id: 'c',
            label:
              'They summarized top user pains on paper instead of filling out a 9-box Startup Canvas first.',
            explanation: 'Why this fails: The Left-Hand/Right-Hand check is actually what exposed their mismatch—they just ignored its red verdict.',
          },
          {
            id: 'd',
            label:
              'They neglected to bill the four test interviewees upfront custom-development fees before opening engineering sprints.',
            explanation: 'Why this fails: Cagan explicitly warns against upfront custom-dev fees during discovery.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 153–161' },
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 19–22; Ch. 3, p. 73' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204; Ch. 41, pp. 211–213' },
        ],
      },
      {
        id: 'cap-2-6',
        category: 'scenario',
        prompt:
          'Your B2B squad wants to launch a brand-new vertical workflow product cleanly from Day 0 to repeatable sales without falling into either Inside-Out building or custom-shop bloat. Which end-to-end Pillar 2 sequence aligns Olsen, Blank, Mkrtchyan, and Cagan?',
        options: [
          {
            id: 'a',
            label:
              'Draft 40-page specs → code six months → hire eight sales reps on ship day → ask why deals stall.',
            explanation: 'Why this fails: Textbook linear Product Development Death Spiral.',
          },
          {
            id: 'b',
            label:
              'Pick 1 market → test Earlyvangelists 1-on-1 → score Value Prop → pass Two-Hand & earn 6 Reference Customers.',
            explanation:
              'Why this works: Weaves all four Pillar 2 lessons into one seamless, primary-source discovery operating loop.',
          },
          {
            id: 'c',
            label:
              'Collect $50K custom-feature retainers from six unrelated industries in Month 1 to bootstrap revenue immediately.',
            explanation:
              'Why this fails: Violates both Single Target Market focus and Cagan’s general-product Customer Discovery Program rule.',
          },
          {
            id: 'd',
            label:
              'Run 1,000-person demographic questionnaires for four months before sketching prototypes or running 1-on-1 calls.',
            explanation:
              'Why this fails: Delays validated learning needlessly—Olsen’s Sample Size of Zero and Quant-on-Qual weekly waves move orders of magnitude faster.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1–5, Ch. 9' },
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1–3' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 1–5, 27–39' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–39, 41, 43' },
        ],
      },
    ],
  },
};

export function getPillarCapstone(pillarId: string): PillarCapstone | undefined {
  return PILLAR_CAPSTONES[pillarId];
}
