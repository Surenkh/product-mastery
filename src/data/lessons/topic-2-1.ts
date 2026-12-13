import type { LessonContent } from '../../types/course';

export const TOPIC_2_1: LessonContent = {
  topicId: '2.1',
  tagline:
    'Separate customer pain from premature solutions, escape the Product Development Death Spiral through recursive Customer Development, and test falsifiable problem hypotheses with Level 4–5 Earlyvangelists.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why Brilliant Engineering Teams Ship Products Nobody Buys',
    problem:
      'Startups and new product teams rarely die because engineers cannot write code. They fail because they jump straight into Solution Space, scale hiring around First Customer Ship (the calendar date when Version 1 reaches initial buyers), and learn too late that nobody has an urgent pain worth paying for. Dan Olsen, Steve Blank, and Rafayel Mkrtchyan give you a disciplined method to validate the Problem Space before committing heavy engineering and marketing spend.',
    outcomes: [
      'Separate Problem Space ("what" customer benefits matter) from Solution Space ("how" products deliver them) using Olsen’s 5-layer Product-Market Fit Pyramid and 6-step Lean Product Process.',
      'Diagnose Steve Blank’s 10 flaws of the linear Product Development Model and replace premature launch scaling with recursive Customer Development.',
      'Screen prospects on Blank’s 5-level Earlyvangelist Pain Scale and write falsifiable Problem Statements tied to measurable Desired Outcomes (specific target shifts in user or business behavior).',
    ],
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1–2, pp. 3–21' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1–2, pp. 1–28' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01 — Problem Space vs. Solution Space
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Problem Space',
      title: 'Problem Space vs. Solution Space & The Product-Market Fit Pyramid',
      lead:
        'Pillar 1 showed why empowered teams work backward from customer outcomes instead of feature lists. Now we step directly into discovery: before designing a screen or writing code, separate the enduring needs customers care about from the specific software you think will solve them.',
      blocks: [
        {
          type: 'quote',
          quote:
            'It’s true that customers aren’t going to lead you to the Promised Land of a breakthrough innovative product, but customer feedback is like a flashlight in the night: it keeps you from falling off a cliff as you try to find your way there.',
          attribution: 'Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 2, p. 20',
          },
        },
        {
          type: 'concept',
          label: 'Five layers, six steps',
          heading: 'The Product-Market Fit Pyramid & The 6-Step Lean Product Process',
          body:
            'Dan Olsen adopts Marc Andreessen’s core definition of Product-Market Fit: creating significant customer value that meets real needs better than alternatives, before optimizing value capture like pricing or growth.\n\nOlsen’s Pyramid breaks Product-Market Fit into five stacked layers: two Market layers at the base (Target Customer and Underserved Needs) and three Product layers above (Value Proposition, Feature Set, and UX). His 6-step Lean Product Process climbs those five layers strictly bottom-up so weak assumptions fail early:',
          bullets: [
            'Step 1 · Determine Target Customers (Layer 1, Problem Space): specify exactly who feels the pain and who does not.',
            'Step 2 · Identify Underserved Needs (Layer 2, Problem Space): uncover painful jobs and outcomes poorly served today.',
            'Step 3 · Define Value Proposition (Layer 3, Problem Space): choose the focused benefits where you will beat alternatives.',
            'Step 4 · Specify MVP Feature Set (Layer 4, Solution Space): scope only the minimum features needed to deliver that promise.',
            'Step 5 · Create MVP Prototype (Layer 5, Solution Space): turn that scope into a testable UX prototype before full engineering.',
            'Step 6 · Test MVP With Customers (Validation Loop): put the prototype in front of target users, learn, and iterate back down the pyramid.',
          ],
          takeaway:
            'Every layer of your product depends on the layers underneath it. Polishing UX animations cannot rescue a product targeting a customer need that is already well-served.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 4–11' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 1–5' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Bottom-Up Pyramid Check: Why a Tax App Kept Losing Users',
            context:
              'A small tax-tracking app saw 1,200 freelancers finish signup, yet 96% stopped opening the app within 30 days.',
            columns: ['Pyramid Layer', 'Space', 'Team Hypothesis', 'What User Interviews Showed (Score)'],
            rows: [
              {
                label: '5. User Experience',
                cells: ['Solution', 'Simple 3-tap expense swipe screen', '9/10: Testers finished setup in under 60 seconds.'],
                tone: 'green',
              },
              {
                label: '4. Feature Set',
                cells: ['Solution', 'Bank feed sync + automatic tags', '5/10: Sync worked reliably, yet few returned after Day 3.'],
                tone: 'yellow',
              },
              {
                label: '3. Value Proposition',
                cells: ['Problem', 'Automatic savings vault + IRS alerts', '4/10: Sounded nice in demos with zero real urgency.'],
                tone: 'yellow',
              },
              {
                label: '2. Underserved Needs',
                badge: 'Broken Base',
                cells: ['Problem', 'Avoid surprise tax bills without an accountant', '2/10: 80% already paid a human CPA $400/yr they trusted.'],
                tone: 'red',
              },
              {
                label: '1. Target Customer',
                cells: ['Problem', 'US freelance designers ($60K–$150K)', '5/10: Narrowed to first-year freelancers without a CPA yet.'],
                tone: 'yellow',
              },
            ],
            whatThisPrevents:
              'Prevents the team from redesigning swipe animations when the real leak is targeting freelancers whose problem an accountant already solves.',
            takeaway:
              'When retention collapses, walk down the Product-Market Fit Pyramid layer by layer instead of polishing UI on a broken premise.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 4–10' }],
          },
        },
        {
          type: 'visual',
          visualId: 'pmf-pyramid-space-split',
        },
        {
          type: 'concept',
          label: 'The “What” vs. The “How”',
          heading: 'Separating "What" from "How": Outside-In Discovery & Flashlight Prototypes',
          body:
            'Every screen, wireframe, or line of code sits in Solution Space (the How). Customer pains, desired outcomes, and jobs to be done sit in Problem Space (the What). Building from internal technology outward is Inside-Out thinking, while starting from real user pain is Outside-In discovery.\n\nUnderlying problems, rather than software labels, define your real market. Scott Cook reminded Intuit Product Managers that TurboTax’s biggest rival was pen and paper, not competing tax software. While customers rarely invent breakthroughs from a blank sheet, reacting to rough Solution-Space prototypes acts as a flashlight that reveals hidden Problem-Space truth.',
          takeaway:
            'Define your market by the customer’s underlying problem rather than your software category, and use rough Solution-Space prototypes to uncover Problem-Space truth.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–21' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Turning Premature Solution Orders Back Into Real Problems',
            context:
              'Before running discovery calls, a product team strips UI controls and tech assumptions out of three internal feature pitches.',
            columns: ['Team Initiative', 'Premature Solution ("How")', 'Pure Problem Statement ("What")'],
            rows: [
              {
                label: 'Freight Dispatch',
                cells: [
                  'Add a live GPS truck map widget to the logistics dashboard.',
                  'Let warehouse managers spot late cold-chain deliveries 2 hours early so dock crews avoid spoiled pallets.',
                ],
                tone: 'green',
              },
              {
                label: 'Clinic Intake',
                cells: [
                  'Build an iPad signature kiosk app for waiting rooms.',
                  'Eliminate duplicate insurance typos so front-desk staff check in patients without billing rejections.',
                ],
                tone: 'green',
              },
              {
                label: 'Cafe Cost Reports',
                cells: [
                  'Add 12 custom spreadsheet filter dropdowns to reporting.',
                  'Help bakery owners spot sudden ingredient price spikes in under 3 minutes each Monday.',
                ],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Keeps squads from building GPS maps, tablet kiosks, or complex filter bars before verifying what slows customers down today.',
            takeaway:
              'Strip UI screens and buzzwords out of every early brief so your team stays open to simpler, stronger answers.',
            citations: [
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–21' },
              { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'The Fisher Space Pen & Why Real Constraints Matter',
              organization: 'NASA, Paul Fisher & Soviet Space Program',
              context:
                'Astronauts needed to write notes in zero gravity where ordinary gravity-fed ballpoint pens failed.',
              mechanism:
                'Paul Fisher spent $1M of private R&D inventing a pressurized zero-gravity pen while cosmonauts used pencils, showing how stepping into Problem Space opens far cheaper options. Yet Olsen notes the full history: floating graphite shards posed eye and electrical hazards, and post-Apollo 1 (1967) non-flammability rules led both NASA and Russia to adopt Fisher’s Space Pen.',
              outcome:
                'Problem Space widens creative choices while surfacing exact operational constraints (such as non-flammability) that determine the winning solution.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–15' },
              ],
            },
            {
              title: 'Quicken’s “47th Mover Advantage” Against Pen and Paper',
              organization: 'Intuit Quicken (Dan Olsen Case Study)',
              context:
                'Intuit launched Quicken into personal finance behind 46 existing software competitors.',
              mechanism:
                'Instead of copying complex accounting interfaces, co-founders grounded Quicken in how households already balanced paper checkbooks and routinely tested every release with everyday buyers.',
              outcome:
                'Matching the user’s real mental model propelled Quicken from #47 to category #1, proving that superior Problem-Space alignment beats being first to market.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 7–8; Ch. 2, p. 15' },
              ],
            },
            {
              title: 'UC Berkeley’s 3D E-Commerce Pivot From Display to Capture',
              organization: 'UC Berkeley Challenge Lab (Rafayel Mkrtchyan)',
              context:
                'Secondary market research showed 3D product imagery lifts online conversion, prompting Mkrtchyan’s team to build a 3D web display plugin for small merchants.',
              mechanism:
                'Zero small businesses would pay for the plugin. Stepping back into Problem Space via customer interviews revealed the real upstream bottleneck: small shops could not afford studio 3D asset creation in the first place.',
              outcome:
                'Pivoting to an affordable mobile 3D-capture app earned three Letters of Intent in under one week.',
              citations: [
                { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Hiding Behind the Henry Ford Quote ("Inside-Out Product Blindness")',
              symptom:
                'Teams skip customer contact claiming "Steve Jobs never did customer research and Henry Ford said people would ask for faster horses."',
              spotIt:
                'A team ships an untested design change, like Apple’s 2013 MacBook Pro placing the power button beside Delete so a typo instantly put laptops to sleep in OS X Mavericks.',
              fixIt:
                'Follow Steve Jobs’s actual 1997 WWDC rule ("start with the customer experience and work backwards to the technology") and use small-batch prototype feedback as your flashlight in the night.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 17–20' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-1-1',
        prompt:
          'Why did Mkrtchyan’s UC Berkeley 3D e-commerce plugin team fail to win a paying merchant despite secondary research showing 3D photos boost online conversion?',
        options: [
          {
            id: 'a',
            label:
              'They shipped rough prototypes before finishing visual polish, typography hierarchy, and mobile tuning on the viewer.',
          },
          {
            id: 'b',
            label:
              'They jumped into Solution Space (a display plugin) and missed Problem Space (small shops could not create 3D assets).',
          },
          {
            id: 'c',
            label:
              'They targeted independent online shops even though small merchants rarely pay monthly subscriptions for conversion tools.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Secondary statistics confirmed 3D photos help conversions, yet jumping straight to a display plugin missed the real upstream bottleneck. Stepping into Problem Space revealed small merchants needed an affordable mobile 3D-capture workflow, earning 3 Letters of Intent in under a week.',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–17' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Death Spiral vs. Recursive Customer Development
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Customer Dev',
      title: 'The Product Development Death Spiral vs. Customer Development',
      lead:
        'Even if a squad maps the Problem Space well, a funded company still collapses when executives run hiring and marketing on an engineering delivery calendar. Next, Steve Blank exposes the ten structural flaws of linear launches and shows how recursive Customer Development protects runway.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Startups don’t fail because they lack a product; they fail because they lack customers and a proven financial model... in a startup no facts exist inside the building, only opinions.',
          attribution: 'Steve Blank, The Four Steps to the Epiphany',
          citation: {
            bookId: 'four-steps',
            bookShortTitle: 'Four Steps',
            location: 'Ch. 1, pp. 5, 9',
          },
        },
        {
          type: 'concept',
          label: 'Why linear launches implode',
          heading: 'Blank’s 10 Flaws of the Product Development Model & The Death Spiral',
          body:
            'The linear Product Development Model (Concept → Build → Alpha/Beta → First Customer Ship) assumes both customers and requirements are already known. When new ventures copy that assembly line under high uncertainty, Steve Blank documents ten structural flaws across Ch. 1 (pp. 5–12) that trigger Premature Scaling and the Startup Death Spiral:',
          bullets: [
            'Flaws 1–3 (Missing Customers & Learning): Ignoring where customers are (#1), fixating on First Customer Ship (#2), and emphasizing execution over learning and discovery (#3).',
            'Flaws 4–6 (Misaligned Go-To-Market): Lacking meaningful sales/marketing discovery milestones (#4) and misusing engineering schedules to pace Sales hiring (#5) and Marketing PR launches (#6).',
            'Flaws 7–8 (Premature Scaling & Death Spiral): Staffing big sales and marketing orgs before proven demand (#7), triggering the Death Spiral (#8) where missed quotas fire the VP Sales (~9 months average tenure), then VP Marketing, then the CEO.',
            'Flaws 9–10 (Blind Assumptions): Treating all startups and Market Types as identical (#9) and locking investors into unrealistic Year-1 revenue forecasts (#10).',
          ],
          takeaway:
            'Using a Product Development schedule to time sales hiring and launch marketing is like using a clock to tell the temperature: both measure something, just not whether customers will buy.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12' },
            { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 26–30' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Pre-Launch Reality Check: Are We Scaling Too Soon?',
            context:
              'A startup sits 60 days from Version 1 launch and wants to sign off on $1.4M for six new sales reps and a PR agency.',
            sections: [
              {
                heading: 'Paid Orders From Real Strangers (Not Free Betas)',
                body: 'Rule: Did at least 3 to 5 target buyers pay real money at standard price?\nCheck: If we only have friendly free beta testers, freeze sales hiring immediately.',
              },
              {
                heading: 'One Repeatable Buyer Pattern',
                body: 'Rule: Do those early buyers look alike and buy for the same main reason?\nCheck: One-off founder favors cannot fund a repeatable sales team.',
              },
              {
                heading: 'Clear Sales Pitch Before PR Spend',
                body: 'Rule: Have we seen firsthand which message actually gets strangers to buy?\nCheck: Hold PR and paid-ad budgets until real calls close consistently.',
              },
              {
                heading: 'Multi-Loop Runway in the Bank',
                body: 'Rule: Does our budget cover 2 to 3 learning loops if our first buyer target misses?\nCheck: Never bet all cash on Year-1 spreadsheet projections surviving launch week.',
              },
            ],
            whatThisPrevents:
              'Catches premature scaling 60 days early so cash stays available for real discovery instead of the Webvan hiring trap.',
            takeaway:
              'Tie sales hiring and big launch marketing to repeatable paying customer orders rather than an engineering ship date.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12; Ch. 3, p. 39' }],
          },
        },
        {
          type: 'visual',
          visualId: 'product-death-spiral-vs-custdev',
        },
        {
          type: 'concept',
          label: 'Parallel learning engine',
          heading: 'The Four Recursive Steps of Customer Development & Engineering Sync',
          body:
            'Blank’s Customer Development Model runs alongside engineering as a circular search engine across four stages. Unlike corporate launches where going backward gets executives fired, looping backward early preserves cash runway until you prove repeatable sales:',
          bullets: [
            '1. Customer Discovery: turn founder assumptions into small field tests outside the building.',
            '2. Customer Validation: prove a repeatable sales roadmap with paying buyers, or loop straight back to Discovery.',
            '3. Customer Creation: ramp marketing and sales spend only after Validation proves repeatable buying.',
            '4. Company Building: transition from a tiny search team into formal execution departments.',
          ],
          takeaway:
            'Keep headcount and burn tiny ("a staff that can fit in a phone booth") until Customer Validation delivers repeatable purchase orders, then scale.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 17–28; Ch. 3, pp. 37–40' },
            { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 33–37' },
          ],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Day-1 Ground Rules With Founders, Engineers & Investors',
            context:
              'Before coding Sprint 1, a 4-person founding team and their lead investor agree in writing on how discovery pivots will work.',
            sections: [
              {
                heading: 'Cash Budgeted for 2 to 3 Discovery Loops',
                body: 'Investors explicitly judge Year 1 on validated buyer proof rather than fictional revenue spreadsheets, preserving runway for 2 to 3 pivots.',
              },
              {
                heading: 'Small Founding Roles (Zero Big VP Titles Yet)',
                body: 'Four nimble leads share Vision and Execution across Business and Tech, waiting to hire big VP Sales and Marketing teams until orders repeat reliably.',
              },
              {
                heading: 'Engineers Spend 15%+ Time Outside the Building',
                body: 'Developers sit in on real user interviews and join reality checks before the team moves from Discovery into full scaling.',
              },
              {
                heading: 'Shared Principles Stay Visible',
                body: 'Three plain values posted on the office wall keep pivots feeling disciplined instead of chaotic.',
              },
            ],
            whatThisPrevents:
              'Defuses boardroom panic and blame games when the first market guess misses and the team loops back to adjust.',
            takeaway:
              'Secure explicit investor and engineering buy-in for backward discovery loops on Day 1. Pivots look disciplined when planned and chaotic when hidden.',
            citations: [
              { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 19–28; Ch. 3, pp. 38–40; Appendix B, pp. 220–221' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Webvan’s $800M Premature Scaling Collapse',
              organization: 'Webvan (Steve Blank Case Study)',
              context:
                'Webvan raised over $800M and reached an $8.5B IPO valuation promising automated online grocery delivery.',
              mechanism:
                'Guided by a linear Product Development plan, leadership built $40M automated warehouses and signed a $1B Bechtel contract for 26 more facilities before proving repeatable order density.',
              outcome:
                'Webvan averaged 2,000 to 2,500 orders per day against 8,000 needed for profitability (<30% capacity), piling up a $612.7M deficit and entering bankruptcy 24 months after its IPO.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 1–13' },
              ],
            },
            {
              title: 'Design Within Reach ($180M) vs. Dot-Com Furniture Burn',
              organization: 'Design Within Reach vs. Furniture.com (Steve Blank)',
              context:
                'Dot-com furniture startups like Furniture.com and its rivals raised over $100M together from top VCs; Furniture.com alone burned $34M on ads for just $10.9M in revenue with 209 staff before collapsing.',
              mechanism:
                'Rejected by VCs for skipping flashy e-commerce first, Design Within Reach founder Rob Forbes listened to architects who wanted an in-stock print catalog to review with clients, iterating every catalog on real order data while keeping burn low.',
              outcome:
                'Design Within Reach grew into a $180M public business through lean iteration, proving that verified buyer demand beats massive upfront ad spend.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 17–22' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Hiring a Full Sales Force & PR Agency Timed to First Customer Ship',
              symptom:
                'A startup hires a VP of Sales, six regional reps, and a launch PR agency to hit quota on Engineering’s Version 1 launch date before closing a single repeatable sale.',
              spotIt:
                'Your hiring plan and revenue forecast are tied to engineering alpha, beta, and First Customer Ship dates with zero customer-validation exit gates.',
              fixIt:
                'Keep burn tiny until Customer Validation closes repeatable paid orders from Earlyvangelists, and budget 2 to 3 recursive Discovery and Validation loops upfront.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–11; Ch. 2, pp. 19–22' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-1-2',
        prompt:
          'In Steve Blank’s Customer Development diagram, why does a large backward loop connect Customer Validation back to Customer Discovery?',
        options: [
          {
            id: 'a',
            label:
              'When early selling fails to win repeatable paying orders, teams loop back to revise buyers or positioning before scaling spend.',
          },
          {
            id: 'b',
            label:
              'Engineering squads regularly underestimate complex technical bugs at First Customer Ship and need extra discovery time to refactor.',
          },
          {
            id: 'c',
            label:
              'Customer Creation ad campaigns always run before Customer Discovery so Sales knows which marketing taglines convert highest.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Blank designed Customer Development as a recursive search engine: when Customer Validation fails to prove a repeatable sales roadmap with paying buyers, looping back to Customer Discovery protects cash from Premature Scaling.',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 19–21' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 34–37' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03 — Earlyvangelists & Falsifiable Problem Statements
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Earlyvangelists',
      title: 'Earlyvangelists, Problem Hypotheses & Falsifiable Problem Statements',
      lead:
        'Recursive Customer Discovery only works if you talk to the right buyers and write down testable assumptions before leaving the building. Here is how to filter out polite "nice-to-have" prospects, pinpoint Level 4–5 Earlyvangelists, and capture hypotheses you can prove or kill in days.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Unlike Product Development, finding the right customers and market is unpredictable, and we will screw it up several times before we get it right.',
          attribution: 'Steve Blank, The Four Steps to the Epiphany',
          citation: {
            bookId: 'four-steps',
            bookShortTitle: 'Four Steps',
            location: 'Ch. 2, p. 19',
          },
        },
        {
          type: 'concept',
          label: 'Screening for real urgency',
          heading: 'Blank’s 5-Level Earlyvangelist Pain Scale (Latent vs. Active vs. Vision)',
          body:
            'New ventures cannot wait for cautious mainstream buyers. They need Earlyvangelists: customers in enough acute pain that they will buy an unfinished Version 1 and champion it inside their company.\n\nSteve Blank ranks customer urgency across five rungs (Ch. 3, pp. 34–35). Spotting a prospect who already hacked together an ugly spreadsheet or internal script is the strongest early buying signal, because true Earlyvangelists live almost exclusively at Levels 4 and 5:',
          bullets: [
            'Level 1 (Latent Need): has the problem without realizing it yet ("What problem?"). Will not buy in Years 1–2.',
            'Level 2 (Active Need): recognizes the pain and papers over symptoms (like handing out water cups to customers in a slow line), yet waits for a polished mainstream release.',
            'Level 3 (Visualized Solution): actively searching for a fix with a clear timetable and target specs.',
            'Level 4 (Piece-Part Workaround): pain is urgent enough that they already cobbled together a homegrown interim solution.',
            'Level 5 (Committed Budget): has a broken workaround AND controls or can quickly acquire budget right now.',
          ],
          takeaway:
            'Stop mistaking "I would love a free beta login" for demand. Hunt strictly for Level 4–5 Earlyvangelists who already cobbled together a workaround and hold budget.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Sorting Five Week-1 Leads on Steve Blank’s Pain Ladder',
            context:
              'A small cloud-cost monitoring startup scores five interviewees to decide who belongs on its weekly discovery partner list.',
            columns: ['Lead Interview Quote', 'Pain Level', 'Urgency Score', 'Decision'],
            rows: [
              {
                label: 'Lead A',
                cells: ['"Honestly, we haven’t opened our cloud bill in months."', 'Level 1 (Latent)', '2/10', 'Drop: will mislead Version 1.'],
                tone: 'red',
              },
              {
                label: 'Lead B',
                cells: ['"Costs feel high, so we remind devs in Slack each month."', 'Level 2 (Active Need)', '4/10', 'Defer: coping with symptoms.'],
                tone: 'red',
              },
              {
                label: 'Lead C',
                cells: ['"We plan to compare cost dashboards next fiscal year."', 'Level 3 (Searching)', '6/10', 'Watchlist: no urgent deadline.'],
                tone: 'yellow',
              },
              {
                label: 'Lead D',
                badge: 'Target',
                cells: ['"Our engineer hacked a script to shut off idle servers, and it broke twice."', 'Level 4 (Workaround)', '8/10', 'Invite as active design partner.'],
                tone: 'green',
              },
              {
                label: 'Lead E',
                badge: 'Anchor',
                cells: ['"Same crashing script plus our VP already approved $80K to replace it."', 'Level 5 (Budget)', '10/10', 'Anchor launch customer candidate.'],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Keeps the team from filling the roadmap with polite wish-list requests from prospects who have zero intention of paying soon.',
            takeaway:
              'Focus your discovery panel on people who already built a fragile workaround (Level 4) and control budget (Level 5).',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' }],
          },
        },
        {
          type: 'visual',
          visualId: 'customer-dev-earlyvangelist-loop',
        },
        {
          type: 'concept',
          label: 'Turning opinions into testable bets',
          heading: 'Writing Falsifiable Hypothesis Briefs & Structured Problem Statements',
          body:
            'Before walking out the door, Blank’s Phase 1 writes initial guesses down across six short 1–2 page briefs: Product, Customer & Problem, Channel & Pricing, Demand Creation, Market Type, and Competition. Leaving blanks empty is healthy because it spotlights what to ask customers, starting with the Minimum Feature Set: "What is the smallest or least complicated problem the customer will pay us to solve?" (Ch. 3, p. 50).\n\nRafayel Mkrtchyan turns raw interview clues into falsifiable cards tied straight to your sprint Desired Outcome. His template reads: "We assume that [Target Customers] feel [Emotion] about [Problem] because [Root Reason]." Starting with "We assume" keeps every assumption honest until real users prove or disprove it.',
          takeaway:
            'Write every initial hunch as an explicit "WE ASSUME" card tied to a Desired Outcome, and scope Version 1 to the smallest or least complicated problem an Earlyvangelist will pay you to solve.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 40–58' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 27–28' },
          ],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'One-Page Hypothesis Card (Wholesale Bakery Ordering App)',
            context:
              'A product trio aligns its Week-1 discovery goal: "Sign 3 paying local bakeries saving 6+ hours/week on dawn restaurant orders."',
            sections: [
              {
                heading: 'Falsifiable Problem Card (Mkrtchyan Template)',
                body: 'Goal: Prove or disprove this exact card across 8 bakery interviews.\nRule: We assume that independent wholesale bakers feel anxious each evening about messy WhatsApp and voicemail orders because missed texts cause wasted 4 AM dough batches and angry cafe chefs.',
              },
              {
                heading: 'Smallest Paid Feature Set (Blank Rule)',
                body: 'Include only one simple standing-order link plus a cutoff confirmation alert, explicitly deferring full QuickBooks invoice sync until paid bakers ask.',
              },
              {
                heading: 'Biggest Hidden Assumption to Check Outside',
                body: 'Check: Do line chefs actually tap a link at closing time, or do they still send voice notes with flour on their hands?',
              },
            ],
            whatThisPrevents:
              'Guards against treating unverified brainstorms as facts or coding accounting integrations before proving order intake.',
            takeaway:
              'Anchor every sprint to humble "We assume" cards that can be clearly proved true or false within days.',
            citations: [
              { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 27–28' },
              { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 40–50' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'The Bank Payday Line Across Blank’s Five Pain Levels',
              organization: 'Instanteller Case (Steve Blank)',
              context:
                'A software startup aiming to shrink Friday payday check-cashing lines from 60 minutes to 10 minutes interviewed five bank presidents.',
              mechanism:
                'Responses spanned every rung: Level 1 ("What problem?"), Level 2 ("I hand out cups of water on hot days"), Level 3 ("We lose over $500K/yr and picture a fix"), Level 4 ("IT cobbled together a crashing script"), and Level 5 ("Budget approved now").',
              outcome:
                'Focusing strictly on Level 4–5 presidents avoided years of futile selling and revealed clear payback ROI.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' },
              ],
            },
            {
              title: 'Airbnb’s Falsifiable Problem Statement',
              organization: 'Empower Part E Syntax Example (Mkrtchyan)',
              context:
                'Teams often blur target customer, emotion, and root cause into vague feature ideas.',
              mechanism:
                'Mkrtchyan demonstrates the syntax with Airbnb: "WE ASSUME THAT active travellers FEEL overwhelmed ABOUT expensive hotel costs BECAUSE they spend their time inside the rooms only at nights."',
              outcome:
                'Separating emotion and root cause keeps discovery honest and easy to falsify during traveler interviews.',
              citations: [
                { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 27' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Collecting a Ten-Page Feature Wish-List to Win Ten Lukewarm Customers',
              symptom:
                'After meetings with lukewarm Level 1–2 prospects, the Product Manager keeps adding custom requests "that will get one more prospect to buy."',
              spotIt:
                'Your Version 1 scope grows longer after every call instead of tightening toward one clear paragraph solving one urgent pain for thousands of customers.',
              fixIt:
                'Hunt for Earlyvangelists eager to buy your Minimum Feature Set before expanding scope. Treat feature additions as rare exceptions rather than a focus-group wish-list.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, p. 20; Ch. 3, pp. 36, 49–50, 66' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-1-3',
        prompt: 'Which prospect quote signals a true Level 4–5 Earlyvangelist according to Steve Blank?',
        options: [
          {
            id: 'a',
            label:
              '“Manual invoice checks annoy our accounting team on Fridays, so we buy everyone pizza when finance stays late to finish.”',
          },
          {
            id: 'b',
            label:
              '“Your mockup looks sleek and fast. Please add my email to your free beta waitlist whenever Version 1 goes live.”',
          },
          {
            id: 'c',
            label:
              '“We wired a fragile spreadsheet script that breaks weekly, and my boss already set aside $40K this quarter to replace it.”',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'The homegrown spreadsheet script backed by an approved $40K budget proves both Level 4 (an interim piece-part workaround) and Level 5 (committed budget). Buying Friday pizza is Level 2 symptom-papering, and joining a free beta waitlist signals zero buying urgency.',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'Olsen, Blank, and Mkrtchyan attack the same mistake (building before validating customer pain) at three complementary altitudes: product pyramid, venture operating model, and weekly sprint.',
    perspectives: [
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 1–2, pp. 3–21',
        coreStance:
          'Bottom-up 5-layer Product-Market Fit Pyramid and 6-step Lean Product Process separating Problem Space ("what") from Solution Space ("how"), using prototypes as flashlights.',
        bestAppliedWhen:
          'Framing customer benefits versus features on new products or new features inside established companies.',
        blindSpotOrLimit:
          'Light on venture-level hiring, board buy-in, and cash-burn Death Spiral dynamics.',
      },
      {
        bookShortTitle: 'Four Steps',
        author: 'Steve Blank',
        location: 'Ch. 1–3, pp. 1–58',
        coreStance:
          'Parallel recursive Customer Development (Discovery → Validation → Creation → Company Building) hunting Level 4–5 Earlyvangelists before scaling Sales and Marketing.',
        bestAppliedWhen:
          'Building zero-to-one ventures or new business units facing high market risk and premature-scaling pressure.',
        blindSpotOrLimit:
          'Assumes founders draft an initial vision-driven spec early, which can tempt non-lean teams to overbuild if not paired with Olsen’s lightweight prototypes.',
      },
      {
        bookShortTitle: 'Empower Part C & E',
        author: 'Rafayel Mkrtchyan',
        location: 'Part C pp. 26–37, 46–48; Part E pp. 1–5, 27–28',
        coreStance:
          'Connects Blank’s search-versus-execute philosophy to sprint-level Desired Outcomes and falsifiable "WE ASSUME THAT..." Problem Statements.',
        bestAppliedWhen:
          'Operationalizing Problem-Space discovery inside 1–2 week Agile Discovery Sprints across startups or enterprises.',
        blindSpotOrLimit:
          'Relies on Olsen and Blank for deeper pricing, channel, and venture-runway hypothesis mechanics.',
      },
    ],
    decisionRule:
      'Start every initiative by separating Problem Space from Solution Space (Olsen) and writing explicit "WE ASSUME" Problem Statements linked to Desired Outcomes (Mkrtchyan). Refuse to scale hiring, PR, or full production builds until recursive Customer Discovery and Validation turn Level 4–5 Earlyvangelists into paying customers (Blank).',
  },

  actionChecklist: {
    intro: 'Run these five checks on your active discovery initiative this week, checking off each item as you verify real artifacts.',
    items: [
      {
        id: 'pb-2-1-1',
        phase: 'Space Split',
        action:
          'Rewrite your top 3 roadmap items strictly in Problem Space ("what" customer benefit) with zero UI or tech terms ("how"), and name the non-software incumbent (like pen and paper) you truly compete against.',
        verification: 'No screen names, APIs, or feature nouns appear inside the three Problem-Space statements.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–17' },
      },
      {
        id: 'pb-2-1-2',
        phase: 'Phase 0 Buy-In',
        action:
          'Align leadership and Engineering on reserving at least 15% of Engineering time outside the building and gating Sales and Marketing scale-up behind paying customers rather than First Customer Ship.',
        verification: 'Written Phase 0 agreement explicitly budgets 2 to 3 Discovery and Validation loops.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 39–40' },
      },
      {
        id: 'pb-2-1-3',
        phase: 'Hypothesis Brief',
        action:
          'Draft a 1-page Customer & Problem Brief including your Minimum Feature Set ("smallest or least complicated problem the customer will pay us to solve") and flag every unknown blank explicitly.',
        verification: 'Blank unknowns are visibly marked for field testing rather than disguised as facts.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 40–50' },
      },
      {
        id: 'pb-2-1-4',
        phase: 'Pain Triage',
        action:
          'Tag your last 10 prospect interviews on Blank’s 1–5 Pain Scale; move Level 1–2 contacts off your active discovery panel and prioritize Level 4–5 workaround builders.',
        verification: 'Every active design-partner candidate demonstrates a cobbled workaround or committed budget.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' },
      },
      {
        id: 'pb-2-1-5',
        phase: 'Assume Cards',
        action:
          'Synthesize verified field notes into 3 "WE ASSUME THAT <target> FEEL <emotion> ABOUT <problem> BECAUSE <reason>" cards mapped directly to your current Desired Outcome.',
        verification: 'Each card links explicitly to one sprint Desired Outcome and names a specific customer segment.',
        citation: { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 27–28' },
      },
    ],
  },

  nextTopicId: '2.2',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-2-1-1',
        category: 'conceptual',
        prompt:
          'On Dan Olsen’s 5-layer Product-Market Fit Pyramid, where does the boundary between Problem Space and Solution Space sit, and which layers belong to each?',
        options: [
          {
            id: 'a',
            label:
              'Problem Space holds Target Customer, Underserved Needs, and Value Proposition; Solution Space holds Feature Set and UX.',
            explanation:
              'Correct. Olsen (Ch. 2, p. 21) draws the boundary right between Value Proposition and Feature Set, making Value Proposition the Problem-Space layer your team controls most directly.',
          },
          {
            id: 'b',
            label:
              'Problem Space holds Target Customer and Market Size only; the top four layers from Needs upward sit in Solution Space.',
            explanation:
              'Incorrect. Underserved Needs and Value Proposition still describe customer benefits ("the what") before selecting specific software features or UX.',
          },
          {
            id: 'c',
            label:
              'Problem Space holds Feature Set and UX prototypes; Solution Space holds Value Proposition, Pricing, and Sales Channels.',
            explanation:
              'Incorrect. This reverses Olsen’s architecture: Feature Set and UX are tangible implementations inside Solution Space, not Problem Space.',
          },
          {
            id: 'd',
            label:
              'All five pyramid layers remain inside Solution Space until post-launch retention cohorts prove profitable unit economics.',
            explanation:
              'Incorrect. Olsen (Ch. 1, pp. 3–4) separates value creation (Product-Market Fit) from profitability and places Market plus Value Proposition squarely in Problem Space.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1–2, pp. 4–7, 21' },
        ],
      },
      {
        id: 'q-2-1-2',
        category: 'conceptual',
        prompt:
          'Why did Scott Cook tell Intuit Product Managers that TurboTax’s biggest competitor was "pen and paper" rather than H&R Block’s TaxCut?',
        options: [
          {
            id: 'a',
            label:
              'Because H&R Block had not yet shipped its desktop TaxCut product when Scott Cook addressed Intuit’s Product Managers.',
            explanation:
              'Incorrect. Olsen (Ch. 2, p. 15) notes that TaxCut was already the other major competing tax software product at that exact time.',
          },
          {
            id: 'b',
            label:
              'Because markets are defined by the customer problem (filing taxes), and far more Americans filed on paper than used software.',
            explanation:
              'Correct. Olsen (Ch. 2, pp. 15–16) cites Cook’s insight to show that problem-defined markets expose everyday non-software alternatives and unlock far bigger opportunities.',
          },
          {
            id: 'c',
            label:
              'Because Intuit planned to bundle printed paper tax organizers inside retail office stores alongside desktop Quicken boxes.',
            explanation:
              'Incorrect. Intuit competed digitally against manual filing; studying pen-and-paper habits helped them remove friction in software onboarding.',
          },
          {
            id: 'd',
            label:
              'Because tax-software buyers prioritized switching from TaxCut far less than keeping identical paper IRS form layouts on screen.',
            explanation:
              'Incorrect. Cook’s point was about defining total market competition by the underlying job (preparing taxes) rather than matching rival software feature lists.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 15–16' }],
      },
      {
        id: 'q-2-1-3',
        category: 'conceptual',
        prompt:
          'According to Steve Blank, what fundamental difference separates a startup from an established enterprise, and why do traditional business plans break down in startups?',
        options: [
          {
            id: 'a',
            label:
              'Startups are smaller enterprises that mainly need shorter 1-year financial forecasts instead of 5-year corporate plans.',
            explanation:
              'Incorrect. Blank and Mkrtchyan explicitly reject treating a startup as a smaller version of a large company; shortening a speculative forecast does not validate demand.',
          },
          {
            id: 'b',
            label:
              'Established enterprises depend on Customer Development loops while startups rely strictly on linear Product Development dates.',
            explanation:
              'Incorrect. This flips Blank’s argument: linear Product Development can work for established firms launching into known markets, whereas startups need Customer Development.',
          },
          {
            id: 'c',
            label:
              'Traditional business plans fail in early startups only when investors withhold adequate capital for launch marketing and PR.',
            explanation:
              'Incorrect. Webvan raised over $800M and Furniture.com spent $34M on ads; abundant funding actually accelerates premature scaling when demand is unproven.',
          },
          {
            id: 'd',
            label:
              'Startups search for an unproven business model where no internal facts exist, whereas enterprises execute a proven model.',
            explanation:
              'Correct. Empower Part C (pp. 28–30) and Four Steps (Ch. 1–2) explain that startups must search outside the building to validate hypotheses before switching into execution mode.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1–2, pp. 1–12, 19–20' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 28–30' },
        ],
      },
      {
        id: 'q-2-1-4',
        category: 'scenario',
        prompt:
          'Your team built an AI contract-clause redlining plugin after analyst reports showed legal teams waste hours reviewing NDAs. After 20 demos, legal ops managers say "Cool tech, happy to try a free beta!" yet zero teams sign paid pilots. Applying Olsen and Mkrtchyan, what is your highest-leverage next move?',
        options: [
          {
            id: 'a',
            label:
              'Add ten extra AI contract-clause templates and discount annual pricing by 60% so legal managers commit right away.',
            explanation:
              'Incorrect. Piling features onto Solution Space or slashing prices before diagnosing the real Problem Space repeats the Berkeley 3D plugin team’s early mistake.',
          },
          {
            id: 'b',
            label:
              'Hire an experienced enterprise VP of Sales to run formal procurement negotiations with the twenty free beta leads.',
            explanation:
              'Incorrect. Classic premature scaling from Blank Ch. 1: hiring sales leadership before validating must-have pain triggers the Startup Death Spiral.',
          },
          {
            id: 'c',
            label:
              'Pause feature builds, revisit prospects to uncover their real upstream blocker, and target Level 4–5 workaround builders.',
            explanation:
              'Correct. This mirrors Mkrtchyan’s Berkeley 3D plugin pivot (Empower Part E, pp. 4–5) and Blank’s Customer Validation back to Customer Discovery loop.',
          },
          {
            id: 'd',
            label:
              'Launch a $50K LinkedIn awareness campaign to attract legal operations teams actively searching for AI redlining tools.',
            explanation:
              'Incorrect. Spending Customer Creation dollars before proving Customer Validation violates Blank’s sequence and burns runway without fixing value fit.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 2–5' },
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2–3, pp. 19–22, 34–35' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 16–21' },
        ],
      },
      {
        id: 'q-2-1-5',
        category: 'scenario',
        prompt:
          'You are interviewing four prospects for a new B2B warehouse-inventory alerting tool. Which prospect should become your anchor Earlyvangelist discovery partner?',
        options: [
          {
            id: 'a',
            label:
              'Prospect 1: "Our analyst built an internal spreadsheet script that crashes weekly, and ops set aside $60K to replace it."',
            explanation:
              'Correct. This prospect demonstrates both Level 4 (a homegrown piece-part workaround) and Level 5 (committed budget), which is Blank’s exact Earlyvangelist sweet spot.',
          },
          {
            id: 'b',
            label:
              'Prospect 2: "Our warehouse inventory counts look fine overall, and nobody on the floor has brought up stockouts."',
            explanation:
              'Incorrect. This is Level 1 Latent Need: Blank (Ch. 3, p. 34) warns they will not buy in Years 1–2 and their feedback will steer early scope off course.',
          },
          {
            id: 'c',
            label:
              'Prospect 3: "Stockouts frustrate us during holiday peaks, so we just pay floor staff overtime for manual recount shifts."',
            explanation:
              'Incorrect. This is Level 2 Active Need symptom-papering, like the bank president handing out water cups; they will likely wait for a mature mainstream product.',
          },
          {
            id: 'd',
            label:
              'Prospect 4: "I scout emerging supply-chain tools and would love a free early login to show our operations team."',
            explanation:
              'Incorrect. Technology hobbyists without acute pain or budget rarely convert into paying launch customers; both Blank and Cagan warn against building for them.',
          },
        ],
        correctOptionId: 'a',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' }],
      },
      {
        id: 'q-2-1-6',
        category: 'scenario',
        prompt:
          'During a product critique, your VP of Design argues against testing early Figma prototypes with customers, citing Henry Ford’s "faster horse" quote and Apple’s Touch ID success. How do you respond using Dan Olsen’s framework?',
        options: [
          {
            id: 'a',
            label:
              'Agree that user testing yields minor tweaks, so strong teams should protect bold design vision until Version 1.',
            explanation:
              'Incorrect. Olsen (Ch. 2, pp. 17–20) calls out this exact argument as a common excuse for Inside-Out product blindness.',
          },
          {
            id: 'b',
            label:
              'Invite customers to sketch the main navigation layout in workshops so the team eliminates internal design bias.',
            explanation:
              'Incorrect. Olsen agrees customers are not designers and will not invent breakthroughs; crafting solutions stays the product team’s responsibility.',
          },
          {
            id: 'c',
            label:
              'Send a 500-person survey asking target buyers to rank unbuilt breakthrough concepts before mocking up screens.',
            explanation:
              'Incorrect. Customers struggle to evaluate abstract ideas in surveys; observing them react to concrete prototypes yields far sharper Problem-Space insights.',
          },
          {
            id: 'd',
            label:
              'Note that users do not invent breakthroughs, yet prototype testing acts as a flashlight exposing UX traps early.',
            explanation:
              'Correct. This reflects Olsen (Ch. 2, pp. 17–21), pairing Steve Jobs’s 1997 WWDC rule with the 2013 MacBook power-button slip to show why prototype feedback saves teams from falling off cliffs.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 17–21' }],
      },
      {
        id: 'q-2-1-7',
        category: 'anti-pattern',
        prompt: 'Inspect this Series A executive board update memo. Which classic Steve Blank Death Spiral chain is actively unfolding?',
        contextBox: {
          label: 'Q2 Board Update — HomeFleet Startup',
          content:
            'Engineering hits First Customer Ship on Oct 1. To hit our $4M Year-1 business plan, we hired a VP of Sales and 6 account executives this month plus a $300K PR launch agency. Only 2 unpaid beta users have tested the workflow, so Sales will refine the pitch once quotas start Oct 1.',
        },
        options: [
          {
            id: 'a',
            label:
              'Scaling too conservatively with only six account executives instead of staffing full regional offices for Oct 1.',
            explanation:
              'Incorrect. Blank stresses that pre-Validation teams should fit in a phone booth; hiring a VP Sales, 6 reps, and a $300K PR agency before one paid order is already reckless Premature Scaling.',
          },
          {
            id: 'b',
            label:
              'Tying sales hiring and PR spend to First Customer Ship with zero paid validation, igniting the Death Spiral.',
            explanation:
              'Correct. This mirrors Blank’s Webvan and Furniture.com failure mechanics in Four Steps Ch. 1 (pp. 5–12): staffing Sales and Marketing before proving repeatable orders burns cash and triggers executive churn.',
          },
          {
            id: 'c',
            label:
              'Running two unpaid beta trials too early instead of keeping Version 1 confidential until the October 1 launch.',
            explanation:
              'Incorrect. Hiding the product from customers until launch worsens Inside-Out blindness; the real failure is ramping sales headcount and PR on two unpaid betas without repeatable paid orders.',
          },
          {
            id: 'd',
            label:
              'Letting Engineering lock October 1 before Finance builds a five-year enterprise staffing and revenue forecast.',
            explanation:
              'Incorrect. Five-year spreadsheets inside the building are just opinions (Blank Ch. 1, p. 9); the core mistake is using First Customer Ship to trigger sales and PR spend before Customer Validation.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12; Ch. 2, pp. 19–22' }],
      },
      {
        id: 'q-2-1-8',
        category: 'anti-pattern',
        prompt:
          'Audit this team’s discovery problem statement written after 3 founder brainstorms (0 customer interviews): "WE KNOW THAT all business professionals WANT an AI calendar chatbot SO THAT we can achieve 50% market share." Which errors from Mkrtchyan and Olsen break this statement?',
        options: [
          {
            id: 'a',
            label:
              'It names zero pricing tiers, leaves out engineering sprint sizing, and omits a concrete launch date.',
            explanation:
              'Incorrect. Pricing tiers, sprint sizing, and launch dates belong later in solution and validation planning, not inside an early Problem Statement.',
          },
          {
            id: 'b',
            label:
              'It targets business professionals rather than retail consumers and omits an explicit monthly revenue goal.',
            explanation:
              'Incorrect. B2B targeting is completely valid; the real flaws are claiming certainty before interviews, failing to narrow the segment, and smuggling a solution.',
          },
          {
            id: 'c',
            label:
              'It claims "WE KNOW", blurs the user to "all professionals", and smuggles a chatbot solution over real pain.',
            explanation:
              'Correct. It violates Mkrtchyan’s falsifiable template ("WE ASSUME THAT <target> FEEL <emotion> ABOUT <problem> BECAUSE <reason>", Empower Part E, p. 27) and Olsen’s Problem-vs.-Solution split (Ch. 2, pp. 13–17).',
          },
          {
            id: 'd',
            label:
              'It targets an existing workflow with artificial intelligence instead of inventing a brand-new market category.',
            explanation:
              'Incorrect. Serving an existing workflow with AI later in Solution Space is completely valid; the mistake is locking a chatbot solution into the Problem Statement before verifying customer pain.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 27–28' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–17' },
        ],
      },
    ],
  },
};
