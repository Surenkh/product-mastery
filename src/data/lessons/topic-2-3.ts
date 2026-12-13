import type { LessonContent } from '../../types/course';

export const TOPIC_2_3: LessonContent = {
  topicId: '2.3',
  tagline:
    'Score underserved opportunities quantitatively with Importance vs. Satisfaction, anticipate how Kano categories shift over time, and frame bets with Opportunity Assessments, Customer Letters, and Startup Canvases.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why "Me-Too" Feature Parity Never Makes Customers Switch, and How to Spot High-Value Opportunities',
    problem:
      'Even after finding a focused segment and understanding human motives, product teams often spread engineering across minor complaints, chase shiny delighters while trailing rivals on basic performance, or polish business-model canvases while dodging Value Risk. Dan Olsen and Marty Cagan combine quantitative opportunity scoring with right-sized framing so every discovery cycle targets demonstrably superior customer value.',
    outcomes: [
      'Quantify customer value delivered and opportunity headroom using Olsen’s Importance × (1 − Satisfaction) area formula and Anthony Ulwick’s Jobs to Be Done (JTBD) Opportunity Score.',
      'Build a differentiated Value Proposition Matrix across Must-Haves, Performance Benefits, and Delighters while projecting competitive shifts ("Now" vs. "In 1 Year").',
      'Select the right framing document (Opportunity Assessment, Customer Letter, or Startup Canvas) and test Value Risk before optimizing secondary business-model boxes.',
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
      lead:
        'In Lesson 2.2, you narrowed onto a target segment and climbed Benefit Ladders to uncover what customers truly want. Yet customers will hand you dozens of valid needs. Quantifying Importance against current Satisfaction separates high-headroom opportunities from noisy low-importance distractions.',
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
          heading: 'The Importance vs. Satisfaction 2×2 & Disruptive Shifts',
          body:
            'Developed by Dan Olsen while leading Quicken, the Importance vs. Satisfaction 2×2 separates Problem Space from Solution Space using two distinct rating scales (Ch. 4, p. 53). You rate Importance on a 5-point unipolar scale (measuring 0% to 100% of an attribute) and current Satisfaction on a 7-point bipolar scale (running from very dissatisfied to very satisfied).\n\nUnderlying importance stays steady for decades, whereas major product disruptions (such as Walkman to iPod to iPhone) push legacy satisfaction far to the left overnight. You do not need 1,000 survey respondents to begin: plot initial hypotheses on Day 1 ("Sample Size of Zero"), then quantify qualitative interview patterns as you talk with customers:',
          bullets: [
            'Upper Left (High Importance, Low Satisfaction): underserved high-upside zone where breakthrough challengers like Uber disrupt unreliable incumbents.',
            'Upper Right (High Importance, High Satisfaction): competitive mature market where switching requires a steep leap in value.',
            'Bottom Half (Low Importance): skip these complaints even when satisfaction scores look terrible.',
          ],
          takeaway:
            'Focus discovery in the Upper-Left quadrant (High Importance, Low Satisfaction), and plot your initial hypotheses on Day 1 instead of waiting for massive survey samples.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 45–56' }],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Ranking Four Expense-App Needs After Customer Interviews',
            context:
              'A small-business expense app quantifies recurring patterns from controller interviews to decide which need deserves Q3 discovery first.',
            columns: ['Customer Need', 'Importance', 'Current Satisfaction', 'Opportunity Score & Plan'],
            rows: [
              {
                label: 'Spot broken policy receipts automatically',
                badge: 'Pick #1',
                cells: ['9/10', '3/10', '63% opportunity: top upper-left priority for Q3 discovery.'],
                tone: 'green',
              },
              {
                label: 'Submit travel receipts in under 60 seconds',
                badge: 'Pick #2',
                cells: ['8/10', '4.5/10', '44% opportunity: strong follow-on bet once #1 lands.'],
                tone: 'green',
              },
              {
                label: 'Custom color themes on exported PDF reports',
                cells: ['4/10', '2/10', '32% opportunity: defer; loud low-importance complaint.'],
                tone: 'yellow',
              },
              {
                label: 'Approve standard reimbursements reliably',
                cells: ['9.5/10', '9/10', '10% opportunity: protect reliability; already well-served.'],
                tone: 'neutral',
              },
            ],
            whatThisPrevents:
              'Prevents the squad from chasing the lowest satisfaction score (PDF themes) when controllers barely care about report colors.',
            takeaway:
              'Multiply Importance by remaining room to improve so high-value pain always outranks loud minor complaints.',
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
          heading: 'Gap Analysis vs. Ulwick’s JTBD Score & Olsen’s Visual Area Math',
          body:
            'Three simple formulas turn Importance and Satisfaction into a ranked backlog, revealing why naive subtraction misleads product teams.\n\nWeighting Importance breaks equal-gap ties properly. When Idea A scores Importance 10 and Satisfaction 5 while Idea B scores Importance 6 and Satisfaction 1, simple subtraction gives both a gap of 5 even though Idea A matters far more to customers:',
          bullets: [
            'Simple Gap (Importance − Satisfaction): flawed because 10 − 5 = 5 ties 6 − 1 = 5 despite starkly different importance.',
            'Ulwick’s Jobs to Be Done (JTBD) Score: Importance + Max(Importance − Satisfaction, 0) on a 0–10 scale (max 20). Scores above 15 are very attractive and below 10 are unattractive; here Idea A scores 15 versus Idea B’s 11.',
            'Olsen’s Visual Area Math (0.0 to 1.0): Customer Value = I × S; Opportunity = I × (1 − S); Value Added = I × (Sat_after − Sat_before).',
          ],
          takeaway:
            'Use Olsen’s rectangle area formula (Importance × (1 − Satisfaction)) or Ulwick’s JTBD Opportunity Score so high-importance needs beat equal-gap low-importance complaints.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–63' }],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Why Plain Subtraction (I − S) Mis-Ranks Two Candidate Needs',
            context:
              'A team compares Need A (Importance 10, Satisfaction 5) against Need B (Importance 6, Satisfaction 1) on a 0–10 scale.',
            columns: ['Scoring Formula', 'Need A (Imp 10, Sat 5)', 'Need B (Imp 6, Sat 1) & Winner'],
            rows: [
              {
                label: 'Simple Gap (I − S)',
                cells: ['10 − 5 = 5', '6 − 1 = 5 (Broken tie that hides Need A’s far higher importance).'],
                tone: 'red',
              },
              {
                label: 'Ulwick JTBD Score',
                badge: 'Clear Winner',
                cells: ['10 + 5 = 15 (Right at Ulwick’s >15 top tier)', '6 + 5 = 11 (Moderate; Need A wins by 4 points).'],
                tone: 'green',
              },
              {
                label: 'Olsen Visual Area Math',
                cells: [
                  'Ceiling I = 1.0 · Max room = 0.50 · Raising Sat +4 pts adds Value = 1.0 × 0.40 = 0.40.',
                  'Ceiling I = 0.6 · Max room = 0.54 (wider raw box), yet the same +4 Sat lift adds only 0.6 × 0.40 = 0.24.',
                ],
                tone: 'yellow',
              },
            ],
            whatThisPrevents:
              'Eliminates equal-gap math distortions that let medium-importance wishes crowd out mission-critical customer pain.',
            takeaway:
              'Always weight Importance via Ulwick’s formula or Olsen’s rectangle area instead of raw subtraction.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–63' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Uber’s Upper-Left Breakthrough & Portable Music’s 50-Year Shift',
              organization: 'Uber vs. Taxis & Sony Walkman to Apple iPhone',
              context:
                'Getting reliably from Point A to Point B stayed highly important for decades, yet taxi satisfaction remained low because of unpredictable arrivals, opaque fares, and payment friction.',
              mechanism:
                'Uber targeted that upper-left gap with live GPS arrival times, upfront fare estimates, mutual ratings, and card-on-file checkout, reaching over $1B gross run-rate and a $40B valuation by 2014. Portable music followed the same pattern from Transistor Radio to Walkman, Discman, iPod (70%+ share), and iPhone.',
              outcome:
                'Customer importance barely moves across decades while disruptive entrants push legacy satisfaction sharply to the left.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 48–52' }],
            },
            {
              title: 'Olsen’s Real 13-Feature Survey: Why 55% Beat 41%',
              organization: 'Dan Olsen Live Product Survey',
              context:
                'Surveying real users across 13 features of a product Olsen worked on revealed one star feature at 100% Importance and 98% Satisfaction alongside several weaker bars.',
              mechanism:
                'Instead of jumping on the lowest satisfaction score (41% Satisfaction with only 53% Importance, yielding 0.31 Opportunity), Olsen weighted by Importance and prioritized a feature at 82% Importance and 55% Satisfaction (0.37 Opportunity).',
              outcome:
                'Engineering went toward the largest net customer-value upside rather than the loudest lower-importance flaw.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–55, 61–62' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Sorting Backlogs by Lowest Satisfaction Bar, or Waiting for 1,000 Surveys',
              symptom:
                'Teams sort ideas strictly by lowest Customer Satisfaction (CSAT) score regardless of Importance, or pause discovery waiting for massive survey sample sizes.',
              spotIt:
                'Prioritization sheets omit an Importance multiplier, or nobody plots a hypothesis chart until hundreds of survey replies arrive.',
              fixIt:
                'Compute Importance × (1 − Satisfaction), open with a Sample Size of Zero hypothesis plot, and quantify qualitative interviews as evidence accumulates.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–56, 61–62' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-3-1',
        prompt:
          'Using Dan Olsen’s Opportunity formula (Importance × (1 − Satisfaction)), which customer need offers the largest headroom to create customer value?',
        options: [
          { id: 'a', label: 'Need A: 100% Importance paired with 95% current Customer Satisfaction.' },
          { id: 'b', label: 'Need B: 70% Importance paired with 70% current Customer Satisfaction.' },
          { id: 'c', label: 'Need C: 90% Importance paired with 30% current Customer Satisfaction.' },
        ],
        correctOptionId: 'c',
        explanation:
          'Computing Importance × (1 − Satisfaction) gives Need C 0.90 × 0.70 = 0.63, three times the opportunity headroom of Need B (0.70 × 0.30 = 0.21) and over twelve times Need A (1.00 × 0.05 = 0.05).',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 60–61' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Kano Model & Differentiated Value Propositions
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Kano & Value Prop',
      title: 'The Kano Model & Designing a Differentiated, Future-Proof Value Proposition',
      lead:
        'Opportunity math tells you which customer needs hold the biggest headroom. Yet building every promising idea still produces a bloated Swiss Army knife. Next, use Noriaki Kano’s Model and Olsen’s Value Proposition Matrix to separate table stakes from real differentiators and plan for where rivals will be in 12 months.',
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
          label: 'Three curves & downward migration',
          heading: 'Kano’s Three Benefit Categories & How Delighters Commoditize Over Time',
          body:
            'Noriaki Kano’s Model maps how fully a product meets a customer need against how satisfied or dissatisfied buyers feel. Olsen highlights two practical realities from Kano’s curves: basic table stakes and core performance must come before novelty, and yesterday’s wow features steadily migrate downward into expected baselines as rivals copy them.\n\nConsider how minivan cup holders and in-car GPS navigation began as exciting differentiators and eventually became mandatory checkboxes:',
          bullets: [
            'Must-Haves (Table Stakes): missing car seat belts kills the sale, while adding 100 seat belts creates zero extra delight.',
            'Performance Benefits ("More Is Better"): customer satisfaction rises directly with speed, accuracy, or battery life.',
            'Delighters ("Unexpected Wow"): zero frustration when absent, strong differentiation when present, until competitors copy them down the curve.',
          ],
          takeaway:
            'Never sacrifice a Must-Have or core Performance baseline to ship a flashy Delighter, and keep replenishing your delighter pipeline before competitors commoditize Version 1.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' }],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Tracking Video-Call Features as Expectations Shift Over 24 Months',
            context:
              'A remote-meeting team compares where each capability sits today versus where competitor copying will push it within two years.',
            columns: ['Capability', 'Kano Category Today vs. +24 Months', 'Strategic Action Now'],
            rows: [
              {
                label: 'Clear audio & 1-click join',
                cells: ['Must-Have today; still Must-Have later', 'Maintain reliable basics; do not over-invest past table stakes.'],
                tone: 'neutral',
              },
              {
                label: 'Background noise removal & weak-Wi-Fi clarity',
                cells: ['Performance today; shifting to Must-Have', 'Keep pushing best-in-class quality since users notice lag immediately.'],
                tone: 'yellow',
              },
              {
                label: 'Auto follow-up notes & calendar next steps',
                badge: 'Commoditizing',
                cells: ['Delighter today; shifting to Performance', 'Use to win switchers now while prototyping next year’s differentiator.'],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Protects the roadmap from getting caught flat-footed when large suites bundle today’s signature delighter for free.',
            takeaway:
              'Treat every delighter as temporary so your next differentiator is already in discovery before rivals catch up.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' }],
          },
        },
        {
          type: 'visual',
          visualId: 'kano-value-prop-framing',
        },
        {
          type: 'concept',
          label: 'Strategy means saying no',
          heading: 'Building a Focused Value Proposition Matrix & Forecasting Converging Rivals',
          body:
            'Real product strategy requires deciding what you will NOT build so you avoid creating a bloated Swiss Army knife. Olsen’s Value Proposition Matrix compares your product against every real alternative (including pen and paper) across Must-Haves, Performance Benefits, and Delighters.\n\nDeliver every Must-Have, pick just one or two Performance dimensions where you aim to lead while deliberately conceding secondary rows, and add an "In 1 Year" column so converging platforms never blindside you:',
          bullets: [
            'Must-Haves: hit Yes across every table stake buyers refuse to compromise.',
            'Performance Benefits: play offense on 1 to 2 core rows (High) and intentionally leave non-core rows Low.',
            'Future Column ("In 1 Year"): project both direct rivals and adjacent platforms like smartphones before they absorb your wedge.',
          ],
          takeaway:
            'A real value proposition names where you will play offense (1 to 2 standout Performance Benefits plus unique Delighters) and which rival dimensions you deliberately concede.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 67–76' }],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Focused Value Proposition Grid: Restaurant Checkout App ("Now vs. 1 Year")',
            context:
              'A café point-of-sale app decides where to outshine bulky legacy registers and which complex features to deliberately skip.',
            columns: ['Benefit (Kano)', 'Legacy Register (Now / 1 Yr)', 'Our App (Now / 1 Yr)', 'Strategic Call'],
            rows: [
              {
                label: 'Card payments & printed receipts',
                badge: 'Must-Have',
                cells: ['Yes / Yes', 'Yes / Yes', 'Match reliably as table stakes; zero over-engineering.'],
                tone: 'neutral',
              },
              {
                label: 'Table-turn checkout speed',
                badge: 'Offense #1',
                cells: ['Medium / Medium', 'High / High', 'Primary wedge: beat legacy registers on every lunch rush.'],
                tone: 'green',
              },
              {
                label: 'Multi-city warehouse catering Enterprise Resource Planning (ERP)',
                badge: 'Say No',
                cells: ['High / High', 'Low / Low', 'Intentionally cede so small cafés stay fast and simple.'],
                tone: 'yellow',
              },
              {
                label: '1-tap phone split-bill & tip prompt',
                badge: 'Delighter',
                cells: ['No / Yes (copied)', 'Yes / Instant Shift Payouts', 'Ship QR split now while preparing next year’s delighter.'],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Curbs the "High on every single row" fantasy and prepares the next delighter before legacy rivals copy Version 1.',
            takeaway:
              'If your competitive grid marks "High" on every benefit, you have a wish list rather than a strategy.',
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
                'Google led web search on PageRank Relevance plus speed delighters like Google Suggest and Google Instant, saving 2 to 5 seconds per query because people read in 30 milliseconds versus typing at 300 milliseconds.',
              mechanism:
                'In 2008, Cuil launched touting a 120-billion-page index (3× Google), a magazine layout, and privacy promises, yet delivered weak search relevance and sluggish response times.',
              outcome:
                'Losing on core Performance Benefits in an upper-right category made stylistic novelty irrelevant, and Cuil shut down within two years.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 68–72' }],
            },
            {
              title: 'Cisco’s $590M Flip Video Camera Blindside',
              organization: 'Pure Digital Flip & Cisco vs. Apple iPhone 3GS',
              context:
                'Pure Digital’s pocket Flip Video Camera won rapid Product-Market Fit in 2006 against bulky camcorders, leading Cisco to acquire it for $590M in 2009.',
              mechanism:
                'That same year Apple shipped the iPhone 3GS with built-in video recording and instant wireless sharing, removing the need to carry a dedicated pocket camcorder.',
              outcome:
                'Cisco shuttered the Flip division two years later, proving why every Value Proposition needs an "In 1 Year" converging-platform forecast.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, p. 75' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'The Cuil & Flip Traps: Trailing Core Performance or Ignoring Converging Platforms',
              symptom:
                'A challenger trumpets secondary specs ("3× index") while trailing core performance, or draws a static grid ignoring adjacent platform convergence.',
              spotIt:
                'Your competitive matrix shows only "Today," hides weak scores on the leader’s main performance axis, or claims "High" on every row.',
              fixIt:
                'Match Must-Haves and core Performance baselines honestly, focus offense on 1 to 2 upper-left differentiators, and project "In 1 Year" platform convergence.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 71–76' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-3-2',
        prompt:
          'Why did the search engine Cuil fail within two years despite boasting an index three times larger than Google’s, a magazine-style layout, and privacy promises?',
        options: [
          {
            id: 'a',
            label:
              'Because Cuil trailed Google on core Performance Benefits (relevance and speed), making novelty styling irrelevant.',
          },
          {
            id: 'b',
            label:
              'Because Google quickly copied Bing’s daily homepage photography and locked default browser search agreements.',
          },
          {
            id: 'c',
            label:
              'Because consumer web search sits in a unique exception category where Kano Must-Haves and Performance rarely apply.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Olsen (Ch. 5, pp. 71–72) shows Cuil broke the core Performance hierarchy: users will not switch search engines for a magazine layout or bigger index claim when results are slow and less relevant.',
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
      lead:
        'Once opportunity math and your Value Proposition Matrix identify a sharp wedge, your squad still needs shared clarity before sketching screens. Marty Cagan provides three lightweight framing artifacts sized to the bet, plus one urgent rule: test Value Risk before optimizing pricing and channel boxes.',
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
            'Marty Cagan matches the weight of your framing document to the size of your bet so product trios align quickly without writing 40-page specifications.\n\nEach lightweight tool keeps teams focused on the target customer and measurable outcome before slipping into UI feature lists:',
          bullets: [
            'Opportunity Assessment (standard features and optimizations; takes a few minutes to draft): answers four questions: Business Objective, Key Results, Customer Problem, and Target Market (Ch. 35, pp. 179–181).',
            'Customer Letter (major multi-objective redesigns, popularized at Nordstrom): an imagined thank-you letter from a persona to the CEO paired with the CEO’s metrics reply (Ch. 36, pp. 183–185).',
            'Startup Canvas (brand-new products or ventures): a one-page business map spanning value, channels, pricing, and costs; mostly redundant inside an established product where channels and costs are already fixed (Ch. 37, pp. 187–188).',
          ],
          takeaway:
            'Match framing weight to risk: a four-question Opportunity Assessment for standard work, a persona Customer Letter for major redesigns, and a Startup Canvas for brand-new ventures.',
          citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–188' }],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Payroll Redesign Brief (4 Questions + Customer Letter)',
            context:
              'A payroll squad frames a self-serve tax filing upgrade before sketching a single wireframe.',
            sections: [
              {
                heading: 'Goal & Key Results (Opportunity Assessment Questions 1–2)',
                body: 'Goal: Cut seasonal support tickets while boosting self-serve retention.\nTargets: Cut tax tickets per 1,000 accounts by 45%; lift error-free filing completion from 68% to 88%.',
              },
              {
                heading: 'Customer Problem & Target Group (Questions 3–4)',
                body: 'Problem: First-time small-business owners worry about mistyping state tax IDs and facing $500+ penalties.\nTarget: US 2–25 person firms running payroll without a dedicated HR manager.',
              },
              {
                heading: 'Imagined Customer Letter (Maya to CEO)',
                body: '"Last year I spent three panicked evenings double-checking state tax codes. Yesterday your guided pre-check verified my numbers in 4 minutes, caught a missing form, and gave me my Sunday back."',
              },
              {
                heading: 'Imagined CEO Note Back to the Squad',
                body: '"Tax-season support calls dropped 48% and saved $640K in temp help. More importantly, owners actually feel safe hitting Submit."',
              },
            ],
            whatThisPrevents:
              'Aligns Design, Engineering, and Leadership around real human stakes in minutes instead of writing a bloated specification.',
            takeaway:
              'Lead with the customer change and measurable business targets before touching a design tool.',
            citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–36, pp. 179–185' }],
          },
        },
        {
          type: 'visual',
          visualId: 'opportunity-framing-canvas',
        },
        {
          type: 'concept',
          label: 'Conquer #1 risk first',
          heading: 'Cagan’s "Biggest Risk" Warning: Attack Value Risk Before Secondary Canvas Boxes',
          body:
            'Even with a one-page Startup Canvas, Cagan sees a recurring mistake, especially among business-trained founders. People gravitate toward boxes they already feel comfortable modeling (pricing tiers, channels, Cost of Goods Sold (COGS)), while leaving the tiny "Solution" box for engineers to sort out later.\n\nCagan warns that while business viability risks are real, they remain "largely academic at this stage" (Ch. 37, p. 189). For nearly every new product, the dominant killer is Value Risk: nobody abandons an entrenched habit for look-alike feature parity:',
          bullets: [
            'Substantially Better Beats Parity: customers switch only when your solution outperforms their current habit by a clear margin.',
            'Alignment Is Not Proof: colleagues nodding at a Customer Letter or Canvas never proves strangers will buy.',
            'Attack Value First: test rough prototypes with target users to clear Value Risk before spending weeks refining pricing spreadsheets.',
          ],
          takeaway:
            'A Startup Canvas or Customer Letter aligns your team internally rather than proving demand. Clear Value Risk with prototypes before optimizing pricing and channels.',
          citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, p. 184; Ch. 37, pp. 187–190' }],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Week-1 Reality Check: Are We Dodging Value Risk?',
            context:
              'A product lead reviews a new squad’s kickoff plan to ensure comfortable spreadsheets are not hiding core customer risk.',
            sections: [
              {
                heading: 'Check: Right-Sized Framing Artifact',
                body: 'Rule: Did we pick a 4-question Assessment, Customer Letter, or Startup Canvas matched to bet size instead of filling redundant boxes?',
              },
              {
                heading: 'Check: 70%+ of Weeks 1–3 Spent on Customer Switch Proof',
                body: 'Rule: Are we putting rough mockups in front of real buyers to prove they prefer this over today’s habit instead of tuning pricing sheets in spreadsheets?',
              },
              {
                heading: 'Check: Internal Applause Never Triggers Coding',
                body: 'Rule: Everyone agrees that loving our internal Customer Letter creates team alignment only; engineering holds production code until real users prove demand.',
              },
            ],
            whatThisPrevents:
              'Prevents spending six comfortable weeks modeling pricing and sales channels on a look-alike concept users ignore.',
            takeaway:
              'Put Value Risk first on Day 1: if buyers will not switch from their current workaround, pricing tweaks cannot save the product.',
            citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, p. 184; Ch. 37, pp. 187–190' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Amazon’s Working Backward to Nordstrom’s Customer Letter',
              organization: 'Amazon & Nordstrom (Walker Lockhart / Marty Cagan)',
              context:
                'Large multi-objective redesigns often collapse into disconnected lists of requested widgets.',
              mechanism:
                'Walker Lockhart adapted Amazon’s Working Backward imagined press release at Nordstrom into a persona-authored Customer Letter paired with the CEO’s metrics response.',
              outcome:
                'Squads stayed centered on vivid customer outcomes across multiple business goals without locking premature UI layouts.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, pp. 183–185' }],
            },
            {
              title: 'The MBA Founder’s Canvas Trap',
              organization: 'Startup Advisory Pattern (Marty Cagan)',
              context:
                'Business-trained founders frequently adopt one-page Startup Canvases with enthusiasm.',
              mechanism:
                'Cagan observes founders perfecting channel math, pricing simulations, and Cost of Goods Sold (COGS) boxes while treating the tiny Solution box as a detail for the engineering team to figure out later.',
              outcome:
                'Without a substantially better solution clearing Value Risk, every pricing and channel spreadsheet proves academic at launch.',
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
                'Executives applaud a vivid Customer Letter or Startup Canvas in a boardroom and greenlight a four-month production build plus pricing models.',
              spotIt:
                'A squad jumps straight from framing-doc sign-off into production sprints without testing Value Risk with real target buyers.',
              fixIt:
                'Use framing artifacts strictly for team alignment, then immediately test prototypes with target customers to prove substantially better value over current alternatives.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, p. 184; Ch. 37, pp. 188–190' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-3-3',
        prompt:
          'A startup founder with an MBA background spends four weeks refining pricing tiers, channel margins, and cost projections on a Startup Canvas while leaving the "Solution" box to engineers. What warning from Marty Cagan (Ch. 37) applies?',
        options: [
          {
            id: 'a',
            label:
              'Startup Canvases work best when pricing tiers and cost assumptions are deleted until Version 2 reaches scale.',
          },
          {
            id: 'b',
            label:
              'Founders dodge Value Risk by polishing familiar business boxes, yet without a far better solution canvas math fails.',
          },
          {
            id: 'c',
            label:
              'New-product founders should replace Startup Canvases with 4-question Opportunity Assessments before modeling costs.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan warns in Ch. 37 (pp. 188–190) that Value Risk is the dominant existential threat: pricing and channel math stay academic until you prove a solution substantially better than feature parity.',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' }],
      },
    },
  ],

  authorComparison: {
    intro:
      'Olsen and Ulwick supply quantitative opportunity scoring and competitive Kano positioning, while Cagan adds right-sized discovery framing and strict Value-Risk discipline.',
    perspectives: [
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 4–5, pp. 45–76',
        coreStance:
          'Quantitative prioritization via Importance × (1 − Satisfaction), Kano classification and downward migration, and competitive Value Proposition matrices projected "Now" vs. "In 1 Year."',
        bestAppliedWhen:
          'Ranking competing customer needs, avoiding Cuil-style core-performance blindness, and forecasting converging platform shifts.',
        blindSpotOrLimit:
          'Focuses less on lightweight narrative alignment tools (Opportunity Assessments and Customer Letters) for large cross-team redesigns.',
      },
      {
        bookShortTitle: 'Ulwick JTBD (via Olsen)',
        author: 'Anthony Ulwick',
        location: 'Lean Product Playbook Ch. 4, pp. 57–58',
        coreStance:
          'Outcome-Driven Innovation scoring Importance + Max(Importance − Satisfaction, 0) (0–20 scale; >15 very attractive) across 50 to 150 finely stated desired outcomes.',
        bestAppliedWhen:
          'Running quantitative customer surveys that need clear equal-gap tie-breaking math.',
        blindSpotOrLimit:
          'Heavy survey rigor can slow early startups compared to Olsen’s Sample-Size-of-Zero hypothesis posture.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 35–37, pp. 179–190',
        coreStance:
          'Right-sized narrative and visual framing (Opportunity Assessment, Customer Letter, Startup Canvas) paired with clearing Value Risk before polishing business-model boxes.',
        bestAppliedWhen:
          'Aligning empowered trios and stakeholders before discovery begins and curbing business-model procrastination.',
        blindSpotOrLimit:
          'Does not provide a quantitative Importance/Satisfaction scoring formula or Kano matrix.',
      },
    ],
    decisionRule:
      'Score competing customer needs quantitatively with Importance × (1 − Satisfaction) and Kano projection ("Now" vs. "In 1 Year") to pick where to play offense (Olsen). Then frame the chosen bet using Cagan’s right-sized tool (Opportunity Assessment, Customer Letter, or Startup Canvas) and validate Value Risk before polishing secondary boxes.',
  },

  actionChecklist: {
    intro: 'Run these five prioritization and framing checks before kicking off your next discovery cycle.',
    items: [
      {
        id: 'pb-2-3-1',
        phase: 'Score Plot',
        action:
          'Plot your top 8 to 10 customer needs on Importance vs. Satisfaction (starting at Sample Size of Zero if needed), compute I × (1 − S) for each, and cut low-importance distractions.',
        verification: 'Every prioritized discovery bet sits firmly in the high-importance upper zone.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 55–62' },
      },
      {
        id: 'pb-2-3-2',
        phase: 'Kano Clock',
        action:
          'Tag every category capability as Must-Have, Performance, or Delighter, and flag any current Delighter likely to commoditize within 18 months.',
        verification: 'Zero Must-Haves are sacrificed to fund novelty delighters.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' },
      },
      {
        id: 'pb-2-3-3',
        phase: 'Future Grid',
        action:
          'Build a competitor Value Proposition Matrix (including non-software workarounds) with "Now" and "In 1 Year" columns, bolding 1 to 2 Performance winners and naming axes you cede.',
        verification: 'At least one low-priority performance row is explicitly marked "Low / Cede."',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 72–76' },
      },
      {
        id: 'pb-2-3-4',
        phase: 'Right-Size Frame',
        action:
          'Write a 4-question Opportunity Assessment before every standard discovery effort, or a persona Customer Letter plus CEO reply for any major redesign.',
        verification: 'Shared with Designer, Tech Lead, and stakeholders before wireframing starts.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–188' },
      },
      {
        id: 'pb-2-3-5',
        phase: 'Value First',
        action:
          'Audit your next two weeks of discovery tasks to ensure Value Risk (proving substantially better customer value than feature parity) gets tested before pricing or channel tuning.',
        verification: 'At least 70% of early discovery work tests core customer value with real target users.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' },
      },
    ],
  },

  nextTopicId: '2.4',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-2-3-1',
        category: 'conceptual',
        prompt:
          'Why does Dan Olsen say simple Gap Analysis (Importance − Satisfaction) is inferior to Anthony Ulwick’s JTBD Opportunity Score and Olsen’s Area Formula (Importance × (1 − Satisfaction))?',
        options: [
          {
            id: 'a',
            label:
              'Because Gap Analysis demands huge statistical surveys of thousands of users before scores can be compared.',
            explanation:
              'Incorrect. Sample size requirements are identical across all three formulas; the flaw in simple Gap Analysis is mathematical weighting, not survey volume.',
          },
          {
            id: 'b',
            label:
              'Because Gap Analysis produces invalid errors whenever customer Satisfaction rises above rated Importance.',
            explanation:
              'Incorrect. Negative subtraction values can occur, yet Olsen’s primary critique is that equal gaps (like 10 − 5 and 6 − 1) tie despite dramatically different importance.',
          },
          {
            id: 'c',
            label:
              'Because Gap Analysis scores equal subtractions as ties (10−5 vs. 6−1), hiding higher Importance weights.',
            explanation:
              'Correct. In Ch. 4 (pp. 56–62), Olsen shows that 10 − 5 = 5 ties 6 − 1 = 5 under simple subtraction, whereas Ulwick (15 vs. 11) and Olsen’s area formula properly weight higher Importance.',
          },
          {
            id: 'd',
            label:
              'Because Gap Analysis scores Solution-Space UI bugs while ignoring Problem-Space user outcomes.',
            explanation:
              'Incorrect. Simple Gap Analysis uses the exact same Importance (Problem Space) and Satisfaction (Solution Space) inputs as Olsen and Ulwick.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 56–62' }],
      },
      {
        id: 'q-2-3-2',
        category: 'conceptual',
        prompt:
          'In the Kano Model taught by Dan Olsen, what are the two structural rules every Product Manager must track when shaping a Value Proposition?',
        options: [
          {
            id: 'a',
            label:
              'Strong Delighters let teams safely defer Must-Haves, and once shipped they stay differentiating indefinitely.',
            explanation:
              'Incorrect. Missing Must-Haves triggers immediate rejection no matter how clever a Delighter is, and competitors steadily copy Delighters downward over time.',
          },
          {
            id: 'b',
            label:
              'Satisfy Must-Haves and core Performance first, and expect yesterday’s Delighters to shift down into basics.',
            explanation:
              'Correct. Olsen (Ch. 4, pp. 64–66) illustrates both rules using car seat belts, fuel economy, and GPS navigation: satisfy table stakes first, and keep innovating as Delighters commoditize.',
          },
          {
            id: 'c',
            label:
              'Extra Must-Have reliability features raise delight linearly forever, whereas Performance gains cap at neutral.',
            explanation:
              'Incorrect. This flips the two curves: Performance scales linearly ("more is better"), while Must-Haves plateau once basic expectations are met (100 seat belts adds zero extra joy).',
          },
          {
            id: 'd',
            label:
              'Kano tier sorting replaces Importance vs. Satisfaction since all Must-Have features share equal room.',
            explanation:
              'Incorrect. Olsen combines Importance vs. Satisfaction (Ch. 4) with Kano categories inside the Value Proposition Matrix (Ch. 5) rather than replacing one with the other.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–66' }],
      },
      {
        id: 'q-2-3-3',
        category: 'conceptual',
        prompt:
          'Why does Marty Cagan prefer Nordstrom’s Customer Letter over a traditional press release for framing major redesigns, yet warn that neither technique validates customer demand?',
        options: [
          {
            id: 'a',
            label:
              'Because signed Customer Letters act as formal purchase pre-orders from pilot enterprise buyers before build starts.',
            explanation:
              'Incorrect. The Customer Letter is completely imagined and drafted by the Product Manager; no real customer signs or commits budget to it.',
          },
          {
            id: 'b',
            label:
              'Because Customer Letters replace four-question Opportunity Assessments even on minor bug fixes and copy tweaks.',
            explanation:
              'Incorrect. Cagan reserves Customer Letters for larger multi-objective initiatives such as major redesigns, keeping Opportunity Assessments for standard features.',
          },
          {
            id: 'c',
            label:
              'Because press releases belong solely to PR agencies and cannot describe quantitative Key Results or objectives.',
            explanation:
              'Incorrect. Cagan praises Amazon’s internal Working Backward press release strongly; he simply prefers the Customer Letter format for vivid personal empathy.',
          },
          {
            id: 'd',
            label:
              'Because imagining a customer note to the CEO builds empathy without locking UI specs, yet stays internal only.',
            explanation:
              'Correct. In Inspired Ch. 36 (pp. 183–185), Cagan highlights how the imagined customer letter plus CEO reply aligns multi-objective teams around human value, while still requiring real prototype testing to prove demand.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–36, pp. 179–185' }],
      },
      {
        id: 'q-2-3-4',
        category: 'scenario',
        prompt:
          'Your B2B analytics survey returns three candidate needs on a 0–100% scale: Need X (Importance 85%, Satisfaction 50%), Need Y (Importance 45%, Satisfaction 20%), and Need Z (Importance 95%, Satisfaction 92%). Using Olsen’s Opportunity formula (I × (1 − S)), which choice is strongest?',
        options: [
          {
            id: 'a',
            label:
              'Prioritize Need X first because weighting high Importance against moderate Satisfaction yields the top headroom.',
            explanation:
              'Correct. Computing I × (1 − S) yields Need X = 0.85 × 0.50 = 0.425, beating Need Y (0.45 × 0.80 = 0.36) and Need Z (0.95 × 0.08 = 0.076), mirroring Olsen’s real 13-feature survey trade-off.',
          },
          {
            id: 'b',
            label:
              'Prioritize Need Y first because fixing your lowest satisfaction score automatically produces the biggest net lift.',
            explanation:
              'Incorrect. That is the lowest-satisfaction trap: because Need Y carries only 45% Importance, its total opportunity (0.36) trails Need X (0.425) despite looking worse on CSAT alone.',
          },
          {
            id: 'c',
            label:
              'Prioritize Need Z first because your highest-importance pillar must reach 100% satisfaction before other work.',
            explanation:
              'Incorrect. At 92% Satisfaction, Need Z sits deep in the Upper-Right corner (0.076 headroom). Olsen warns against burning engineering sprints on features customers already love.',
          },
          {
            id: 'd',
            label:
              'Split engineering evenly across Needs X, Y, and Z so every customer segment sees incremental quarterly progress.',
            explanation:
              'Incorrect. Spreading capacity equally violates Olsen Ch. 5’s focus rule ("Strategy means saying no") and starves your strongest value wedge.',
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
          'Your hardware startup built a pocket AI voice-memo recorder that is 3× lighter than old dictation devices and achieved solid early Product-Market Fit. You learn iOS and Android are adding native lock-screen AI voice transcription to next year’s phones. What strategic exercise from Olsen Ch. 5 should leadership run now?',
        options: [
          {
            id: 'a',
            label:
              'Keep scoring strictly against dedicated dictation hardware brands since phones belong to a different category.',
            explanation:
              'Incorrect. Ignoring adjacent converging devices repeats Cisco’s exact $590M Flip Video Camera blindside when the iPhone 3GS added native video.',
          },
          {
            id: 'b',
            label:
              'Add five extra physical shortcut buttons so the pocket device offers richer manual controls than phone apps.',
            explanation:
              'Incorrect. Adding hardware buttons creates Swiss Army knife bloat without overcoming the everyday convenience of a phone already in the customer’s pocket.',
          },
          {
            id: 'c',
            label:
              'Add "In 1 Year" columns with phones on your Value Proposition Matrix and pivot before phones absorb your wedge.',
            explanation:
              'Correct. This directly applies Olsen’s Flip Video Camera lesson and future-state Value Proposition Matrix (Ch. 5, pp. 75–76) so teams "skate to where the puck will be."',
          },
          {
            id: 'd',
            label:
              'Cut your hardware sticker price by 10% and boost consumer brand ads before phones release the OS update.',
            explanation:
              'Incorrect. A modest price cut cannot defend a standalone pocket device once smartphones bundle good-enough transcription at zero extra hardware cost.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, p. 15; Ch. 5, pp. 75–76' }],
      },
      {
        id: 'q-2-3-6',
        category: 'scenario',
        prompt:
          'Your team is starting a major multi-quarter redesign of an established B2B customer portal meant to cut onboarding drop-off for new clients AND slash renewal-prep time for account managers. Which framing artifact fits Marty Cagan’s guidance best?',
        options: [
          {
            id: 'a',
            label:
              'A 9-box Startup Canvas, because major portal updates always require rebuilding channel and cost structures.',
            explanation:
              'Incorrect. Cagan (Ch. 37, p. 188) notes that inside an established business, most Startup Canvas boxes are already fixed and merely duplicate known company context.',
          },
          {
            id: 'b',
            label:
              'A Customer Letter plus CEO reply, aligning multi-objective redesigns around empathy without locking UI specs.',
            explanation:
              'Correct. In Inspired Ch. 36 (pp. 183–185), Cagan specifically uses a multi-objective product redesign as the ideal case for a Customer Letter rather than a brief 4-question assessment.',
          },
          {
            id: 'c',
            label:
              'Skip written framing artifacts and jump straight into Figma layouts to save three discovery kickoff days.',
            explanation:
              'Incorrect. Skipping shared outcome framing invites teams to argue over premature UI screens without agreeing on the target customer change or success metrics.',
          },
          {
            id: 'd',
            label:
              'A detailed Marketing Requirements Document (MRD) listing every portal screen and filter ahead of discovery.',
            explanation:
              'Incorrect. Cagan rejects heavy upfront Marketing Requirements Documents because they lock unvalidated Solution-Space specs before discovery begins.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–37, pp. 179–188' }],
      },
      {
        id: 'q-2-3-7',
        category: 'anti-pattern',
        prompt:
          'Audit this challenger startup’s Value Proposition Matrix for a new team-chat product competing against Slack and Microsoft Teams. Which strategic errors from Olsen Ch. 5 appear here?',
        contextBox: {
          label: 'Draft Value Proposition — SparkChat',
          content:
            'Must-Haves: Search history = No (coming in v2); Mobile push notifications = Partial. Performance Benefits: Message speed = High, Enterprise Security = High, Integrations = High, Video Quality = High, AI Summarization = High (we plan to beat Slack & Teams on EVERY row!). Delighter: Custom 3D animated avatars.',
        },
        options: [
          {
            id: 'a',
            label:
              'Skipping Must-Haves, claiming "High" on every Performance row, and relying on 3D avatars over core basics.',
            explanation:
              'Correct. This catches all three Olsen Ch. 4–5 errors: violating Kano’s Must-Have baseline, refusing to make strategic trade-offs ("High" everywhere), and repeating Cuil’s novelty-over-core trap.',
          },
          {
            id: 'b',
            label:
              'Mixing a Delighter inside the same matrix, omitting sprint dates, and leaving out engineering headcount.',
            explanation:
              'Incorrect. Delighters explicitly belong in Olsen’s Value Proposition Matrix, while sprint schedules and headcount live in delivery planning rather than Problem-Space positioning.',
          },
          {
            id: 'c',
            label:
              'Naming Slack and Teams directly, testing only two incumbents, and skipping a 3-year revenue forecast.',
            explanation:
              'Incorrect. Olsen requires naming real incumbents and non-software alternatives explicitly so trade-offs stay honest and concrete.',
          },
          {
            id: 'd',
            label:
              'Listing five Performance rows instead of ten, hiding brand colors, and deferring pricing tiers to v2.',
            explanation:
              'Incorrect. The problem is not too few Performance rows; the fatal errors are missing Must-Haves, claiming "High" everywhere without trade-offs, and banking on 3D avatars over core basics.',
          },
        ],
        correctOptionId: 'a',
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
              'Choosing a Startup Canvas for a new venture, modeling pricing early, and undercutting Greenhouse by 10%.',
            explanation:
              'Incorrect. A Startup Canvas actually fits a brand-new venture well; the failure is spending five weeks polishing business spreadsheets while deferring Value Risk and aiming for mere parity.',
          },
          {
            id: 'b',
            label:
              'Drafting a 2-sentence Solution summary before locking partner channel margins and a five-year hiring plan.',
            explanation:
              'Incorrect. Channel margins and multi-year hiring models are exactly the secondary business boxes Cagan warns stay academic until prototypes prove switch-worthy customer value.',
          },
          {
            id: 'c',
            label:
              'Skipping a formal Customer Letter to the CEO, writing too few pricing models, and targeting B2B recruiters.',
            explanation:
              'Incorrect. Customer Letters target major redesigns rather than new ventures, and the team already over-invested in pricing models while skipping prototype Value Risk testing.',
          },
          {
            id: 'd',
            label:
              'Polishing business boxes first, delegating Solution to engineers, and settling for weak feature parity.',
            explanation:
              'Correct. This mirrors Cagan’s warning in Inspired Ch. 37 (pp. 188–190): pricing and channel math stay academic until you prove a solution substantially better than incumbents.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' }],
      },
    ],
  },
};
