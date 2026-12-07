import type { LessonContent } from '../../types/course';
import { PILLAR_1_PRACTICAL_EXAMPLES } from './pillar1PracticalExamples';

export const TOPIC_1_2: LessonContent = {
  topicId: '1.2',
  tagline:
    'Master the four non-delegable domains, hold crisp boundaries with Design, Engineering, Marketing, and Delivery, and scale your decision scope from Startup to Enterprise.',
  readingTimeMinutes: 20,
  hook: {
    heading: 'Why companies mis-hire—and misuse—Product Managers',
    problem:
      'People often ask why a company needs a Product Manager if they neither design nor write code—and because product decisions can take months to show up in revenue, weak organizations turn the role into a backlog clerk, a meeting referee, or a mini-CEO who orders teammates around. Both Marty Cagan and Rafayel Mkrtchyan show that the role only works when the Product Manager earns trust through deep, non-delegable expertise and holds clear boundaries with every partner on the team.',
    outcomes: [
      'Audit your depth across the four core domains—Customer, Data, Business, and Market & Industry—and spot which responsibilities can never be delegated.',
      'Draw sharp collaboration boundaries with Product Designers, Engineers, Product Marketing, and Delivery Managers while rejecting the Backlog Clerk, Split Product Owner, and Idea Generator traps.',
      'Adapt how you operate as a company scales from Startup to Growth-Stage to Enterprise, and distinguish decision scope across the career ladder from Associate Product Manager to Director and VP.',
    ],
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–43' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4, 9–10' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01 — The Four Deep Knowledges
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Four Knowledges',
      title: 'Leading Without Authority Through Four Deep Knowledges',
      lead: 'A Product Manager is not anyone’s boss. You earn influence with skeptical engineers, designers, and executives by bringing four bodies of evidence nobody else on the team has time to assemble.',
      blocks: [
        {
          type: 'quote',
          quote:
            'When a product succeeds, it’s because everyone on the team did what they needed to do. But when a product fails, it’s the product manager’s fault.',
          attribution: 'Marty Cagan, Inspired (2018)',
          citation: {
            bookId: 'inspired',
            bookShortTitle: 'Inspired',
            location: 'Ch. 10, p. 43',
          },
        },
        {
          type: 'concept',
          label: 'Why the role is misunderstood',
          heading: 'Three ways to do the job—and why only one works',
          body: 'Marty Cagan opens his chapter on the Product Manager with tough love: there are three ways people attempt this job, and two of them fail. The first escalates every hard decision to the CEO, reducing the Product Manager to a backlog administrator (often what a two-day Certified Scrum Product Owner class teaches). The second puts all stakeholders in a conference room and lets them fight it out—design by committee—turning the Product Manager into a roadmap administrator. The third is doing the actual job: evaluating opportunities, assembling evidence, and deciding what is genuinely worth building. Because an engineer deploys code daily while a product bet can take eight months to move revenue, Mkrtchyan notes that a Product Manager’s value is lagged—which is why credibility must be earned continuously through preparation, not title.',
          takeaway:
            'The Product Manager is comparable to a CEO in breadth of business responsibility, with one decisive difference: you are not the boss of anyone.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–43, 49' },
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4, 9–10' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.2-c1'],
        },
        {
          type: 'visual',
          visualId: 'four-deep-competencies',
        },
        {
          type: 'concept',
          label: 'Non-delegable expertise',
          heading: 'What the team counts on you to bring to the table',
          body: 'Cagan defines four critical contributions every strong Product Manager must master within their first two to three months: (1) Deep knowledge of the customer—qualitative understanding of their pains, desires, mental models, and buying decisions, plus undisputed mastery of your own product. (2) Deep knowledge of the data—starting each day with roughly 30 minutes in usage analytics, sales dashboards, and A/B test results; analysts can help collect data, but understanding what customers do cannot be delegated. (3) Deep knowledge of your business—often the hardest domain—knowing finance, sales, marketing, legal, and operations well enough to convince every key stakeholder that you understand their constraints and will only bring solutions that work within them. (4) Deep knowledge of your market and industry—which Mkrtchyan sharpens by splitting Market (the demand side: sizing, segments, willingness to pay) from Industry (the supply side: crowded Red Oceans vs. untouched Blue Oceans, ecosystem fit, and enabling tech trends like AI/ML). Because sticky products resist switching, feature parity is never enough; you must build for where the market is going tomorrow.',
          takeaway:
            'Actionable metrics (active usage, retention, lifetime value) beat vanity metrics (page likes)—and today’s actionable metric can become tomorrow’s vanity metric as the business matures.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 43–46' },
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 12–20' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.2-c2'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Why Business & Legal Constraints Are Non-Negotiable',
              organization: 'YouTube (FTC & New York Attorney General, 2019)',
              context:
                'Product teams often focus narrowly on user engagement and growth while treating legal and regulatory constraints as someone else’s problem.',
              mechanism:
                'Mkrtchyan cites the 2019 enforcement action against YouTube for collecting personal data from children without verifiable parental consent under COPPA.',
              outcome:
                'A $170 million fine—proving Cagan’s rule that a product loved by users still fails if it violates legal, privacy, or business constraints.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'p. 16' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 44–45' },
              ],
            },
            {
              title: 'What Great Product Leaders Actually Have in Common',
              organization: 'Six Iconic Profiles (Google, Adobe, BBC, Microsoft, Netflix, Apple)',
              context:
                'Many companies assume you need an MBA or a specific degree to understand business outcomes and lead product teams.',
              mechanism:
                'Cagan profiled six standout Product Managers behind iconic products—Jane Manning (Google), Lea Hickman (Adobe), Alex Pressland (BBC), Martina Lauchengco (Microsoft), Kate Arnold (Netflix), and Camille Hearst (Apple)—and noted that not one of them holds an MBA.',
              outcome:
                'Instead of credentials, Cagan recommends two practical classes for any Product Manager lacking them: Intro to Computer Programming (a real language, not HTML) and Intro to Business Accounting/Finance (LTV, ARPU, CAC, cost of sales, contribution margins).',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 48–52' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Delegating Customer & Data Understanding to Specialists',
              symptom:
                'A Product Manager asks a User Researcher to run interviews and send a summary deck, or asks a Data Analyst to "pull the numbers" without ever inspecting the raw dashboards or sitting in sessions.',
              spotIt:
                'You wait for second-hand reports before making decisions, or you cannot explain yesterday’s funnel drop-off without pinging an analyst.',
              fixIt:
                'Treat qualitative research as shared learning—witness user sessions firsthand alongside your designer—and spend 30 minutes every morning inside your own analytics tools.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 44; Ch. 14, pp. 68–69' },
              ],
            },
            {
              name: 'Optimizing Vanity Metrics Instead of Actionable Metrics',
              symptom:
                'The team celebrates rising social followers, raw page views, or cumulative downloads while active usage and retention stall.',
              spotIt:
                'Your dashboard numbers always go "up and to the right" even when revenue, retention, or customer lifetime value is flat.',
              fixIt:
                'Track actionable acquisition, engagement, retention, and unit-economics metrics—and re-evaluate them yearly so yesterday’s metric (like raw daily active users) does not mask today’s real driver (like lifetime value).',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 19–20' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-2-1',
        prompt:
          'A new Product Manager asks the team’s Data Analyst to own all product analytics and email a weekly summary so the Product Manager can focus purely on roadmap meetings. What does Cagan say about this?',
        options: [
          {
            id: 'a',
            label: 'It is smart delegation—analysts should own quantitative learning while Product Managers own qualitative interviews.',
          },
          {
            id: 'b',
            label: 'It breaks a non-delegable responsibility: analysts help collect and model data, but understanding what customers are doing cannot be delegated.',
          },
          {
            id: 'c',
            label: 'It works as long as the Product Manager holds an MBA in business finance.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan explicitly warns in Ch. 10 (p. 44) and Ch. 14 (pp. 68–69) that while a Data Analyst is a valuable partner for instrumentation and complex queries, deep understanding of the data and customer behavior cannot be delegated—strong Product Managers spend ~30 minutes daily in the analytics tools themselves.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 44; Ch. 14, pp. 68–69' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Role Boundaries & Anti-Roles
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Boundaries',
      title: 'Cross-Functional Partners vs. The Anti-Role Traps',
      lead: 'Strong product teams move fast because every specialist owns a clear craft without stepping on each other’s toes—and because the Product Manager refuses to collapse into a backlog clerk, designer, or project manager.',
      blocks: [
        {
          type: 'concept',
          label: 'Partnerships that make discovery work',
          heading: 'How to partner with Design, Engineering, Marketing, and Delivery',
          body: 'Cagan dedicates four chapters to the specialists who sit beside the Product Manager. First, the Product Designer is a full discovery partner sitting side-by-side with you—not an internal agency taking design tickets—owning holistic UX (every touchpoint, including offline experiences like an Uber ride or Airbnb stay), prototyping, weekly user testing, and interaction plus visual design. Second, your relationship with Engineers is the single most important one on the team: never bluff (engineers are smart and skeptical), never prescribe how to build (they are the ones paged at night), and involve your Tech Lead explicitly in discovery every single day so developers feel like missionaries rather than mercenaries. Third, Product Marketing Managers—usually shared across teams—represent the market to the team, owning positioning, messaging, sales enablement, and the go-to-market plan. Finally, once an organization grows past 5 to 10 product teams, Delivery Managers (a specialized project/program role, often Scrum Master) become essential to clear cross-team impediments so Product Managers are not drowned in coordination.',
          takeaway:
            'Great Product Managers spend only 20%–25% of their time on delivery execution; the rest goes to discovering what is worth building alongside Design and Engineering.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11–13, pp. 53–65; Ch. 19, pp. 91–92' },
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 29–31, 38' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.2-c3'],
        },
        {
          type: 'visual',
          visualId: 'role-boundary-map',
        },
        {
          type: 'concept',
          label: 'What the role is NOT',
          heading: 'Rejecting the split Product Owner and solo Idea Generator myths',
          body: 'Mkrtchyan lists seven roles that organizations constantly confuse with Product Management: Idea Generator, Backlog Manager, Product Owner, Project Manager, Engineering Manager, Product Marketing Manager, and Product Designer. Three traps are especially destructive. First, the "mini Steve Jobs" myth assumes the Product Manager must invent every brilliant idea alone; in reality, many breakthrough ideas come from engineers and designers, and your job is to test and curate opportunities with evidence. Second, splitting a "Discovery Product Manager" from a "Delivery Product Owner" creates handoff bureaucracy and destroys innovation—backlog administration is at most 10% of the job, and both Cagan and Mkrtchyan insist that in product companies, the Product Manager must also be the Product Owner. Third, projects have fixed start and end dates delivering outputs, whereas products are continuous journeys chasing business outcomes; likewise, doing light acceptance checks before launch is healthy, but becoming the team’s manual QA tester signals broken test automation.',
          takeaway:
            'Product Owner duties are a small subset (≤10%) of Product Management. Splitting the two roles into two people reliably kills team innovation.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 49–50; Ch. 14, p. 69' },
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 25–31' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.2-c4'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'The Three Ways Companies Break Product Design',
              organization: 'Cagan’s Field Pattern (B2B & Consumer Teams)',
              context:
                'Companies that recognize engineering talent still routinely under-invest in trained product designers—or isolate them in an internal studio.',
              mechanism:
                'Cagan identifies three recurring anti-patterns: (1) an untrained Product Manager draws wireframes and engineers cobble together visuals; (2) the Product Manager hands vague user stories so engineers must invent the UX themselves; (3) the Product Manager does interaction wireframes and hands them to a graphic designer to "make it pretty."',
              outcome:
                'All three fail to deliver holistic user experience. Even in B2B—where buyers were historically separate from end users—design-first challengers are now displacing legacy incumbents.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, pp. 56–58' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Handing Wireframes to Your Designer or Specs to Your Engineers',
              symptom:
                'To "save time," the Product Manager mocks up exact screens before talking to the designer, or writes step-by-step technical implementation instructions for engineers.',
              spotIt:
                'Designers only tweak colors on your layouts, and engineers wait passively for fully specified tickets instead of proposing simpler or stronger solutions.',
              fixIt:
                'Bring the customer pain, data, and business constraints from day one—fight the temptation to hand over your own design mockups, and give engineers wide latitude on technical architecture.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, p. 58; Ch. 12, pp. 60–61' },
              ],
            },
            {
              name: 'Treating Discovery Failures the Same as Post-Release Failures',
              symptom:
                'Teams fear killing an idea during prototyping and instead polish and ship unvalidated features to "avoid wasting work."',
              spotIt:
                'Every idea that enters discovery automatically ships to production, and failures are only noticed after Marketing, Sales, and Support have already launched.',
              fixIt:
                'Separate cheap prototype failures ("validated learning" with 2–3 people) from expensive post-release failures that burn the whole company’s go-to-market resources.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 39–40' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-2-2',
        prompt:
          'An enterprise scaling to Agile proposes hiring a separate "Product Owner" to own the sprint backlog while the "Product Manager" focuses on customer strategy. How do Cagan and Mkrtchyan evaluate this split?',
        options: [
          {
            id: 'a',
            label: 'It is a harmful split: backlog ownership is only ~10% of the job, so dividing them breeds bureaucracy.',
          },
          {
            id: 'b',
            label: 'It works strongly past 25 engineers so Product Managers focus solely on annual strategy and board reporting.',
          },
          {
            id: 'c',
            label: 'It succeeds smoothly whenever the Product Owner reports to Engineering Management and attends daily sprint standups.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Both Cagan (Inspired Ch. 10, p. 50) and Mkrtchyan (Empower Part B, pp. 26–27) explicitly reject splitting Product Manager and Product Owner. The deep customer, data, business, and industry knowledge of the Product Manager is exactly what enables sound backlog decisions.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 50' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 26–27' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03 — Company Stages & Career Progression
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Stages & Ladder',
      title: 'How the Role Scales: Startup to Enterprise & Career Ladder',
      lead: 'A Product Manager’s daily battle looks completely different in a 12-person startup versus a 1,000-person enterprise—and moving up the career ladder means expanding the scope of the questions you decide, not just managing more tickets.',
      blocks: [
        {
          type: 'quote',
          quote:
            'We are stubborn on vision. We are flexible on details.',
          attribution: 'Jeff Bezos, cited by Rafayel Mkrtchyan in Empower Part B',
          citation: {
            bookId: 'empower-b',
            bookShortTitle: 'Empower Part B',
            location: 'p. 6',
          },
        },
        {
          type: 'concept',
          label: 'Context shapes the job',
          heading: 'Startup, Growth-Stage, and Enterprise challenges',
          body: 'Both Cagan and Mkrtchyan divide technology companies into three distinct stages. In an Early-Stage Startup (pre-seed to Series A, fewer than 25 engineers, 1–5 teams), a co-founder—often the CEO—usually covers the Product Manager role; nothing else matters until you reach Product/Market Fit before cash runs out. In a Growth-Stage / Emerging Company (25 to several hundred engineers, Series B+), you have Product/Market Fit, but organizational stress erupts: teams lose sight of the big picture, early go-to-market playbooks stop fitting adjacent products, technical debt slows velocity, and leadership must hire a VP of Product and balance ambitious bets with safer medium bets because over half of big ideas fail. In an Enterprise company, the existential threat is a slow death spiral: stakeholders fiercely protect the legacy core ("value capture"), producing design by committee and ineffective side "innovation centers." Surviving enterprises like Adobe, Amazon, Apple, and Netflix keep investing in consistent product innovation rather than coasting on yesterday’s brand.',
          takeaway:
            'What got a startup to Product/Market Fit—founder intuition and ad-hoc speed—actively breaks at Growth-Stage and Enterprise scale unless leadership evolves.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 3–5, pp. 9–14' },
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 20–25' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.2-c5'],
        },
        {
          type: 'visual',
          visualId: 'stage-and-ladder-matrix',
        },
        {
          type: 'concept',
          label: 'How seniority actually grows',
          heading: 'The career ladder and the dual leadership fork',
          body: 'Mkrtchyan illustrates the Product Manager career ladder not by years alone, but by how far upstream your decisions reach. An Associate Product Manager (1–2 years, often rotational) tackles bounded feature questions. A Product Manager (3+ years) owns an entire product area and masters its domain within three months. A Senior Product Manager brings cross-domain B2C/B2B pattern recognition to decide whether whole strategic initiatives should exist at all. Above Senior, the ladder splits into a dual track: Group Product Managers remain hands-on individual contributors and domain gurus mentoring two to three Product Managers, while Directors of Product shift into people management, hiring, and multi-team product-line strategy—both feeding into VP of Product and Chief Product Officer roles.',
          takeaway:
            'Cagan’s core trait triad—Smart (intellectually curious), Creative (thinking beyond standard features), and Persistent (pushing past resistance with evidence)—matters at every rung, paired with Mkrtchyan’s balance of humility and flexibility.',
          citations: [
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 6–8, 31–36' },
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 46–47' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.2-c6'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'One Feature, Three Levels of Ownership',
              organization: 'Mkrtchyan’s Referral Program Progression',
              context:
                'Teams often struggle to explain the concrete difference between an Associate, mid-level, and Senior Product Manager.',
              mechanism:
                'Using a single growth initiative—a customer referral program—Mkrtchyan contrasts the exact decision each level owns: the Associate evaluates whether to add Twitter as a sharing option; the Product Manager decides how to integrate the Twitter API and prioritize it on the squad; the Senior Product Manager decides whether the company should build a referral program at all versus competing growth bets.',
              outcome:
                'Seniority is measured by ambiguity handled and strategic leverage, not by how many Jira tickets you groom.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 31–34' },
              ],
            },
            {
              title: 'Value Capture vs. Disruptive Innovation at Enterprise Scale',
              organization: 'Blockbuster vs. Netflix, Skype & Airbnb',
              context:
                'Large incumbents rarely collapse overnight; they can appear profitable for years while quietly losing relevance.',
              mechanism:
                'Drawing on Clayton Christensen alongside Cagan’s enterprise analysis, Mkrtchyan highlights how incumbents optimize existing cash cows ("sustaining" value capture) while challengers like Netflix (displacing Blockbuster), Skype, and Airbnb redefine customer value.',
              outcome:
                'Bolting on an isolated "innovation center" rarely saves an enterprise—consistent innovation requires empowering core product teams to create new value, not just protect legacy revenue.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 23–25' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 5, pp. 13–14' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Hiring a Non-Founder Product Lead Too Early in a Pre-PMF Startup',
              symptom:
                'A pre-seed founder tries to hand off product vision and discovery to a hired Product Manager or consultant before achieving Product/Market Fit.',
              spotIt:
                'The founder stays disconnected from customer interviews while a newly hired Product Manager tries to guess the founder’s vision.',
              fixIt:
                'Keep the product role with a co-founder (typically the CEO or future CPO) through initial Product/Market Fit; bring in dedicated Product Managers once scaling beyond 1–3 teams.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 20–21' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 3, p. 9' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-2-3',
        prompt:
          'In Mkrtchyan’s referral-program example, which question belongs specifically to a Senior Product Manager rather than an Associate or mid-level Product Manager?',
        options: [
          {
            id: 'a',
            label: 'Should we add Twitter as an additional sharing button inside our existing referral modal?',
          },
          {
            id: 'b',
            label: 'How should our squad scope and sequence the Twitter API integration this quarter?',
          },
          {
            id: 'c',
            label: 'Should our company build a referral program at all, or invest in a higher-leverage growth initiative instead?',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Mkrtchyan (Empower Part B, pp. 31–34) uses this exact progression to separate career levels: the Associate evaluates adding Twitter as a referral option, the Product Manager owns API integration and squad prioritization, and the Senior Product Manager owns the upstream strategic call on whether to build a referral program at all.',
        citations: [
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 31–34' },
        ],
      },
    },
  ],

  /* ═══════════════════════════════════════════════════════════
     REFERENCE ENDING — Author Comparison & Action Checklist
     ═══════════════════════════════════════════════════════════ */
  authorComparison: {
    intro:
      'Marty Cagan and Rafayel Mkrtchyan agree on the core nature of the Product Manager role, but each sharpens a different lens you will need on the job.',
    perspectives: [
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 3–5, 10–14, 19',
        coreStance:
          'Defines the Product Manager as one of the strongest talents in the company, accountable for value and business viability through 4 non-delegable knowledges and tight partnership with Design, Engineering, Marketing, and Delivery.',
        bestAppliedWhen:
          'Establishing empowered team boundaries, fixing "internal agency" design setups, rejecting a Product Manager / Product Owner split, or deciding when to add a Delivery Manager (5–10+ teams).',
        blindSpotOrLimit:
          'Groups Market and Industry into one bucket and focuses less on step-by-step career ladder titles from Associate to Director.',
      },
      {
        bookShortTitle: 'Empower Part B',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 1–40',
        coreStance:
          'Splits Market (demand) from Industry (supply: Red vs. Blue Oceans), catalogs 7 explicit "What the Role Is NOT" anti-roles, and maps decision scope across the full APM-to-CPO career ladder.',
        bestAppliedWhen:
          'Onboarding into a new domain with diagnostic checklists, clarifying career progression and the GPM vs. Director fork, or defending discovery time (75%–80%) against delivery creep.',
        blindSpotOrLimit:
          'Covers supporting roles (User Research, Data Analysts, Test Automation, Delivery Managers) more briefly than Cagan’s dedicated partner chapters.',
      },
    ],
    decisionRule:
      'Use Cagan’s 4 Knowledges and Partner Chapters to design how your squad collaborates every day; use Mkrtchyan’s Market-vs-Industry split, 7 Anti-Roles, and Referral-Program ladder to audit your own blind spots and career growth.',
  },

  actionChecklist: {
    intro:
      'Run these five concrete checks over your current week to verify you are operating as an empowered Product Manager rather than slipping into an anti-role.',
    items: [
      {
        id: 'act-1-2-1',
        phase: 'Daily Habit',
        action:
          'Block 30 minutes at the start of every workday to inspect usage analytics, funnel drops, and live experiment results yourself.',
        verification:
          'You can state yesterday’s top customer behavior shift without waiting for a Data Analyst report.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 10, p. 44',
        },
      },
      {
        id: 'act-1-2-2',
        phase: 'Stakeholder Trust',
        action:
          'Meet with your key Sales, Legal, Finance, and Marketing stakeholders to write down their hard constraints before pitching your next solution.',
        verification:
          'Every stakeholder can confirm you understand their constraints and only bring viable solutions.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 10, pp. 44–45, 48',
        },
      },
      {
        id: 'act-1-2-3',
        phase: 'Design Partnership',
        action:
          'Stop handing wireframes to your Product Designer—invite them into customer interviews and problem framing from day one.',
        verification:
          'Your designer iterates on multiple solution directions early rather than skinning a pre-decided layout.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 11, p. 58',
        },
      },
      {
        id: 'act-1-2-4',
        phase: 'Discovery Protection',
        action:
          'Audit last week’s calendar to see what share went to backlog grooming, status tracking, and delivery versus customer discovery.',
        verification:
          'Backlog administration stays at or below 10% and total delivery coordination stays near 20%–25% of your week.',
        citation: {
          bookId: 'empower-b',
          bookShortTitle: 'Empower Part B',
          location: 'pp. 26, 38',
        },
      },
      {
        id: 'act-1-2-5',
        phase: 'Skill Foundation',
        action:
          'Close your weakest literacy gap: if you lack coding literacy, take an introductory programming course (not HTML); if you lack finance literacy, learn LTV, CAC, ARPU, and contribution margins with Finance.',
        verification:
          'You can debate technical trade-offs with your Tech Lead and unit economics with your CFO without bluffing.',
        citation: {
          bookId: 'inspired',
          bookShortTitle: 'Inspired',
          location: 'Ch. 10, pp. 51–52',
        },
      },
    ],
  },

  nextTopicId: '1.3',

  /* ═══════════════════════════════════════════════════════════
     TAB 2 — PRACTICE QUIZ (9 Questions · 3 Parts · Shuffled)
     ═══════════════════════════════════════════════════════════ */
  masteryCheck: {
    passingPercentage: 80,
    questions: [
      /* ── Part 1: Conceptual Foundations (4 questions) ── */
      {
        id: 'q-1-2-1',
        category: 'conceptual',
        prompt:
          'According to Marty Cagan, what are the four non-delegable deep knowledges that a Product Manager must bring to their product team?',
        options: [
          {
            id: 'a',
            label: 'Customer, Data, Business (and stakeholder constraints), and Market & Industry.',
            explanation:
              'Correct. In Inspired Ch. 10 (pp. 43–46), Cagan defines these exact four deep knowledges as the core contributions the rest of the team relies on the Product Manager to master within 2–3 months.',
          },
          {
            id: 'b',
            label: 'UI Wireframing, Agile Story Writing, Sprint Velocity Tracking, and QA Acceptance Testing.',
            explanation:
              'Incorrect. Cagan explicitly warns against reducing Product Managers to wireframers, backlog clerks, or manual QA testers.',
          },
          {
            id: 'c',
            label: 'Product Vision, Executive Escalation, Roadmap Scheduling, and Vendor Procurement.',
            explanation:
              'Incorrect. Escalating decisions to the CEO and administering schedules are two of the failed operating modes Cagan calls out on p. 41.',
          },
          {
            id: 'd',
            label: 'Software Architecture, Visual Brand Design, Paid Acquisition, and Enterprise Sales.',
            explanation:
              'Incorrect. Those are the specialized crafts of Engineers, Designers, Marketing, and Sales—partners you collaborate with rather than replace.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 43–46' },
        ],
      },
      {
        id: 'q-1-2-2',
        category: 'conceptual',
        prompt:
          'How does Rafayel Mkrtchyan differentiate "Market" from "Industry" when expanding Cagan’s four domains into five?',
        options: [
          {
            id: 'a',
            label: 'Market covers only B2C individual consumer segments, whereas Industry covers strictly B2B enterprise buyers and channel partners.',
            explanation:
              'Incorrect. Both B2C and B2B products operate inside a market (demand) and an industry (supply).',
          },
          {
            id: 'b',
            label: 'Market captures demand-side segments and unmet customer needs, whereas Industry tracks supply-side rivals and pricing dynamics.',
            explanation:
              'Correct. In Empower Part B (pp. 17–18), Mkrtchyan separates demand-side Market knowledge from supply-side Industry analysis so teams evaluate both unmet demand and competitive intensity.',
          },
          {
            id: 'c',
            label: 'Market strategy is owned solely by Product Marketing, while Industry shifts are monitored exclusively by executive leadership.',
            explanation:
              'Incorrect. Mkrtchyan states that great Product Managers must become consistent learners of both their market and their industry.',
          },
          {
            id: 'd',
            label: 'Market measures historical quarterly gross revenue, whereas Industry measures competitor engineering headcount and annual R&D payroll.',
            explanation:
              'Incorrect. Neither definition is limited to historical revenue or headcount.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 17–18' },
        ],
      },
      {
        id: 'q-1-2-3',
        category: 'conceptual',
        prompt:
          'Why do both Cagan and Mkrtchyan warn that the "CEO of the Product" metaphor can mislead new Product Managers?',
        options: [
          {
            id: 'a',
            label: 'Because Product Managers should avoid finance, legal rules, or pricing math and delegate business accountability to executives.',
            explanation:
              'Incorrect. Both authors insist Product Managers must deeply understand all aspects of the business—that is the part of the metaphor that holds true.',
          },
          {
            id: 'b',
            label: 'Because Product Managers coordinate Jira sprint schedules and delivery velocity while stakeholders own actual customer outcomes.',
            explanation:
              'Incorrect. Product Managers explicitly own business outcomes, not just delivery schedules.',
          },
          {
            id: 'c',
            label: 'Because unlike a CEO, a Product Manager leads without authority—earning influence through evidence, domain depth, and trust.',
            explanation:
              'Correct. Cagan (Ch. 10, p. 49) and Mkrtchyan (Part B, pp. 1–4) both stress that while the breadth of business accountability resembles a CEO, you have zero direct reporting authority over engineers or designers.',
          },
          {
            id: 'd',
            label: 'Because executives with an MBA degree possess the sole formal credential needed to resolve cross-functional strategy disputes.',
            explanation:
              'Incorrect. Cagan explicitly points out that none of the six iconic Product Managers he profiled holds an MBA.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 49' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4' },
        ],
      },
      {
        id: 'q-1-2-4',
        category: 'conceptual',
        prompt:
          'Which two specific academic classes does Cagan recommend for any Product Manager who has not yet studied them?',
        options: [
          {
            id: 'a',
            label: 'Certified Scrum Product Owner (CSPO) Training and Graphic Design Fundamentals for Figma.',
            explanation:
              'Incorrect. Cagan explicitly notes that a CSPO course covers only a tiny fraction of the job and that Product Managers should partner with trained designers rather than do the design themselves.',
          },
          {
            id: 'b',
            label: 'Waterfall Project Scheduling (PMP/Gantt Charts) and Commercial Contract Law Fundamentals.',
            explanation:
              'Incorrect. Neither PMP scheduling nor corporate law is on Cagan’s two-class list.',
          },
          {
            id: 'c',
            label: 'Macroeconomics Theory and Executive Public Speaking for Board Presentations.',
            explanation:
              'Incorrect. Communication matters, but Cagan specifies two concrete technical and business literacy courses.',
          },
          {
            id: 'd',
            label: 'Introduction to Computer Programming (a real language) and Business Accounting / Finance.',
            explanation:
              'Correct. In Inspired Ch. 10 (pp. 51–52), Cagan recommends these exact two classes so Product Managers speak both the language of computing (to appreciate enabling technology) and the language of business (LTV, ARPU, CAC, margins).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 51–52' },
        ],
      },

      /* ── Part 2: Applied Scenarios (3 questions) ── */
      {
        id: 'q-1-2-5',
        category: 'scenario',
        prompt:
          'Your B2B SaaS company just raised Series B and grew from 18 to 85 engineers across 8 product teams. Product Managers complain they spend 65% of their week chasing cross-team dependencies and marketing sign-offs, leaving almost no time for discovery. What structural change does Cagan recommend?',
        contextBox: {
          label: 'Growth-Stage Bottleneck',
          content:
            '85 engineers · 8 product teams · Product Managers spending 65% of time on cross-team coordination and chasing approvals.',
        },
        options: [
          {
            id: 'a',
            label: 'Bring in Delivery Managers to clear cross-team blockers so Product Managers refocus on discovery and value.',
            explanation:
              'Correct. In Inspired Ch. 19 (pp. 91–92), Cagan notes that once an organization reaches roughly 5–10+ product teams, Delivery Managers become essential to clear cross-team and non-product roadblocks so Product Managers do not drown in project management.',
          },
          {
            id: 'b',
            label: 'Split each Product Manager role into a Discovery specialist and an inward-facing Delivery Product Owner.',
            explanation:
              'Incorrect. Both Cagan and Mkrtchyan warn that splitting Product Manager and Product Owner destroys innovation and creates handoff bureaucracy.',
          },
          {
            id: 'c',
            label: 'Have the CEO personally review and stack-rank every squad’s sprint backlog each Monday morning.',
            explanation:
              'Incorrect. Escalating every decision to the CEO fails to scale—especially past 25 engineers in Growth-Stage.',
          },
          {
            id: 'd',
            label: 'Pause customer discovery for two quarters until cross-team technical dependencies and release bottlenecks are cleared.',
            explanation:
              'Incorrect. Pausing discovery turns the 8 squads into a feature factory shipping unvalidated outputs.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 4, pp. 11–12; Ch. 19, pp. 91–92' },
        ],
      },
      {
        id: 'q-1-2-6',
        category: 'scenario',
        prompt:
          'A Product Manager at a consumer app has a strong hunch for a new onboarding flow. To speed up the sprint, they sketch detailed high-fidelity wireframes over the weekend and hand them to the Product Designer on Monday morning to "clean up the colors and fonts." What is the primary flaw here?',
        options: [
          {
            id: 'a',
            label: 'Failing to collect formal visual branding sign-off from the Product Marketing Manager before engineering sprint planning.',
            explanation:
              'Incorrect. Product Marketing is a key partner for GTM, but the core breakdown here is turning the Product Designer into a visual-styling agency.',
          },
          {
            id: 'b',
            label: 'Treating the Product Designer as a visual decorator rather than a day-one discovery partner co-owning holistic UX.',
            explanation:
              'Correct. In Inspired Ch. 11 (pp. 56–58), Cagan specifically calls out Product-Manager-created wireframes handed to a visual designer as one of the three serious design failures—and urges Product Managers to fight the temptation to supply their own design ideas.',
          },
          {
            id: 'c',
            label: 'Generating static wireframes in Miro instead of letting front-end developers invent onboarding UI during sprints.',
            explanation:
              'Incorrect. Cagan also warns against making engineers invent the UX from vague stories; trained Product Designers own holistic UX and prototyping.',
          },
          {
            id: 'd',
            label: 'Nothing is wrong—owning detailed interaction wireframes early saves design time and accelerates delivery velocity.',
            explanation:
              'Incorrect. Both Cagan (Ch. 11) and Mkrtchyan (Part B, pp. 30–31) explicitly state that high-fidelity wireframing means you are doing the designer’s job and neglecting your own.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, pp. 56–58' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 30–31' },
        ],
      },
      {
        id: 'q-1-2-7',
        category: 'scenario',
        prompt:
          'A Senior Product Manager is evaluating a promotion. They love staying hands-on in deep domain discovery and mentoring two junior Product Managers, but they have zero interest in HR performance reviews, hiring pipelines, or multi-team people management. Which track from Mkrtchyan’s ladder fits best?',
        options: [
          {
            id: 'a',
            label: 'Director of Product Management, owning hiring pipelines, formal reviews, and multi-team leadership.',
            explanation:
              'Incorrect. Director of Product focuses heavily on people management, hiring, and product-line strategy.',
          },
          {
            id: 'b',
            label: 'Delivery Manager, focusing on cross-team dependencies, sprint capacity, and clearing workflow blockers.',
            explanation:
              'Incorrect. Delivery Management is a separate cross-team coordination discipline, not the Senior IC product track.',
          },
          {
            id: 'c',
            label: 'Group Product Manager, the hands-on domain guru who mentors juniors without people-management HR duties.',
            explanation:
              'Correct. In Empower Part B (pp. 34–35), Mkrtchyan describes the dual track above Senior: Group Product Manager (hands-on domain guru + mentor) versus Director of Product (people management + product-line strategy).',
          },
          {
            id: 'd',
            label: 'Associate Product Manager, rotating across adjacent domains to build broad general product craft.',
            explanation:
              'Incorrect. Associate Product Manager is the entry-level rotational role (1–2 years of experience).',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 34–35' },
        ],
      },

      /* ── Part 3: Anti-Pattern Diagnosis (2 questions) ── */
      {
        id: 'q-1-2-8',
        category: 'anti-pattern',
        prompt:
          'Read the internal Slack message below from an enterprise VP of Engineering. Which two role anti-patterns from Inspired Ch. 10 and Ch. 14 are embedded in this message?',
        contextBox: {
          label: 'Internal Slack Message — VP of Engineering',
          content:
            '"Now that we moved to Agile, we don’t need project managers anymore—let’s retitle two of them as Product Managers on Monday. Also, since we don’t have QA engineers yet, have the new Product Managers run full regression testing before each release."',
        },
        options: [
          {
            id: 'a',
            label: 'Over-investing in test automation suites and granting product engineers excessive autonomy during customer discovery interviews.',
            explanation:
              'Incorrect. The message does the exact opposite—it lacks automated testing and treats Product Management as an administrative/QA dumping ground.',
          },
          {
            id: 'b',
            label: 'Confusing customer markets with internal org silos while hiring a co-founder as the sole Product Manager.',
            explanation:
              'Incorrect. Neither Market-vs-Industry nor early-stage co-founder roles are the issue in this enterprise memo.',
          },
          {
            id: 'c',
            label: 'Over-allocating squad capacity to speculative Blue Ocean discovery while neglecting flagship enterprise renewal retention.',
            explanation:
              'Incorrect. This memo is about mis-staffing the Product Manager role and dumping QA onto it.',
          },
          {
            id: 'd',
            label: 'Blindly retitling Project Managers during an Agile shift while forcing them to run manual QA regression.',
            explanation:
              'Correct. Cagan calls out both traps directly: relabeling project managers/business analysts as Product Managers during an Agile shift (Ch. 10, p. 42) and expecting Product Managers to do quality testing when engineers and test automation are missing (Ch. 14, p. 69).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 42; Ch. 14, p. 69' },
        ],
      },
      {
        id: 'q-1-2-9',
        category: 'anti-pattern',
        prompt:
          'Read this quarterly review note from a publicly traded enterprise executive. What enterprise failure mode from Inspired Ch. 5 does it exemplify?',
        contextBox: {
          label: 'Executive Quarterly Review Note',
          content:
            '"Core product teams should stick strictly to optimizing our flagship platform so we don’t risk existing revenue. To show investors we still innovate, we’ll spin up a separate 6-person Innovation Lab across town with zero access to core customer channels."',
        },
        options: [
          {
            id: 'a',
            label: 'The enterprise slow death spiral: restricting core squads to value capture while isolating innovation inside a disconnected lab.',
            explanation:
              'Correct. In Inspired Ch. 5 (pp. 13–14), Cagan explains that enterprises sink when stakeholders block core teams from creating new value and instead bolt on separate "innovation centers" that rarely deliver consistent innovation.',
          },
          {
            id: 'b',
            label: 'The early startup cash-clock crunch caused by burning engineering runway months before finding Product/Market Fit.',
            explanation:
              'Incorrect. This is a publicly traded enterprise protecting an established flagship product, not a pre-PMF startup.',
          },
          {
            id: 'c',
            label: 'A textbook dual-track discovery cadence separating generative opportunity mapping cleanly from evaluative usability testing.',
            explanation:
              'Incorrect. Dual-track discovery happens inside empowered core product teams, not in an isolated lab cut off from customers.',
          },
          {
            id: 'd',
            label: 'Giving Product Marketing Leads full executive ownership over enterprise launch positioning, battlecards, and sales enablement.',
            explanation:
              'Incorrect. Product Marketing owning sales enablement is healthy; isolating innovation from core teams is the failure mode.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 5, pp. 13–14' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 23–25' },
        ],
      },
    ],
  },
};
