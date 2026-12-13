import type { LessonContent } from '../../types/course';
import { PILLAR_1_PRACTICAL_EXAMPLES } from './pillar1PracticalExamples';

export const TOPIC_1_3: LessonContent = {
  topicId: '1.3',
  tagline:
    'Replace feature-factory roadmaps with High-Integrity Commitments, align empowered squads through Vision, Strategy, and Principles, and run weekly Outcome-Driven Objectives and Key Results (OKRs) without sandbagging or functional silos.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why Shipping Every Feature on the Roadmap Still Produces Failed Products',
    problem:
      'Executives ask for product roadmaps for two legitimate reasons. They want teams focused on the highest-value work first, and they need dependable dates to coordinate sales, marketing, and partnerships. Yet Marty Cagan calls conventional roadmaps the single biggest source of waste in technology companies. Locking features and dates before discovery forces teams to ship outputs even when those features fail to solve the customer problem. Cagan and Rafayel Mkrtchyan show how to meet both executive needs through shared business context and outcome-driven Objectives and Key Results (OKRs).',
    outcomes: [
      'Replace premature feature-roadmap promises with High-Integrity Commitments made after discovery validates all four product risks, and wean legacy organizations off roadmaps over 6 to 12 months.',
      'Separate Product Vision (2 to 5 year future), Product Strategy (focused sequence of Product/Market Fits), and Product Principles (standing trade-off rules).',
      'Design team-level Objectives and Key Results (OKRs) across all four outcome families, tracked weekly through Monday Commitments without output checklists, functional silos, or sandbagging.',
    ],
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Part III Overview & Ch. 22–23, pp. 108–120' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–12' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01 — Replacing Output Roadmaps with High-Integrity Commitments
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Roadmaps & Dates',
      title: 'From Premature Roadmaps to High-Integrity Commitments',
      lead:
        'In Lesson 1.2, you defined clear boundaries for an empowered Product Manager. Yet even the strongest trio fails when handed a fixed-date feature list. Here is how top product teams give executives dependable launch dates without trapping squads in unvalidated work.',
      blocks: [
        {
          type: 'quote',
          quote:
            'The issue is that anytime you put a list of ideas on a document entitled “roadmap,” no matter how many disclaimers you put on it, people across the company will interpret the items as a commitment.',
          attribution: 'Marty Cagan, Inspired (2018)',
          citation: {
            bookId: 'inspired',
            bookShortTitle: 'Inspired',
            location: 'Ch. 22, pp. 112–113',
          },
        },
        {
          type: 'concept',
          label: 'The root failure of roadmaps',
          heading: 'Why Feature Lists Collide With the Two Inconvenient Truths',
          body:
            'A conventional product roadmap lists prioritized features and projects beside quarterly or annual due dates. Even with good intentions, that format breaks immediately against Cagan’s Two Inconvenient Truths.\n\nFirst, at least half of product ideas fail on value, usability, feasibility, or business viability. Second, even winning ideas usually take several post-launch iterations ("time to money") before moving real business metrics.',
          bullets: [
            'Weak teams follow the assigned list anyway: they ship outputs on time, blame stakeholders when metrics stay flat, and schedule a redesign on next year’s roadmap.',
            'Strong teams replace feature rows with prioritized Business Objectives (such as cutting customer onboarding from 30 days to under 3 hours).',
            'Progress shifts from Definition of Done (DoD: code shipped) to Definition of Success (DoS: the customer problem is measurably solved).',
          ],
          takeaway:
            'Shipping a release is only an output (Definition of Done). Solving a customer problem that moves business performance is an outcome (Definition of Success).',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 22–23, pp. 111–117' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–11' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.3-c1'],
        },
        {
          type: 'visual',
          visualId: 'commitment-timing-shift',
        },
        {
          type: 'concept',
          label: 'The give-and-take on dates',
          heading: 'High-Integrity Commitments, Confidence Gates & Roadmap Weaning',
          body:
            'Real businesses still face hard external dates: trade conferences, commercial partner contracts, and regulatory deadlines. Cagan resolves the friction between executives and product squads using High-Integrity Commitments.\n\nInstead of guessing a date on Day 1, ask leadership for a brief discovery window to validate value, usability, feasibility, and viability. Once discovery proves the approach, check cross-team capacity with Delivery Managers and issue a rare, dependable date promise. Mkrtchyan formalizes that discovery gate with explicit confidence thresholds:',
          bullets: [
            'Write each Desired Outcome as Qualitative Objective + Quantitative Measure + Deadline, opening at 50% starting confidence.',
            'Adjust confidence up or down by 5% or 10% after major discovery learnings rather than guessing by intuition.',
            'Cancel or pivot the discovery sprint if confidence drops below 30%.',
            'Advance into Delivery once confidence exceeds 80%, carrying that outcome forward as your written Definition of Success (DoS).',
          ],
          takeaway:
            'If your company depends heavily on quarterly roadmaps, do not fight a Day-1 battle. Keep the roadmap format for 6 to 12 months while pairing every feature with its target business metric and reporting post-launch impact honestly.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 118–120; Ch. 60, pp. 293–294' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–11' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.3-c2'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Turning an Output Roadmap Into an Outcome Conversation',
              organization: 'Cagan’s PayPal Conversion Weaning Play',
              context:
                'Legacy stakeholders often distrust sudden attempts to delete the quarterly roadmap because they fear losing visibility into priorities and launch timing.',
              mechanism:
                'In Chapter 60, Cagan advises keeping the existing roadmap format for 6 to 12 months while attaching the target business metric to every feature. Whenever "Add PayPal as a payment method" is discussed, the team displays the current checkout conversion rate alongside the target lift.',
              outcome:
                'After launch, if PayPal ships on time yet conversion stays flat, the team marks the result unsuccessful, shares what users actually did, and proposes a stronger approach. Over two quarters, leadership starts managing outcomes rather than launch dates.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 60, pp. 293–294' },
              ],
            },
            {
              title: 'From 30-Day Onboarding to Under 3 Hours',
              organization: 'Cagan’s Business-Objective Reframe',
              context:
                'Rather than handing a product team a pre-specified list of setup wizards and admin screens, leadership needed an enterprise onboarding bottleneck solved to scale growth.',
              mechanism:
                'Management framed a clear qualitative objective ("Dramatically reduce the time it takes for a new customer to go live") paired with one concrete measurable key result ("Average new customer onboarding time less than three hours").',
              outcome:
                'The empowered team stayed accountable across multiple iterations until average onboarding dropped below 3 hours, instead of celebrating an arbitrary Version 1 screen.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 116–117' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Slapping Arbitrary Dates on Every Row of an Outcome-Based Roadmap',
              symptom:
                'A team converts its roadmap rows from features into customer problems, yet leadership still attaches a hard delivery date to every single row.',
              spotIt:
                'Every problem statement on your quarterly board carries a calendar deadline even when no external partner, legal, or launch constraint demands one.',
              fixIt:
                'Reserve date commitments strictly for genuine High-Integrity Commitments validated after discovery. Track ordinary objectives on quarterly outcome cycles so squads have room to iterate.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 118–120' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-3-1',
        prompt:
          'Your VP of Sales needs a firm launch date for a major partner integration before signing a commercial contract. Under Cagan’s High-Integrity Commitment model, when should your product team commit to that date?',
        options: [
          {
            id: 'a',
            label: 'Immediately during quarterly roadmap planning, adding a slide footer warning that target launch dates may slip.',
          },
          {
            id: 'b',
            label: 'After short discovery clears all four risks and your Delivery Manager verifies cross-team engineering capacity.',
          },
          {
            id: 'c',
            label: 'Right after Engineering completes a two-day story-point sizing pass, before running customer or legal validation.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'In Inspired Ch. 23 (pp. 118–120), Cagan explains that the pain around date commitments comes from making them too early. Ask for a brief discovery window to validate the solution across all four risks, verify dependencies with Delivery Managers, and then make a dependable High-Integrity Commitment.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 118–120' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Product Vision, Focused Strategy & Product Principles
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Vision & Strategy',
      title: 'Product Vision, Focused Strategy & Product Principles',
      lead:
        'Removing top-down feature lists raises an immediate question: how do independent squads stay aligned without executives dictating every sprint? Leadership replaces micromanagement with three layers of shared business context: Vision, Strategy, and Product Principles.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Where the product vision describes the future you want to create, and the product strategy describes your path to achieving that vision, the product principles speak to the nature of the products you want to create.',
          attribution: 'Marty Cagan, Inspired (2018)',
          citation: {
            bookId: 'inspired',
            bookShortTitle: 'Inspired',
            location: 'Ch. 27, p. 136',
          },
        },
        {
          type: 'concept',
          label: 'Direction vs. sequence',
          heading: 'Vision Inspires Missionaries; Strategy Picks One Market at a Time',
          body:
            'Cagan draws a direct analogy: Vision is to Strategy as leadership is to management. Vision inspires and sets the multi-year direction, while Strategy maps the step-by-step path to get there.\n\nBecause trying to please every customer segment in one release pleases nobody, Product Strategy sequences the journey into focused Product/Market Fits one step at a time:',
          bullets: [
            'Product Vision (2 to 5 years out, or 5 to 10 years for hardware): goes beyond a broad mission statement by showing how you plan to create that future through storyboards, narratives, or visual prototypes ("visiontypes"), never a spec.',
            'Stubborn on vision, flexible on details: following Jeff Bezos’s rule, resist premature "vision pivots" while embracing frequent "discovery pivots" as prototypes reveal what works.',
            'Sequenced Product Strategy: focus on one vertical, one persona, one region, or one milestone at a time. Prioritize markets jointly across Product, Technology, and Product Marketing using Total Addressable Market (TAM), Go-To-Market (GTM) channel fit, and Time to Market (TTM).',
          ],
          takeaway:
            'One unifying Vision rallies every squad behind a shared destination; focused Strategy chooses which single target market to win first based on TAM, GTM leverage, and TTM.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24–26, pp. 123–134' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.3-c3'],
        },
        {
          type: 'visual',
          visualId: 'vision-strategy-principles',
        },
        {
          type: 'concept',
          label: 'Standing trade-off rules',
          heading: 'Product Principles and Customer-First Focus',
          body:
            'Even with a strong vision and clear market sequence, squads still hit recurring value tensions every week: speed versus polish, privacy versus personalization, or buyer trust versus short-term seller revenue.\n\nProduct Principles articulate enduring beliefs for an entire product line (rather than one-off release specs) so teams settle recurring trade-offs consistently without escalating every call to executives. Paired with tight alignment to monetization and sales channels, good principles keep teams obsessed with serving customers rather than reacting to competitor press releases.',
          takeaway:
            'Customers rarely leave you because a rival announced a flashy feature; they leave when you stop solving their real problems.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 26–27, pp. 133–136' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.3-c4'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'How One Sentence Resolved Hundreds of Marketplace Debates',
              organization: 'eBay (Early Marketplace Design)',
              context:
                'Early at eBay, most revenue came directly from sellers, creating constant internal pressure to favor seller requests whenever buyer and seller interests collided.',
              mechanism:
                'Leadership saw that sellers stayed on eBay only because the site brought enthusiastic buyers. They set one explicit Product Principle: “In cases where the needs of the buyers and the sellers conflict, we will prioritize the needs of the buyer, because that’s actually the most important thing we can do for sellers.”',
              outcome:
                'Every product squad could resolve marketplace conflicts quickly and consistently without waiting for executive tie-breakers.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 27, pp. 135–136' },
              ],
            },
            {
              title: 'Sequencing Personas and Balancing Market Size Against Speed',
              organization: 'Cagan’s Single-Target-Market Strategy (Inspired Ch. 24)',
              context:
                'Leadership teams instinctively gravitate toward the largest Total Addressable Market (TAM) on paper or try to serve three customer segments in parallel.',
              mechanism:
                'Cagan illustrates sequenced consumer strategy with an education service that wins high school students first, expands to college students second, and tackles working professionals third. On B2B market selection, he notes a clear executive trade-off. If the largest TAM demands two years of build time and a new sales channel, leaders rightly favor a substantial smaller market with faster Time to Market (TTM) and existing Go-To-Market (GTM) reach.',
              outcome:
                'Winning one focused segment at a time builds real reference customers and revenue faster, funding the larger expansion next.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, pp. 125–127' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Letting Every Product Team Write Its Own Separate Product Vision',
              symptom:
                'Each squad drafts an independent vision deck so its corner of the product looks ambitious in isolation.',
              spotIt:
                'Buyer, seller, payments, and mobile squads pursue contradictory multi-year narratives that never add up to a coherent customer journey.',
              fixIt:
                'Maintain one unifying Product Vision for the organization (or per business unit in large enterprises) so every squad sees how its work fits the whole.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, p. 126' },
              ],
            },
            {
              name: 'Abandoning Product Strategy Out of Competitor Panic',
              symptom:
                'A rival announces a new feature and leadership immediately pulls teams off their target customer segment to copy the competitor.',
              spotIt:
                'Your sprint backlog shifts whenever a rival publishes a press release rather than responding to verified customer pain.',
              fixIt:
                'Monitor the industry, yet anchor product bets to your chosen target persona and customer outcomes, staying stubborn on vision while adapting solutions through discovery.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 25, p. 130; Ch. 26, p. 134' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-3-2',
        prompt:
          'Leadership is choosing which vertical to target next. Vertical A has a $4B Total Addressable Market (TAM) but needs 24 months of build time and a new enterprise sales team. Vertical B is $800M, fits your current sales channel, and can ship in 4 months. What does Cagan advise?',
        options: [
          {
            id: 'a',
            label: 'Always pick Vertical A first because raw Total Addressable Market (TAM) outweighs channel fit and launch speed.',
          },
          {
            id: 'b',
            label: 'Target both verticals together in one combined release so neither revenue segment faces a roadmap delay.',
          },
          {
            id: 'c',
            label: 'Pick Vertical B first, balancing market size against existing Go-To-Market fit and faster Time to Market.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'In Inspired Ch. 24 (pp. 124–127) and Ch. 26 (p. 133), Cagan notes that raw TAM alone rarely decides sequence. Leadership usually targets a substantial reachable market first when it fits existing Go-To-Market channels and ships faster (Time to Market), while avoiding parallel multi-market bets.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, pp. 124–127; Ch. 26, p. 133' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03 — Outcome-Driven OKRs, Four Outcome Types & Monday Commitments
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'OKRs & Cadence',
      title: 'Team-Level OKRs, Four Outcome Types & Monday Commitments',
      lead:
        'A sharp multi-year direction only drives daily engineering choices once teams turn it into measurable quarterly targets. Cross-functional Objectives and Key Results (OKRs), four outcome families, and a weekly Monday Commitments board bridge strategy to real sprint execution.',
      blocks: [
        {
          type: 'concept',
          label: 'Origin & core rules',
          heading: 'How Team-Level OKRs Work, and How They Scale Past 20+ Teams',
          body:
            'OKRs trace from Dave Packard’s Management by Objectives (MBO) at HP ("the antithesis of management by control") through Andy Grove at Intel and John Doerr at Google. The system rests on two enduring rules: tell teams what to accomplish (never how), and judge performance by real results.\n\nCagan lays out five operating rules that separate high-performing OKRs from disguised task lists:',
          bullets: [
            'Keep Objectives qualitative and Key Results (KRs) quantitative business results, never feature checklists. Run company OKRs annually and team OKRs quarterly (1 to 3 Objectives, 1 to 3 KRs each).',
            'Assign OKRs strictly at the cross-functional product-team level. Never split Engineering, Design, and Quality Assurance (QA) onto competing department OKRs.',
            'Grade stretch KRs on a 0.0 to 1.0 scale where 0.3 is the bare minimum, 0.7 is the ambitious sweet spot, and 1.0 is extraordinary.',
            'Flag High-Integrity Commitments explicitly as binary (pass or fail) rather than grading them on the 0.7 stretch curve.',
            'At scale (25+ teams), leadership checks coverage gaps across squads, links shared platform teams to customer-team goals, and relies on Delivery Managers for cross-team commitments.',
          ],
          takeaway:
            'When a squad scores 1.0 (100%) on every Key Result quarter after quarter, you are usually seeing sandbagging: picking safe goals instead of pushing for genuine innovation.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28–30, pp. 137–149' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 23–25' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.3-c5'],
        },
        {
          type: 'visual',
          visualId: 'okr-outcome-cadence',
        },
        {
          type: 'concept',
          label: 'Operationalizing outcomes weekly',
          heading: 'Four Outcome Families & Guardrail Pairs',
          body:
            'Mkrtchyan translates quarterly strategy into day-to-day sprint discipline. Every Desired Outcome must be Measurable, Focused, Time-bound, and Difficult-but-Achievable (at most three outcomes per sprint), with everyone aligned on exact metric definitions such as what counts as a Monthly Active User (MAU).\n\nHe groups product outcomes into four distinct families so squads pick the exact lever that fits their product stage:',
          bullets: [
            'Growth outcomes: customer acquisition, discovery recruits, and paid conversions.',
            'Engagement outcomes: ongoing Activity, funnel Conversion, and cohort Retention.',
            'Operational outcomes: Monthly Recurring Revenue (MRR), Customer Acquisition Cost (CAC), Customer Lifetime Value (CLV), gross margin, onboarding time, plus binary Boolean gates such as licensing or security certification.',
            'Technology outcomes: page load speed, uptime, and transactions per second.',
          ],
          takeaway:
            'Never optimize one metric in isolation. Pair interconnected outcomes so lifting one activity number cannot silently damage revenue, User Experience (UX), or code quality.',
          citations: [
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 12–20' },
          ],
        },
        {
          type: 'concept',
          label: 'Weekly alignment rhythm',
          heading: 'Keeping OKRs Alive With the Monday Commitments Whiteboard',
          body:
            'Quarterly goals fail fast when teams write them in Week 1 and forget them until Week 12. Mkrtchyan keeps outcomes active every week with a brief weekly Monday Commitments whiteboard split into four quadrants:',
          bullets: [
            'Priorities of the Week: ranked Priority 1 (P1), P2, and P3 tasks, capped strictly at 3 P1 items so urgent noise never hijacks discovery.',
            'OKR Confidence Score: live per-KR confidence starting at 5/10 and updated weekly so slipping bets trigger early pivots.',
            'Rolling 4-Week Plan: upcoming milestones so Design, Legal, Security, and Engineering clear dependencies before sprints stall.',
            'Health Metrics (R/Y/G): Red, Yellow, and Green guardrails protecting Team Mood, Customer Satisfaction, and Code Health.',
          ],
          takeaway:
            'Reviewing all four quadrants every Monday catches sliding Key Results in Week 4 while there is still runway to adjust without burning out the team.',
          citations: [
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 25–26' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.3-c6'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'When Boosting Engagement Quietly Hurts Revenue',
              organization: 'Sports Betting Product Example (Mkrtchyan)',
              context:
                'A product team at a sports betting company shipped an advanced statistical search feature aimed at deepening user engagement.',
              mechanism:
                'Post-release analytics showed average searches for match statistics surged. Yet players started making far more accurate picks, reducing lost wagers and threatening long-term business revenue.',
              outcome:
                'Mkrtchyan uses this case to prove why squads need interconnected, complementary outcomes (and prioritized actionable metrics) rather than chasing one isolated activity metric.',
              citations: [
                { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 12' },
              ],
            },
            {
              title: 'Spotting Sandbagging Before It Erodes Leadership Trust',
              organization: '30 → 33 Monthly Customers Example (Mkrtchyan)',
              context:
                'Teams worried about missing quarterly targets often lower their quantitative bar so a 100% score looks safe.',
              mechanism:
                'When a product already acquires roughly 30 customers per month, setting a quarterly Desired Outcome of 33 customers per month is classic sandbagging: natural luck alone could hit that lift without real discovery.',
              outcome:
                'Playing it safe stalls innovation and breaks executive trust once leaders spot easy targets. Honest 50%-confidence stretch goals aiming for Google’s 60% to 70% (0.7) sweet spot preserve both ambition and credibility.',
              citations: [
                { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 14, 23–24' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Assigning Competing Functional OKRs to Engineers, Designers, and QA',
              symptom:
                'Engineering leadership sets a re-platforming OKR, Design sets a responsive-grid OKR, and QA sets a retooling OKR, all cascading separately onto members of the same squad.',
              spotIt:
                'Teammates on the same squad pull in opposite directions each sprint because their functional managers grade them on different targets than the squad’s customer goal.',
              fixIt:
                'Set OKRs at the cross-functional product-team level. Negotiate major technical or design initiatives at the leadership level and integrate them into the relevant squad’s shared OKRs.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 29, pp. 143–145' },
              ],
            },
            {
              name: 'Writing Output Checklists as Key Results, Then Ignoring Them Until Week 12',
              symptom:
                'A squad writes "KR1: Ship v2 dashboard" or sets vague goals like "Improve UX by Q3," then ignores the OKRs until quarter-end.',
              spotIt:
                'Your Key Results can be checked off with zero change in user behavior, or nobody can state current confidence on a random Monday morning.',
              fixIt:
                'Rewrite every Key Result as a measurable customer or business outcome (aside from binary regulatory or partnership gates), and review confidence, at most 3 P1 priorities, and R/Y/G health metrics every Monday.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, pp. 139–140' },
                { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 13, 18–19, 25–26' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-3-3',
        prompt:
          'At a 12-squad company adopting OKRs, the Head of Design assigns every designer a department OKR to migrate screens to a new grid, while the VP of Engineering gives engineers a separate backend re-platforming OKR. Meanwhile, the Checkout squad has a business OKR to cut drop-off by 20%. What breaks here according to Cagan?',
        options: [
          {
            id: 'a',
            label: 'Competing department OKRs split squad focus; center OKRs on squads and align large migrations upward.',
          },
          {
            id: 'b',
            label: 'Checkout squads should pause business OKRs completely until Design and Engineering finish migrations.',
          },
          {
            id: 'c',
            label: 'Each contributor should carry five personal functional OKRs so every craft metric stays independently tracked.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'In Inspired Ch. 29 (pp. 143–145), Cagan uses this exact responsive-design vs. re-platforming example to show why functional department OKRs create conflict and mediocre results. Functional heads can own departmental strategy, yet squad members must unite around shared product-team OKRs.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 29, pp. 143–145' },
        ],
      },
    },
  ],

  /* ═══════════════════════════════════════════════════════════
     REFERENCE ENDING — Author Comparison & Action Checklist
     ═══════════════════════════════════════════════════════════ */
  authorComparison: {
    intro:
      'Marty Cagan and Rafayel Mkrtchyan both champion outcome-driven teams over output roadmaps, complementing each other from multi-year strategic context down to Monday-morning sprint execution.',
    perspectives: [
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 22–30, Ch. 60',
        coreStance:
          'Builds the organizational context stack: Product Vision (2 to 5 years), focused Strategy (TAM, GTM, TTM), standing Product Principles, High-Integrity Commitments, team-level OKRs, and 6 to 12 month roadmap weaning.',
        bestAppliedWhen:
          'Weaning executives off feature roadmaps, aligning 5 to 50 squads (including platform teams), sequencing target markets, or resolving recurring product-line trade-offs with Principles.',
        blindSpotOrLimit:
          'Covers OKR mechanics at the quarterly organizational level without detailing a weekly ritual template or a full taxonomy of sprint-level metric types.',
      },
      {
        bookShortTitle: 'Empower Part E',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 9–26',
        coreStance:
          'Operationalizes outcomes inside every discovery sprint via the Desired Outcome formula, 50% to 80% confidence gates, Definition of Success (DoS), four outcome families (including Boolean gates), and Monday Commitments.',
        bestAppliedWhen:
          'Running weekly sprint cadences, spotting sandbagging early, pairing guardrail metrics to stop unintended harm, and keeping teams outcome-focused during delivery.',
        blindSpotOrLimit:
          'Focuses primarily on sprint and squad execution rather than multi-year Vision, market sequencing, or enterprise-scale platform-team OKR alignment.',
      },
    ],
    decisionRule:
      'Use Cagan’s Vision, Strategy, Principles, High-Integrity Commitments, and team-level OKRs to set multi-quarter company direction. Use Mkrtchyan’s four outcome families, 30%/50%/80% confidence gates, Definition of Success, and Monday Commitments whiteboard to enforce weekly squad discipline.',
  },

  actionChecklist: {
    intro:
      'Apply these five upgrades this week to shift your team from shipping roadmap outputs to owning measurable customer and business outcomes.',
    items: [
      {
        id: 'act-1-3-1',
        phase: 'Roadmap Weaning',
        action:
          'Attach the target business metric (baseline and goal) to every item currently sitting on your team’s roadmap, and schedule a post-launch outcome readout for your last release.',
        verification:
          'Every stakeholder review opens with current vs. target metric movement rather than launch dates alone.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 60, pp. 293–294',
        },
      },
      {
        id: 'act-1-3-2',
        phase: 'Date Hygiene',
        action:
          'Flag which upcoming deliverables are true High-Integrity Commitments (hard external date) and refuse to promise delivery dates on unvalidated ideas until discovery passes 80% confidence.',
        verification:
          'Date commitments are rare, verified with your Delivery Manager, and explicitly separated from 0.7 stretch Key Results.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 23, pp. 118–120; Ch. 28, p. 140',
        },
      },
      {
        id: 'act-1-3-3',
        phase: 'Strategic Clarity',
        action:
          'Write down your product line’s 3 to 5 standing Product Principles specifying which side wins when real user or business values collide.',
        verification:
          'Every principle takes a clear stand (like eBay’s Buyer > Seller rule) instead of repeating generic slogans.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 27, pp. 135–136',
        },
      },
      {
        id: 'act-1-3-4',
        phase: 'Outcome Hygiene',
        action:
          'Audit your quarterly OKRs: rewrite any feature checklist into a measurable business or customer result, verify exact metric definitions (such as Monthly Active Users), and pair at least one guardrail metric.',
        verification:
          'Each squad holds 1 to 3 team-level Objectives (zero competing department OKRs) starting near 50% confidence.',
        citation: {
          bookId: 'empower-e',
          bookShortTitle: 'Empower Part E',
          location: 'pp. 12–14, 20',
        },
      },
      {
        id: 'act-1-3-5',
        phase: 'Weekly Ritual',
        action:
          'Run a brief weekly Monday Commitments check covering at most 3 Priority 1 items, per-KR confidence scores, a rolling 4-week lookahead, and Red/Yellow/Green Health Metrics (Team Mood, Customer Satisfaction, Code Health).',
        verification:
          'Every teammate can name this week’s top 3 priorities and any Yellow or Red guardrail without checking a slide deck.',
        citation: {
          bookId: 'empower-e',
          bookShortTitle: 'Empower Part E',
          location: 'pp. 25–26',
        },
      },
    ],
  },

  nextTopicId: '2.1',

  /* ═══════════════════════════════════════════════════════════
     TAB 2 — PRACTICE QUIZ (9 Questions · 3 Parts · Shuffled)
     ═══════════════════════════════════════════════════════════ */
  masteryCheck: {
    passingPercentage: 80,
    questions: [
      /* ── Part 1: Conceptual Foundations (4 questions) ── */
      {
        id: 'q-1-3-1',
        category: 'conceptual',
        prompt:
          'Why does Marty Cagan say adding disclaimers like "subject to change" fails to fix a conventional feature roadmap?',
        options: [
          {
            id: 'a',
            label: 'Because disclaimers are legally unenforceable in commercial customer contracts when engineering misses delivery dates.',
            explanation:
              'Incorrect. The breakdown happens inside your own company’s operating behavior and stakeholder expectations, not in courtroom contract law.',
          },
          {
            id: 'b',
            label: 'Because people still treat every "roadmap" row as a firm commitment, pushing teams to ship underperforming features.',
            explanation:
              'Correct. In Inspired Ch. 22 (pp. 112–113), Cagan stresses that stakeholders inevitably interpret roadmap rows as commitments, colliding head-on with the Two Inconvenient Truths.',
          },
          {
            id: 'c',
            label: 'Because engineers refuse to supply high-level story point estimates whenever disclaimers appear on quarterly slides.',
            explanation:
              'Incorrect. Engineers struggle with roadmaps because they are asked to estimate unvalidated solutions before discovery, not because of disclaimer footnotes.',
          },
          {
            id: 'd',
            label: 'Because disclaimers stop product squads from updating weekly confidence ratings inside Monday Commitments rituals.',
            explanation:
              'Incorrect. Monday Commitments track weekly OKR confidence, priorities, and health guardrails regardless of what disclaimers sit on a roadmap slide.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 22, pp. 111–113' },
        ],
      },
      {
        id: 'q-1-3-2',
        category: 'conceptual',
        prompt:
          'How does Marty Cagan distinguish Product Vision, Product Strategy, and Product Principles?',
        options: [
          {
            id: 'a',
            label: 'Vision paints the 2–5 year customer future, Strategy sequences markets, and Principles state enduring trade-off beliefs.',
            explanation:
              'Correct. Cagan draws this exact three-layer distinction in Inspired Ch. 24 (pp. 123–126) and Ch. 27 (pp. 135–136) so autonomous teams share one coherent context.',
          },
          {
            id: 'b',
            label: 'Vision is a quarterly feature specification, Strategy is annual marketing spend, and Principles are sprint Scrum rules.',
            explanation:
              'Incorrect. Cagan emphasizes that Vision is never a spec (spanning 2 to 5 years, or 5 to 10 for hardware), and Principles are enduring product beliefs rather than Agile ceremony rules.',
          },
          {
            id: 'c',
            label: 'Vision repeats the broad company mission, Strategy sets backend architecture, and Principles set weekly Key Performance Indicators.',
            explanation:
              'Incorrect. Mission states broad purpose without explaining how to get there; Vision illustrates the concrete future, while numeric targets belong in Key Results.',
          },
          {
            id: 'd',
            label: 'Each squad authors its own standalone Vision statement, while company executives dictate all Principles and stories.',
            explanation:
              'Incorrect. Cagan warns against letting every squad write an independent vision; one unifying Vision aligns the whole company or business unit.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, pp. 123–126; Ch. 27, pp. 135–136' },
        ],
      },
      {
        id: 'q-1-3-3',
        category: 'conceptual',
        prompt:
          'On the 0.0 to 1.0 OKR scoring scale used by Cagan and Mkrtchyan, what does hitting 0.7 versus consistently hitting 1.0 signal, and how are High-Integrity Commitments graded differently?',
        options: [
          {
            id: 'a',
            label: '0.7 flags squad underperformance requiring escalation, while 1.0 is the expected target for stretch Key Results.',
            explanation:
              'Incorrect. Demanding 1.0 on every stretch OKR trains teams to set timid, guaranteed targets (sandbagging) instead of pursuing meaningful innovation.',
          },
          {
            id: 'b',
            label: '0.3 represents the healthy stretch sweet spot, while High-Integrity Commitments use a flexible 0.5–0.7 scale.',
            explanation:
              'Incorrect. Cagan defines 0.3 as the bare minimum a team already knew it could achieve, and insists High-Integrity Commitments are graded strictly pass or fail.',
          },
          {
            id: 'c',
            label: '0.7 is the stretch sweet spot, steady 1.0 scores flag sandbagging, and High-Integrity Commitments stay binary.',
            explanation:
              'Correct. Cagan (Ch. 28, p. 140) sets 0.7 as the target for ambitious stretch goals and marks High-Integrity Commitments binary; Mkrtchyan (Part E, pp. 14, 23–24) cites Google’s 60%–70% sweet spot and warns against sandbagging.',
          },
          {
            id: 'd',
            label: 'OKRs should never receive numeric scores because quantitative grading turns empowered teams back into factories.',
            explanation:
              'Incorrect. Both authors require clear quantitative grading and weekly confidence updates so squads learn honestly from every quarterly cycle.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, p. 140' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 14, 23–24' },
        ],
      },
      {
        id: 'q-1-3-4',
        category: 'conceptual',
        prompt:
          'A squad opens a discovery sprint at 50% confidence on a new Desired Outcome. After three rounds of customer prototype tests fail to clear Value Risk, confidence drops in 10% steps down to 25%. Under Mkrtchyan’s confidence gate model, what should the squad do next?',
        options: [
          {
            id: 'a',
            label: 'Move straight into Delivery sprints anyway because live production traffic is the only way to raise confidence.',
            explanation:
              'Incorrect. Mkrtchyan sets >80% confidence as the gate to enter Delivery. Shipping production code at 25% confidence wastes months of engineering on an idea users already rejected.',
          },
          {
            id: 'b',
            label: 'Keep running the same prototype script unchanged until confidence somehow climbs back to a 100% guarantee.',
            explanation:
              'Incorrect. Reaching 100% certainty before release is unrealistic, and repeating a failing concept wastes discovery time instead of pivoting.',
          },
          {
            id: 'c',
            label: 'Lower the quantitative target to guarantee a 90% starting confidence score so the sprint appears successful.',
            explanation:
              'Incorrect. Artificially lowering the target to inflate starting confidence is classic sandbagging and violates the 50% starting balance.',
          },
          {
            id: 'd',
            label: 'Cancel or readjust the discovery sprint below 30% confidence, saving Delivery until a new bet exceeds 80%.',
            explanation:
              'Correct. In Empower Part E (pp. 10–11), Mkrtchyan opens outcomes at 50% confidence, adjusts by ±5% or ±10% on key learnings, cancels and pivots below 30%, and enters Delivery only above 80% with a written Definition of Success.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 10–11' },
        ],
      },

      /* ── Part 2: Applied Scenarios (3 questions) ── */
      {
        id: 'q-1-3-5',
        category: 'scenario',
        prompt:
          'You join a 400-person fintech company whose executives rely on an annual feature roadmap. Your team wants to delete roadmaps next Monday, yet the COO refuses because Marketing and Legal depend on it for launch coordination. What transition strategy does Cagan recommend?',
        contextBox: {
          label: 'Legacy Roadmap Transition',
          content:
            '400-person fintech · Executives rely on quarterly/annual roadmap for visibility and launch planning · Product team wants to switch immediately to OKRs.',
        },
        options: [
          {
            id: 'a',
            label: 'Keep the roadmap 6–12 months, attach target outcomes, report actual post-launch impact, and use High-Integrity dates.',
            explanation:
              'Correct. In Inspired Ch. 60 (pp. 293–294), Cagan recommends this 6 to 12 month weaning period so executives see that outcomes paired with High-Integrity Commitments satisfy planning needs far better than premature dates.',
          },
          {
            id: 'b',
            label: 'Delete the roadmap immediately and withhold launch forecasts from Marketing and Legal until team OKRs mature.',
            explanation:
              'Incorrect. Cutting off coordination ignores management’s legitimate business planning needs and quickly destroys executive trust.',
          },
          {
            id: 'c',
            label: 'Keep the feature roadmap permanently and grade product teams strictly on on-time Definition of Done shipping.',
            explanation:
              'Incorrect. Measuring success purely by on-time feature shipping locks the organization permanently inside feature-factory waste.',
          },
          {
            id: 'd',
            label: 'Replace annual dates with separate Engineering, Design, and Legal department OKRs tracked by each VP.',
            explanation:
              'Incorrect. Splitting functional department OKRs pulls cross-functional squad members in opposite directions rather than weaning leadership from outputs to team outcomes.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 60, pp. 293–294; Ch. 23, pp. 115–120' },
        ],
      },
      {
        id: 'q-1-3-6',
        category: 'scenario',
        prompt:
          'Your marketplace squad sees that boosting sponsored listings lifts short-term ad revenue by 18%, yet buyer search satisfaction and repeat orders start falling sharply. Which combination of concepts from Cagan and Mkrtchyan should guide the next decision?',
        options: [
          {
            id: 'a',
            label: 'Trigger a full Product Vision Pivot immediately and shut down marketplace sponsored-listing ads permanently.',
            explanation:
              'Incorrect. Cagan warns against premature vision pivots; this is a recurring trade-off and counter-metric issue, not a reason to scrap the company vision.',
          },
          {
            id: 'b',
            label: 'Apply a standing Product Principle (Buyer > Seller) alongside guardrail Key Results and R/Y/G Health Metrics.',
            explanation:
              'Correct. Cagan’s eBay principle (Ch. 27, pp. 135–136) resolves buyer-versus-monetization friction directly, while Mkrtchyan’s interconnected outcomes (p. 12) and Red/Yellow/Green Health Metrics (p. 25) stop squads from harming customer trust for one narrow lift.',
          },
          {
            id: 'c',
            label: 'Remove buyer satisfaction from weekly reviews so the squad secures a 1.0 score on its ad-revenue Key Result.',
            explanation:
              'Incorrect. Hiding negative counter-metrics repeats the exact isolated-metric trap Mkrtchyan illustrates with the sports betting case.',
          },
          {
            id: 'd',
            label: 'Move search quality ownership into a separate Design department OKR running independently outside the squad.',
            explanation:
              'Incorrect. Splitting functional department OKRs away from the product squad breeds competing goals instead of fixing the trade-off.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 27, pp. 135–136' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 12, 25–26' },
        ],
      },
      {
        id: 'q-1-3-7',
        category: 'scenario',
        prompt:
          'Your product team must pass European payment-licensing certification by December 15 before the company can legally process transactions in the EU. How do Mkrtchyan and Cagan classify this goal inside an outcome-driven OKR system?',
        options: [
          {
            id: 'a',
            label: 'An Engagement stretch Key Result where completing 70% of EU security paperwork earns a healthy 0.7 grade.',
            explanation:
              'Incorrect. Regulatory licensing cannot be partially passed at 0.7: either you earn certification and can operate legally, or you cannot launch.',
          },
          {
            id: 'b',
            label: 'A background compliance chore that Product Managers should keep completely separate from product team OKRs.',
            explanation:
              'Incorrect. Regional licensing unlocks market access directly and belongs visibly inside team objectives and the rolling 4-week plan.',
          },
          {
            id: 'c',
            label: 'A Boolean operational outcome and High-Integrity Commitment graded binary (pass/fail) instead of at 0.7.',
            explanation:
              'Correct. Mkrtchyan (Empower Part E, pp. 18–19) classifies regional licensing and security certification as Boolean operational outcomes, and Cagan (Inspired Ch. 28, p. 140) marks High-Integrity Commitments binary.',
          },
          {
            id: 'd',
            label: 'A Technology latency goal graded on a rolling 50% starting confidence scale until EU launch day arrives.',
            explanation:
              'Incorrect. Payment licensing is a legal market-access gate (Operational Boolean outcome) rather than a system-speed Technology metric, and it must pass or fail outright.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 18–19, 26' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, p. 140' },
        ],
      },

      /* ── Part 3: Anti-Pattern Diagnosis (2 questions) ── */
      {
        id: 'q-1-3-8',
        category: 'anti-pattern',
        prompt:
          'Audit the quarterly OKR draft below written by a B2B SaaS product squad. Which bundle of OKR anti-patterns from Inspired Ch. 28 and Empower Part E appears here?',
        contextBox: {
          label: 'Draft Q3 Squad OKR — Onboarding Team',
          content:
            'Objective: Improve the user experience by the end of Q3.\nKR1: Ship the redesigned onboarding wizard.\nKR2: Launch 4 new tooltips and an FAQ page.\nKR3: Increase monthly new signups from 30 to 33 (current baseline: 30/month).',
        },
        options: [
          {
            id: 'a',
            label: 'Capping the Objective at three Key Results while leaving out separate Engineering and Design sub-OKRs.',
            explanation:
              'Incorrect. One to three Key Results per Objective is the recommended ceiling, and Cagan explicitly warns against splitting squads into functional department sub-OKRs.',
          },
          {
            id: 'b',
            label: 'Focusing one squad strictly on onboarding signups instead of spanning every growth and revenue family.',
            explanation:
              'Incorrect. Focusing a squad on one clear onboarding funnel is healthy; the real defects are unmeasurable wording, output task KRs, and a timid 30→33 sandbagged target.',
          },
          {
            id: 'c',
            label: 'Vague unmeasurable phrasing ("Improve UX"), shipping checklists as Key Results, and timid sandbagging.',
            explanation:
              'Correct. Mkrtchyan flags "Improve the user experience by Q3" as unmeasurable (p. 13) and 30→33 signups as sandbagging (p. 23), while Cagan insists Key Results measure business results rather than shipped tasks (Ch. 28, p. 139).',
          },
          {
            id: 'd',
            label: 'Setting KR3 as a numeric signup target instead of framing onboarding purely as a binary pass/fail gate.',
            explanation:
              'Incorrect. Growth signups are scaled quantitative Key Results (not binary regulatory gates); the issue with KR3 is that 30 to 33 is a safe sandbagged lift achievable by noise alone.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, pp. 139–140' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 13, 23–24' },
        ],
      },
      {
        id: 'q-1-3-9',
        category: 'anti-pattern',
        prompt:
          'Inspect this Monday Commitments board from a growth-stage squad. Which structural mistakes from Empower Part E (pp. 25–26) will cause this weekly ritual to break down?',
        contextBox: {
          label: 'Monday Commitments Whiteboard Snapshot',
          content:
            'Priorities of the Week: 7 P1 items listed (one per engineer).\nOKR Confidence: "We’ll grade scores together at the end of the quarter."\n4-Week Plan: Blank.\nHealth Metrics: Skipped this month to protect delivery speed.',
        },
        options: [
          {
            id: 'a',
            label: 'Keeping all squad priorities visible on one board instead of splitting work into private functional backlogs.',
            explanation:
              'Incorrect. Shared visibility on one cross-functional board is the right foundation; the flaws are exceeding 3 P1s, deferring confidence checks, leaving 4 weeks blank, and dropping health guardrails.',
          },
          {
            id: 'b',
            label: 'Breaks the 3-P1 cap, skips weekly OKR confidence updates, omits the 4-week plan, and drops Health Metrics.',
            explanation:
              'Correct. In Empower Part E (pp. 25–26), Mkrtchyan specifies at most 3 Priority 1 items, weekly per-KR confidence tracking, a rolling 4-week plan, and Red/Yellow/Green Health Metrics (Team Mood, Customer Satisfaction, Code Health).',
          },
          {
            id: 'c',
            label: 'Assigns one P1 per engineer without separating quarterly stretch OKRs from annual company Vision slides.',
            explanation:
              'Incorrect. Putting one P1 per engineer breaks the strict 3-P1 focus limit, and the missing elements here are weekly confidence tracking, the 4-week lookahead, and health guardrails rather than Vision slides.',
          },
          {
            id: 'd',
            label: 'Tracks weekly priorities without realizing Health Metrics apply only to enterprises past twenty-five squads.',
            explanation:
              'Incorrect. Health Metrics protect every squad, from early startups to large enterprises, against burnout, quality collapse, and falling customer trust.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 25–26' },
        ],
      },
    ],
  },
};
