import type { LessonContent } from '../../types/course';

export const TOPIC_2_3: LessonContent = {
  topicId: '2.3',
  tagline:
    'Score underserved opportunities quantitatively with Importance vs. Satisfaction, anticipate Kano Drift across Must-Haves, Performance, and Delighters, and frame bets cleanly via Opportunity Assessments, Customer Letters, and Startup Canvases.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why "Me-Too" Feature Parity Never Makes Customers Switch—and How to Spot 10× Opportunities',
    problem:
      'Even after uncovering real customer pain, most product teams spread engineering thinly across low-impact gaps, chase shiny delighters while trailing rivals on table stakes, or polish business-model canvases while ignoring Value Risk. Dan Olsen and Marty Cagan pair rigorous quantitative opportunity math with focused strategic framing so every sprint targets demonstrably superior customer value.',
    outcomes: [
      'Quantify customer value delivered and opportunity headroom using Olsen’s Importance × (1 − Satisfaction) area math and Ulwick’s JTBD Opportunity Score.',
      'Build a differentiated Value Proposition Matrix across Must-Haves, Performance Benefits, and Delighters—projecting Kano Drift and future competitors ("Now" vs. "In 1 Year").',
      'Select the right discovery framing artifact—Opportunity Assessment, Customer Letter, or Startup Canvas—while attacking Value Risk first.',
    ],
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4–5, pp. 45–76' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–190' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01 — Importance vs. Satisfaction & Opportunity Math
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Opportunity Math',
      title: 'Scoring Underserved Needs: Importance vs. Satisfaction & Opportunity Math',
      lead: 'Not all customer complaints deserve engineering sprints. Quantifying Importance against current Satisfaction separates high-value upper-left goldmines from low-importance traps.',
      blocks: [
        {
          type: 'quote',
          quote:
            'That’s right; you can make progress with a sample size of zero... Before you do your first customer interview, you can form hypotheses about what needs are most important to your target customers.',
          attribution: 'Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 4, pp. 55–56',
          },
        },
        {
          type: 'concept',
          label: 'Separating problem & solution axes',
          heading: 'The Importance vs. Satisfaction 2×2 & Disruptive Satisfaction Shifts',
          body:
            'Built by Dan Olsen while leading Quicken, the Importance vs. Satisfaction 2×2 separates Problem Space (how important a need is on a 5-point unipolar scale) from Solution Space (how satisfied customers feel today on a 7-point bipolar scale).\n\nImportance stays steady for decades, whereas 10× disruptions (Walkman → iPod → iPhone) push old leaders leftward overnight. You do not need 1,000 surveys to begin—plot hypotheses on Day 1 ("Sample Size of Zero") and quantify 15–25 interviews ("Quant on Qual"):',
          bullets: [
            'Upper Left (High Importance, Low Satisfaction): Underserved goldmine (Uber disrupting unreliable taxis).',
            'Upper Right (High Importance, High Satisfaction): Crowded mature market (Excel spreadsheets).',
            'Bottom Half (Low Importance): Ignore regardless of how unhappy users look.',
          ],
          takeaway:
            'Hunt in the Upper-Left quadrant (High Importance, Low Satisfaction)—and never wait for 1,000 survey responses before plotting and testing your initial hypotheses.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 45–56' }],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Ranking Four Expense-App Ideas After 24 Customer Interviews',
            context:
              'A small business expense app scores patterns from 24 controller interviews so engineering builds what matters most first.',
            columns: ['Customer Need', 'Importance', 'Current Satisfaction', 'Opportunity Score & Plan'],
            rows: [
              {
                label: 'Spot broken policy receipts automatically',
                badge: 'Pick #1',
                cells: ['9/10', '3/10', '63% opportunity — Upper-left goldmine; main Q3 focus.'],
                tone: 'green',
              },
              {
                label: 'Submit travel receipts in under 60 sec',
                badge: 'Pick #2',
                cells: ['8.2/10', '5.5/10', '37% opportunity — Strong next upgrade once #1 lands.'],
                tone: 'green',
              },
              {
                label: 'Custom colors on PDF reports',
                cells: ['5.3/10', '4.1/10', '31% opportunity — Defer; noisy low-importance trap.'],
                tone: 'yellow',
              },
              {
                label: 'Approve standard payouts reliably',
                cells: ['10/10', '9.8/10', '2% opportunity — Protect reliability; already won.'],
                tone: 'neutral',
              },
            ],
            whatThisPrevents:
              'Stops the team from fixing the lowest satisfaction bar (PDF themes) when buyers barely care about it.',
            takeaway:
              'Multiply Importance by room-to-improve so high-value pain beats loud minor complaints.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–62' }],
          },
        },
        {
          type: 'visual',
          visualId: 'importance-satisfaction-explorer',
        },
        {
          type: 'concept',
          label: 'Breaking equal-gap ties',
          heading: 'Comparing Gap Analysis, Ulwick’s JTBD Score & Olsen’s Visual Area Math',
          body:
            'Three simple math rules turn Importance and Satisfaction into a clear priority list—and show why naive subtraction tricks teams into building the wrong work.\n\nWeighting Importance breaks equal-gap ties cleanly: when Need A scores Importance 10 / Satisfaction 5 and Need B scores Importance 6 / Satisfaction 1, both subtract to 5—yet Need A matters nearly twice as much to buyers:',
          bullets: [
            'Simple Gap (Importance − Satisfaction): Flawed because 10 − 5 = 5 ties 6 − 1 = 5 despite huge importance differences.',
            'Ulwick’s JTBD Score (Importance + Max(I − S, 0) on 0–10, max 20): Breaks the tie cleanly (15 beats 11; scores >15 shine).',
            'Olsen’s Visual Area Math (0.0–1.0): Customer Value = I × S; Opportunity = I × (1 − S); Added Value = I × (Sat_after − Sat_before).',
          ],
          takeaway:
            'Use Olsen’s rectangle area formula—Importance × (1 − Satisfaction)—or Ulwick’s JTBD Opportunity Score so high-importance gaps always beat noisy low-importance complaints.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–63' }],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Why Plain Subtraction (I − S) Mis-Ranks Two Candidate Features',
            context:
              'A team compares Idea A (Importance 10, Satisfaction 5) against Idea B (Importance 6, Satisfaction 1) on a 0–10 scale.',
            columns: ['Scoring Formula', 'Idea A (Imp 10, Sat 5)', 'Idea B (Imp 6, Sat 1) & Winner'],
            rows: [
              {
                label: 'Simple Gap (I − S)',
                cells: ['10 − 5 = 5', '6 − 1 = 5 (Broken tie—hides that Idea A matters far more)'],
                tone: 'red',
              },
              {
                label: 'Ulwick JTBD Score',
                badge: 'Clear Winner',
                cells: ['10 + 5 = 15 (Very Attractive)', '6 + 5 = 11 (Moderate — Idea A wins clearly)'],
                tone: 'green',
              },
              {
                label: 'Olsen Visual Area Math',
                cells: [
                  'Ceiling I = 1.0 · Room left = 50% · Moving Sat to 9/10 adds 0.40 value',
                  'Ceiling I = 0.6 · Compare realistic Sat lift against Idea A’s higher ceiling',
                ],
                tone: 'yellow',
              },
            ],
            whatThisPrevents:
              'Stops equal-gap math tricks from letting medium-importance wishes bump aside high-stakes customer pain.',
            takeaway:
              'Weight Importance via Ulwick’s formula or Olsen’s rectangle area instead of raw subtraction.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–63' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Uber’s Upper-Left Goldmine & Portable Music’s 50-Year Axis Shift',
              organization: 'Uber vs. Taxis & Sony Walkman → Apple iPod → iPhone',
              context:
                'Getting reliably from Point A to Point B was high importance for decades, yet taxi satisfaction was dismal (late arrivals, uncertain fares, payment friction).',
              mechanism:
                'Uber attacked that upper-left gap with live GPS ETAs, upfront estimates, two-way ratings, and card-on-file exit—reaching >$1B gross run-rate and $40B valuation by 2014. Similarly, portable music shifted from Transistor Radio → Walkman (disruptive) → Discman (incremental) → iPod (70%+ share, disruptive) → iPhone.',
              outcome:
                'Customer importance barely budges across decades while 10× disruptions repeatedly shove incumbent satisfaction scores far to the left.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 48–52' }],
            },
            {
              title: 'Olsen’s Real 13-Feature Survey: Why 55% Beat 41%',
              organization: 'Dan Olsen Live Product Survey',
              context:
                'Surveying real users across 13 product features revealed a star feature at 100% Importance / 98% Satisfaction alongside several weaker bars.',
              mechanism:
                'Rather than jumping on the single lowest satisfaction bar (41% Sat, only 53% Imp → 0.31 Opp), Olsen multiplied by Importance and targeted Feature X (82% Imp, 55% Sat → 0.37 Opp).',
              outcome:
                'Engineering capacity went to the largest net customer-value opportunity instead of the loudest low-importance flaw.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–55, 61–62' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Chasing the Lowest Satisfaction Bar—or Waiting for 1,000 Survey Responses',
              symptom:
                'Teams sort backlogs purely by lowest CSAT bar regardless of Importance, or stall v1 discovery waiting for statistically significant survey sample sizes.',
              spotIt:
                'Prioritization spreadsheets lack an Importance multiplier, or nobody plots hypotheses before recruiting hundreds of respondents.',
              fixIt:
                'Compute Importance × (1 − Satisfaction), start with a Sample Size of Zero hypothesis plot, and run Quant on Qual across 15–25 interviews.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–56, 61–62' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-3-1',
        prompt:
          'Using Dan Olsen’s Opportunity formula (Importance × (1 − Satisfaction)), which customer need represents the largest opportunity to add customer value?',
        options: [
          { id: 'a', label: 'Need A: 100% Importance, 95% Satisfaction (0.05).' },
          { id: 'b', label: 'Need B: 70% Importance, 70% Satisfaction (0.21).' },
          { id: 'c', label: 'Need C: 90% Importance, 30% Satisfaction (0.63 — 3× Need B’s opportunity headroom).' },
        ],
        correctOptionId: 'c',
        explanation:
          'Need C yields 0.90 × (1 − 0.30) = 0.63, creating three times the opportunity headroom of Need B (0.21) and over twelve times Need A (0.05).',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 60–61' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Kano Drift & Differentiated Value Propositions
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Kano & Value Prop',
      title: 'Kano Drift & Designing a Differentiated, Future-Proof Value Proposition',
      lead: 'Adding every good idea creates a bloated Swiss Army knife nobody wants. Use the Kano Model to separate table stakes from real differentiators—and skate to where the competitive puck will be in 12 months.',
      blocks: [
        {
          type: 'quote',
          quote:
            'People think focus means saying yes to the thing you’ve got to focus on. But that’s not what it means at all. It means saying no to the hundred other good ideas that there are... Innovation is saying no to 1,000 things.',
          attribution: 'Steve Jobs, cited in Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 5, p. 68',
          },
        },
        {
          type: 'concept',
          label: 'Three curves & two laws',
          heading: 'The Kano Model’s Three Benefit Categories, Hierarchy & Inevitable Drift',
          body:
            'Noriaki Kano’s Model maps how well you meet a customer need against how delighted or frustrated users feel. Two practical laws govern every product strategy: Kano Hierarchy (never sacrifice basic Must-Haves or core speed to ship shiny Delighters) and Kano Drift (yesterday’s delighters become expected table stakes tomorrow):\n\nNotice how quickly features slide down those curves—minivan cup holders and in-car GPS started as magic Delighters and ended up mandatory checkboxes:',
          bullets: [
            'Must-Haves (Table Stakes): Missing car seat belts kills the deal; adding 100 seat belts adds zero extra delight.',
            'Performance ("More Is Better"): Satisfaction climbs steadily with speed, accuracy, or battery life.',
            'Delighters ("Unexpected Wow"): Zero frustration if missing, massive buzz if present—until rivals copy them.',
          ],
          takeaway:
            'Never trade away a Must-Have or core Performance baseline to ship a clever Delighter—and continuously replenish your delighter pipeline as Kano Drift commoditizes yesterday’s magic.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' }],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Watching Video-Call Features Slide Down the Kano Drift Clock',
            context:
              'A remote-meeting team compares where each capability sits today versus where competitor copying will push it in two years.',
            columns: ['Capability', 'Kano Role Today (+24 Months)', 'What to Do Now'],
            rows: [
              {
                label: 'Clear audio & 1-click join',
                cells: ['Must-Have today → Must-Have later', 'Deliver rock-solid basics; never waste extra sprints polishing past table stakes.'],
                tone: 'neutral',
              },
              {
                label: 'Background noise removal & weak-Wi-Fi call clarity',
                cells: ['Performance today → Must-Have later', 'Keep pushing best-in-class quality since customers feel lag immediately.'],
                tone: 'yellow',
              },
              {
                label: 'Auto follow-up notes + calendar next steps',
                badge: 'Drifting Fast',
                cells: ['Delighter today → Performance later', 'Use to win switchers now while prototyping next year’s wow moment.'],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Stops the team from getting caught flat-footed when big suites add today’s signature delighter for free.',
            takeaway:
              'Put every delighter on an 18-month drift clock so your next standout benefit is already in testing.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' }],
          },
        },
        {
          type: 'concept',
          label: 'Strategy means saying no',
          heading: 'Building a Focused Value Proposition Matrix & "Skating to Where the Puck Will Be"',
          body:
            'Real strategy means choosing what you will NOT build—avoiding the bloated Swiss Army knife trap. Olsen’s Value Proposition Matrix lines up your product against every major rival (including pen and paper) across Must-Haves, Performance Benefits, and Delighters.\n\nMatch every Must-Have, pick just one or two Performance dimensions where you aim to be the clear best while deliberately conceding less vital rows, and add "Now" vs. "In 1 Year" columns so converging platforms never blindside you:',
          bullets: [
            'Must-Haves: Hit Yes across every table stake buyers refuse to give up.',
            'Performance Benefits: Play offense on 1–2 rows (High) and intentionally leave non-core rows Low.',
            'Future Column ("In 1 Year"): Forecast rivals and converging platforms like smartphones before they absorb your wedge.',
          ],
          takeaway:
            'A real value proposition names both where you will play offense (1–2 best-in-class Performance Benefits + unique Delighters) and which rival dimensions you will deliberately cede.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 67–76' }],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Focused Value Proposition Grid: Restaurant Checkout App ("Now → 1 Year")',
            context:
              'A nimble café register app decides where to outshine clunky legacy registers—and which complex features to deliberately skip.',
            columns: ['Benefit (Kano)', 'Legacy Register (Now → 1 Yr)', 'Our App (Now → 1 Yr)', 'Strategic Decision'],
            rows: [
              {
                label: 'Card payments & printed receipts',
                badge: 'Must-Have',
                cells: ['Yes → Yes', 'Yes → Yes', '9/10 — Match reliably as basic table stakes.'],
                tone: 'neutral',
              },
              {
                label: 'Table-turn checkout speed',
                badge: 'Offense #1',
                cells: ['Medium → Medium', 'High → High', '10/10 — Beat legacy speed decisively (primary wedge).'],
                tone: 'green',
              },
              {
                label: 'Multi-city warehouse catering ERP',
                badge: 'Say No',
                cells: ['High → High', 'Low → Low', '2/10 — Intentionally cede to keep small cafés fast.'],
                tone: 'yellow',
              },
              {
                label: '1-tap phone split-bill + tip prompt',
                badge: 'Delighter',
                cells: ['No → Yes (copied)', 'Yes → Instant Shift Payouts', '8/10 — Next delighter planned before rivals copy QR split.'],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Stops the "High on every single row" fantasy and prepares the next delighter before legacy rivals copy Version 1.',
            takeaway:
              'If your competitor chart marks "High" on every benefit, you have a wish list instead of a strategy.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 72–76' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Google vs. "Not So Cuil" (2008–2010)',
              organization: 'Google Search & Cuil (Dan Olsen Case Study)',
              context:
                'Google dominated web search on PageRank Relevance plus speed Delighters (Google Suggest and Google Instant, saving 2–5 seconds/search since humans read at 30ms vs. typing at 300ms).',
              mechanism:
                'In 2008, Cuil launched boasting a 120-billion-page index (3× Google), magazine layout, and privacy—yet delivered poor relevance and slow response times.',
              outcome:
                'Because losing core Performance Benefits in an Upper-Right market renders novelty useless, Cuil shut down within two years.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 68–72' }],
            },
            {
              title: 'Cisco’s $590M Flip Video Camera Blindside',
              organization: 'Pure Digital Flip & Cisco vs. Apple iPhone 3GS',
              context:
                'Pure Digital’s compact Flip Video Camera earned huge Product-Market Fit in 2006 against bulky camcorders, leading Cisco to acquire it for $590M in 2009.',
              mechanism:
                'That exact year Apple launched the iPhone 3GS with built-in video recording and instant wireless sharing—eliminating the need to carry a second camera.',
              outcome:
                'Cisco shut down the Flip division just two years later—proving why every Value Proposition needs "In 1 Year" converging-platform forecasts.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, p. 75' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'The Cuil & Flip Traps — Trailing Core Performance or Ignoring Converging Platforms',
              symptom:
                'A challenger trumpets secondary vanity specs ("3× index") while lagging core performance, or builds a static matrix ignoring adjacent platform shifts.',
              spotIt:
                'Your competitive grid only shows "Today," avoids honest scores on the leader’s main performance driver, or claims "High" on every single row.',
              fixIt:
                'Match Must-Haves and core Performance baselines honestly, focus offense on 1–2 upper-left differentiators, and project "In 1 Year" platform convergence.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 71–76' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-3-2',
        prompt:
          'Why did the search engine Cuil fail within two years despite boasting an index three times larger than Google’s, a magazine-style display, and stronger privacy promises?',
        options: [
          {
            id: 'a',
            label:
              'Because Google quickly matched Bing’s daily homepage photography and kept default search settings inside popular web browsers.',
          },
          {
            id: 'b',
            label:
              'Because Cuil trailed Google on core Performance Benefits (search relevance and speed), making novelty magazine styling irrelevant.',
          },
          {
            id: 'c',
            label:
              'Because web search engines operate in an exception category where Kano Must-Haves and Performance curves rarely apply.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Olsen (Ch. 5, pp. 71–72) shows Cuil violated core Performance expectations: nobody switches search engines for a magazine layout when results are slow and irrelevant.',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 71–72' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03 — Framing Bets & Tackling Value Risk First
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Framing Bets',
      title: 'Framing Bets Before Building: Opportunity Assessments, Customer Letters & Startup Canvases',
      lead: 'Before your squad writes specs or prototypes, frame the bet at the right altitude—and beware the subtle trap of polishing business-model boxes while postponing Value Risk.',
      blocks: [
        {
          type: 'quote',
          quote:
            'I believe the major risk facing most efforts is value risk... to get someone to switch to our new product, it’s not enough that it’s comparable (sometimes referred to as feature parity), it must be demonstrably and substantially better.',
          attribution: 'Marty Cagan, INSPIRED (2nd Ed.)',
          citation: {
            bookId: 'inspired',
            bookShortTitle: 'Inspired',
            location: 'Ch. 37, p. 190',
          },
        },
        {
          type: 'concept',
          label: 'Right-sized framing',
          heading: 'Opportunity Assessment, Customer Letter & Startup Canvas',
          body:
            'Marty Cagan matches the size of your framing document to the size of your bet so squads align fast without writing 40-page requirements binders.\n\nEach of Cagan’s three lightweight tools prevents teams from jumping straight into UI feature lists before naming the target customer and measurable outcome:',
          bullets: [
            'Opportunity Assessment (Typical work, 15 minutes): Answers just 4 questions—Business Objective, Key Results, Customer Problem, Target Market.',
            'Customer Letter (Major redesigns, Nordstrom style): Imagined thankful letter from a persona to the CEO plus the CEO’s metrics reply.',
            'Startup Canvas (Brand-new product/startup): Lightweight 1-page map covering value, channels, pricing, and costs—redundant for routine product updates.',
          ],
          takeaway:
            'Match framing weight to risk: 4-question Opportunity Assessment for normal initiatives, persona Customer Letter for major redesigns, and Startup Canvas for brand-new businesses.',
          citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–188' }],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: '20-Minute Payroll Redesign Brief (4 Questions + Customer Letter)',
            context:
              'A payroll squad frames a self-serve tax filing upgrade before sketching a single wireframe.',
            sections: [
              {
                heading: 'Goal & Key Results (Opportunity Assessment Questions 1–2)',
                body: 'Goal: Cut seasonal support tickets while boosting self-serve retention.\nTargets: Cut tax tickets per 1,000 accounts by 45%; raise clean filing completion from 68% to 88%.',
              },
              {
                heading: 'Customer Problem & Target Group (Questions 3–4)',
                body: 'Problem: First-time small-business owners worry about mistyping state tax IDs and facing $500+ penalties.\nTarget: US 2–25 person firms running payroll without a dedicated HR manager.',
              },
              {
                heading: 'Imagined Customer Letter (Maya → CEO)',
                body: '"Last year I spent three panicked evenings double-checking state tax codes. Yesterday your guided pre-check verified my numbers in 4 minutes, caught a missing form, and gave me my Sunday back."',
              },
              {
                heading: 'Imagined CEO Note Back to the Squad',
                body: '"Tax-season support calls dropped 48% and saved $640K in temp help—more importantly, owners actually feel safe hitting Submit."',
              },
            ],
            whatThisPrevents:
              'Gets Design, Engineering, and Leadership aligned on real human stakes in 20 minutes instead of writing a bloated spec.',
            takeaway:
              'Lead with the human change and measurable business targets before touching a design tool.',
            citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–36, pp. 179–185' }],
          },
        },
        {
          type: 'visual',
          visualId: 'kano-value-prop-framing',
        },
        {
          type: 'concept',
          label: 'Conquer #1 risk first',
          heading: 'Cagan’s "Biggest Risk" Warning: Attack Value Risk Before Secondary Canvas Boxes',
          body:
            'Even with a clean 1-page Startup Canvas, Cagan spots a dangerous habit—especially among business-trained founders: spending weeks polishing familiar boxes (pricing tiers, ad channels, unit cost models) while leaving the tiny "Solution" box as "something the engineers will figure out."\n\nFor nearly every new product, the real killer is Value Risk: nobody switches from an existing habit for look-alike feature parity. Your Customer Letter or Canvas aligns coworkers internally—only putting rough prototypes in real customers’ hands tests Value Risk:',
          bullets: [
            'Substantially Better > Parity: Customers switch only when value beats their current habit decisively.',
            'Alignment ≠ Proof: Colleagues nodding at a Customer Letter never proves strangers will buy.',
            'Attack Value First: Clear Value Risk with prototypes before spending weeks optimizing pricing sheets.',
          ],
          takeaway:
            'A polished Startup Canvas or inspiring Customer Letter is an alignment tool, not demand validation—never spend weeks optimizing pricing and channels before proving customers love your solution.',
          citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, p. 184; Ch. 37, pp. 187–190' }],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Week-1 Reality Check: Are We Dodging Value Risk?',
            context:
              'A product lead reviews a new product squad’s kickoff plan to make sure secondary spreadsheets aren’t hiding core customer risk.',
            sections: [
              {
                heading: 'Check: Smallest Right-Sized Document',
                body: 'Rule: Did we pick a 4-question Assessment, Customer Letter, or Startup Canvas proportional to bet size instead of filling redundant boxes?',
              },
              {
                heading: 'Check: 70%+ of Weeks 1–3 on Customer Switch Proof',
                body: 'Rule: Are we putting rough mockups in front of real buyers to prove they prefer this over today’s habit—instead of tuning pricing sheets in spreadsheets?',
              },
              {
                heading: 'Check: Internal Applause Never Triggers Coding',
                body: 'Rule: Everyone agrees that loving our internal Customer Letter only creates team clarity—engineering holds production code until real users prove demand.',
              },
            ],
            whatThisPrevents:
              'Prevents spending six comfortable weeks modeling pricing and sales channels on a look-alike idea users ignore.',
            takeaway:
              'Put Value Risk first on Day 1: if buyers won’t switch from their current workaround, pricing tweaks cannot save the product.',
            citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, p. 184; Ch. 37, pp. 187–190' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Amazon’s Working Backward → Nordstrom’s Customer Letter',
              organization: 'Amazon & Nordstrom (Walker Lockhart / Marty Cagan)',
              context:
                'Large multi-objective redesigns routinely degenerate into disconnected feature checklists.',
              mechanism:
                'Walker Lockhart brought Amazon’s Working Backward press release to Nordstrom and upgraded it into a persona-authored Customer Letter plus CEO reply.',
              outcome:
                'Teams stayed focused on vivid human outcomes across multiple business metrics without prematurely dictating UI widgets.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, pp. 183–185' }],
            },
            {
              title: 'The MBA Founder’s Canvas Trap',
              organization: 'Startup Advisory Pattern (Marty Cagan)',
              context:
                'Business-trained founders frequently embrace 1-page Lean/Startup Canvases with enthusiasm.',
              mechanism:
                'Cagan observes founders perfecting channel math, pricing simulations, and COGS boxes while dismissing the tiny Solution box as "an exercise for engineers."',
              outcome:
                'Without a substantially better solution clearing Value Risk, every pricing and channel assumption collapses at launch.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Treating an Internal Press Release or Filled-In Canvas as Demand Validation',
              symptom:
                'Executives applaud a sharp Customer Letter or Startup Canvas in a boardroom and greenlight a 4-month production build plus pricing optimization.',
              spotIt:
                'A squad moves straight from framing doc sign-off into production sprints without testing Value Risk with real target users.',
              fixIt:
                'Use framing artifacts strictly for team alignment, then immediately test prototypes with target customers to prove demonstrably superior value over alternatives.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, p. 184; Ch. 37, pp. 188–190' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-3-3',
        prompt:
          'A startup founder with an MBA background spends four weeks perfecting pricing tiers, distribution margins, and cost projections on a Startup Canvas while delegating the "Solution" box to engineers. What primary warning from Marty Cagan (Ch. 37) applies?',
        options: [
          {
            id: 'a',
            label:
              'Startup Canvases work best when pricing tiers and cost assumptions are removed until Version 2 reaches scale.',
          },
          {
            id: 'b',
            label:
              'Founders avoid Value Risk by polishing familiar pricing boxes—yet without a far better solution, canvas math fails.',
          },
          {
            id: 'c',
            label:
              'New-product founders should replace the Startup Canvas with a 4-question Opportunity Assessment before validating pricing.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan warns in Ch. 37 (pp. 188–190) that Value Risk is the dominant existential threat: business-model optimization is academic until you prove a solution substantially better than feature parity.',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' }],
      },
    },
  ],

  authorComparison: {
    intro:
      'Olsen and Ulwick supply quantitative opportunity scoring and competitive Kano strategy, while Cagan adds right-sized discovery framing and ruthless Value-Risk discipline.',
    perspectives: [
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 4–5, pp. 45–76',
        coreStance:
          'Quantitative prioritization via Importance × (1 − Satisfaction), Kano classification & drift, and competitive Value Proposition matrices projected "Now" vs. "In 1 Year."',
        bestAppliedWhen:
          'Ranking competing customer needs, avoiding Cuil-style core-performance blindness, and forecasting converging tech shifts.',
        blindSpotOrLimit:
          'Focuses less on lightweight narrative alignment tools (Opportunity Assessments / Customer Letters) for large cross-team redesigns.',
      },
      {
        bookShortTitle: 'Ulwick JTBD (via Olsen)',
        author: 'Anthony Ulwick',
        location: 'Lean Product Playbook Ch. 4, pp. 57–58',
        coreStance:
          'Outcome-Driven Innovation scoring Importance + Max(Importance − Satisfaction, 0) (0–20 scale; >15 very attractive) across 50–150 finely articulated desired outcomes.',
        bestAppliedWhen:
          'Running large quantitative market surveys needing exact equal-gap tie-breaking math.',
        blindSpotOrLimit:
          'Heavy survey rigor can slow early v1 startups compared to Olsen’s Sample-Size-of-Zero / Quant-on-Qual posture.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 35–37, pp. 179–190',
        coreStance:
          'Right-sized narrative/visual framing (Opportunity Assessment, Customer Letter, Startup Canvas) paired with conquering Value Risk (substantially better than parity) before polishing business-model boxes.',
        bestAppliedWhen:
          'Aligning empowered product trios and stakeholders before discovery starts and curbing business-model procrastination.',
        blindSpotOrLimit:
          'Does not supply a quantitative Importance/Satisfaction scoring formula or Kano matrix.',
      },
    ],
    decisionRule:
      'Score competing customer needs quantitatively with Importance × (1 − Satisfaction) and Kano projection ("Now" vs. "In 1 Year") to pick where to play offense (Olsen); then frame the chosen bet for your squad using Cagan’s right-sized artifact—4-Question Opportunity Assessment, Customer Letter, or Startup Canvas—and attack Value Risk before polishing secondary boxes.',
  },

  actionChecklist: {
    intro: 'Run these five prioritization and framing steps before kicking off your next discovery cycle.',
    items: [
      {
        id: 'pb-2-3-1',
        phase: 'Score Plot',
        action:
          'Plot your top 8–10 customer needs on Importance vs. Satisfaction (even starting at Sample Size of Zero), compute I × (1 − S) for each, and cut low-importance distractions.',
        verification: 'Every prioritized discovery bet sits clearly in the high-importance upper zone.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 55–62' },
      },
      {
        id: 'pb-2-3-2',
        phase: 'Kano Clock',
        action:
          'Tag every category capability as Must-Have, Performance, or Delighter—and flag any current Delighter likely to drift into Performance/Must-Have within 18 months.',
        verification: 'Zero Must-Haves are sacrificed to fund novelty delighters.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' },
      },
      {
        id: 'pb-2-3-3',
        phase: 'Future Grid',
        action:
          'Build a competitor Value Proposition Matrix (including non-software workarounds) with "Now" and "In 1 Year" columns, bolding 1–2 Performance winners and explicitly naming axes you cede.',
        verification: 'At least one low-priority performance row is explicitly marked "Low / Cede."',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 72–76' },
      },
      {
        id: 'pb-2-3-4',
        phase: 'Right-Size Frame',
        action:
          'Write a 4-question Opportunity Assessment before every standard discovery effort, or a persona Customer Letter + CEO response for any major redesign.',
        verification: 'Shared with Designer, Tech Lead, and stakeholders before wireframing starts.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–188' },
      },
      {
        id: 'pb-2-3-5',
        phase: 'Value First',
        action:
          'Audit your next 2 weeks of discovery work to verify Value Risk (proving substantially better customer value than feature parity) gets tested before pricing/channel optimization.',
        verification: 'At least 70% of early discovery tasks test core customer value with real target users.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' },
      },
    ],
  },

  nextTopicId: '2.4',

  masteryCheck: {
    passingPercentage: 75,
    questions: [
      {
        id: 'q-2-3-1',
        category: 'conceptual',
        prompt:
          'Why does Dan Olsen say simple Gap Analysis (Importance − Satisfaction) is inferior to Anthony Ulwick’s JTBD Opportunity Score (Importance + Max(Importance − Satisfaction, 0)) and Olsen’s Area Formula (Importance × (1 − Satisfaction))?',
        options: [
          {
            id: 'a',
            label:
              'Because Gap Analysis demands statistically huge surveys of ten thousand or more customer respondents to calibrate scores.',
            explanation: 'Why this fails: Sample size is identical across all three formulas; the flaw is mathematical.',
          },
          {
            id: 'b',
            label:
              'Because Gap Analysis treats equal subtractions identically—hiding that Importance 10 beats Importance 6—whereas Ulwick and Olsen weight Importance.',
            explanation: 'Why this works: Directly verified in Olsen Ch. 4 (pp. 56–62).',
          },
          {
            id: 'c',
            label:
              'Because Gap Analysis produces invalid math errors whenever current customer Satisfaction scores sit above Importance ratings.',
            explanation:
              'Why this fails: Gap Analysis can produce negative values; the decisive defect Olsen flags is equal-gap blindness to Importance.',
          },
          {
            id: 'd',
            label:
              'Because Gap Analysis tracks Solution-Space interface defects while ignoring Problem-Space desired customer outcomes altogether.',
            explanation: 'Why this fails: Gap Analysis uses the exact same Importance and Satisfaction inputs.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–62' }],
      },
      {
        id: 'q-2-3-2',
        category: 'conceptual',
        prompt:
          'In the Kano Model, what are the two critical structural laws every Product Manager must remember when crafting a Value Proposition?',
        options: [
          {
            id: 'a',
            label:
              'Strong Delighters let teams safely skip Must-Haves, and once established they stay differentiating permanently.',
            explanation: 'Why this fails: Violates both Kano Hierarchy and Kano Drift.',
          },
          {
            id: 'b',
            label:
              'Must-Haves and core Performance come first (Hierarchy), and Delighters steadily turn into expected Performance and Must-Haves (Drift).',
            explanation:
              'Why this works: Directly from Olsen Ch. 4 (pp. 64–66)—seat belts vs. GPS and Chrysler minivan cup holders.',
          },
          {
            id: 'c',
            label:
              'Extra Must-Have reliability features boost customer satisfaction linearly forever, while Performance scores stop at neutral.',
            explanation:
              'Why this fails: Reverses Must-Have and Performance curves—100 seat belts is not 20× better than 5.',
          },
          {
            id: 'd',
            label:
              'Kano tier sorting replaces Importance vs. Satisfaction because all Must-Have features share identical market headroom.',
            explanation:
              'Why this fails: Olsen explicitly combines Importance vs. Satisfaction (Ch. 4) with Kano inside the Value Proposition Matrix (Ch. 5).',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' }],
      },
      {
        id: 'q-2-3-3',
        category: 'conceptual',
        prompt:
          'Why does Marty Cagan prefer Nordstrom’s Customer Letter technique over an old-fashioned press release for framing major redesigns—yet warn that neither technique validates customer demand?',
        options: [
          {
            id: 'a',
            label:
              'Because signed Customer Letters act as formal purchase pre-orders from pilot enterprise buyers before design starts.',
            explanation: 'Why this fails: The Customer Letter is completely imagined, authored by the Product Manager.',
          },
          {
            id: 'b',
            label:
              'Because imagining a customer note to the CEO builds empathy without locking UI specs—yet remains internal alignment only.',
            explanation: 'Why this works: Directly matches Cagan Ch. 36 (pp. 183–185).',
          },
          {
            id: 'c',
            label:
              'Because Amazon officially retired Working Backward press releases shortly after cloud infrastructure scaled globally.',
            explanation: 'Why this fails: Cagan praises Amazon’s ongoing practice; he simply prefers the Customer Letter format.',
          },
          {
            id: 'd',
            label:
              'Because Customer Letters replace lightweight Opportunity Assessments even on routine two-day bug fixes and copy tweaks.',
            explanation:
              'Why this fails: Cagan reserves Customer Letters for medium-to-large multi-objective initiatives like redesigns; Opportunity Assessments suffice for smaller efforts.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–36, pp. 179–185' }],
      },
      {
        id: 'q-2-3-4',
        category: 'scenario',
        prompt:
          'Your B2B analytics survey returns three candidate improvement areas on a 0–100% scale: Need X (Importance 85%, Satisfaction 50%), Need Y (Importance 45%, Satisfaction 20%), and Need Z (Importance 95%, Satisfaction 92%). Using Olsen’s Opportunity formula (I × (1 − S)), which need should your squad prioritize first?',
        options: [
          {
            id: 'a',
            label:
              'Need X (0.85 × 0.50 = 0.425 headroom), delivering top upside while focusing on genuinely high importance.',
            explanation: 'Why this works: Mirrors Olsen’s real 13-feature survey trade-off in Ch. 4 (pp. 54–55, 61–62).',
          },
          {
            id: 'b',
            label:
              'Need Y (20% satisfaction), because fixing your single lowest score automatically produces the biggest net customer lift.',
            explanation:
              'Why this fails: Lowest-satisfaction trap—at 45% Importance, Need Y sits in the low-importance zone with smaller total opportunity than Need X.',
          },
          {
            id: 'c',
            label:
              'Need Z (95% importance), because your highest-importance pillar must reach 100% perfection before touching side flows.',
            explanation:
              'Why this fails: With 92% satisfaction, Need Z sits deep in the Upper-Right corner—Olsen warns against burning engineering on already-won features.',
          },
          {
            id: 'd',
            label:
              'Divide engineering sprints evenly (33% each) across Needs X, Y, and Z so every segment sees steady progress.',
            explanation: 'Why this fails: Violates Olsen Ch. 5’s "Strategy means saying no" focus principle.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–55, 60–62; Ch. 5, p. 68' },
        ],
      },
      {
        id: 'q-2-3-5',
        category: 'scenario',
        prompt:
          'Your hardware startup built a pocket AI voice-memo recorder that is 3× lighter than old dictation devices and achieved solid early Product-Market Fit. You just heard that iOS and Android are adding native lock-screen AI voice transcription directly into next year’s smartphones. What strategic exercise from Olsen Ch. 5 should your leadership run immediately?',
        options: [
          {
            id: 'a',
            label:
              'Keep scoring strictly against dedicated dictation-hardware brands because mobile phones belong to a different hardware category.',
            explanation:
              'Why this fails: Repeats Cisco’s exact $590M Flip Video Camera blindside when iPhone 3GS added built-in video.',
          },
          {
            id: 'b',
            label:
              'Add "In 1 Year" columns with smartphones included on your Value Proposition Matrix and pivot toward where buyers go.',
            explanation:
              'Why this works: Directly applies Olsen’s Flip Video Camera case and future-state Value Proposition matrix (Ch. 5, pp. 75–76).',
          },
          {
            id: 'c',
            label:
              'Add five more dedicated shortcut hardware buttons so the recorder offers richer manual controls than phone apps.',
            explanation: 'Why this fails: Classic Swiss Army knife bloat that cannot overcome smartphone convenience.',
          },
          {
            id: 'd',
            label:
              'Cut your hardware sticker price by 10% and buy broader consumer brand ads before phones launch the update.',
            explanation: 'Why this fails: A 10% discount cannot overcome customers already carrying a phone in their pocket.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, p. 15; Ch. 5, pp. 75–76' }],
      },
      {
        id: 'q-2-3-6',
        category: 'scenario',
        prompt:
          'Your team is launching a major multi-quarter redesign of your B2B customer portal intended to reduce onboarding drop-off for new clients AND slash renewal-prep time for account managers. Which discovery framing artifact fits Marty Cagan’s guidance best?',
        options: [
          {
            id: 'a',
            label:
              'A 9-box Startup Canvas, since major portal updates always require rethinking distribution channels and cost models.',
            explanation:
              'Why this fails: Cagan (Ch. 37, p. 188) notes that inside an existing business, most canvas boxes are already fixed and simply duplicated.',
          },
          {
            id: 'b',
            label:
              'A Customer Letter plus CEO reply, giving multi-objective redesigns vivid persona empathy without dictating screen widgets.',
            explanation:
              'Why this works: Matches Cagan Ch. 36 (pp. 183–185) verbatim—he specifically uses a multi-objective redesign as his canonical Customer Letter example.',
          },
          {
            id: 'c',
            label:
              'Skip framing documents completely and jump straight into Figma layouts to save three discovery kickoff days.',
            explanation: 'Why this fails: Skipping shared outcome framing invites premature feature lists and misalignment.',
          },
          {
            id: 'd',
            label:
              'A comprehensive 40-page Waterfall Marketing Requirements Document locking all portal screens ahead of discovery.',
            explanation: 'Why this fails: Cagan explicitly rejects thick upfront MRDs and business plans.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–188' }],
      },
      {
        id: 'q-2-3-7',
        category: 'anti-pattern',
        prompt:
          'Audit this challenger startup’s Value Proposition Matrix for a new team-chat product competing against Slack and Teams. Which fatal strategic errors from Olsen Ch. 5 are embedded here?',
        contextBox: {
          label: 'Draft Value Proposition — SparkChat',
          content:
            'Must-Haves: Search history = No (coming in v2); Mobile push notifications = Partial. Performance Benefits: Message speed = High, Enterprise Security = High, Integrations = High, Video Quality = High, AI Summarization = High (we plan to beat Slack & Teams on EVERY row!). Delighter: Custom 3D animated avatars.',
        },
        options: [
          {
            id: 'a',
            label:
              'Placing an experimental Delighter row directly inside the same Value Proposition Matrix beside core Performance features.',
            explanation: 'Why this fails: Delighters belong in Olsen’s matrix—the errors are missing Must-Haves and claiming "High" on everything.',
          },
          {
            id: 'b',
            label:
              'Skipping Must-Haves, claiming "High" on every Performance row, and banking on 3D avatars over core reliability.',
            explanation:
              'Why this works: Catches all three Olsen Ch. 4–5 rules: Kano hierarchy, Strategy = saying "no", and avoiding Cuil’s core-performance failure.',
          },
          {
            id: 'c',
            label:
              'Listing Slack and Microsoft Teams explicitly by name instead of keeping the competitive comparison table anonymous.',
            explanation: 'Why this fails: Naming real incumbents and non-software alternatives is required.',
          },
          {
            id: 'd',
            label:
              'Leaving engineering release dates and an 18-month Waterfall milestone timeline out of the competitive matrix.',
            explanation: 'Why this fails: Value Proposition matrices live in Problem Space, not delivery Gantt charts.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 64–66; Ch. 5, pp. 67–74' }],
      },
      {
        id: 'q-2-3-8',
        category: 'anti-pattern',
        prompt:
          'Read this founder’s Week-6 discovery update for a brand-new B2B recruiting startup. Which failure mode from Marty Cagan’s Chapter 37 ("The Biggest Risk") is unfolding?',
        contextBox: {
          label: 'Week-6 Update — HirePulse',
          content:
            'We’ve perfected our Startup Canvas! We spent 5 weeks running Van Westendorp pricing simulations, drafting partner channel agreements, and building a 3-year COGS model. Next month we’ll hand our 2-sentence "Solution" box to engineers to build an app that matches Greenhouse’s features at 10% lower price.',
        },
        options: [
          {
            id: 'a',
            label:
              'Spending too many early weeks testing prototype value with hiring managers before modeling unit economics.',
            explanation: 'Why this fails: They have spent 5 weeks ignoring Value Risk completely.',
          },
          {
            id: 'b',
            label:
              'Polishing comfortable secondary boxes while delegating the Solution box to engineers and targeting weak parity.',
            explanation: 'Why this works: Directly mirrors Cagan’s exact warning in Inspired Ch. 37 (pp. 188–190).',
          },
          {
            id: 'c',
            label:
              'Choosing a 1-page Startup Canvas instead of a Customer Letter to align a brand-new recruiting venture.',
            explanation: 'Why this fails: A Startup Canvas fits a brand-new venture—the error is misordering risks inside it.',
          },
          {
            id: 'd',
            label:
              'Spending too much engineering time on throwaway usability tests during Weeks 1–5 before finishing contracts.',
            explanation: 'Why this fails: Zero live customer or prototype value tests were conducted.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' }],
      },
    ],
  },
};
