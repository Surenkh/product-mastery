import type { LessonContent } from '../../types/course';
import { PILLAR_1_PRACTICAL_EXAMPLES } from './pillar1PracticalExamples';

export const TOPIC_1_1: LessonContent = {
  topicId: '1.1',
  tagline:
    'Why industrial command-and-control breaks software products—and how durable, empowered product teams de-risk ideas before writing production code.',
  readingTimeMinutes: 20,

  hook: {
    heading: 'Why Most “Agile” Teams Still Ship Features Nobody Uses',
    problem:
      'Most technology companies run two-week sprints, hit release dates, and still watch 50%–80% of shipped features fail to move customer or business results. The root problem is not engineering speed—it is a century-old operating model that separates “thinkers” (executives writing feature lists) from “doers” (teams coding specs) and delays customer validation until after launch.',
    outcomes: [
      'Recognize where industrial command-and-control works—and exactly where it breaks in software.',
      'Diagnose the six-stage Feature Factory cascade and its hidden failure traps on any team.',
      'Apply Dual-Track Continuous Discovery & Delivery to eliminate Value, Usability, Feasibility, and Business Viability risks before writing production code.',
    ],
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 35–41' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 3–9, 36–37' },
    ],
  },

  chapters: [
    /* ─── CHAPTER 01 ─── */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Origins',
      title: 'Where Command-and-Control Came From',
      lead:
        'Modern feature factories did not appear by accident—they inherited a 1911 factory planning model built for predictable physical labor, while modern product work actually grew from a completely different tradition of firsthand customer ownership.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Thus all of the planning which under the old system was done by the workman, as a result of his personal experience, must of necessity under the new system be done by the management in accordance with the laws of the science… It is also clear that in most cases one type of man is needed to plan ahead and an entirely different type to execute the work.',
          attribution: 'Frederick Winslow Taylor, 1911 — The blueprint of separating “thinkers” from “doers”',
          citation: { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, p. 20' },
        },
        {
          type: 'concept',
          label: '1911 · Scientific Management',
          heading: 'Taylor’s Planning Room & The Four Managerial Duties',
          body:
            'Observing widespread “systematic soldiering” (workers deliberately slowing output to protect piece-rate pay), Frederick Taylor replaced informal craft habits with four strict duties: (1) develop a science for every element of work, (2) scientifically select and train workers, (3) closely supervise compliance with the science, and (4) move all planning into a management planning room that hands workers daily written task cards specifying what to do, how to do it, and the exact time allowed.',
          takeaway:
            'Daily written task cards plus 30%–100% completion bonuses turned execution into an exact, repeatable script.',
          citations: [
            { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 1, pp. 10–14; Ch. 2, pp. 19–21' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c1'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Bethlehem Steel Pig-Iron Yard: Where Taylorism Worked—and Its Limit',
              organization: 'Bethlehem Steel (Frederick W. Taylor, 1911)',
              context:
                'A crew of 75 laborers loaded 92-pound iron pigs onto railcars at 12.5 tons per worker per day under standard “initiative and incentive” pay.',
              mechanism:
                'Taylor ran timed load-and-rest studies, selected the 1-in-8 workers physically suited to the work, and had a planning-room supervisor dictate every lift, walk, and rest break.',
              outcome:
                'Daily output nearly quadrupled to 47.5 tons/day with 30%–100% higher wages—proving rigid planner/executor separation shines only when one optimal physical procedure can be determined in advance.',
              citations: [
                { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 21–32' },
              ],
            },
          ],
        },
        {
          type: 'concept',
          label: '1956–1988 · Software Boundary',
          heading: 'Code & Fix, Waterfall, and When Linear Plans Actually Work',
          body:
            'Early software teams swung between chaotic “Code & Fix” (informal hacking that breaks down past ~3 engineers or when architecture needs to evolve) and sequential Waterfall (formalized by Winston Royce in 1970 and mandated by DoD standard DOD-STD-2167A in 1985). Crucially, Royce himself warned that pure sequential Waterfall “is risky and invites failure.” Barry Boehm’s Spiral Model (1986–88) answered that flaw by running iterative risk analysis and prototyping before committing to full builds.',
          takeaway:
            'Linear Waterfall is only defensible when both the customers and their exact requirements are 100% known upfront.',
          citations: [
            { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'Things Before Agile, pp. 1–11' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c2'],
        },
        {
          type: 'visual',
          visualId: 'evolution-timeline',
        },
      ],
      quickCheck: {
        id: 'qc-1-1-1',
        prompt: 'Before moving on: why did Taylor’s “planning room” work brilliantly at Bethlehem Steel yet break down in modern software?',
        options: [
          { id: 'a', label: 'Taylor refused to pay workers performance bonuses, whereas software engineers require extra financial incentives.' },
          { id: 'b', label: 'Pig-iron loading was deterministic upfront, whereas software faces deep uncertainty across value, usability, and engineering.' },
          { id: 'c', label: 'Software squads stay under ten engineers, so Taylor’s planning rooms simply have no room.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Taylor actually paid 30%–100% wage bonuses. The real difference is epistemic: physical pig-iron handling was deterministic, whereas in software neither customer value nor optimal solutions are known before discovery.',
        citations: [
          { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 19–32' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 2–7' },
        ],
      },
    },

    /* ─── CHAPTER 02 ─── */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Feature Factory',
      title: 'Inside the Feature Factory',
      lead:
        'Even after adopting Jira boards and two-week sprints, most companies still operate a Taylorist pipeline that assumes every roadmap item will succeed—burning months of engineering before a single real customer tests the idea.',
      blocks: [
        {
          type: 'concept',
          label: 'Two Inconvenient Truths',
          heading: 'Why Feature Roadmaps Consistently Disappoint',
          body:
            'Marty Cagan highlights two hard truths that output-based roadmaps pretend do not exist. First: at least half of product ideas simply will not work—customers won’t want them, can’t figure them out, or engineering cost outweighs value (top teams assume ~75% underperform). Second: even winning ideas typically require multiple iterations after launch to deliver real business results (“time to money”).',
          takeaway:
            'Ask: what percentage of last quarter’s shipped roadmap features measurably moved a customer or business metric?',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 38–39' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c3'],
        },
        {
          type: 'visual',
          visualId: 'feature-factory-cascade',
        },
        {
          type: 'stories',
          items: [
            {
              title: 'The Skrill Output-Roadmap Trap & 84-Company Field Study',
              organization: 'Rafayel Mkrtchyan Empirical Audit (84 Tech Companies across US, Armenia, Israel, Germany)',
              context:
                'In a 9-month field study of 84 software firms plus direct operating audits, Mkrtchyan tracked how tech companies actually organize product decisions.',
              mechanism:
                'In a typical feature factory (e.g., putting a requested Skrill payment integration directly onto an executive roadmap with a fixed deadline → Product Owner writes Jira tickets → siloed Design → multi-month Dev → remote QA), success meant shipping on date X with zero upfront validation.',
              outcome:
                'Roughly 80% of efforts in that workflow ended as failures. Across all 84 firms: 63 (75%) saw product as “serving the business,” 52 (62%) equated it with project management, 18 (21%) had no product org, and only 4 (~5%) had empowering product leaders.',
              citations: [
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 3–6, 36–37' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'The Upfront Business-Case Mirage',
              symptom:
                'Teams spend weeks building speculative ROI spreadsheets and t-shirt size estimates at ideation to rank quarterly roadmaps.',
              spotIt:
                'Ask what empirical user evidence backs the revenue projection—and how many iterations are budgeted if v1 misses.',
              fixIt:
                'Accept what cannot be known upfront (revenue and build cost before designing a solution). Replace fake ROI cases with quick prototype tests that generate real evidence.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 38' },
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 7, 31–32' },
              ],
            },
            {
              name: 'Delivery-Only Scrum, Mercenary Handoffs & Orphaned Launches',
              symptom:
                'Squads hit 95% sprint completion while Design receives locked specs (“lipstick on the pig”), engineers lose ~50% of their creative value, and temporary project teams disband on launch day.',
              spotIt:
                'Trace your last three launches: did users test a prototype before Sprint 1, did engineers join customer sessions, and does the team still own post-launch adoption?',
              fixIt:
                'Move Agile upstream beyond coding (~20% of its potential). Fund durable product trios collaborating from Day 1, and treat launch as the start of learning—never the finish line.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 37–41; Ch. 9, pp. 58–59' },
                { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'p. 15' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-1-2',
        prompt: 'Why does Cagan say using two-week Scrum sprints inside a traditional roadmap company captures only ~20% of Agile’s potential?',
        options: [
          { id: 'a', label: 'Daily Scrum standups consume too much engineering coding time compared to continuous Kanban delivery.' },
          { id: 'b', label: 'Agile stays trapped inside coding while upstream roadmaps, rigid specs, and late user tests stay Waterfall.' },
          { id: 'c', label: 'Engineering velocity stays completely impossible to track cleanly without upfront executive ROI business cases.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Shipping unvalidated features faster in two-week sprints does not solve value or usability risk. True agility pairs iterative delivery with continuous upfront discovery.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 40' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'p. 15' },
        ],
      },
    },

    /* ─── CHAPTER 03 ─── */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Empowered Teams',
      title: 'How Empowered Product Teams Work',
      lead:
        'Top technology companies invert the factory completely: durable, flat teams of missionaries own customer problems end-to-end and run fast, cheap discovery loops in parallel with production engineering.',
      blocks: [
        {
          type: 'concept',
          label: 'Team Structure',
          heading: 'Missionaries, Not Mercenaries — Durable Flat Teams',
          body:
            'Guided by John Doerr’s maxim (“We need teams of missionaries, not teams of mercenaries”), an empowered product team combines 1 Product Manager, 1 Product Designer, and 2–10/12 engineers (“two-pizza rule”) in a flat reporting structure where the Product Manager is not anyone’s boss. Leadership assigns a clear problem and outcome—never a feature list—and the team stays together long after launch until business results actually move.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 45–46; Ch. 9, pp. 53–59' },
            { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 33–35' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c4'],
        },
        {
          type: 'visual',
          visualId: 'empowered-dual-track',
        },
        {
          type: 'quote',
          quote:
            'The key lesson is that in continuous discovery, we do not try to validate an entire production release upfront—the MVP should always be a fast prototype, never a full product.',
          attribution: 'Marty Cagan, Inspired (Continuous Discovery & Prototyping)',
          citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 49–50' },
        },
        {
          type: 'concept',
          label: 'Front-Loaded Risk',
          heading: 'Tackling All Four Risks Before Production Code',
          body:
            'Continuous Discovery exists to separate strong ideas from weak ones rapidly—outputting a validated backlog by answering four explicit questions before Delivery commits to production scale: (1) Value Risk — will customers buy or choose it? (2) Usability Risk — can users figure it out? (3) Feasibility Risk — can engineers build it with available skills and tech? (4) Business Viability Risk — does it work for Sales, Marketing, Finance, Legal, and Security?',
          takeaway:
            'Strong teams run 10–20 lightweight prototype experiments per week—an order of magnitude cheaper than building production code.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 44; Ch. 8, pp. 46–48' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c5'],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Conflating “MVP” with a Production V1 Release',
              symptom:
                'A team spends 3–6 months engineering a rough “Minimum Viable Product” that embarrasses Sales—only to learn customers don’t want the core value.',
              spotIt:
                'Check how long it took to put your core idea in front of five real target users: hours/days (prototype) or months (production build)?',
              fixIt:
                'Follow Cagan’s rule: “The MVP should be a prototype, not a product.” Use throwaway prototypes, concierge tests, and feasibility spikes in Discovery; save production-grade engineering for validated winners.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 43; Ch. 8, pp. 49–50' },
              ],
            },
          ],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'From P&G’s 1931 Brand Man to Intuit’s “Follow Me Home”',
              organization: 'Procter & Gamble → HP → Intuit (Quicken)',
              context:
                'Neil McElroy’s 1931 P&G memo defined a “Brand Man” who visited weak territories personally to see why customers weren’t buying. Decades later, former P&G Brand Man Scott Cook co-founded Intuit in 1983.',
              mechanism:
                'Competing against bloated finance software, Intuit modeled Quicken after a simple paper checkbook and launched “Follow Me Home”—watching real buyers install and use Quicken at home with permission.',
              outcome:
                'Firsthand observation surfaced everyday friction competitors missed in lab specs, making Quicken a breakout category leader and setting the template for modern software discovery.',
              citations: [
                { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 5–10' },
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 44–51' },
              ],
            },
            {
              title: 'Yuji Yokoya’s 53,000-Mile Genchi Genbutsu Road Trip & Holistic Product',
              organization: 'Toyota Motor Corporation (2004 Sienna) & Holistic UX',
              context:
                'Chief engineer Yuji Yokoya had to redesign the Toyota Sienna for North America with almost no firsthand experience driving there—matching Mkrtchyan and Cagan’s rule that product spans the entire online + offline “Product Promise.”',
              mechanism:
                'Practicing Toyota’s Genchi Genbutsu (“go and see for yourself”), Yokoya drove 53,000+ miles across all 50 U.S. states, 13 Canadian provinces/territories, and Mexico, observing real families end-to-end.',
              outcome:
                'Direct field empathy drove practical ergonomic upgrades and major sales gains—proving why great teams own the holistic experience (support, fulfillment, offline seams) rather than just UI screens.',
              citations: [
                { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–8' },
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 15–17, 48–49' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 45–46' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-1-3',
        prompt: 'In an empowered Dual-Track team, what is the primary output of Continuous Discovery before Delivery writes production code?',
        options: [
          { id: 'a', label: 'A signed 40-page Product Requirements Document (PRD) approved by stakeholders.' },
          { id: 'b', label: 'A validated product backlog backed by prototype evidence across Value, Usability, Feasibility, and Business Viability.' },
          { id: 'c', label: 'A shippable production V1 release launched to 100% of paying customers.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Continuous Discovery separates winning ideas from bad ones cheaply using prototypes so Delivery receives a validated backlog ready for reliable, scalable production engineering.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 47–50' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'These five sources span more than a century—from a 1911 steel mill to Silicon Valley’s strongest tech teams. Seeing them side by side clarifies exactly where upfront planning ends and continuous discovery begins.',
    perspectives: [
      {
        bookShortTitle: 'Scientific Management',
        author: 'Frederick W. Taylor',
        location: 'Intro, Ch. 1–2',
        coreStance:
          'Centralize planning and time-motion science in management; issue explicit written daily tasks to specialized executors.',
        bestAppliedWhen:
          'Work is physical, repetitive, and deterministic—where one optimal procedure can be measured once and standardized.',
        blindSpotOrLimit:
          'Assumes customer value and requirements are 100% certain upfront; fails rapidly under market, UX, or tech ambiguity.',
      },
      {
        bookShortTitle: 'Empower Part C',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 1–17',
        coreStance:
          'Match the lifecycle to uncertainty: Waterfall fits small, completely known specs; Spiral fits high-risk outsourcing; Agile values fit evolving software.',
        bestAppliedWhen:
          'Auditing legacy engineering processes and explaining why Agile values matter more than rigid Scrum ceremonies.',
        blindSpotOrLimit:
          'Agile practices inside engineering alone cannot repair a top-down Waterfall executive roadmap upstream.',
      },
      {
        bookShortTitle: 'Empower Part A & History of PM',
        author: 'Rafayel Mkrtchyan',
        location: 'Part A pp. 1–37, 42–54; History pp. 3–11',
        coreStance:
          'Great products require empowering product leadership, holistic online + offline “product promises,” and firsthand customer obsession.',
        bestAppliedWhen:
          'Diagnosing organizational maturity (including B2B and non-Silicon-Valley firms) and fixing broken offline/service promises.',
        blindSpotOrLimit:
          'Augmented-product touchpoints (support, logistics) often sit outside one team’s direct control and require cross-functional influence.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 1, Ch. 6–9',
        coreStance:
          'Reject Waterfall-in-Agile; organize durable, autonomous missionary teams testing 10–20 prototypes/week across 4 risks before production code.',
        bestAppliedWhen:
          'Building technology products in competitive or uncertain markets where speed of validated learning determines survival.',
        blindSpotOrLimit:
          'Requires genuine executive trust, strong trio talent, and deliberate adaptation when teams are distributed rather than co-located.',
      },
    ],
    decisionRule:
      'Use linear upfront planning (Taylor / Waterfall) only when both the customer and exact solution are completely known (such as fixed regulatory migrations). Whenever Value, Usability, Feasibility, or Business Viability is uncertain—which covers almost all competitive software—switch to empowered Dual-Track Discovery & Delivery and test cheap prototypes before committing engineering sprints.',
  },

  actionChecklist: {
    intro:
      'Try these five quick checks on your own team this week—mark each one off as you verify real work artifacts rather than slide decks.',
    items: [
      {
        id: 'pb-1-1-1',
        phase: 'Audit',
        action: 'Map your last 3 shipped features against Figure 1.2 (Feature Factory) vs. Figure 1.3 (Dual-Track).',
        verification: 'Write down the exact date real target users first touched each idea—before or after production coding started.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 35–41' },
      },
      {
        id: 'pb-1-1-2',
        phase: '4-Risk Check',
        action: 'Run a quick 4-Risk pre-flight check on your next uncommitted initiative before sprint grooming.',
        verification: 'List one concrete piece of evidence (or open test) for Value, Usability, Feasibility, and Business Viability.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 44; Ch. 8, p. 47' },
      },
      {
        id: 'pb-1-1-3',
        phase: 'Trio Setup',
        action: 'Bring your Product Designer and Tech Lead into your next customer call and problem-framing session.',
        verification: 'Replace requirements-over-the-wall handoffs with shared problem framing and joint prototype options.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 44; Ch. 9, p. 55' },
      },
      {
        id: 'pb-1-1-4',
        phase: 'Go & See',
        action: 'Schedule two firsthand customer observations in their actual work setting (Genchi Genbutsu / Follow Me Home).',
        verification: 'Observe live workflow friction directly—including offline support, billing, or fulfillment seams—instead of relying only on secondhand summaries.',
        citation: { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–10' },
      },
      {
        id: 'pb-1-1-5',
        phase: 'Pilot Shift',
        action: 'If stuck in a feature factory, propose one scoped Pilot Team measured on a single business outcome instead of a feature ship date.',
        verification: 'Align leadership to evaluate one durable team on moving a customer/business metric across multiple discovery-delivery iterations.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 9, p. 59' },
      },
    ],
  },

  nextTopicId: '1.2',

  masteryCheck: {
    passingPercentage: 75,
    questions: [
      /* ─── Part 1: Key Concepts (4 questions) ─── */
      {
        id: 'q1-1-c1',
        category: 'conceptual',
        prompt:
          'Why did Frederick Taylor’s “planning room vs. execution floor” division dramatically boost Bethlehem Steel’s pig-iron output (12.5 to 47.5 tons/day), yet causes chronic failure when copied into modern tech product teams?',
        options: [
          {
            id: 'a',
            label:
              'Taylor ignored monetary bonuses for shop-floor workers, whereas modern tech teams require stock equity and variable pay to stay productive.',
            explanation:
              'Incorrect. Taylor explicitly paid 30%–100% wage bonuses for meeting daily tasks and contrasted his model with ordinary “initiative and incentive” pay schemes. Compensation was not the structural flaw.',
          },
          {
            id: 'b',
            label:
              'Pig-iron loading had one deterministic method knowable upfront, whereas tech products face steep uncertainty across user value, usability, and tech.',
            explanation:
              'Correct! Separating thinkers from doers works when the exact optimal procedure can be determined in advance. In software products, at least half of ideas fail and engineers/designers are primary sources of innovation—so upfront planning-room specs lock in wrong assumptions.',
          },
          {
            id: 'c',
            label:
              'Taylor’s system strictly forbade measuring productivity metrics or experimenting, whereas empowered tech squads rely entirely on automated user testing.',
            explanation:
              'Incorrect. Taylor was obsessed with time-and-motion measurement and empirical testing—he simply measured deterministic physical motions upfront rather than uncertain customer value.',
          },
          {
            id: 'd',
            label:
              'Software engineers refuse to follow written architecture specifications cleanly once a cross-functional engineering team scales past three developers.',
            explanation:
              'Incorrect. That three-engineer ceiling is Mkrtchyan’s warning about informal “Code and Fix” (cowboy coding), not the reason Taylorist upfront specs fail in software.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 19–32' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 38–40' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 2–7' },
        ],
      },
      {
        id: 'q1-1-c2',
        category: 'conceptual',
        prompt:
          'According to Marty Cagan, why are upfront feature-level “business cases” fundamentally broken for prioritizing an annual or quarterly product roadmap?',
        options: [
          {
            id: 'a',
            label:
              'Finance leaders intentionally use overly high discount rates on software spreadsheets, starving promising product bets of development capital.',
            explanation:
              'Incorrect. Cagan explicitly notes he is not opposed to business cases for major investments in general—the flaw is not finance math, it is epistemic impossibility at the ideation stage.',
          },
          {
            id: 'b',
            label:
              'Both projected revenue and engineering cost stay unknowable before discovery—revenue depends on unbuilt quality, and cost on undesigned architecture.',
            explanation:
              'Correct! Cagan calls knowing what we cannot know one of the most critical lessons in product. Playing the upfront business-case game manufactures false certainty over two unknowable variables.',
          },
          {
            id: 'c',
            label:
              'Engineering squads refuse to supply sprint velocity estimates unless visual designers sign off complete high-fidelity mockups and PRDs first.',
            explanation:
              'Incorrect. Experienced engineers resist estimating at ideation precisely because the solution is not yet designed—forcing them into t-shirt sizing is a symptom of the broken process, not the core reason business cases fail.',
          },
          {
            id: 'd',
            label:
              'Upfront ROI spreadsheets directly violate the Agile Manifesto’s strict ban on financial planning, margin models, or quarterly revenue goals.',
            explanation:
              'Incorrect. Empowered product teams care deeply about business results and Business Viability risk—they simply validate solutions cheaply before treating speculative revenue forecasts as truth.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 38' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 7, 31–32' },
        ],
      },
      {
        id: 'q1-1-c3',
        category: 'conceptual',
        prompt:
          'In Cagan’s “Beyond Lean and Agile” operating model, what are the Four Product Risks that Continuous Discovery must address BEFORE writing production code, and what is the primary output of Discovery?',
        options: [
          {
            id: 'a',
            label:
              'Schedule, Budget, Scope, and Quality risks; output is an approved Product Requirements Document (PRD).',
            explanation:
              'Incorrect. Schedule/Budget/Scope/Quality is classic Waterfall project management, and static PRDs reflect sequential handoffs rather than collaborative discovery.',
          },
          {
            id: 'b',
            label:
              'Value, Usability, Feasibility, and Business Viability risks; output is a validated product backlog.',
            explanation:
              'Correct! Discovery tests whether users will buy/choose it (Value), can figure it out (Usability), engineers can build it (Feasibility), and stakeholders/business can support it (Business Viability)—feeding a validated backlog into Delivery.',
          },
          {
            id: 'c',
            label:
              'Market, Technology, Pricing, and Brand risks; output is a production-ready Minimum Viable Product shipped to all customers.',
            explanation:
              'Incorrect. Cagan explicitly warns that production-ready software is the output of Delivery, NOT Discovery—and that discovery MVPs should be inexpensive prototypes, not production products.',
          },
          {
            id: 'd',
            label:
              'Acquisition, Activation, Retention, and Referral risks; output is a quarterly executive roadmap.',
            explanation:
              'Incorrect. Those are AARRR growth funnel stages (covered later in Pillar 5), not the four discovery risks, and discovery replaces—rather than produces—output feature roadmaps.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 44; Ch. 8, pp. 47–50' },
        ],
      },
      {
        id: 'q1-1-c4',
        category: 'conceptual',
        prompt:
          'Why does Marty Cagan insist that “the MVP should be a prototype, not a product,” even while praising Eric Ries’s Lean Startup principles?',
        options: [
          {
            id: 'a',
            label:
              'Prototypes require zero engineering involvement upfront, freeing developers to spend 100% of their sprint capacity clearing legacy tech debt.',
            explanation:
              'Incorrect. Cagan explicitly states engineers must participate daily in discovery—including building feasibility and live-data prototypes—because engineers are the strongest source of innovation.',
          },
          {
            id: 'b',
            label:
              'Calling a test a “product” pushes teams into months of production code before learning—creating huge waste and half-baked launches.',
            explanation:
              'Correct! True production software demands reliability, security, scale, and supportability. Spending months to build that just to test an unproven idea violates Lean’s core principle of minimizing waste when a prototype yields the same learning in hours or days.',
          },
          {
            id: 'c',
            label:
              'Clickable prototypes pass usability checks automatically, allowing teams to launch production code right after internal executive design sign-off.',
            explanation:
              'Incorrect. Prototypes exist specifically *to* fail quickly and cheaply in front of real users (10–20 tests/week), never to rubber-stamp stakeholder approval.',
          },
          {
            id: 'd',
            label:
              'Frank Robinson’s 2001 original MVP definition strictly forbade writing any prototype code prior to achieving verified Product-Market Fit.',
            explanation:
              'Incorrect. Cagan notes Frank Robinson coined MVP in 2001 and Ries popularized it in 2011; his objection is practical confusion caused by the word “Product,” not a ban on code in prototypes (live-data & feasibility prototypes use code!).',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 47–50' },
        ],
      },

      /* ─── Part 2: Real-World Scenarios (3 questions) ─── */
      {
        id: 'q1-1-s1',
        category: 'scenario',
        prompt:
          'Your B2B fintech VP of Sales returns from a conference demanding a brand-new cryptocurrency payout module on next quarter’s roadmap, saying “Two prospects asked for it—just commit to a June 30 ship date and let your Scrum team sprint.” What is the highest-leverage empowered product response?',
        contextBox: {
          label: 'Constraints',
          content:
            'Your engineering team already has 6 weeks of high-impact core checkout reliability work queued. Legal & Compliance have not reviewed crypto settlement rules, and nobody has interviewed the prospects beyond a 5-minute booth chat.',
        },
        options: [
          {
            id: 'a',
            label:
              'Add the crypto module directly to the Q2 roadmap with a June 30 commitment, and ask engineers to cover core checkout through overtime.',
            explanation:
              'Incorrect. Blindly accepting sales specials onto an output roadmap replicates Mkrtchyan’s Skrill failure case (~80% failure rate) and ignores unexamined Value, Feasibility, and Business Viability (Legal/Compliance) risks.',
          },
          {
            id: 'b',
            label:
              'Reject the Sales VP’s request outright because executive and sales-driven ideas lack discovery rigor and only the squad should originate features.',
            explanation:
              'Incorrect. Good ideas can originate anywhere—including Sales—and dismissive rejection destroys stakeholder trust. The flaw is committing to a build date before discovery, not listening to Sales.',
          },
          {
            id: 'c',
            label:
              'Run a timeboxed Discovery cycle with Design, Engineering, and Legal first: interview the prospects, test compliance viability, and prototype before committing dates.',
            explanation:
              'Correct! This honors Sales’s market signal while applying all three Cagan principles and Genchi Genbutsu: tackle Value, Usability, Feasibility, and Business Viability (Legal) upfront collaboratively before promising delivery.',
          },
          {
            id: 'd',
            label:
              'Require Sales to submit a three-year ROI spreadsheet and engineering t-shirt sizes so leadership can rank dates at Friday’s roadmap review.',
            explanation:
              'Incorrect. That triggers Cagan’s Root Cause #2 (the upfront business-case game): neither revenue nor real engineering cost is knowable before discovering the solution and regulatory boundaries.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 37–40; Ch. 7, p. 44' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–9' },
          { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–8' },
        ],
      },
      {
        id: 'q1-1-s2',
        category: 'scenario',
        prompt:
          'You join a 200-person SaaS company proud of its “Agile transformation.” Every squad runs two-week Scrum sprints with 95% on-time sprint completion and 99.9% uptime—yet quarterly churn is climbing and customer adoption of new releases sits below 12%. Where is the primary systemic bottleneck?',
        options: [
          {
            id: 'a',
            label:
              'Engineering velocity is too low; switch the squads from Scrum to Kanban and tighten daily standup discipline.',
            explanation:
              'Incorrect. The team already hits 95% sprint completion and 99.9% uptime. As Mkrtchyan notes, strong engineering metrics mean nothing if the product fails to deliver strong customer value.',
          },
          {
            id: 'b',
            label:
              'The organization is running “Agile for delivery” inside an upstream Waterfall feature factory—optimizing shipping output while leaving customer validation until after deployment.',
            explanation:
              'Correct! Cagan observes teams in this setup capture only ~20% of Agile’s value. Without Continuous Discovery upfront and outcome accountability post-launch, high delivery velocity simply ships unvalidated features faster.',
          },
          {
            id: 'c',
            label:
              'QA testing is missing regressions; create a separate centralized QA sign-off phase after every third sprint.',
            explanation:
              'Incorrect. Adding an isolated downstream QA gate deepens Waterfall handoffs and slows feedback without solving the core 12% adoption (Value/Usability) problem.',
          },
          {
            id: 'd',
            label:
              'The Product Manager lacks formal managerial authority over engineers; change the org chart so engineers report directly to the Product Manager.',
            explanation:
              'Incorrect. Cagan explicitly emphasizes flat product teams where engineers report to engineering managers and “the product manager is not the boss of anyone on the product team.” Authority is not the missing lever—empowerment and discovery are.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 40; Ch. 9, p. 55' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 6, 34' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'p. 15' },
        ],
      },
      {
        id: 'q1-1-s3',
        category: 'scenario',
        prompt:
          'Your e-commerce mobile app has a fast, clean checkout screen with 99.95% uptime and strong usability test scores, yet repeat purchase retention dropped 18% last month because third-party parcel returns take 14 days and support agents require customers to email PDF receipts. How should an empowered Product Manager treat this?',
        options: [
          {
            id: 'a',
            label:
              'Treat returns strictly as an Operations and Support problem—software product scope ends once the checkout confirmation screen loads cleanly.',
            explanation:
              'Incorrect. Both Cagan (Holistic Product: for e-commerce, product includes fulfillment and returns) and Mkrtchyan (Holistic UX & Product Promise) explicitly reject narrowing product scope to UI screens alone.',
          },
          {
            id: 'b',
            label:
              'Redesign the checkout confirmation typography, button shadows, and colors to lift buyer trust and mask post-purchase return friction.',
            explanation:
              'Incorrect. Mkrtchyan warns against confusing visual UI polish with holistic UX: pretty colors cannot repair a broken offline product promise (just like a clean Uber app cannot fix a smoke-filled ride).',
          },
          {
            id: 'c',
            label:
              'Own the broken returns seam inside Holistic Product scope—investigate firsthand and co-design self-serve tracking alongside Operations and Support.',
            explanation:
              'Correct! Cagan defines e-commerce product as “everything except the actual merchandise being sold” (including fulfillment and returns), and Mkrtchyan shows that violating any augmented-product promise causes churn even when core software works cleanly.',
          },
          {
            id: 'd',
            label:
              'Discount average basket prices by 15% across peak seasons to offset slow refunds until Operations hires additional support reps.',
            explanation:
              'Incorrect. Mkrtchyan explicitly warns in Part A that cutting price as a crutch traps you in a destructive red-ocean spiral and signals low quality without fixing the root customer pain.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 45–46' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 15–17, 25–26, 32' },
        ],
      },

      /* ─── Part 3: Spot the Mistake (2 questions) ─── */
      {
        id: 'q1-1-a1',
        category: 'anti-pattern',
        prompt:
          'Read the internal product team kickoff memo below. Which combination of classic Feature-Factory flaws is embedded in this plan?',
        contextBox: {
          label: 'Flawed Plan — Q3 Project Kickoff Memo',
          content:
            '“Leadership finalized the Q3 Roadmap based on each feature’s ROI score. Team Alpha (assembled specifically for this 10-week project before rotating back to core squads) will execute the Smart Invoicing module. Week 1: Product Owner documents full Jira stories from the exec brief. Week 2: Design applies final visual polish to those specs. Weeks 3–9: Engineering builds in Scrum sprints. Week 10: Ship to 100% of users; team celebrates project completion and disbands.”',
        },
        options: [
          {
            id: 'a',
            label:
              'Over-investing in rapid clickable prototypes during Discovery and granting Team Alpha unchecked autonomy without stakeholder visibility.',
            explanation:
              'Incorrect. There is zero discovery prototyping and zero autonomy in this memo—every requirement is pre-decided top-down.',
          },
          {
            id: 'b',
            label:
              'Temporary mercenary staffing, output-defined completion without outcome ownership, sequential waterfall handoffs, and validation deferred past launch.',
            explanation:
              'Correct! This memo hits almost every Cagan Root Cause at once: speculative ROI roadmap, mercenary temporary project team that disbands at launch (“orphaned project”), PO-as-scribe, lipstick-on-the-pig Design, excluded engineers, and all customer risk deferred until Week 10.',
          },
          {
            id: 'c',
            label:
              'Running two-week Scrum sprints rather than a formal Spiral lifecycle for a ten-week invoicing software initiative.',
            explanation:
              'Incorrect. Swapping Scrum for Spiral would not fix top-down unvalidated specs or disbanding the team on launch day.',
          },
          {
            id: 'd',
            label:
              'Allocating only one week to Jira specifications instead of completing a month-long enterprise PRD sign-off first.',
            explanation:
              'Incorrect. Extending upfront PRD writing deepens Waterfall waste instead of validating user value and usability through rapid collaborative prototypes.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 36–41; Ch. 9, pp. 58–59' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–9' },
        ],
      },
      {
        id: 'q1-1-a2',
        category: 'anti-pattern',
        prompt:
          'Review this Product Director’s hiring & operating charter from a growing tech company. What is the fundamental flaw diagnosed by both Cagan and Mkrtchyan?',
        contextBox: {
          label: 'Flawed Plan — Product Org Charter',
          content:
            '“Our Product Management organization exists to serve the business: capture stakeholder requests from Sales, Finance, and the CEO, convert them into unambiguous acceptance criteria, and guarantee engineering hits committed dates. Because our executives already speak to enterprise buyers at trade shows, product managers should stay at their desks managing Jira backlogs so they don’t slow down delivery.”',
        },
        options: [
          {
            id: 'a',
            label:
              'Omitting a Delivery Manager to track Jira sprint burn-down velocity charts and schedule executive status syncs.',
            explanation:
              'Incorrect. Adding a Delivery Manager to a request-taking backlog factory leaves the broken operating model completely intact.',
          },
          {
            id: 'b',
            label:
              'Reducing the role to an internal ticket scribe, banning firsthand Genchi Genbutsu, and eliminating real squad empowerment.',
            explanation:
              'Correct! Mkrtchyan’s 84-company study flagged this exact trap (63/84 firms thinking product exists to “serve the business” and 52/84 conflating it with project management). Relying on secondhand trade-show reports violates Genchi Genbutsu and guarantees high-cost failures.',
          },
          {
            id: 'c',
            label:
              'Failing to partition B2B economic buyers from B2C consumer users inside the annual department hiring plan.',
            explanation:
              'Incorrect. While B2B buyers and end users differ, the core defect here is reducing product work to internal request-taking and banning firsthand customer contact.',
          },
          {
            id: 'd',
            label:
              'Assigning acceptance criteria drafting to product managers instead of delegating every edge-case rule to manual QA.',
            explanation:
              'Incorrect. Writing occasional clarifying criteria is a minor (~20% delivery) slice of product work; the fatal flaw is making request-transcription 100% of the role and severing discovery.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4, 6–9, 36–38' },
          { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–8' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 37–39; Ch. 9, pp. 54, 59' },
        ],
      },
    ],
  },
};
