import type { LessonContent } from '../../types/course';
import { PILLAR_1_PRACTICAL_EXAMPLES } from './pillar1PracticalExamples';

export const TOPIC_1_1: LessonContent = {
  topicId: '1.1',
  tagline:
    'Why industrial command-and-control breaks software products, and how durable, empowered product teams de-risk ideas before writing production code.',
  readingTimeMinutes: 20,

  hook: {
    heading: 'Why Most “Agile” Teams Still Ship Features Nobody Uses',
    problem:
      'Most technology companies run two-week sprints and hit release dates, yet 50% to 80% of shipped features fail to move customer or business results. Engineering speed is rarely the bottleneck. The deeper flaw is a century-old operating model that separates “thinkers” (executives writing feature lists) from “doers” (teams coding specs) and delays customer validation until after launch.',
    outcomes: [
      'Identify where industrial command-and-control works and exactly where it breaks down in software.',
      'Diagnose the six-stage Feature Factory cascade and its hidden failure traps on any product team.',
      'Apply Dual-Track Continuous Discovery and Delivery to resolve Value, Usability, Feasibility, and Business Viability risks before writing production code.',
    ],
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 15–21' },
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
        'Modern feature factories did not appear by accident. They inherited a 1911 industrial planning model built for predictable physical work, then carried that same sequential mindset into early software lifecycles.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Thus all of the planning which under the old system was done by the workman, as a result of his personal experience, must of necessity under the new system be done by the management in accordance with the laws of the science… It is also clear that in most cases one type of man is needed to plan ahead and an entirely different type to execute the work.',
          attribution: 'Frederick Winslow Taylor, 1911 (separating “thinkers” from “doers”)',
          citation: { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, p. 20' },
        },
        {
          type: 'concept',
          label: '1911 · Scientific Management',
          heading: 'Taylor’s Planning Room & The Four Managerial Duties',
          body:
            'Frederick Taylor observed widespread “systematic soldiering,” where factory workers deliberately slowed output to protect piece-rate pay. To eliminate informal craft habits, he proposed moving all decision-making out of the workshop into a management planning room.\n\nUnder Scientific Management, managers take on four strict duties and hand workers daily written task cards specifying what to do, how to do it, and the exact time allowed:',
          bullets: [
            'Develop a formal science for every element of physical work, replacing rough rules of thumb.',
            'Scientifically select, train, and develop each worker for the task best matched to their physical capacity.',
            'Supervise execution closely so every motion follows the documented standard.',
            'Divide responsibility sharply: management owns all planning, while workers execute written instructions.',
          ],
          takeaway:
            'Daily written task cards paired with 30% to 100% completion bonuses turned physical labor into a repeatable script.',
          citations: [
            { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 1, pp. 10–14; Ch. 2, pp. 19–21' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c1'],
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Bethlehem Steel Pig-Iron Yard: Where Taylorism Worked and Where It Stops',
              organization: 'Bethlehem Steel (Frederick W. Taylor, 1911)',
              context:
                'A crew of 75 laborers loaded 92-pound iron pigs onto railcars at 12.5 tons per worker per day under standard “initiative and incentive” pay.',
              mechanism:
                'Taylor ran timed load-and-rest studies, selected the 1-in-8 workers physically suited to the pace, and stationed a supervisor to dictate every lift, walk, and rest break.',
              outcome:
                'Daily output nearly quadrupled to 47.5 tons per day alongside 30% to 100% higher wages. Rigid planner-executor separation works only when one optimal physical procedure can be determined in advance.',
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
            'Early software organizations swung between two extremes. Informal “Code and Fix” hacking breaks down once a team grows past roughly three engineers or needs coherent architecture. In response, the industry adopted sequential Waterfall, formalized by Winston Royce in 1970 and mandated by the U.S. Department of Defense (DoD) standard DOD-STD-2167A in 1985.\n\nRoyce himself warned that pure sequential Waterfall “is risky and invites failure” because design flaws surface only at the end. Barry Boehm’s Spiral Model (1986–1988) addressed that gap by running iterative risk analysis and early prototypes before committing to full engineering builds.',
          takeaway:
            'Linear Waterfall is defensible only when both the customers and their exact requirements are 100% known upfront. Next, we examine what happens when organizations keep that Waterfall mindset inside modern “Agile” sprints.',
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
        prompt: 'When is sequential Waterfall actually defensible, and what key upgrade did Barry Boehm’s 1986 Spiral Model introduce for uncertain software?',
        options: [
          { id: 'a', label: 'Waterfall works when customers and requirements are 100% known upfront; Spiral added iterative risk analysis and early prototypes.' },
          { id: 'b', label: 'Waterfall works for brand-new consumer apps with unclear demand; Spiral replaced engineering design phases with daily Scrum standups.' },
          { id: 'c', label: 'Waterfall works whenever teams stay under three engineers; Spiral banned prototype testing until full architecture sign-off finishes.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Even Winston Royce warned pure sequential Waterfall is risky when requirements shift. It only fits known-customer, fixed-requirement work; Barry Boehm’s Spiral Model introduced early iterative Risk Analysis and prototyping to tackle software uncertainty.',
        citations: [
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 3–11' },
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
        'Adopting Jira boards and two-week sprints did not retire Taylor’s planning room. Most companies still run a sequential roadmap pipeline that assumes every requested feature will succeed, burning months of engineering before a single real customer touches the idea.',
      blocks: [
        {
          type: 'concept',
          label: 'Two Inconvenient Truths',
          heading: 'Why Feature Roadmaps Consistently Disappoint',
          body:
            'Marty Cagan highlights two hard truths that output-based roadmaps pretend do not exist. First, at least half of product ideas simply will not work: customers do not want them, cannot figure them out, or engineering costs outweigh the value. Strong teams assume roughly 75% of raw ideas will underperform.\n\nSecond, even winning ideas rarely pay off on Version 1. Reaching real business results (“time to money”) usually takes multiple post-launch iterations that a packed feature calendar leaves zero room to run.',
          takeaway:
            'Audit your last quarter: what percentage of shipped roadmap features measurably moved a customer or business metric?',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 18–19' },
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
                'Over a 9-month field study of 84 software firms plus direct operating audits, Mkrtchyan tracked how tech companies actually organize product decisions.',
              mechanism:
                'In a classic feature factory, executives place a requested Skrill payment integration onto a fixed-date roadmap. A Product Owner writes Jira tickets, siloed designers style locked specs, engineers code for months, and remote Quality Assurance (QA) signs off so the release hits date X with zero upfront validation.',
              outcome:
                'Roughly 80% of efforts in that workflow ended as failures. Across all 84 firms, 63 (75%) saw product as “serving the business,” 52 (62%) equated it with project management, 18 (21%) had no product organization, and only 4 (about 5%) had empowering product leaders.',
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
                'Teams spend weeks building speculative Return on Investment (ROI) spreadsheets and t-shirt size estimates at ideation to rank quarterly roadmaps.',
              spotIt:
                'Ask what empirical user evidence backs the revenue projection, and check how many post-launch iterations are budgeted if Version 1 misses.',
              fixIt:
                'Accept what cannot be known upfront: neither revenue nor build cost is knowable before designing a solution. Replace speculative ROI spreadsheets with fast prototype tests that produce real evidence.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 18' },
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 7, 31–32' },
              ],
            },
            {
              name: 'Delivery-Only Scrum, Mercenary Handoffs & Orphaned Launches',
              symptom:
                'Squads hit 95% sprint completion while Design receives locked specs (“lipstick on the pig”), engineers lose roughly half their creative value, and temporary project teams disband on launch day.',
              spotIt:
                'Trace your last three launches: did users test a prototype before Sprint 1, did engineers join customer sessions, and does the same team still own post-launch adoption?',
              fixIt:
                'Move Agile upstream beyond coding, which captures only about 20% of its potential. Fund durable product trios collaborating from Day 1, and treat launch as the start of learning rather than the finish line.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 17–21; Ch. 9, pp. 38–39' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-1-2',
        prompt: 'Why does Marty Cagan say fixed-date feature roadmaps clash with his “Two Inconvenient Truths” of product work?',
        options: [
          { id: 'a', label: 'Engineering teams refuse to estimate story points accurately unless executives lock quarterly release dates twelve months ahead.' },
          { id: 'b', label: 'At least half of ideas fail to work as hoped, and even winning ideas need multiple post-launch iterations for real business results.' },
          { id: 'c', label: 'Customer interviews take too many sprints to complete, so output roadmaps leave zero budget for dedicated manual QA regression passes.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan stresses that 50% to 75% of raw ideas underperform, and even strong ideas require several post-launch iterations to reach “time to money.” Output roadmaps leave zero space for either reality.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 18–19' },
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
        'If Feature Factories fail by keeping Taylor’s planning room alive inside software, how do top product companies invert it? They build durable teams of missionaries, test four risks cheaply before production code, and revive an older tradition of firsthand customer ownership.',
      blocks: [
        {
          type: 'concept',
          label: 'Team Structure',
          heading: 'Missionaries, Not Mercenaries: Durable Flat Teams',
          body:
            'Guided by John Doerr’s maxim (“We need teams of missionaries, not teams of mercenaries”), an empowered product team unites 1 Product Manager, 1 Product Designer, and 2 to 12 engineers. Cagan caps typical squad size around 8 to 12 under the “two-pizza rule.”\n\nThe team operates in a flat reporting structure where the Product Manager is nobody’s boss. Leadership assigns a clear customer problem and business outcome instead of a feature list, and the team stays together after launch until real results move.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 25–26; Ch. 9, pp. 33–39' },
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
            'The MVP should be a prototype, not a product. Building an actual product-quality deliverable to learn, even if that deliverable has minimal functionality, leads to substantial waste of time and money, which of course is the antithesis of Lean.',
          attribution: 'Marty Cagan, Inspired (Minimum Viable Product as Prototype)',
          citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, p. 30' },
        },
        {
          type: 'concept',
          label: 'Front-Loaded Risk',
          heading: 'Tackling All Four Risks Before Production Code',
          body:
            'Continuous Discovery separates strong ideas from weak ones rapidly, feeding Delivery a validated product backlog. Before engineers commit to production scale, the trio answers four explicit risk questions:',
          bullets: [
            'Value Risk: will customers buy the solution or choose to use it?',
            'Usability Risk: can real users figure out how to complete the task without help?',
            'Feasibility Risk: can our engineers build it with available skills, data, and architecture?',
            'Business Viability Risk: does this solution work for Sales, Marketing, Finance, Legal, and Security?',
          ],
          takeaway:
            'Strong teams run 10 to 20 lightweight prototype experiments per week, learning at a fraction of the cost of production engineering.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 24; Ch. 8, pp. 26–28' },
          ],
          practicalExample: PILLAR_1_PRACTICAL_EXAMPLES['1.1-c5'],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Conflating “MVP” with a Production V1 Release',
              symptom:
                'A team spends 3 to 6 months engineering a rough “Minimum Viable Product” that embarrasses Sales, only to learn customers do not want the core value.',
              spotIt:
                'Check how long it took to put your core idea in front of five real target users: hours or days (a prototype), or months (a production build)?',
              fixIt:
                'Follow Cagan’s rule: “The MVP should be a prototype, not a product.” Use throwaway prototypes, concierge tests, and feasibility spikes in Discovery, and reserve production engineering for validated winners.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 23; Ch. 8, pp. 29–30' },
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
                'Neil McElroy’s 1931 P&G memo defined a “Brand Man” who visited weak territories in person to learn why customers were not buying. Decades later, former P&G Brand Man Scott Cook co-founded Intuit in 1983.',
              mechanism:
                'Competing against bloated finance software, Intuit modeled Quicken after a simple paper checkbook and launched “Follow Me Home,” asking buyers for permission to watch them install and use Quicken at home.',
              outcome:
                'Firsthand observation uncovered everyday friction competitors missed in lab specifications, turning Quicken into a breakout category leader and setting the template for modern software discovery.',
              citations: [
                { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 5–10' },
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 44–51' },
              ],
            },
            {
              title: 'Yuji Yokoya’s 53,000-Mile Genchi Genbutsu Road Trip & Holistic Product',
              organization: 'Toyota Motor Corporation (2004 Sienna) & Holistic User Experience (UX)',
              context:
                'Chief engineer Yuji Yokoya had to redesign the Toyota Sienna for North America with almost no firsthand experience driving there. His field immersion echoes Mkrtchyan and Cagan’s rule that product spans the entire online and offline “Product Promise.”',
              mechanism:
                'Practicing Toyota’s Genchi Genbutsu (“go and see for yourself”), Yokoya drove over 53,000 miles across all 50 U.S. states, 13 Canadian provinces and territories, and Mexico, observing real families end to end.',
              outcome:
                'Direct field empathy drove practical ergonomic upgrades and strong sales growth, proving why empowered teams own the holistic experience (support, fulfillment, offline seams) rather than User Interface (UI) screens alone.',
              citations: [
                { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–8' },
                { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 15–17, 48–49' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 25–26' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-1-1-3',
        prompt: 'Inside Marty Cagan’s flat empowered product trio, which primary discovery risk does each specialist take the lead on tackling?',
        options: [
          { id: 'a', label: 'The Product Manager owns Value and Viability, the Product Designer owns Usability, and Engineering leads Feasibility risk.' },
          { id: 'b', label: 'The Product Manager owns Scope and Dates, the Product Designer owns Brand Colors, and QA leads all post-launch Value tests.' },
          { id: 'c', label: 'The Engineering Manager assigns all four risks to the Tech Lead so Product Managers focus strictly on stakeholder roadmaps.' },
        ],
        correctOptionId: 'a',
        explanation:
          'While the trio collaborates daily, accountability is crystal clear: the Product Manager owns Value and Business Viability, the Product Designer owns Usability, and the Engineers own Feasibility.',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 24; Ch. 8, pp. 26–28' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'These five sources span more than a century, from a 1911 steel mill to modern technology companies. Comparing them clarifies where upfront planning ends and continuous discovery begins.',
    perspectives: [
      {
        bookShortTitle: 'Scientific Management',
        author: 'Frederick W. Taylor',
        location: 'Intro, Ch. 1–2',
        coreStance:
          'Centralize planning and time-motion science in management; issue explicit written daily tasks to specialized executors.',
        bestAppliedWhen:
          'Work is physical, repetitive, and deterministic, so one optimal procedure can be measured once and standardized.',
        blindSpotOrLimit:
          'Assumes customer value and requirements are 100% certain upfront; fails rapidly under market, UX, or technical ambiguity.',
      },
      {
        bookShortTitle: 'Empower Part C',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 1–17',
        coreStance:
          'Match the lifecycle to uncertainty: Waterfall fits small, fully known specs; Spiral fits high-risk outsourcing; Agile values fit evolving software.',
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
          'Great products require empowering product leadership, holistic online and offline “product promises,” and firsthand customer obsession.',
        bestAppliedWhen:
          'Diagnosing organizational maturity (including B2B and non-Silicon-Valley firms) and fixing broken offline or service promises.',
        blindSpotOrLimit:
          'Augmented-product touchpoints (support, logistics) often sit outside one team’s direct control and require cross-functional influence.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 1, Ch. 6–9',
        coreStance:
          'Reject Waterfall-in-Agile; organize durable, autonomous missionary teams testing 10 to 20 prototypes a week across four risks before production code.',
        bestAppliedWhen:
          'Building technology products in competitive or uncertain markets where speed of validated learning determines survival.',
        blindSpotOrLimit:
          'Requires genuine executive trust, strong trio talent, and deliberate adaptation when teams are distributed rather than co-located.',
      },
    ],
    decisionRule:
      'Use linear upfront planning (Taylor or Waterfall) only when both the customer and exact solution are completely known, such as fixed regulatory migrations. Whenever Value, Usability, Feasibility, or Business Viability is uncertain, switch to Dual-Track Discovery and Delivery. Test cheap prototypes before committing engineering sprints.',
  },

  actionChecklist: {
    intro:
      'Try these five checks on your own team this week. Mark each item off as you inspect real work artifacts rather than slide decks.',
    items: [
      {
        id: 'pb-1-1-1',
        phase: 'Audit',
        action: 'Map your last 3 shipped features against the Feature Factory cascade vs. Dual-Track Discovery.',
        verification: 'Write down the exact date real target users first touched each idea: before or after production coding started.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 15–21' },
      },
      {
        id: 'pb-1-1-2',
        phase: '4-Risk Check',
        action: 'Run a quick 4-Risk pre-flight check on your next uncommitted initiative before sprint grooming.',
        verification: 'List one concrete piece of evidence (or open test) for Value, Usability, Feasibility, and Business Viability.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 24; Ch. 8, p. 27' },
      },
      {
        id: 'pb-1-1-3',
        phase: 'Trio Setup',
        action: 'Bring your Product Designer and Tech Lead into your next customer call and problem-framing session.',
        verification: 'Replace requirements-over-the-wall handoffs with shared problem framing and joint prototype options.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 24; Ch. 9, p. 35' },
      },
      {
        id: 'pb-1-1-4',
        phase: 'Go & See',
        action: 'Schedule two firsthand customer observations in their actual work setting (Genchi Genbutsu / Follow Me Home).',
        verification: 'Observe live workflow friction directly, including offline support, billing, or fulfillment seams, instead of relying on secondhand summaries.',
        citation: { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–10' },
      },
      {
        id: 'pb-1-1-5',
        phase: 'Pilot Shift',
        action: 'If stuck in a feature factory, propose one scoped Pilot Team measured on a single business outcome instead of a feature ship date.',
        verification: 'Align leadership to evaluate one durable team on moving a customer or business metric across multiple discovery-delivery iterations.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 9, p. 39' },
      },
    ],
  },

  nextTopicId: '1.2',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      /* ─── Part 1: Key Concepts (4 questions) ─── */
      {
        id: 'q1-1-c1',
        category: 'conceptual',
        prompt:
          'Why did Frederick Taylor’s “planning room vs. execution floor” division boost Bethlehem Steel’s pig-iron output (12.5 to 47.5 tons/day), yet cause chronic failure when copied into modern tech product teams?',
        options: [
          {
            id: 'a',
            label:
              'Pig-iron loading had one deterministic method knowable upfront, whereas tech products face steep uncertainty across value, UX, and tech.',
            explanation:
              'Correct. Separating thinkers from doers works when one optimal procedure can be determined in advance. In software products, at least half of ideas fail and engineers and designers are primary sources of innovation, so upfront specs lock in wrong assumptions.',
          },
          {
            id: 'b',
            label:
              'Taylor ignored monetary bonuses for shop-floor workers, whereas modern tech teams require stock equity and variable pay to stay productive.',
            explanation:
              'Incorrect. Taylor explicitly paid 30% to 100% wage bonuses for meeting daily tasks and contrasted his model with ordinary “initiative and incentive” schemes. Pay structure was not why Taylorism fails in software.',
          },
          {
            id: 'c',
            label:
              'Taylor’s system strictly forbade measuring productivity metrics or experimenting, whereas empowered tech squads rely entirely on live tests.',
            explanation:
              'Incorrect. Taylor was obsessed with time-and-motion measurement and empirical testing. His limitation was measuring deterministic physical motions upfront rather than uncertain customer value.',
          },
          {
            id: 'd',
            label:
              'Software engineers refuse to follow written architecture specifications accurately once a cross-functional team scales past three developers.',
            explanation:
              'Incorrect. That three-engineer threshold is Mkrtchyan’s warning about informal “Code and Fix” hacking, not the reason Taylorist upfront specifications fail in software.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 19–32' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 18–20' },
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
              'Finance leaders intentionally apply overly high discount rates on software models, starving promising product bets of development capital.',
            explanation:
              'Incorrect. Cagan notes he supports business cases for major investments when evidence exists. The flaw is not finance math, but trying to forecast unknowable variables at ideation.',
          },
          {
            id: 'b',
            label:
              'Engineering squads refuse to supply sprint velocity estimates unless visual designers sign off full high-fidelity mockups and PRDs first.',
            explanation:
              'Incorrect. Experienced engineers resist estimating at ideation because no solution has been designed yet. Forcing them into t-shirt sizing is a symptom of the broken process, not the root cause.',
          },
          {
            id: 'c',
            label:
              'Projected revenue and engineering cost stay unknowable before discovery: revenue depends on solution quality and cost on architecture.',
            explanation:
              'Correct. Cagan calls knowing what we cannot know one of the most important lessons in product work. Playing the upfront business-case game manufactures false precision over two unknowable variables.',
          },
          {
            id: 'd',
            label:
              'Upfront ROI spreadsheets directly violate the Agile Manifesto’s strict ban on financial planning, margin models, or quarterly revenue goals.',
            explanation:
              'Incorrect. Empowered product teams care deeply about business outcomes and Business Viability risk. They simply validate solutions cheaply before treating speculative forecasts as fact.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 18' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 7, 31–32' },
        ],
      },
      {
        id: 'q1-1-c3',
        category: 'conceptual',
        prompt:
          'In Cagan’s “Beyond Lean and Agile” operating model, what are the Four Product Risks that Continuous Discovery must address BEFORE writing production code, and what is Discovery’s primary output?',
        options: [
          {
            id: 'a',
            label:
              'Schedule, Budget, Scope, and Quality risks; output is a signed Product Requirements Document (PRD) for Delivery.',
            explanation:
              'Incorrect. Schedule, Budget, Scope, and Quality come from Waterfall project management, and static PRDs reflect sequential handoffs rather than collaborative discovery.',
          },
          {
            id: 'b',
            label:
              'Value, Usability, Feasibility, and Business Viability risks; output is a validated product backlog for Delivery.',
            explanation:
              'Correct. Discovery tests whether users want it (Value), can use it (Usability), engineers can build it (Feasibility), and the business can support it (Business Viability), feeding a validated backlog into Delivery.',
          },
          {
            id: 'c',
            label:
              'Market, Technology, Pricing, and Brand risks; output is a production Minimum Viable Product shipped to customers.',
            explanation:
              'Incorrect. Production-ready software is the output of Delivery, not Discovery. Cagan warns that discovery MVPs should be inexpensive prototypes rather than production releases.',
          },
          {
            id: 'd',
            label:
              'Acquisition, Activation, Retention, and Referral risks; output is a ranked quarterly feature roadmap for teams.',
            explanation:
              'Incorrect. Those are Acquisition, Activation, Retention, Referral, and Revenue (AARRR) growth stages (covered in Pillar 5), not the four discovery risks, and discovery replaces output roadmaps.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 24; Ch. 8, pp. 27–30' },
        ],
      },
      {
        id: 'q1-1-c4',
        category: 'conceptual',
        prompt:
          'Why does Marty Cagan insist that “the MVP should be a prototype, not a product,” even while endorsing Eric Ries’s Lean Startup principles?',
        options: [
          {
            id: 'a',
            label:
              'Prototypes require zero engineering involvement upfront, freeing developers to spend full sprint capacity clearing legacy technical debt.',
            explanation:
              'Incorrect. Cagan stresses that engineers must participate daily in discovery, including building feasibility and live-data prototypes, because engineers are a primary source of innovation.',
          },
          {
            id: 'b',
            label:
              'Clickable prototypes pass usability checks automatically, allowing teams to launch production code right after internal design sign-off.',
            explanation:
              'Incorrect. Prototypes exist specifically to fail quickly and cheaply in front of real users (10 to 20 tests a week), never to rubber-stamp internal stakeholder sign-off.',
          },
          {
            id: 'c',
            label:
              'Eric Ries’s Lean Startup framework strictly forbids writing any prototype code prior to achieving verified Product-Market Fit.',
            explanation:
              'Incorrect. Cagan endorses Ries’s Lean Startup focus on rapid validated learning. His objection is the waste triggered by calling a test a “Product,” not writing prototype code (feasibility and live-data prototypes regularly use code).',
          },
          {
            id: 'd',
            label:
              'Calling a test a “product” pushes teams into months of production engineering before learning, creating waste and half-baked launches.',
            explanation:
              'Correct. Production software demands reliability, security, scale, and supportability. Spending months to build that just to test an unproven idea violates Lean’s core goal of minimizing waste when a prototype teaches the same lesson in days.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 27–30' },
        ],
      },

      /* ─── Part 2: Real-World Scenarios (3 questions) ─── */
      {
        id: 'q1-1-s1',
        category: 'scenario',
        prompt:
          'Your B2B fintech VP of Sales returns from a conference demanding a brand-new cryptocurrency payout module on next quarter’s roadmap, saying “Two prospects asked for it. Commit to a June 30 ship date and let your Scrum team sprint.” What is the strongest empowered response?',
        contextBox: {
          label: 'Constraints',
          content:
            'Your engineering team already has 6 weeks of high-impact core checkout reliability work queued. Legal and Compliance have not reviewed crypto settlement rules, and nobody has interviewed the prospects beyond a 5-minute booth chat.',
        },
        options: [
          {
            id: 'a',
            label:
              'Add the crypto module directly to the Q2 roadmap with a June 30 commitment, and ask engineers to cover core checkout through overtime.',
            explanation:
              'Incorrect. Blindly placing sales specials onto an output roadmap replicates Mkrtchyan’s Skrill failure case (~80% failure rate) and ignores unexamined Value, Feasibility, and Business Viability (Legal) risks.',
          },
          {
            id: 'b',
            label:
              'Reject the Sales VP’s request outright because sales-driven ideas lack discovery rigor and only the product squad should originate bets.',
            explanation:
              'Incorrect. Good ideas can come from anywhere, including Sales, and dismissive rejection erodes stakeholder trust. The flaw is committing to a build date before discovery, not listening to Sales.',
          },
          {
            id: 'c',
            label:
              'Run timeboxed discovery with Design, Engineering, and Legal first: interview prospects, test compliance viability, and prototype early.',
            explanation:
              'Correct. This respects Sales’s market signal while applying Cagan’s principles and Genchi Genbutsu: test Value, Usability, Feasibility, and Business Viability (Legal) upfront together before promising delivery dates.',
          },
          {
            id: 'd',
            label:
              'Require Sales to submit a three-year ROI spreadsheet and engineering t-shirt sizes so leadership can rank dates at Friday’s review.',
            explanation:
              'Incorrect. That triggers Cagan’s Root Cause #2 (the upfront business-case game): neither revenue nor real engineering cost is knowable before discovering the solution and regulatory constraints.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 17–20; Ch. 7, p. 24' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–9' },
          { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–8' },
        ],
      },
      {
        id: 'q1-1-s2',
        category: 'scenario',
        prompt:
          'You join a 200-person SaaS company proud of its “Agile transformation.” Every squad runs two-week Scrum sprints with 95% on-time completion and 99.9% uptime. Yet quarterly churn is climbing and adoption of new releases sits below 12%. Where is the primary bottleneck?',
        options: [
          {
            id: 'a',
            label:
              'Engineering velocity is too slow; switch squads from Scrum to Kanban and enforce stricter daily standup and ticket tracking rules.',
            explanation:
              'Incorrect. The team already hits 95% sprint completion and 99.9% uptime. As Mkrtchyan notes, strong engineering output metrics mean little when shipped features fail to create customer value.',
          },
          {
            id: 'b',
            label:
              'The org runs Agile only for coding inside a Waterfall feature factory, shipping fast while leaving customer validation past launch.',
            explanation:
              'Correct. Cagan observes teams in this setup capture only about 20% of Agile’s value. Without Continuous Discovery upfront and outcome accountability after launch, high sprint velocity simply ships unvalidated features faster.',
          },
          {
            id: 'c',
            label:
              'QA regression testing is missing edge cases; add a centralized QA sign-off freeze after every third sprint to protect release quality.',
            explanation:
              'Incorrect. Adding an isolated downstream QA gate deepens Waterfall handoffs and slows feedback without addressing the 12% adoption (Value and Usability) failure.',
          },
          {
            id: 'd',
            label:
              'The Product Manager lacks formal authority over engineers; restructure reporting lines so developers report directly to Product.',
            explanation:
              'Incorrect. Cagan emphasizes flat product teams where engineers report to engineering managers and the Product Manager is nobody’s boss. Empowerment and discovery, not org-chart authority, are what is missing.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 20; Ch. 9, p. 35' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 6, 34' },
        ],
      },
      {
        id: 'q1-1-s3',
        category: 'scenario',
        prompt:
          'Your e-commerce mobile app has a fast checkout screen with 99.95% uptime and strong usability scores. Yet repeat purchase retention dropped 18% last month because third-party parcel returns take 14 days and support asks buyers to email PDF receipts. How should an empowered Product Manager respond?',
        options: [
          {
            id: 'a',
            label:
              'Treat returns strictly as an Operations and Support issue because software product scope ends once the checkout confirmation loads.',
            explanation:
              'Incorrect. Both Cagan (Holistic Product: for e-commerce, product covers fulfillment and returns) and Mkrtchyan (Holistic UX and Product Promise) reject narrowing product scope to UI screens alone.',
          },
          {
            id: 'b',
            label:
              'Redesign the checkout confirmation typography, visual polish, and copy to lift buyer trust and offset post-purchase return friction.',
            explanation:
              'Incorrect. Mkrtchyan warns against confusing visual UI polish with holistic UX: nicer screens cannot repair a broken offline product promise, just as a sleek Uber app cannot rescue a smoke-filled ride.',
          },
          {
            id: 'c',
            label:
              'Discount average basket prices by 15% during peak seasons to offset slow refunds until Operations hires additional support agents.',
            explanation:
              'Incorrect. Mkrtchyan warns in Part A that discounting as a crutch traps teams in a destructive price war and signals lower quality without fixing the customer’s root return pain.',
          },
          {
            id: 'd',
            label:
              'Own the broken returns seam inside Holistic Product scope: investigate firsthand and co-design self-serve tracking with Operations.',
            explanation:
              'Correct. Cagan defines an e-commerce product as everything except the actual merchandise sold (including fulfillment and returns), and Mkrtchyan shows that breaking any augmented-product promise drives churn even when core software works well.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 25–26' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 15–17, 25–26, 32' },
        ],
      },

      /* ─── Part 3: Spot the Mistake (2 questions) ─── */
      {
        id: 'q1-1-a1',
        category: 'anti-pattern',
        prompt:
          'Read the internal product team kickoff memo below. Which combination of Feature-Factory flaws is embedded in this plan?',
        contextBox: {
          label: 'Flawed Plan — Q3 Project Kickoff Memo',
          content:
            '“Leadership finalized the Q3 Roadmap based on each feature’s ROI score. Team Alpha (assembled specifically for this 10-week project before rotating back to core squads) will execute the Smart Invoicing module. Week 1: Product Owner documents full Jira stories from the exec brief. Week 2: Design applies final visual polish to those specs. Weeks 3–9: Engineering builds in Scrum sprints. Week 10: Ship to 100% of users; team celebrates project completion and disbands.”',
        },
        options: [
          {
            id: 'a',
            label:
              'Temporary mercenary staffing, output completion without outcome ownership, waterfall handoffs, and validation deferred past launch.',
            explanation:
              'Correct. This memo combines multiple Cagan Root Causes: speculative ROI ranking, a mercenary project team that disbands at launch (“orphaned project”), Product Owner as scribe, lipstick-on-the-pig Design, excluded engineers, and customer risk deferred to Week 10.',
          },
          {
            id: 'b',
            label:
              'Packing an entire Smart Invoicing module into one 10-week release instead of splitting it across two fixed quarterly roadmaps.',
            explanation:
              'Incorrect. Splitting an unvalidated executive brief across two fixed quarterly roadmaps keeps every root cause intact: no discovery prototypes, late Design styling, and mercenary handoffs.',
          },
          {
            id: 'c',
            label:
              'Running two-week Scrum sprints instead of a formal Spiral lifecycle for a ten-week invoicing software initiative with fixed scope.',
            explanation:
              'Incorrect. Swapping Scrum for Spiral would not fix top-down unvalidated requirements, siloed Design handoffs, or disbanding the team on launch day.',
          },
          {
            id: 'd',
            label:
              'Allocating only one week to Jira stories instead of completing a month-long enterprise PRD sign-off across all business units first.',
            explanation:
              'Incorrect. Extending upfront PRD writing deepens Waterfall waste instead of validating user value and usability early through collaborative prototypes.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 16–21; Ch. 9, pp. 38–39' },
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–9' },
        ],
      },
      {
        id: 'q1-1-a2',
        category: 'anti-pattern',
        prompt:
          'Review this Product Director’s hiring and operating charter from a growing tech company. What fundamental flaw do both Cagan and Mkrtchyan diagnose here?',
        contextBox: {
          label: 'Flawed Plan — Product Org Charter',
          content:
            '“Our Product Management organization exists to serve the business: capture stakeholder requests from Sales, Finance, and the CEO, convert them into unambiguous acceptance criteria, and guarantee engineering hits committed dates. Because our executives already speak to enterprise buyers at trade shows, product managers should stay at their desks managing Jira backlogs so they don’t slow down delivery.”',
        },
        options: [
          {
            id: 'a',
            label:
              'Omitting a dedicated Delivery Manager to track Jira sprint burn-down velocity charts and coordinate weekly executive status syncs.',
            explanation:
              'Incorrect. Adding a Delivery Manager on top of a request-taking backlog factory leaves the broken operating model and missing customer discovery untouched.',
          },
          {
            id: 'b',
            label:
              'Reducing product work to internal ticket transcription, banning firsthand Genchi Genbutsu, and eliminating real team empowerment.',
            explanation:
              'Correct. Mkrtchyan’s 84-company study flagged this exact trap: 63 of 84 firms saw product as “serving the business” and 52 conflated it with project management. Relying on secondhand trade-show summaries violates Genchi Genbutsu and drives high-cost misses.',
          },
          {
            id: 'c',
            label:
              'Failing to separate B2B economic buyers from B2C consumer end users inside the annual department hiring plan and headcount budget.',
            explanation:
              'Incorrect. While B2B buyers and end users differ, the core failure here is reducing product management to internal request-taking and cutting teams off from real customers.',
          },
          {
            id: 'd',
            label:
              'Assigning acceptance criteria drafting to product managers instead of delegating every edge-case requirement straight to manual QA.',
            explanation:
              'Incorrect. Clarifying edge cases is a minor slice of delivery support. The fatal flaw is turning request-transcription into 100% of the job and eliminating discovery.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4, 6–9, 36–38' },
          { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 7–8' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 17–19; Ch. 9, pp. 34, 39' },
        ],
      },
    ],
  },
};
