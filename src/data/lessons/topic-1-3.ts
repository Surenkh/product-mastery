import type { LessonContent } from '../../types/course';
import { PILLAR_1_PRACTICAL_EXAMPLES } from './pillar1PracticalExamples';

export const TOPIC_1_3: LessonContent = {
  topicId: '1.3',
  tagline:
    'Replace feature-factory roadmaps with High-Integrity Commitments, align empowered squads through Vision, Strategy, and Principles, and run weekly Outcome-Driven OKRs without sandbagging or functional silos.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why shipping every feature on the roadmap still produces failed products',
    problem:
      'Management asks for product roadmaps for two legitimate reasons: they want teams focused on the highest-value work first, and they need reliable dates to coordinate sales, marketing, and partnerships. Yet Marty Cagan calls conventional roadmaps the single biggest source of waste in technology companies—because locking features and dates before discovery forces teams to ship outputs even when those features fail to solve the customer problem. Both Cagan and Rafayel Mkrtchyan show how to satisfy both executive needs through business context (Vision, Strategy, Principles) and outcome-driven OKRs.',
    outcomes: [
      'Replace premature feature-roadmap promises with High-Integrity Commitments made after discovery validates the four product risks, and wean legacy organizations off roadmaps over 6–12 months.',
      'Separate Product Vision (2–5 year future), Product Strategy (focused sequence of Product/Market Fits prioritized by TAM, GTM, and TTM), and Product Principles (standing trade-off rules).',
      'Design team-level OKRs and Desired Outcomes across all four outcome types—tracked weekly through Monday Commitments—while avoiding output KRs, functional-silo conflicts, and sandbagging.',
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
      lead: 'Commitments are not the enemy—making commitments before discovery is. Here is how strong product teams give executives dependable dates without trapping squads into building unvalidated features.',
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
          heading: 'Why feature lists collide with the Two Inconvenient Truths',
          body: 'A conventional product roadmap is a prioritized list of features and projects paired with quarterly or annual due dates. Even with good intentions, it breaks against Cagan’s Two Inconvenient Truths: first, at least half of product ideas fail on value, usability, feasibility, or business viability; second, even winning ideas typically require several iterations ("time to money") before moving business metrics. Weak teams plod down the assigned list anyway—shipping outputs, blaming the stakeholder when revenue fails to move, and scheduling a redesign onto the next roadmap. Strong teams replace feature lists with prioritized Business Objectives (such as cutting customer onboarding from 30 days to under 3 hours) and measure success by solving the problem, not closing tickets.',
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
          heading: 'High-Integrity Commitments, Confidence Thresholds & Roadmap Weaning',
          body: 'Real businesses still have hard external dates—conferences, partner contracts, regulatory deadlines, or hiring plans. Cagan resolves the standoff between executives and Agile squads with High-Integrity Commitments: ask leadership for a short upfront window in product discovery to test value, usability, feasibility, and viability before naming a date, then partner with Delivery Managers (who account for cross-team queues and dependencies) to issue a rare, dependable delivery promise. Mkrtchyan pairs this with an explicit confidence gate inside every discovery sprint: write each Desired Outcome as Qualitative Objective + Quantitative Measure + Deadline starting at 50% confidence, adjust confidence by ±5% or ±10% on major learnings, cancel the sprint if confidence drops below 30%, and advance to delivery once confidence exceeds 80%—carrying the outcome into delivery as your written Definition of Success (DoS).',
          takeaway:
            'If your company is addicted to quarterly roadmaps, do not fight a day-one battle: keep the roadmap format for 6–12 months while attaching the target business metric to every feature—and reporting the post-launch outcome honestly.',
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
                'Legacy stakeholders often distrust sudden attempts to delete the quarterly roadmap because they lose visibility into priorities and launch timing.',
              mechanism:
                'In Chapter 60, Cagan advises keeping the existing roadmap format for 6 to 12 months while pairing every feature with the exact business outcome it is meant to move—for example, showing the current checkout conversion rate and target lift every time "Add PayPal as a payment method" is discussed.',
              outcome:
                'After launch, if PayPal ships on time yet conversion does not move, the team declares the result unsuccessful, shares what was learned, and pitches a better approach—gradually shifting company focus from launch dates to business results.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 60, pp. 293–294' },
              ],
            },
            {
              title: 'From 30-Day Onboarding to Under 3 Hours',
              organization: 'Cagan’s Business-Objective Reframe',
              context:
                'Instead of handing a product team a pre-specified list of setup wizards and admin screens, leadership needed the onboarding bottleneck solved to scale the business.',
              mechanism:
                'Management framed a clear qualitative objective ("Dramatically reduce the time it takes for a new customer to go live") paired with one crisp measurable key result ("Average new customer onboarding time less than three hours").',
              outcome:
                'The empowered team stayed accountable until the 3-hour metric was actually hit—rather than declaring victory after shipping an arbitrary first feature.',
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
                'A team converts its roadmap items from features into customer problems, but leadership still attaches a rigid delivery date to every single row.',
              spotIt:
                'Every problem statement on your quarterly board has a calendar deadline even when no external partner, legal, or launch constraint requires one.',
              fixIt:
                'Reserve date commitments strictly for true High-Integrity Commitments validated after discovery; track ordinary objectives on quarterly outcome cycles so teams have room to iterate.',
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
          'Your VP of Sales needs a firm launch date for a major partner integration before signing a commercial contract. According to Cagan’s High-Integrity Commitment model, when should your product team commit to that date?',
        options: [
          {
            id: 'a',
            label: 'Immediately during quarterly roadmap planning, with a footer disclaimer that target launch dates may slip.',
          },
          {
            id: 'b',
            label: 'After short discovery clears all four risks and your Delivery Manager verifies cross-team engineering capacity.',
          },
          {
            id: 'c',
            label: 'Never commit upfront—empowered Agile product teams should refuse every date-based commercial partnership promise.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'In Inspired Ch. 23 (pp. 118–120), Cagan explains that the grief around commitments comes from making them too early. Teams should ask for a brief discovery window to validate the solution across all four risks, verify dependencies with Delivery Managers, and then give a dependable High-Integrity Commitment.',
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
      lead: 'Autonomy without shared context creates chaos. Empowered product teams make smart daily trade-offs only when leadership equips them with an inspiring Vision, a sharply focused Strategy, and standing Product Principles.',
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
          heading: 'Vision inspires missionaries; Strategy picks one market at a time',
          body: 'Cagan draws a crisp analogy: Vision is to Strategy as leadership is to management—Vision inspires and sets direction, while Strategy gets you there. A Product Vision looks 2 to 5 years out (5 to 10 years for hardware), goes deeper than a company mission statement by showing how you will fulfill it, and takes persuasive forms such as storyboards, narratives, or visiontypes—never a specification document. Good vision demands thinking big, embracing enabling trends, taking a leap of faith, evangelizing relentlessly, and honoring Jeff Bezos’s rule: be stubborn on vision (avoid premature "vision pivots") while staying flexible on details ("discovery pivots"). Product Strategy then sequences the journey into focused Product/Market Fits—one vertical (e.g., financial services → manufacturing), one user persona (high school → college → working learners), one region, or one logical data milestone at a time—because trying to please everybody in one release pleases nobody.',
          takeaway:
            'Prioritize target markets jointly across Head of Product, Head of Technology, and Head of Product Marketing using three inputs: TAM (market size), GTM (leverage of existing sales channels), and TTM (time to market).',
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
          body: 'Even with a strong vision and market sequence, teams still face recurring value tensions every sprint—such as speed vs. polish, privacy vs. personalization, or buyer trust vs. seller revenue. Product Principles are not feature lists tied to a single release; they articulate enduring beliefs for an entire product line so teams resolve recurring conflicts consistently without escalating every call to executives. Alongside principles, Cagan’s Strategy rules demand tight alignment with business monetization and go-to-market channels, transparent communication across sales, finance, and support, and relentless discipline to obsess over customers rather than panicking over competitors.',
          takeaway:
            'Customers rarely leave you because a rival launched a flashy feature; they leave when you stop taking care of them.',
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
                'Early at eBay, most revenue came directly from sellers—creating strong internal pressure to favor seller requests whenever buyer and seller interests collided.',
              mechanism:
                'Leadership recognized that sellers only stayed on eBay because eBay delivered enthusiastic buyers, so they established an explicit Product Principle: “In cases where the needs of the buyers and the sellers conflict, we will prioritize the needs of the buyer, because that’s actually the most important thing we can do for sellers.”',
              outcome:
                'Every product squad could resolve marketplace trade-offs quickly and consistently without waiting for executive tie-breakers.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 27, pp. 135–136' },
              ],
            },
            {
              title: 'When a Smaller Market Beats a Huge TAM',
              organization: 'Cagan’s TAM / GTM / TTM Prioritization Rule',
              context:
                'Executives naturally gravitate toward the market segment with the largest Total Addressable Market (TAM) on paper.',
              mechanism:
                'Cagan contrasts a giant market requiring two years of engineering work and a brand-new sales channel against a somewhat smaller—yet still meaningful—market that leverages existing GTM channels with far shorter Time to Market (TTM).',
              outcome:
                'Sequencing the reachable market first builds reference customers and cash flow faster, funding the larger vertical next.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, pp. 126–127' },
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
                'Buyer, seller, payments, and mobile squads pursue contradictory multi-year narratives that never add up to a coherent customer experience.',
              fixIt:
                'Maintain one unifying Product Vision for the organization (or per business unit in large enterprises) so every squad sees clearly how its piece contributes to the whole.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, p. 126' },
              ],
            },
            {
              name: 'Abandoning Product Strategy Out of Competitor Panic',
              symptom:
                'A rival announces a new feature and leadership immediately yanks teams off their target customer segment to copy the competitor.',
              spotIt:
                'Your sprint backlog shifts every time a competitor publishes a press release rather than responding to verified customer pain.',
              fixIt:
                'Monitor the market, but anchor decisions to your chosen target persona and customer outcomes—staying stubborn on vision while adapting details through discovery.',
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
          'Leadership is debating which vertical to target next. Vertical A has the largest TAM ($4B) but requires 24 months of build time and a brand-new enterprise sales channel. Vertical B is $800M, fits your current sales team, and can ship in 4 months. What does Cagan’s market-prioritization framework advise?',
        options: [
          {
            id: 'a',
            label: 'Always pick Vertical A first because Total Addressable Market (TAM) outweighs go-to-market channel fit and speed.',
          },
          {
            id: 'b',
            label: 'Target both verticals simultaneously in one combined launch so neither revenue stream experiences roadmap delays.',
          },
          {
            id: 'c',
            label: 'Pick Vertical B first—balancing TAM against existing sales-channel fit and faster Time to Market sequentially.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'In Inspired Ch. 24 (pp. 124–127) and Ch. 26 (p. 133), Cagan explicitly notes that even when a market has a larger TAM, leadership usually prioritizes a substantial smaller market first when it leverages existing GTM sales channels and reaches customers far faster (TTM)—and warns against trying to please multiple markets in one release.',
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
      lead: 'Strategy stays theoretical until teams translate it into measurable quarterly objectives, protect non-negotiable health guardrails, and review confidence every Monday.',
      blocks: [
        {
          type: 'concept',
          label: 'Origin & core rules',
          heading: 'How Team-Level OKRs work—and how they scale past 20+ teams',
          body: 'Tracing from Dave Packard’s Management by Objectives (MBO) at HP ("the antithesis of management by control") through Andy Grove at Intel and John Doerr at Google, OKRs rest on two timeless ideas: empower teams on *what* to accomplish (not *how*), and measure performance by *results*. Cagan sets clear rules for product organizations: keep Objectives qualitative and Key Results quantitative business results (never task checklists); set company OKRs annually and team OKRs quarterly (1–3 Objectives, 1–3 KRs each); track weekly; and assign OKRs at the cross-functional product-team level—never splitting Engineering, Design, and QA onto competing functional department OKRs. Score standard stretch KRs on a 0.0–1.0 scale where 0.3 is bare minimum, 0.7 is the ambitious sweet spot, and 1.0 is extraordinary—while flagging High-Integrity Commitments clearly as binary (delivered or not). At enterprise scale (25+ teams), leadership reconciles coverage gaps across squads, aligns indirect platform/shared-services teams, and leans on Delivery Managers to track cross-team commitments.',
          takeaway:
            'If a team hits 1.0 (100%) on every Key Result quarter after quarter, you are probably seeing sandbagging—setting safe targets instead of pushing for real innovation.',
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
          heading: 'Four Outcome Types, Guardrail Pairs & The Monday Commitments Ritual',
          body: 'Mkrtchyan makes outcome-setting concrete for day-to-day discovery sprints by ensuring every outcome is Measurable, Focused, Time-bound, and Difficult-but-Achievable (≤3 outcomes per sprint, aligned on exact metric definitions like what counts as a Monthly Active User). He classifies product outcomes into four families: (1) Growth-oriented (acquisition, discovery recruits, paid conversions), (2) Engagement-oriented (Activity, Conversion, and Retention), (3) Operational-oriented (MRR, CAC, CLV, gross margin, onboarding time—plus binary Boolean gates like regional licensing or security certification), and (4) Technology-oriented (load speed, uptime, transactions per second). To stop OKRs from being forgotten until quarter-end, experienced teams run a weekly Monday Commitments whiteboard covering four quadrants: Priorities of the Week (maximum 3 P1s, plus P2/P3), OKR Confidence (tracked per KR from a 5/10 start), a rolling 4-Week Plan, and Red/Yellow/Green Health Metrics (Team Mood, Customer Satisfaction, Code Health) that the team refuses to sacrifice.',
          takeaway:
            'Never chase a single metric blindly: pair interconnected outcomes and weekly Red/Yellow/Green health metrics so lifting one number cannot silently damage revenue, UX, or code quality.',
          citations: [
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 12–26' },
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
                'A product team at a sports betting company shipped an advanced statistical search feature to deepen user engagement.',
              mechanism:
                'Post-release analytics confirmed that average searches for advanced match statistics surged—yet players began making more educated guesses, reducing lost bets and threatening long-term business revenue.',
              outcome:
                'Mkrtchyan uses this case to prove why teams need interconnected, complementary outcomes (and prioritized actionable metrics) rather than optimizing one isolated activity number.',
              citations: [
                { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 12' },
              ],
            },
            {
              title: 'Spotting Sandbagging Before It Erodes Leadership Trust',
              organization: '30 → 33 Monthly Customers Example (Mkrtchyan)',
              context:
                'Teams worried about missing quarterly targets often lower their quantitative bar so success looks guaranteed.',
              mechanism:
                'When a product already acquires ~30 customers per month, setting a quarterly Desired Outcome to reach 33 customers per month is classic sandbagging—a lift luck alone could produce without real discovery.',
              outcome:
                'Playing it safe kills innovation and destroys executive trust once leadership realizes targets carry zero stretch; honest 50%-confidence targets aiming for Google’s 60%–70% (0.7) sweet spot keep both ambition and trust high.',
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
                'Engineering leadership sets a re-platforming OKR, Design leadership sets a responsive-migration OKR, and QA sets a retooling OKR—all cascading directly onto members of the same product squad.',
              spotIt:
                'Teammates sitting in the same squad pull in opposite directions each sprint because their functional managers grade them on different goals than the squad’s business objective.',
              fixIt:
                'Focus OKRs at the cross-functional product-team level. Negotiate larger technical or design initiatives at the leadership level and weave them into the relevant squad’s unified OKRs.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 29, pp. 143–145' },
              ],
            },
            {
              name: 'Writing Output Checklists Disguised as Key Results—Then Ignoring Them Until Quarter-End',
              symptom:
                'A team writes "KR1: Ship v2 dashboard" or sets vague goals like "Improve UX by Q3," then never looks at the OKRs again until week 12.',
              spotIt:
                'Your Key Results can be checked off with zero customer behavior change, or nobody knows their current confidence score on a random Monday morning.',
              fixIt:
                'Rewrite every KR as a measurable business or customer result (except true Boolean regulatory/partnership gates), and inspect OKR confidence, ≤3 P1 priorities, and R/Y/G health metrics every Monday.',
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
          'At a 12-squad company rolling out OKRs, the Head of Design gives every designer a department OKR to migrate screens to a new responsive grid, while the VP of Engineering gives engineers a separate OKR to re-platform the backend. Meanwhile, the Checkout squad has a business OKR to cut drop-off by 20%. What breaks here according to Cagan?',
        options: [
          {
            id: 'a',
            label: 'Separate department OKRs split squad focus; center OKRs at squad level and align big migrations upward.',
          },
          {
            id: 'b',
            label: 'Checkout squads should pause business OKRs completely until Engineering and Design finish their functional migrations.',
          },
          {
            id: 'c',
            label: 'Each contributor should add five personal functional OKRs so every specialty metric receives tracked priority.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'In Inspired Ch. 29 (pp. 143–145), Cagan uses this exact responsive-design vs. re-platforming example to show why functional department OKRs create confusion and mediocre results. Functional heads can own departmental strategy, but squad members must align around unified product-team OKRs.',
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
      'Marty Cagan and Rafayel Mkrtchyan both champion outcome-driven teams over output roadmaps, complementing each other from multi-year organizational alignment down to Monday-morning sprint execution.',
    perspectives: [
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 22–30, Ch. 60',
        coreStance:
          'Builds the organizational context architecture—Vision (2–5 yrs), focused Strategy (TAM/GTM/TTM), standing Product Principles, High-Integrity Commitments, team-level OKRs, and 6–12 month roadmap weaning.',
        bestAppliedWhen:
          'Weaning an executive team off feature roadmaps, aligning 5–50 product teams (including platform squads), setting up market sequencing, or resolving recurring product-line trade-offs via Principles.',
        blindSpotOrLimit:
          'Covers OKR mechanics at the quarterly/organizational level without detailing a lightweight weekly ritual template or a full taxonomy of sprint-level metric types.',
      },
      {
        bookShortTitle: 'Empower Part E',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 9–26',
        coreStance:
          'Operationalizes outcomes inside every discovery sprint via the Desired Outcome formula, 50%→80% confidence gates, Definition of Success (DoS), 4 Outcome Types (including Boolean gates), and Monday Commitments.',
        bestAppliedWhen:
          'Running weekly sprint cadences, catching sandbagging early, pairing counter-metrics to prevent unintended business harm, and keeping teams outcome-focused during delivery.',
        blindSpotOrLimit:
          'Focuses primarily on sprint- and squad-level outcome execution rather than multi-year Vision, TAM/GTM/TTM market sequencing, or enterprise-scale platform-team OKR reconciliation.',
      },
    ],
    decisionRule:
      'Use Cagan’s Vision, Strategy, Principles, High-Integrity Commitments, and team-level OKRs to set multi-quarter direction across your company; use Mkrtchyan’s 4 Outcome Types, confidence thresholds (30%/50%/80%), DoS, and Monday Commitments whiteboard to run weekly discovery and delivery discipline.',
  },

  actionChecklist: {
    intro:
      'Apply these five concrete upgrades this week to shift your team from shipping roadmap outputs to owning measurable outcomes.',
    items: [
      {
        id: 'act-1-3-1',
        phase: 'Roadmap Weaning',
        action:
          'Attach the target business metric (baseline + goal) to every item currently sitting on your team’s roadmap, and schedule a post-launch outcome readout for your last release.',
        verification:
          'Every stakeholder review opens with current vs. target metric movement—not just launch dates.',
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
          'Flag which upcoming deliverables are true High-Integrity Commitments (hard external date) and refuse to promise delivery dates on unvalidated ideas until discovery passes >80% confidence.',
        verification:
          'Date commitments are rare, checked with your Delivery Manager, and explicitly separated from 0.7 stretch KRs.',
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
          'Write down your product line’s 3–5 standing Product Principles that state which side wins when real user or business values conflict.',
        verification:
          'Every principle takes a genuine stand (like eBay’s Buyer > Seller rule) rather than a generic platitude.',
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
          'Audit your current quarterly OKRs: rewrite any task/feature KR into a measurable business or customer result, verify exact metric definitions (e.g., MAU), and pair at least one guardrail metric.',
        verification:
          'Each squad has 1–3 team-level Objectives (zero competing functional-silo OKRs) starting at ~50% confidence.',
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
          'Run a 15-minute Monday Commitments check covering ≤3 P1 priorities, per-KR confidence scores, a rolling 4-week lookahead, and Red/Yellow/Green Health Metrics (Team Mood, Customer Satisfaction, Code Health).',
        verification:
          'Every teammate can name this week’s top 3 P1s and any Yellow/Red guardrail without checking a slide deck.',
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
            label: 'Because disclaimers are legally unenforceable in commercial customer contracts when engineering misses delivery windows.',
            explanation:
              'Incorrect. The issue is organizational behavior inside your own company, not legal enforceability.',
          },
          {
            id: 'b',
            label: 'Because people still treat every "roadmap" row as a binding commitment—forcing teams to ship failing features.',
            explanation:
              'Correct. In Inspired Ch. 22 (pp. 112–113), Cagan emphasizes that stakeholders inevitably treat roadmap rows as commitments, colliding directly with the Two Inconvenient Truths.',
          },
          {
            id: 'c',
            label: 'Because engineers refuse to provide high-level story point estimates whenever disclaimers appear on quarterly slides.',
            explanation:
              'Incorrect. Engineers struggle with roadmaps because they are forced to estimate unvalidated ideas before discovery, not because of disclaimers.',
          },
          {
            id: 'd',
            label: 'Because disclaimers prevent product squads from tracking weekly confidence ratings inside Monday Commitments rituals.',
            explanation:
              'Incorrect. Monday Commitments track weekly OKR confidence, priorities, and health metrics independently of roadmap disclaimers.',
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
            label: 'Vision paints the 2–5 year customer future, Strategy picks the sequence of markets, and Principles state enduring trade-off beliefs.',
            explanation:
              'Correct. Cagan summarizes this exact distinction in Inspired Ch. 24 (pp. 123–126) and Ch. 27 (pp. 135–136).',
          },
          {
            id: 'b',
            label: 'Vision is a quarterly feature specification, Strategy is your annual acquisition spend, and Principles are Scrum velocity ground rules.',
            explanation:
              'Incorrect. Cagan explicitly says Vision is never a spec (and spans 2–5 years, or 5–10 for hardware), while Principles are enduring product-line beliefs rather than process rules.',
          },
          {
            id: 'c',
            label: 'Vision copies the broad company mission statement, Strategy sets backend technical architecture, and Principles serve as weekly KR metrics.',
            explanation:
              'Incorrect. Mission states broad purpose without explaining how; Vision shows how you plan to create that future, and KPIs belong in Objectives/Key Results.',
          },
          {
            id: 'd',
            label: 'Each squad creates its own standalone Vision statement, while company executives author all Product Principles and user stories.',
            explanation:
              'Incorrect. Cagan warns against each squad creating its own separate vision—one unifying vision aligns the entire organization (or business unit).',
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
          'On the 0.0–1.0 OKR scoring scale discussed by both Cagan and Mkrtchyan, what does hitting 0.7 versus consistently hitting 1.0 signal—and how are High-Integrity Commitments scored differently?',
        options: [
          {
            id: 'a',
            label: '0.7 signals squad underperformance requiring root-cause escalation, whereas 1.0 represents the healthy target for all stretch Key Results.',
            explanation:
              'Incorrect. Expecting 1.0 on stretch OKRs encourages safe, timid targets (sandbagging).',
          },
          {
            id: 'b',
            label: '0.3 represents the healthy stretch sweet spot, whereas High-Integrity Commitments are evaluated using a flexible 0.5–0.7 scoring curve.',
            explanation:
              'Incorrect. Cagan defines 0.3 as the bare minimum you already knew you could achieve, and High-Integrity Commitments are binary.',
          },
          {
            id: 'c',
            label: '0.7 is the stretch sweet spot, steady 1.0 scores flag sandbagging, and High-Integrity Commitments are strictly binary.',
            explanation:
              'Correct. Cagan (Ch. 28, p. 140) defines 0.7 as accomplishing ambitious goals and marks High-Integrity Commitments as binary; Mkrtchyan (Part E, pp. 14, 23–24) cites Google’s 60%–70% sweet spot and warns that constant 1.0 scores signal sandbagging.',
          },
          {
            id: 'd',
            label: 'OKRs should never receive numeric scores because quantitative grading turns empowered squads straight back into feature factories.',
            explanation:
              'Incorrect. Both authors insist on consistent quantitative scoring and weekly confidence tracking.',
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
          'In Mkrtchyan’s discovery sprint confidence model, what are the three numerical thresholds for starting an outcome, cancelling a failing sprint, and moving confidently into delivery?',
        options: [
          {
            id: 'a',
            label: 'Start at 90% confidence, cancel below 70%, and ship only at 100% certainty.',
            explanation:
              'Incorrect. Starting above 50% means the goal is not challenging enough, and 100% certainty is rarely achievable before actual release.',
          },
          {
            id: 'b',
            label: 'Start at 20% confidence, cancel below 10%, and move to delivery at 50%.',
            explanation:
              'Incorrect. Starting below 50% signals an unrealistic target, and shipping at 50% leaves too much unvalidated risk.',
          },
          {
            id: 'c',
            label: 'Confidence levels are only assessed once after the product has shipped to production.',
            explanation:
              'Incorrect. Mkrtchyan updates confidence by ±5% or ±10% at each discovery step before writing production code.',
          },
          {
            id: 'd',
            label: 'Start at 50% confidence (challenging yet realistic), cancel and readjust below 30%, and advance to delivery once confidence exceeds 80%.',
            explanation:
              'Correct. In Empower Part E (pp. 10–11), Mkrtchyan sets 50% as the ideal starting balance, <30% as the pivot/cancel trigger, and >80% as the safe threshold to move into delivery with a written Definition of Success (DoS).',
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
          'You just joined a 400-person fintech company whose executives love their annual feature roadmap. Your team wants to abandon roadmaps next Monday, but the COO refuses because Marketing and Legal rely on it to plan launches. What transition strategy does Cagan recommend?',
        contextBox: {
          label: 'Legacy Roadmap Transition',
          content:
            '400-person fintech · Executives rely on quarterly/annual roadmap for visibility and launch planning · Product team wants to switch immediately to OKRs.',
        },
        options: [
          {
            id: 'a',
            label: 'Keep the roadmap 6–12 months, attach target outcomes to items, track post-launch impact, and use High-Integrity Commitments.',
            explanation:
              'Correct. In Inspired Ch. 60 (pp. 293–294), Cagan prescribes this exact 6–12 month weaning path so stakeholders see that outcomes + High-Integrity Commitments solve their visibility and planning needs better than dates on unvalidated features.',
          },
          {
            id: 'b',
            label: 'Delete the roadmap immediately and withhold all launch estimates from Marketing and Legal until OKRs mature.',
            explanation:
              'Incorrect. Cutting off visibility ignores management’s two legitimate business needs and destroys cross-functional trust.',
          },
          {
            id: 'c',
            label: 'Preserve the feature roadmap permanently and measure engineering success exclusively by on-time Definition of Done shipping.',
            explanation:
              'Incorrect. Treating on-time output as success locks the company permanently in feature-factory waste.',
          },
          {
            id: 'd',
            label: 'Publish independent squad-level five-year Product Visions so each team can override the COO’s quarterly roadmap dates.',
            explanation:
              'Incorrect. Separate squad visions create fragmentation rather than weaning leadership off output roadmaps.',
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
          'Your marketplace squad notices that promoting sponsored listings boosts short-term ad revenue by 18%, but buyer search satisfaction and repeat purchases begin dropping sharply. Which combination of concepts from Cagan and Mkrtchyan should guide the team’s next move?',
        options: [
          {
            id: 'a',
            label: 'Trigger a complete Product Vision Pivot immediately and shut down marketplace sponsored-listing monetization permanently.',
            explanation:
              'Incorrect. Cagan warns against premature vision pivots; this is a product trade-off and guardrail problem, not a reason to scrap the vision.',
          },
          {
            id: 'b',
            label: 'Enforce a clear Product Principle (Buyer > Seller) alongside guardrail Key Results and Red/Yellow/Green Health Metrics.',
            explanation:
              'Correct. Cagan’s eBay principle (Ch. 27, pp. 135–136) resolves buyer-vs.-monetization conflict cleanly, while Mkrtchyan’s interconnected outcomes (sports-betting lesson, p. 12) and R/Y/G Health Metrics (p. 25) stop teams from sacrificing customer satisfaction for one narrow metric.',
          },
          {
            id: 'c',
            label: 'Hide buyer Customer Satisfaction from weekly executive reviews so the squad hits 1.0 on ad-revenue Key Results.',
            explanation:
              'Incorrect. Hiding negative counter-metrics repeats the exact single-metric failure Mkrtchyan warns against.',
          },
          {
            id: 'd',
            label: 'Transfer search quality ownership to an external Design department OKR operating independently outside the marketplace squad.',
            explanation:
              'Incorrect. Splitting functional OKRs away from the product squad creates conflicting incentives rather than solving the trade-off.',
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
            label: 'An Engagement stretch Key Result where completing 70% of EU security paperwork counts as an on-target 0.7 score.',
            explanation:
              'Incorrect. Licensing compliance cannot be partially passed at 0.7—either you pass and can legally operate, or you cannot.',
          },
          {
            id: 'b',
            label: 'A background technical compliance errand that Product Managers should keep completely separate from product team OKRs.',
            explanation:
              'Incorrect. Regional licensing directly enables market expansion and belongs visibly in team objectives and the 4-week plan.',
          },
          {
            id: 'c',
            label: 'A Boolean operational outcome and High-Integrity Commitment—flagged binary (pass/fail) rather than curved at 0.7.',
            explanation:
              'Correct. Mkrtchyan (Empower Part E, pp. 18–19) specifically classifies regional licensing and security certification as Boolean operational outcomes, and Cagan (Inspired Ch. 28, p. 140) instructs teams to flag High-Integrity Commitments as binary.',
          },
          {
            id: 'd',
            label: 'An obvious symptom of sandbagging simply because the legal certification deadline was set by regulators upfront.',
            explanation:
              'Incorrect. Regulatory deadlines are real external constraints, not artificially lowered targets.',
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
          'Audit the quarterly OKR draft below written by a B2B SaaS product squad. Which bundle of OKR anti-patterns from Inspired Ch. 28 and Empower Part E is present?',
        contextBox: {
          label: 'Draft Q3 Squad OKR — Onboarding Team',
          content:
            'Objective: Improve the user experience by the end of Q3.\nKR1: Ship the redesigned onboarding wizard.\nKR2: Launch 4 new tooltips and an FAQ page.\nKR3: Increase monthly new signups from 30 to 32 so we guarantee a 100% score.',
        },
        options: [
          {
            id: 'a',
            label: 'Targeting only three Key Results per Objective while tying engineering success to binary compliance gates.',
            explanation:
              'Incorrect. Three KRs per Objective is actually the recommended count, and none of these are regulatory Boolean gates.',
          },
          {
            id: 'b',
            label: 'Omitting a ten-year hardware strategy narrative and skipping top-down total addressable market sizing formulas.',
            explanation:
              'Incorrect. Those belong to multi-year Vision/Strategy, not the structural errors inside this quarterly OKR draft.',
          },
          {
            id: 'c',
            label: 'Overloading quarterly targets with paired guardrail metrics and opening Key Result confidence ratings below 30%.',
            explanation:
              'Incorrect. This draft has zero guardrail metrics and is guaranteed to pass (nearly 100% starting confidence), not below 30%.',
          },
          {
            id: 'd',
            label: 'Vague unmeasurable phrasing ("Improve UX"), shipping checklists disguised as Key Results, and obvious target sandbagging.',
            explanation:
              'Correct. Mkrtchyan specifically calls out "Improve the user experience by Q3" as unmeasurable (p. 13) and 30→33 signups as sandbagging (p. 23), while Cagan insists KRs must measure business results, never shipped tasks or outputs (Ch. 28, p. 139).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, pp. 139–140' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 13, 23–24' },
        ],
      },
      {
        id: 'q-1-3-9',
        category: 'anti-pattern',
        prompt:
          'Inspect this Monday Commitments board from a growth-stage squad. What critical structural mistakes from Empower Part E (pp. 25–26) will cause this weekly ritual to fail?',
        contextBox: {
          label: 'Monday Commitments Whiteboard Snapshot',
          content:
            'Priorities of the Week: 7 P1 items listed for this week.\nOKR Confidence: "We’ll check scores at the end of the quarter."\n4-Week Plan: Blank.\nHealth Metrics: None tracked ("speed is all that matters right now").',
        },
        options: [
          {
            id: 'a',
            label: 'Breaks the 3-P1 cap, skips weekly OKR confidence updates, omits the 4-week plan, and drops Health Metrics.',
            explanation:
              'Correct. In Empower Part E (pp. 25–26), Mkrtchyan requires ≤3 P1 priorities, weekly confidence updates per KR, a 4-week lookahead plan, and non-negotiable R/Y/G Health Metrics (Team Mood, Customer Satisfaction, Code Health).',
          },
          {
            id: 'b',
            label: 'Caps the board too tightly instead of assigning ten distinct P1 priorities so every engineer works independently.',
            explanation:
              'Incorrect. Mkrtchyan caps P1 priorities at a strict maximum of three so the squad stays aligned on what matters most.',
          },
          {
            id: 'c',
            label: 'Recommends checking OKR confidence every Monday instead of waiting cleanly until the quarter’s final review.',
            explanation:
              'Incorrect. Mkrtchyan explicitly criticizes companies that set OKRs in week 1 and ignore them until the deadline approaches.',
          },
          {
            id: 'd',
            label: 'Tracks velocity without realizing Health Metrics apply solely to scaled enterprises with twenty-five product squads.',
            explanation:
              'Incorrect. Health Metrics protect every squad—startup through enterprise—from burning out teammates or wrecking code and customer trust.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 25–26' },
        ],
      },
    ],
  },
};
