import type { LessonContent } from '../../types/course';
import { PILLAR_1_PRACTICAL_EXAMPLES } from './pillar1PracticalExamples';

export const TOPIC_1_2: LessonContent = {
  topicId: '1.2',
  tagline:
    'Master the four non-delegable domains, hold clear boundaries with Design, Engineering, Marketing, and Delivery, and scale your decision scope from Startup to Enterprise.',
  readingTimeMinutes: 20,
  hook: {
    heading: 'Why Companies Mis-Hire and Misuse Product Managers',
    problem:
      'Executives often wonder why a company needs a Product Manager when the role neither designs screens nor writes production code. Because a product bet can take eight months to show up in revenue, weak organizations turn the role into a backlog clerk, a meeting referee, or a mini-CEO who orders teammates around. Both Marty Cagan and Rafayel Mkrtchyan show that the job works only when the Product Manager earns trust through deep, non-delegable expertise and maintains clear boundaries with every teammate.',
    outcomes: [
      'Audit your depth across the four core domains (Customer, Data, Business, and Market & Industry) and identify which responsibilities can never be delegated.',
      'Hold clear collaboration boundaries with Product Designers, Engineers, Product Marketing, and Delivery Managers while rejecting the Backlog Clerk, Split Product Owner, and Idea Generator traps.',
      'Adapt how you work as a company scales from Startup to Growth-Stage to Enterprise, and distinguish decision scope across the career ladder from Associate Product Manager to Director and VP.',
    ],
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–43' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4, 9–11' },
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
      lead:
        'In Lesson 1.1, we saw why empowered teams stay flat and why the Product Manager is nobody’s boss. Without formal authority, you earn influence with skeptical engineers, designers, and executives by bringing four bodies of evidence nobody else on the team has time to assemble.',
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
          heading: 'Three Ways People Attempt the Job, and Why Only One Works',
          body:
            'Marty Cagan opens his chapter on the Product Manager with a blunt observation: there are three ways people attempt this job, and two of them fail.\n\nBecause an engineer deploys code daily while a product decision can take eight months to move company revenue, Mkrtchyan notes that a Product Manager’s value is lagged. That delay makes it easy to slip into administrative habits instead of earning credibility through evidence:',
          bullets: [
            'Mode 1 (Backlog Administrator): escalate every hard trade-off to the CEO and turn their answers into Jira tickets, which is often all a two-day Scrum Product Owner certificate covers.',
            'Mode 2 (Roadmap Administrator): pull every stakeholder into a conference room and compromise by committee, satisfying office politics while shipping incoherent features.',
            'Mode 3 (Empowered Product Manager): evaluate opportunities directly, assemble customer and business proof, and decide what is genuinely worth building.',
          ],
          takeaway:
            'The Product Manager resembles a CEO in breadth of business accountability, with one vital difference: you are not the boss of anyone.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–43, 49' },
            { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4, 9–11' },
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
          heading: 'What the Team Counts on You to Bring to the Table',
          body:
            'Cagan defines four core domains every strong Product Manager must master within their first two to three months. Specialists can accelerate your work, yet firsthand command of these four domains can never be outsourced:',
          bullets: [
            'Deep knowledge of the customer: qualitative grasp of pains, mental models, and buying decisions, paired with undisputed mastery of your own product.',
            'Deep knowledge of the data: spending roughly 30 minutes each morning inside usage analytics, sales dashboards, and A/B tests rather than waiting for analyst decks.',
            'Deep knowledge of your business: knowing Finance, Sales, Marketing, Legal, and Operations well enough that every stakeholder trusts you to respect their hard constraints.',
            'Deep knowledge of your market and industry: Mkrtchyan splits Market (demand-side segments and willingness to pay) from Industry (supply-side rivals, Red vs. Blue Oceans, and enabling tech shifts like AI). Because sticky products resist switching, matching rival features is rarely enough; build substantially better solutions for tomorrow’s market.',
          ],
          takeaway:
            'Actionable metrics (active usage, retention, customer lifetime value) beat vanity metrics (page likes), and today’s actionable metric can turn into tomorrow’s vanity metric as the business matures.',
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
              title: 'Why Business and Legal Constraints Are Mandatory',
              organization: 'YouTube (Federal Trade Commission (FTC) & New York Attorney General, 2019)',
              context:
                'Product teams often focus narrowly on user engagement and growth while treating legal and regulatory constraints as someone else’s concern.',
              mechanism:
                'Mkrtchyan cites the 2019 enforcement action against YouTube for collecting personal data from children without verifiable parental consent under the Children’s Online Privacy Protection Act (COPPA).',
              outcome:
                'Regulators issued a $170 million fine, proving Cagan’s rule that a product users love still fails if it violates legal, privacy, or business constraints.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'p. 16' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 44–45' },
              ],
            },
            {
              title: 'What Six Standout Product Leaders Share (Zero MBAs Required)',
              organization: 'Cagan’s Six Profiles (Google, Adobe, BBC, Microsoft, Netflix, Apple)',
              context:
                'Hiring committees routinely assume you need a Master of Business Administration (MBA) to own business outcomes and lead product strategy.',
              mechanism:
                'Cagan profiled six leaders behind iconic products: Jane Manning (Google), Lea Hickman (leading Adobe’s move from boxed Creative Suite to Creative Cloud), Alex Pressland (BBC), Martina Lauchengco (Microsoft), Kate Arnold (Netflix), and Camille Hearst (Apple). Not one holds an MBA, and every leader credited their cross-functional squad rather than solo heroics.',
              outcome:
                'Instead of an MBA, Cagan recommends two focused courses for anyone missing them: Introduction to Computer Programming (a real language, not HTML) and Business Accounting and Finance. Those classes give you fluency in engineering trade-offs plus Customer Lifetime Value (LTV), Average Revenue Per User (ARPU), Customer Acquisition Cost (CAC), and contribution margins.',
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
              name: 'Delegating Customer and Data Understanding to Specialists',
              symptom:
                'A Product Manager asks a User Researcher to run interviews and email a summary deck, or asks a Data Analyst to pull numbers without ever inspecting the raw dashboards or sitting in user sessions.',
              spotIt:
                'You wait for secondhand reports before making calls, or you cannot explain yesterday’s funnel drop-off without pinging an analyst.',
              fixIt:
                'Witness user sessions firsthand alongside your designer, and reserve 30 minutes every morning inside your own analytics tools.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 44; Ch. 14, pp. 68–69' },
              ],
            },
            {
              name: 'Optimizing Vanity Metrics Instead of Actionable Metrics',
              symptom:
                'The team celebrates rising social followers, raw page views, or cumulative downloads while active usage and retention flatten out.',
              spotIt:
                'Your dashboard curves always climb "up and to the right" even when revenue, retention, or customer lifetime value stalls.',
              fixIt:
                'Track actionable acquisition, engagement, retention, and unit-economics metrics, and re-audit them yearly so yesterday’s metric does not mask today’s real driver.',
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
          'A new Product Manager asks the team’s Data Analyst to own all product analytics and send a weekly summary so the Product Manager can focus purely on roadmap meetings. What does Cagan say about this?',
        options: [
          {
            id: 'a',
            label: 'It divides labor well: analysts should own quantitative tracking while Product Managers focus on qualitative user interviews.',
          },
          {
            id: 'b',
            label: 'It violates a core duty: analysts help collect and model data, yet understanding customer behavior cannot be delegated.',
          },
          {
            id: 'c',
            label: 'It works effectively once the Product Manager completes an introductory business accounting course and reviews quarterly ROI.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan warns in Ch. 10 (p. 44) and Ch. 14 (pp. 68–69) that while a Data Analyst is a valuable partner for instrumentation and complex queries, firsthand understanding of customer data cannot be delegated. Strong Product Managers spend roughly 30 minutes daily inside analytics tools themselves.',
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
      lead:
        'Bringing deep customer, data, business, and market knowledge earns you a seat at the table. Next comes operating effectively beside four specialized partners without slipping into backlog admin, amateur design, or full-time project coordination.',
      blocks: [
        {
          type: 'concept',
          label: 'Partnerships that make discovery work',
          heading: 'How to Partner With Design, Engineering, Marketing, and Delivery',
          body:
            'Cagan dedicates four chapters to the specialists who sit beside the Product Manager. High-performing squads move fast because every role owns its full craft rather than acting as an internal ticket agency:',
          bullets: [
            'Product Designer: sits beside you from Day 1 as a full discovery partner owning holistic User Experience (UX) across digital and offline touchpoints, rapid prototyping, weekly user testing, and interaction plus visual design.',
            'Engineers & Tech Lead: your single most vital partnership. Never bluff, never dictate technical implementation to the people paged at 3 AM, and involve your Tech Lead daily in discovery so engineers work as missionaries.',
            'Product Marketing Manager (PMM): usually shared across squads, representing the market to the team and owning positioning, buyer messaging, sales enablement, and the Go-To-Market (GTM) launch plan.',
            'Delivery Manager: essential once an organization scales past 5 to 10 product teams to clear cross-team dependencies and keep Product Managers from drowning in schedule tracking.',
          ],
          takeaway:
            'Strong Product Managers spend only 20% to 25% of their week on delivery execution; the other 75% to 80% goes to discovering what is worth building alongside Design and Engineering.',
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
          heading: 'Rejecting the Split Product Owner and Solo Idea Generator Myths',
          body:
            'Mkrtchyan catalogs seven roles that organizations constantly confuse with Product Management: Idea Generator, Backlog Manager, Product Owner, Project Manager, Engineering Manager, Product Marketing Manager, and Product Designer.\n\nThree misunderstandings cause the heaviest damage on product teams:',
          bullets: [
            'The solo "mini Steve Jobs" myth: breakthrough ideas often originate from engineers and designers. Your job is to frame problems and test opportunities with evidence, not invent every feature alone.',
            'Splitting Product Manager from Product Owner: backlog administration is at most 10% of the job (Empower Part B, p. 27). Separating a "Discovery Manager" from a "Delivery Owner" creates handoff bureaucracy and breaks innovation.',
            'Project management and manual Quality Assurance (QA) creep: projects end when outputs ship, whereas products chase ongoing outcomes. Light pre-launch sanity checks are fine, yet acting as the team’s manual QA tester signals missing test automation.',
          ],
          takeaway:
            'Product Owner duties are a small subset (10% or less) of Product Management. Splitting the two roles into two people reliably slows learning and kills ownership.',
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
                'Companies that invest heavily in engineering talent still routinely under-invest in trained product designers or isolate them in an internal studio.',
              mechanism:
                'Cagan documents three recurring failures. First, an untrained Product Manager draws wireframes and engineers stitch together visuals. Second, vague tickets force engineers to invent the UX. Third, the Product Manager builds interaction layouts and asks a graphic designer to "make it pretty."',
              outcome:
                'All three patterns break holistic user experience. Even in business-to-business (B2B) software, where buyers once tolerated clunky tools, design-first challengers now displace legacy incumbents.',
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
                'To "save time," the Product Manager draws exact screen layouts before consulting the designer, or writes step-by-step technical instructions for engineers.',
              spotIt:
                'Designers merely tweak colors on your layouts, and engineers wait passively for fully specified tickets instead of proposing simpler architectures.',
              fixIt:
                'Share customer pain, data, and business constraints on Day 1. Resist supplying your own User Interface (UI) layouts, and give engineers wide latitude on technical design.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, p. 58; Ch. 12, pp. 60–61' },
              ],
            },
            {
              name: 'Treating Discovery Failures Like Post-Release Failures',
              symptom:
                'Teams hesitate to kill weak prototypes during discovery and instead polish and ship unvalidated features to "avoid wasting work."',
              spotIt:
                'Nearly every idea entering discovery ships to production, and failures surface only after Marketing, Sales, and Support have launched.',
              fixIt:
                'Separate cheap prototype failures ("validated learning" with two or three teammates) from expensive post-release failures that burn company-wide launch budgets.',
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
            label: 'It is a harmful split: backlog administration is at most 10% of the job, so dividing them breeds handoff bureaucracy.',
          },
          {
            id: 'b',
            label: 'It scales effectively past 25 engineers so Product Managers focus solely on annual strategy and board reporting.',
          },
          {
            id: 'c',
            label: 'It works reliably whenever the Product Owner reports to Engineering Management and runs daily sprint standups.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Both Cagan (Inspired Ch. 10, p. 50) and Mkrtchyan (Empower Part B, pp. 26–27) reject splitting Product Manager and Product Owner. Firsthand customer, data, business, and market depth is precisely what makes day-to-day backlog trade-offs sound.',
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
      lead:
        'Strong team partnerships look very different across company sizes. A 12-person startup fights for survival before cash runs out, whereas a 1,000-person enterprise fights internal gravity. Moving up the career ladder means expanding the scope and ambiguity of the questions you decide.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Strong tech-product companies know they need to ensure consistent product innovation. This means constantly creating new value for their customers and for their business. Not just tweaking and optimizing existing products (referred to as value capture) but, rather, developing each product to reach its full potential.',
          attribution: 'Marty Cagan, Inspired (Enterprise Companies)',
          citation: {
            bookId: 'inspired',
            bookShortTitle: 'Inspired',
            location: 'Ch. 5, p. 13',
          },
        },
        {
          type: 'concept',
          label: 'Context shapes the job',
          heading: 'Startup, Growth-Stage, and Enterprise Battles',
          body:
            'Both Cagan and Mkrtchyan divide technology companies into three distinct operating stages. Habits that win at one stage often stall a company at the next:',
          bullets: [
            'Early-Stage Startup (pre-seed to Series A, under 25 engineers, 1–5 teams): a co-founder, often the CEO, usually owns the product role. Nothing matters more than achieving Product/Market Fit (PMF) before runway ends.',
            'Growth-Stage Company (Series B+, 25 to several hundred engineers): Product/Market Fit is proven, yet scaling stress erupts. Teams lose shared context, old sales playbooks misfire on new products, tech debt builds, and leadership must hire a VP of Product while balancing bold bets with steadier medium bets.',
            'Enterprise Company: the quiet threat is a slow death spiral where stakeholders protect legacy revenue ("value capture"), creating design by committee and disconnected "innovation centers." Enduring enterprises keep core teams inventing new customer value.',
          ],
          takeaway:
            'Founder intuition and ad-hoc speed can carry a startup to Product/Market Fit, yet both break down at Growth-Stage and Enterprise scale unless product leadership evolves.',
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
          heading: 'The Career Ladder and the Dual Leadership Fork',
          body:
            'Mkrtchyan defines career progression not by tenure alone, but by how far upstream your decisions reach.\n\nPast Senior Product Manager, the path forks deliberately between hands-on product craft and organizational leadership:',
          bullets: [
            'Associate Product Manager (1–2 years, often rotational): solves well-scoped feature questions under senior mentorship.',
            'Product Manager (3+ years): owns an entire product area end to end and masters its domain within three months.',
            'Senior Product Manager: brings cross-domain consumer (B2C) and enterprise (B2B) judgment to decide whether entire strategic initiatives should exist at all.',
            'Group Product Manager (Individual Contributor (IC) track): stays hands-on with a core squad as a domain expert while mentoring other Product Managers across the product line.',
            'Director of Product (Management track): shifts into hiring, people leadership, and multi-team strategy, with both tracks feeding into VP of Product and Chief Product Officer (CPO) roles.',
          ],
          takeaway:
            'Cagan’s core trait triad of Smart (intellectually curious), Creative (thinking past standard features), and Persistent (pushing through resistance with evidence) applies at every rung, paired with Mkrtchyan’s emphasis on humility and flexibility.',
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
              title: 'One Initiative, Three Levels of Ownership',
              organization: 'Mkrtchyan’s Referral Program Progression',
              context:
                'Growing teams often struggle to draw a concrete line between Associate, mid-level, and Senior Product Manager responsibilities.',
              mechanism:
                'Using a single customer referral initiative, Mkrtchyan shows the exact question each level owns. The Associate evaluates whether to add Twitter as a sharing option. The Product Manager scopes the Twitter API integration and squad priority. The Senior Product Manager decides whether the company should build a referral program at all versus higher-leverage growth bets.',
              outcome:
                'Seniority tracks ambiguity handled and strategic leverage, not how many Jira tickets you write.',
              citations: [
                { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 31–34' },
              ],
            },
            {
              title: 'Why Sustaining Cash Cows Cannot Save a Conservative Enterprise',
              organization: 'Cagan (Ch. 5) & Mkrtchyan (Part B) on Enterprise Incumbents',
              context:
                'Publicly traded incumbents rarely fail overnight. Strong existing brands and loyal revenue streams can hide declining innovation for years.',
              mechanism:
                'Drawing on Clayton Christensen’s distinction between sustaining and disruptive innovation, Mkrtchyan and Cagan trace what happens when internal stakeholders block risky bets to protect core revenue. Core squads get trapped doing incremental tweaks while executives bolt on isolated "innovation centers" that lack access to real customers and distribution.',
              outcome:
                'Consistent innovation cannot be quarantined in a side lab. Enduring leaders like Amazon, Adobe, Apple, and Netflix keep empowering core product teams to solve brand-new customer problems.',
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
                'A pre-seed founder tries to delegate product vision and customer discovery to a hired Product Manager or consultant before achieving Product/Market Fit.',
              spotIt:
                'The founder stops joining customer calls while the newly hired Product Manager tries to guess what the founder wants built.',
              fixIt:
                'Keep product leadership with a co-founder (typically the CEO or future CPO) through initial Product/Market Fit, then hire dedicated Product Managers once scaling past 1 to 3 teams.',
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
            label: 'Should we add Twitter as a sharing option inside our existing customer referral modal next sprint?',
          },
          {
            id: 'b',
            label: 'How should our engineering squad scope and sequence the Twitter API integration this quarter?',
          },
          {
            id: 'c',
            label: 'Should our company build a referral program at all, or fund a higher-leverage growth bet instead?',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Mkrtchyan (Empower Part B, pp. 31–34) uses this exact progression to distinguish career levels. The Associate evaluates adding Twitter as a share option, the Product Manager owns API scoping and squad priority, and the Senior Product Manager decides whether to invest in referrals at all.',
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
      'Marty Cagan and Rafayel Mkrtchyan agree on the core craft of Product Management, while each sharpens a different lens you will use on the job.',
    perspectives: [
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 3–5, 10–14, 19',
        coreStance:
          'Defines the Product Manager as a high-trust business owner accountable for value and viability through four non-delegable domains and tight collaboration with Design, Engineering, Marketing, and Delivery.',
        bestAppliedWhen:
          'Fixing "internal agency" design setups, rejecting a Product Manager / Product Owner split, or deciding when to introduce Delivery Managers (5 to 10+ teams).',
        blindSpotOrLimit:
          'Combines Market and Industry into one bucket and spends less time mapping step-by-step career ladder titles from Associate to Director.',
      },
      {
        bookShortTitle: 'Empower Part B',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 1–40',
        coreStance:
          'Splits Market (demand) from Industry (supply: Red vs. Blue Oceans), catalogs seven explicit "What the Role Is NOT" anti-roles, and maps decision scope across the full Associate-to-CPO ladder.',
        bestAppliedWhen:
          'Onboarding into a new domain, clarifying the Group Product Manager vs. Director fork, or defending discovery time (75% to 80%) against delivery creep.',
        blindSpotOrLimit:
          'Covers supporting roles (User Research, Data Analysts, Test Automation, Delivery Managers) more briefly than Cagan’s dedicated partner chapters.',
      },
    ],
    decisionRule:
      'Use Cagan’s four domains and partner chapters to shape how your squad collaborates day to day. Use Mkrtchyan’s Market-vs-Industry split, seven anti-roles, and referral-program ladder to audit blind spots and plan career progression.',
  },

  actionChecklist: {
    intro:
      'Run these five checks over your current week to verify you are operating as an empowered Product Manager rather than drifting into an anti-role.',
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
          'Stop handing wireframes to your Product Designer. Invite them into customer interviews and problem framing from Day 1.',
        verification:
          'Your designer explores multiple solution directions early instead of styling a pre-decided layout.',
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
          'Audit last week’s calendar to measure what share went to backlog grooming, status tracking, and delivery versus customer discovery.',
        verification:
          'Backlog administration stays at or below 10% and total delivery coordination stays near 20% to 25% of your week.',
        citation: {
          bookId: 'empower-b',
          bookShortTitle: 'Empower Part B',
          location: 'pp. 27, 38',
        },
      },
      {
        id: 'act-1-2-5',
        phase: 'Skill Foundation',
        action:
          'Close your weakest literacy gap: take an introductory programming course (not HTML) if you lack technical fluency, or learn LTV, CAC, ARPU, and margins with Finance.',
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
              'Correct. In Inspired Ch. 10 (pp. 43–46), Cagan defines these exact four deep knowledges as the core contributions the rest of the team relies on the Product Manager to master within two to three months.',
          },
          {
            id: 'b',
            label: 'UI Wireframing, Agile Story Writing, Sprint Velocity Tracking, and QA Testing.',
            explanation:
              'Incorrect. Cagan warns against reducing Product Managers to wireframers, backlog administrators, or manual QA testers because those belong to specialist crafts or anti-roles.',
          },
          {
            id: 'c',
            label: 'Executive Escalation, Committee Consensus, Schedule Tracking, and Procurement.',
            explanation:
              'Incorrect. Escalating decisions to the CEO and moderating design-by-committee debates are the two failed operating modes Cagan calls out on p. 41.',
          },
          {
            id: 'd',
            label: 'Software Architecture, Visual Brand Design, Paid Acquisition, and Direct Sales.',
            explanation:
              'Incorrect. Those are the specialized crafts of Engineers, Designers, Marketing, and Sales. You collaborate deeply with those partners instead of trying to replace their expertise.',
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
            label: 'Market covers only consumer B2C segments, whereas Industry covers enterprise B2B buyers and channel partners.',
            explanation:
              'Incorrect. Both B2C and B2B products operate simultaneously inside a market (customer demand) and an industry (competing supply).',
          },
          {
            id: 'b',
            label: 'Market captures demand-side segments and unmet pain, whereas Industry tracks supply-side rivals and pricing.',
            explanation:
              'Correct. In Empower Part B (pp. 17–18), Mkrtchyan separates demand-side Market knowledge from supply-side Industry analysis so teams evaluate both unmet customer demand and competitive intensity.',
          },
          {
            id: 'c',
            label: 'Market sizing is owned solely by Product Marketing, while Industry shifts are monitored solely by executives.',
            explanation:
              'Incorrect. Mkrtchyan stresses that strong Product Managers must become continuous learners of both their market and their industry rather than handing either off.',
          },
          {
            id: 'd',
            label: 'Market measures historical quarterly gross revenue, whereas Industry measures competitor engineering payroll.',
            explanation:
              'Incorrect. Market knowledge focuses on target segments, willingness to pay, and unmet demand, while Industry analyzes competitors, Red vs. Blue Oceans, and enabling tech trends.',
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
            label: 'Because Product Managers should avoid finance, legal rules, or pricing math and leave business risks to executives.',
            explanation:
              'Incorrect. Both authors insist Product Managers must master business, finance, and legal constraints. That breadth of responsibility is the part of the CEO comparison that actually holds true.',
          },
          {
            id: 'b',
            label: 'Because Product Managers coordinate Jira sprint schedules and delivery speed while stakeholders own user outcomes.',
            explanation:
              'Incorrect. Product Managers explicitly own customer value and business outcomes rather than acting as schedule coordinators for stakeholder wish lists.',
          },
          {
            id: 'c',
            label: 'Because unlike a CEO, a Product Manager leads without authority, earning influence via evidence, depth, and trust.',
            explanation:
              'Correct. Cagan (Ch. 10, p. 49) and Mkrtchyan (Part B, pp. 1–4) both stress that while business accountability resembles a CEO, you have zero direct reporting authority over engineers or designers.',
          },
          {
            id: 'd',
            label: 'Because executives holding an MBA degree possess the formal training needed to settle cross-functional strategy calls.',
            explanation:
              'Incorrect. Cagan points out that none of the six iconic Product Managers he profiled holds an MBA, proving formal credentials do not substitute for evidence and domain mastery.',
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
        category: 'scenario',
        prompt:
          'A newly promoted Product Manager came from customer support and wants to close technical and financial literacy gaps fast without pausing their career. Which two focused classes does Marty Cagan specifically recommend?',
        options: [
          {
            id: 'a',
            label: 'Certified Scrum Product Owner (CSPO) Training and User Interface (UI) Prototyping in Figma.',
            explanation:
              'Incorrect. Cagan notes that a CSPO course covers only a tiny fraction of the job and that Product Managers should partner with trained designers rather than doing interface prototyping themselves.',
          },
          {
            id: 'b',
            label: 'Introduction to Computer Programming (a real language) and Business Accounting / Finance.',
            explanation:
              'Correct. In Inspired Ch. 10 (pp. 51–52), Cagan recommends these exact two classes so Product Managers speak both the language of computing and the language of business (LTV, ARPU, CAC, margins).',
          },
          {
            id: 'c',
            label: 'A two-year Executive MBA in Strategy paired with Agile Project Scheduling certification.',
            explanation:
              'Incorrect. None of Cagan’s six profiled product leaders holds an MBA, and Product Managers own customer outcomes rather than running project schedule charts.',
          },
          {
            id: 'd',
            label: 'Database Administration Engineering and Enterprise Sales Contract Negotiation.',
            explanation:
              'Incorrect. Product Managers partner with engineers and sales specialists on deep implementation and contract terms; Cagan focuses on core programming literacy and unit-economics accounting.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 51–52' },
        ],
      },

      /* ── Part 2: Applied Scenarios (3 questions) ── */
      {
        id: 'q-1-2-5',
        category: 'scenario',
        prompt:
          'Your B2B SaaS company just raised Series B and grew from 18 to 85 engineers across 8 product teams. Product Managers spend 65% of their week chasing cross-team dependencies and sign-offs, leaving almost no time for discovery. What structural change does Cagan recommend?',
        contextBox: {
          label: 'Growth-Stage Bottleneck',
          content:
            '85 engineers · 8 product teams · Product Managers spending 65% of time on cross-team coordination and chasing approvals.',
        },
        options: [
          {
            id: 'a',
            label: 'Add Delivery Managers to clear cross-team blockers so Product Managers refocus on discovery and value.',
            explanation:
              'Correct. In Inspired Ch. 19 (pp. 91–92), Cagan notes that once an organization reaches roughly 5 to 10+ product teams, Delivery Managers become vital to clear cross-team roadblocks so Product Managers stay focused on discovery.',
          },
          {
            id: 'b',
            label: 'Split each Product Manager role into a Discovery strategist and an inward-facing Delivery Product Owner.',
            explanation:
              'Incorrect. Both Cagan and Mkrtchyan warn that splitting Product Manager and Product Owner breaks customer context, breeds handoff bureaucracy, and slows innovation.',
          },
          {
            id: 'c',
            label: 'Have the CEO personally review and stack-rank every squad’s sprint backlog each Monday morning.',
            explanation:
              'Incorrect. Escalating sprint decisions to the CEO stops scaling well before 85 engineers and pushes Product Managers back into backlog administration.',
          },
          {
            id: 'd',
            label: 'Pause customer discovery for two quarters until cross-team release dependencies are resolved.',
            explanation:
              'Incorrect. Pausing discovery turns all 8 squads into a feature factory shipping unvalidated outputs while customers churn.',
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
          'A Product Manager at a consumer app has a strong hunch for a new onboarding flow. To save time, they sketch detailed wireframes over the weekend and hand them to the Product Designer on Monday morning to "polish the colors and fonts." What is the primary flaw here?',
        options: [
          {
            id: 'a',
            label: 'Skipping formal brand-messaging review with Product Marketing before scheduling engineering sprint work.',
            explanation:
              'Incorrect. Product Marketing is a vital Go-To-Market partner, yet the immediate failure here is reducing the Product Designer to a visual-styling agency.',
          },
          {
            id: 'b',
            label: 'Drawing static screens early instead of letting front-end engineers invent the onboarding UX in code.',
            explanation:
              'Incorrect. Cagan equally warns against making engineers invent UX from vague tickets. Trained Product Designers should co-discover and prototype the holistic experience from Day 1.',
          },
          {
            id: 'c',
            label: 'Spending personal weekend hours on discovery work when interaction sketches belong inside sprint planning.',
            explanation:
              'Incorrect. The flaw is not the calendar timing; both Cagan (Ch. 11) and Mkrtchyan (Part B, pp. 30–31) warn that authoring high-fidelity wireframes means doing the designer’s craft and starving real discovery.',
          },
          {
            id: 'd',
            label: 'Treating the Product Designer as a visual decorator instead of a Day-1 discovery partner owning UX.',
            explanation:
              'Correct. In Inspired Ch. 11 (pp. 56–58), Cagan calls out Product-Manager-drawn wireframes handed to a designer for visual polish as one of three major design failures, urging Product Managers not to supply pre-baked layouts.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, pp. 56–58' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 30–31' },
        ],
      },
      {
        id: 'q-1-2-7',
        category: 'scenario',
        prompt:
          'A Senior Product Manager is weighing their next step. They love hands-on domain discovery and mentoring junior peers, yet have zero desire to run HR reviews, hiring pipelines, or multi-team management. Which track from Mkrtchyan’s ladder fits best?',
        options: [
          {
            id: 'a',
            label: 'Director of Product Management, owning hiring pipelines, formal reviews, and multi-team leadership.',
            explanation:
              'Incorrect. Director of Product is the management branch focused heavily on hiring, performance management, and multi-squad organizational structure.',
          },
          {
            id: 'b',
            label: 'Delivery Manager, focusing on cross-team dependencies, sprint capacity, and clearing blockers.',
            explanation:
              'Incorrect. Delivery Management is a separate cross-team coordination craft rather than the senior individual-contributor product leadership track.',
          },
          {
            id: 'c',
            label: 'Group Product Manager, the hands-on domain expert who mentors peers without HR people management.',
            explanation:
              'Correct. In Empower Part B (pp. 34–35), Mkrtchyan defines the dual fork above Senior: Group Product Manager (hands-on domain craft plus peer mentorship) versus Director of Product (people management plus product-line strategy).',
          },
          {
            id: 'd',
            label: 'Product Marketing Manager, owning positioning, buyer messaging, and Go-To-Market launch enablement.',
            explanation:
              'Incorrect. Product Marketing is a distinct adjacent craft focused on market positioning and sales enablement rather than hands-on product discovery leadership.',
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
          'Read the internal Slack message below from an enterprise VP of Engineering. Which two role anti-patterns from Inspired Ch. 10 and Ch. 14 appear in this message?',
        contextBox: {
          label: 'Internal Slack Message — VP of Engineering',
          content:
            '"Now that we moved to Agile, we don’t need project managers anymore. Let’s retitle two of them as Product Managers on Monday. Also, since we don’t have QA engineers yet, have the new Product Managers run full regression testing before each release."',
        },
        options: [
          {
            id: 'a',
            label: 'Waiting until Monday to transition project staff instead of keeping them strictly on Gantt tracking.',
            explanation:
              'Incorrect. The problem is not the transition speed; schedule-tracking project managers rarely succeed as Product Managers without deep product craft, and Gantt management does not fix missing discovery.',
          },
          {
            id: 'b',
            label: 'Assigning two newly retitled Product Managers to run QA without splitting off dedicated Product Owners.',
            explanation:
              'Incorrect. Splitting off dedicated Product Owners would worsen bureaucracy (Empower Part B, pp. 26–27); the real failure is relabeling project managers and offloading manual QA onto Product.',
          },
          {
            id: 'c',
            label: 'Retitling Project Managers during an Agile shift while forcing them to run manual QA regression tests.',
            explanation:
              'Correct. Cagan flags both traps directly: relabeling project managers or business analysts as Product Managers during an Agile shift (Ch. 10, p. 42) and expecting Product Managers to do manual QA when test automation is missing (Ch. 14, p. 69).',
          },
          {
            id: 'd',
            label: 'Letting the VP of Engineering pick QA coverage instead of having Product Managers hire manual testers.',
            explanation:
              'Incorrect. Product Managers should not hire or manage QA engineers either; Engineering owns test automation and release quality so Product focuses on discovery and value.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 42; Ch. 14, p. 69' },
        ],
      },
      {
        id: 'q-1-2-9',
        category: 'anti-pattern',
        prompt:
          'Read this quarterly review note from a publicly traded enterprise executive. What enterprise failure mode from Inspired Ch. 5 does it illustrate?',
        contextBox: {
          label: 'Executive Quarterly Review Note',
          content:
            '"Core product teams should stick strictly to optimizing our flagship platform so we don’t risk existing revenue. To show investors we still innovate, we’ll spin up a separate 6-person Innovation Lab across town with zero access to core customer channels."',
        },
        options: [
          {
            id: 'a',
            label: 'The enterprise death spiral: trapping core teams in value capture while isolating innovation in a side lab.',
            explanation:
              'Correct. In Inspired Ch. 5 (pp. 13–14), Cagan explains that enterprises stall when stakeholders restrict core teams to optimizing legacy products and bolt on separate "innovation centers" cut off from real distribution.',
          },
          {
            id: 'b',
            label: 'Scaling the Innovation Lab with only six engineers instead of staffing a thirty-person research division.',
            explanation:
              'Incorrect. Making a quarantined innovation lab larger still fails because it remains severed from core customer relationships, brand distribution, and empowered product teams.',
          },
          {
            id: 'c',
            label: 'A sound dual-track discovery model separating generative exploration from ongoing flagship maintenance work.',
            explanation:
              'Incorrect. Dual-track discovery happens continuously inside empowered core product teams, never inside a quarantined lab with zero customer channel access.',
          },
          {
            id: 'd',
            label: 'Failing to place the core flagship squads under strict quarterly sales-feature quotas to protect margin.',
            explanation:
              'Incorrect. Locking core teams onto legacy sales requests accelerates the value-capture trap rather than solving consistent enterprise innovation.',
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
