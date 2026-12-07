import type { LessonContent } from '../../types/course';

export const TOPIC_2_1: LessonContent = {
  topicId: '2.1',
  tagline:
    'Separate customer pain from premature solutions, escape the Product Development Death Spiral through recursive Customer Development, and test falsifiable problem hypotheses with Level 4–5 Earlyvangelists.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why Brilliant Engineering Teams Ship Products Nobody Buys',
    problem:
      'Startups and new product teams rarely die because engineers cannot build the product—they die because they jump straight into Solution Space, scale hiring around First Customer Ship, and discover too late that nobody has a must-have pain worth paying for. Dan Olsen, Steve Blank, and Rafayel Mkrtchyan give you the operating discipline to validate the Problem Space before committing heavy engineering and go-to-market capital.',
    outcomes: [
      'Separate Problem Space ("what" customer benefits matter) from Solution Space ("how" products deliver them) using Olsen’s 5-layer Product-Market Fit Pyramid.',
      'Diagnose Steve Blank’s 10 flaws of the linear Product Development Model and replace "Fire, Ready, Aim" launches with recursive Customer Development.',
      'Screen prospects on Blank’s 5-level Earlyvangelist Pain Scale and write falsifiable Problem Statements anchored to Desired Outcomes.',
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
      lead: 'Before designing a single screen or writing a line of code, separate the enduring needs customers care about from the specific software implementation you think will solve them.',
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
          label: 'Five-layer foundation',
          heading: 'The Five-Layer Product-Market Fit Pyramid & The Lean Product Process',
          body:
            'Dan Olsen adopts Marc Andreessen’s core Product-Market Fit definition: creating significant customer value that meets real needs better than alternatives (separating value creation before value capture such as monetization or growth).\n\nOlsen’s Pyramid breaks Product-Market Fit into five stacked layers, with the fit seam sitting right between the bottom two Market layers and the top three Product layers. His 6-step Lean Product Process works strictly bottom-up so assumptions are tested before expensive rework:',
          bullets: [
            'Layer 1 — Target Customer (Problem Space): Define exactly who experiences the pain and who does not.',
            'Layer 2 — Underserved Customer Needs (Problem Space): Pinpoint painful jobs and outcomes poorly served today.',
            'Layer 3 — Value Proposition (Problem Space): Pick the focused set of needs you promise to beat alternatives on.',
            'Layer 4 — MVP Feature Set (Solution Space): Select only the minimum features required to deliver that value.',
            'Layer 5 — User Experience / UX (Solution Space): Design clean interaction flows, test prototypes, and learn.',
          ],
          takeaway:
            'Every layer of your product rests on the layers beneath it—fixing UX polish cannot rescue a product targeting a customer need that is already well-served.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 3–11' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 1–3' },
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
                cells: ['Solution', 'Clean 3-tap expense swipe screen', '9/10 — Testers finished setup in under 60 seconds.'],
                tone: 'green',
              },
              {
                label: '4. Feature Set',
                cells: ['Solution', 'Bank feed sync + automatic tags', '5/10 — Sync worked reliably, yet few returned after Day 3.'],
                tone: 'yellow',
              },
              {
                label: '3. Value Proposition',
                cells: ['Problem', 'Automatic savings vault + IRS alerts', '4/10 — Sounded nice in demos with zero real urgency.'],
                tone: 'yellow',
              },
              {
                label: '2. Underserved Needs',
                badge: 'Broken Base',
                cells: ['Problem', 'Avoid surprise tax bills without an accountant', '2/10 — 80% already paid a human CPA $400/yr they trusted.'],
                tone: 'red',
              },
              {
                label: '1. Target Customer',
                cells: ['Problem', 'US freelance designers ($60K–$150K)', '5/10 — Narrowed to first-year freelancers without a CPA yet.'],
                tone: 'yellow',
              },
            ],
            whatThisPrevents:
              'Stops the team from redesigning swipe animations when the real leak is targeting people whose problem an accountant already solves.',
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
          heading: 'Separating "What" from "How": Outside-In Discovery & Using Solutions to Illuminate Problems',
          body:
            'Every screen, prototype, or line of code sits in Solution Space (the How); customer pains, desired outcomes, and jobs to be done sit in Problem Space (the What). Building from internal tech outward is Inside-Out thinking, while starting from real user pain is Outside-In discovery.\n\nCrucially, underlying problems—not current software labels—define your true market. Scott Cook famously reminded Intuit Product Managers that TurboTax’s biggest rival was pen and paper, not rival software. Even though customers cannot invent breakthroughs on demand, reacting to rough Solution-Space prototypes acts as a flashlight that reveals hidden Problem-Space truth.',
          takeaway:
            'Define your market by the customer’s underlying problem—not your software category—and use lightweight Solution-Space artifacts to uncover hidden Problem-Space truth.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–21' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Turning Premature Solution Orders Back Into Real Problems',
            context:
              'Before running discovery calls, a product team strips UI controls and tech assumptions out of three feature pitches.',
            columns: ['Topic', 'Premature Solution ("How")', 'Pure Problem Statement ("What")'],
            rows: [
              {
                label: 'Space Writing',
                cells: [
                  'Build a pressurized zero-gravity ink pen ($1M R&D).',
                  'Take clear notes in zero gravity cheaply and safely without loose sparks or dust.',
                ],
                tone: 'green',
              },
              {
                label: 'Online Shop 3D',
                cells: [
                  'Build a 3D product spin widget for shop websites.',
                  'Let small shops capture and show 3D item views without hiring expensive studios.',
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
              'Keeps teams from coding a 3D website viewer or complex filter bar before seeing what actually stops customers today.',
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
                'Astronauts needed to write notes in zero gravity where ordinary gravity-fed ballpoint pens stopped working.',
              mechanism:
                'Paul Fisher spent $1M of private R&D inventing a pressurized zero-gravity pen while cosmonauts used pencils—illustrating how stepping into Problem Space opens far cheaper options. Yet Olsen adds the full historical truth: floating graphite shards posed eye and electrical-short hazards, and post-Apollo 1 (1967) non-flammability rules led both NASA and Russia to adopt Fisher’s Space Pen.',
              outcome:
                'Problem Space widens creative options while exposing exact real-world constraints (like flammability) that dictate the winning solution.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–15' },
              ],
            },
            {
              title: 'Quicken’s “47th Mover Advantage” & UC Berkeley’s 3D E-Commerce Pivot',
              organization: 'Intuit Quicken & UC Berkeley Challenge Lab',
              context:
                'Intuit entered personal finance behind 46 existing competitors, while Mkrtchyan’s Berkeley team entered e-commerce after research showed 3D images lift sales.',
              mechanism:
                'Intuit matched everyday checkbook balancing to a familiar paper-checkbook UX and recognized pen and paper as TurboTax’s biggest rival. Mkrtchyan’s team initially built a 3D web display plugin nobody paid for—until interviews uncovered that SMBs lacked affordable 3D asset creation, prompting a pivot to a mobile 3D-capture app.',
              outcome:
                'Quicken became category #1 despite entering 47th, and the pivoted 3D-capture app earned 3 Letters of Intent in under one week.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 7–8; Ch. 2, p. 15' },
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
                'Teams skip customer contact claiming "Steve Jobs didn’t do customer research and Henry Ford said people would ask for faster horses."',
              spotIt:
                'A team ships an untested aesthetic change (like Apple’s 2013 MacBook Pro placing the power button directly next to Delete, putting laptops instantly to sleep on a typo in OS X Mavericks).',
              fixIt:
                'Follow Steve Jobs’s actual 1997 WWDC rule ("start with the customer experience and work backwards to the technology") and use small-batch customer feedback as your flashlight in the night.',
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
          'Why did Mkrtchyan’s UC Berkeley 3D e-commerce plugin team fail to win a single paying SMB customer despite solid secondary market research showing 3D product photos boost online conversion?',
        options: [
          {
            id: 'a',
            label:
              'They shipped early mockups before finishing visual polish, typography hierarchy, and mobile responsiveness on the 3D viewer.',
          },
          {
            id: 'b',
            label:
              'They jumped into Solution Space (a display plugin) and missed the Problem Space (small shops could not afford 3D photography studios).',
          },
          {
            id: 'c',
            label:
              'They picked online retail shops even though small merchants historically refuse to pay monthly for conversion software tools.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Secondary statistics confirmed 3D photos help conversions, but jumping straight to a display plugin missed the real upstream bottleneck. Stepping into Problem Space revealed SMBs needed an affordable mobile 3D-capture workflow, earning 3 Letters of Intent in under a week.',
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
      lead: 'Shipping software on schedule means nothing if nobody buys it. Steve Blank exposes why using an engineering delivery schedule to pace sales, marketing, and hiring turns well-funded startups into $800M cautionary tales.',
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
          heading: 'The 10 Flaws of the Product Development Model & The Startup Death Spiral',
          body:
            'The linear Product Development Model (Concept → Build → Beta → First Customer Ship) assumes a known market and known buyer. When startups copy that straight-line assembly line under extreme uncertainty, Steve Blank highlights the recurring breakdowns that sink funded companies:\n\nFirst, startups treat First Customer Ship as success ("Fire, Ready, Aim") and hire reps timed to engineering dates—turning average startup VP Sales tenure into roughly 9 months. Next, Premature Scaling spends cash on big sales teams and PR launches before real buyers prove demand, igniting the classic Death Spiral:',
          bullets: [
            'Miss early forecast → Board fires the VP of Sales (~9 months average tenure).',
            'Replacement VP blames messaging → Board fires the VP of Marketing.',
            'Burn continues without repeatable sales → Board removes CEO or company collapses.',
            'Root mistake → Ignoring Market Type and executing a fictional plan instead of searching for real demand.',
          ],
          takeaway:
            'Using a Product Development schedule to time sales hiring and marketing spend is like using a clock to tell the temperature—both measure something, just not whether customers will buy.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 1–13' },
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
                body: 'Rule: Does our budget cover 2–3 learning loops if our first buyer target misses?\nCheck: Never bet all cash on Year-1 spreadsheet projections surviving launch week.',
              },
            ],
            whatThisPrevents:
              'Catches premature scaling 60 days early so cash is saved for real discovery instead of the Webvan hiring trap.',
            takeaway:
              'Tie sales hiring and big launch marketing to repeatable paying customer orders—never to an engineering release date.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12; Ch. 3, p. 39' }],
          },
        },
        {
          type: 'concept',
          label: 'Parallel learning engine',
          heading: 'The Four Recursive Steps of Customer Development & Synchronizing with Engineering',
          body:
            'Blank’s Customer Development Model runs alongside engineering as a circular search engine across four stages. Unlike corporate launches where going backward gets executives fired, looping backward early is how startups protect cash runway until hitting repeatable sales:',
          bullets: [
            '1. Customer Discovery: Turn founder assumptions into small experiments outside the building.',
            '2. Customer Validation: Prove a repeatable sales playbook with paying customers—or loop straight back to Discovery.',
            '3. Customer Creation: Ramp marketing and sales demand only after Validation proves repeatable buying.',
            '4. Company Building: Transition from a tiny nimble search team into formal execution departments.',
          ],
          takeaway:
            'Keep headcount and burn rate tiny ("a staff that can fit in a phone booth") until Customer Validation delivers repeatable purchase orders—then scale.',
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
                heading: 'Cash Budgeted for 2–3 Discovery Loops',
                body: 'Investors explicitly judge Year 1 on validated buyer proof rather than fictional revenue spreadsheets—preserving runway for 2–3 pivots.',
              },
              {
                heading: 'Small Founding Roles (Zero Big VP Titles Yet)',
                body: 'Four nimble leads share Vision and Execution across Business and Tech, waiting to hire big VP Sales/Marketing teams until orders repeat reliably.',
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
              'Stops boardroom panic and blame games when the first market guess misses and the team loops back to adjust.',
            takeaway:
              'Secure explicit investor and engineering buy-in for backward discovery loops on Day 1—pivots look smart when planned and chaotic when hidden.',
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
                'Webvan raised $800M+ and reached an $8.5B IPO valuation promising automated online grocery delivery.',
              mechanism:
                'Guided by a linear Product Development business plan, leadership built $40M automated warehouses and signed a $1B Bechtel contract for 26 more facilities before proving repeatable order density.',
              outcome:
                'Averaged only 2,000–2,500 orders/day against 8,000 needed for profitability (<30% capacity), racking up a $612.7M deficit and collapsing into bankruptcy 24 months after its IPO.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 1–13' },
              ],
            },
            {
              title: 'Design Within Reach ($180M) vs. Furniture.com ($100M Burn) & FastOffice',
              organization: 'Design Within Reach, Furniture.com & FastOffice',
              context:
                'Furniture.com burned $34M on ads for $10.9M revenue with 209 employees and collapsed; FastOffice spent $8M shipping a $1,395 device nobody bought despite enthusiastic free-beta signups.',
              mechanism:
                'Rejected by VCs for skipping flashy e-commerce first, Design Within Reach founder Rob Forbes listened to architects who wanted an in-stock print catalog to review with clients, iterating every catalog tightly on real sales data while keeping burn low.',
              outcome:
                'Design Within Reach grew into a $180M public company on lean iteration, while FastOffice’s surviving engineers salvaged their voice-over-data tech only after cycling through the Death Spiral and pivoting to telecom carriers.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 17–22; Ch. 3, pp. 31–37' },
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
                'A startup hires a VP of Sales, six regional reps, and a launch PR agency to hit quota on Engineering’s v1 launch date before closing a single repeatable sale.',
              spotIt:
                'Your hiring plan and revenue forecast are tethered to engineering alpha/beta/FCS dates with zero customer-validation exit gates.',
              fixIt:
                'Keep burn tiny until Customer Validation closes repeatable paid orders from Earlyvangelists, and fund 2–3 recursive Discovery/Validation passes upfront.',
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
              'Engineering teams regularly underestimate complex technical bugs at First Customer Ship and need extra discovery sprints to refactor code.',
          },
          {
            id: 'b',
            label:
              'When early selling fails to win repeatable paying orders, teams loop back to test new buyers or positioning before scaling spend.',
          },
          {
            id: 'c',
            label:
              'Customer Creation ad campaigns always launch before Customer Discovery so Sales knows which marketing taglines perform best.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Blank designed Customer Development as a recursive search process: if Customer Validation fails to prove a repeatable sales roadmap with paying buyers, looping back to Customer Discovery saves the company from Premature Scaling.',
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
      lead: 'Polite prospects will happily waste six months of your roadmap with "nice-to-have" feature ideas. Learn how to spot true Earlyvangelists already hacking together workarounds—and write crisp hypotheses you can prove or kill in days.',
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
            'New startups cannot wait for cautious mainstream buyers—they need Earlyvangelists: customers in enough acute pain that they will buy an unfinished Version 1 and champion it inside their company.\n\nSteve Blank ranks customer pain across five clear rungs. Discovering that a prospect hacked together an ugly spreadsheet or script is a goldmine—true Earlyvangelists live almost exclusively at Levels 4 and 5:',
          bullets: [
            'Level 1 (Latent): Has the problem without realizing it yet.',
            'Level 2 (Latent): Aware of the problem, simply puts up with it.',
            'Level 3 (Active): Actively shopping for a solution with a rough deadline.',
            'Level 4 (Vision): Already cobbled together a homegrown workaround out of piece parts.',
            'Level 5 (Vision + Budget): Has a broken workaround AND controls budget right now.',
          ],
          takeaway:
            'Stop treating "I’d love to be a free beta site" as demand—hunt exclusively for Level 4–5 Earlyvangelists who already cobbled together a painful workaround and control budget.',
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
                cells: ['"Honestly, we haven’t opened our cloud bill in months."', 'Level 1 (Unaware)', '2/10', 'Drop — will mislead Version 1.'],
                tone: 'red',
              },
              {
                label: 'Lead B',
                cells: ['"Costs feel high, so we remind devs in Slack each month."', 'Level 2 (Aware)', '4/10', 'Defer — coping with symptoms.'],
                tone: 'red',
              },
              {
                label: 'Lead C',
                cells: ['"We plan to compare cost dashboards next fiscal year."', 'Level 3 (Shopping)', '6/10', 'Watchlist — no deadline yet.'],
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
              'Stops the team from filling the roadmap with polite wish-list requests from people who have zero intention of paying soon.',
            takeaway:
              'Keep your discovery panel ruthlessly focused on people who already built an ugly workaround (Level 4) and hold budget (Level 5).',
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
            'Before walking out the door, Blank’s Phase 1 writes initial guesses down across six short 1–2 page briefs (Product, Customer & Problem, Channel & Pricing, Demand Creation, Market Type, and Competition). Empty blanks are healthy—they spotlight what you must ask customers about, starting with the Minimum Feature Set ("smallest painful problem someone will pay us to solve").\n\nRafayel Mkrtchyan turns raw interview clues into falsifiable cards using a crisp template tied straight to your sprint Desired Outcome: "We assume that [Target Customers] feel [Emotion] about [Problem] because [Root Reason]." Writing "We assume" keeps the team honest until real users prove it right or wrong.',
          takeaway:
            'Write every initial belief as an explicit "WE ASSUME" hypothesis tied to a Desired Outcome—and scope v1 to the smallest painful problem an Earlyvangelist will pay to solve.',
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
                body: 'Only include one clean standing-order link + cutoff confirmation alert—explicitly deferring full QuickBooks invoice sync until paid bakers ask.',
              },
              {
                heading: 'Biggest Hidden Assumption to Check Outside',
                body: 'Check: Do line chefs actually tap a link at closing time, or do they still send voice notes with flour on their hands?',
              },
            ],
            whatThisPrevents:
              'Stops the team from treating unverified brainstorms as hard facts or coding accounting integrations before proving order intake.',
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
                'A software startup aiming to shrink Friday payday check-cashing queues from 60 minutes to 10 minutes interviewed five bank presidents.',
              mechanism:
                'Responses spanned every rung: Level 1 ("What problem?"), Level 2 ("I hand out cups of water on hot days"), Level 4 ("We lose $500K/yr and IT cobbled a crashing script"), and Level 5 ("$500K budgeted now").',
              outcome:
                'Focusing strictly on Level 4–5 presidents eliminated years of futile selling and revealed clear payback ROI.',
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
                'Separating emotion and root reason keeps discovery honest and easy to falsify with real traveler interviews.',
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
                'After meetings with lukewarm Level 1–2 prospects, the Product Manager adds custom requests "that will get one more prospect to buy."',
              spotIt:
                'Your v1 scope grows longer after every call instead of tightening toward one crisp paragraph solving one urgent pain for thousands of customers.',
              fixIt:
                'Hunt for Earlyvangelists eager to buy your Minimum Feature Set before adding features—feature additions are by strict exception, never a focus-group wish-list.',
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
              '“Your mockup looks very clean and fast—please add my email to your free beta waitlist whenever Version 1 goes live.”',
          },
          {
            id: 'c',
            label:
              '“We wired a fragile spreadsheet script that breaks weekly, and my boss already set aside $40K this quarter to replace it.”',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Option C proves both Level 4 (actively cobbled together a homegrown piece-part workaround) and Level 5 (committed budget)—whereas pizza on Fridays is Level 2 symptom-papering and free-beta interest proves zero buying urgency.',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'Olsen, Blank, and Mkrtchyan tackle the same core mistake—building before validating customer pain—at three complementary altitudes: product pyramid, venture operating model, and weekly sprint.',
    perspectives: [
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 1–2, pp. 3–21',
        coreStance:
          'Bottom-up 5-layer Product-Market Fit Pyramid separating Problem Space ("what") from Solution Space ("how"), alternating between spaces using prototypes as flashlights.',
        bestAppliedWhen:
          'Framing customer benefits vs. features on new products or new features inside existing companies.',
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
          'Connects Blank’s search-vs.-execute philosophy to sprint-level Desired Outcomes and falsifiable "WE ASSUME THAT..." Problem Statements.',
        bestAppliedWhen:
          'Operationalizing Problem-Space discovery inside 1–2 week Agile Discovery Sprints across startups or enterprises.',
        blindSpotOrLimit:
          'Relies on Olsen and Blank for deeper pricing, channel, and venture-runway hypothesis mechanics.',
      },
    ],
    decisionRule:
      'Start every initiative by separating Problem Space from Solution Space (Olsen) and writing explicit "WE ASSUME" Problem Statements linked to your Desired Outcomes (Mkrtchyan); refuse to scale hiring, PR, or full production builds until recursive Customer Discovery and Validation convert Level 4–5 Earlyvangelists into paying customers (Blank).',
  },

  actionChecklist: {
    intro: 'Run these five checks on your active discovery initiative this week—scratch each off in pencil as you verify real artifacts.',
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
          'Align leadership and Engineering on reserving ≥15% of Engineering time outside the building and gating Sales/Marketing scale-up behind verified paying customers rather than First Customer Ship.',
        verification: 'Written Phase 0 agreement explicitly budgets 2–3 Discovery/Validation loops.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 39–40' },
      },
      {
        id: 'pb-2-1-3',
        phase: 'Hypothesis Brief',
        action:
          'Draft a 1-page Customer & Problem Brief including your Minimum Feature Set ("smallest problem they will pay to solve") and mark every unknown blank explicitly as a hypothesis.',
        verification: 'Blank unknowns are visibly flagged for field testing rather than hidden behind guesses.',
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
    passingPercentage: 75,
    questions: [
      {
        id: 'q-2-1-1',
        category: 'conceptual',
        prompt:
          'On Dan Olsen’s 5-layer Product-Market Fit Pyramid, where exactly does the boundary between Problem Space and Solution Space sit, and which layers belong to each?',
        options: [
          {
            id: 'a',
            label:
              'Problem Space holds the bottom three layers (Target Customer, Underserved Needs, Value Proposition); Solution Space holds Feature Set and UX.',
            explanation:
              'Why this works: Olsen (Ch. 2, p. 21) draws the Problem/Solution boundary right between Value Proposition and Feature Set—making Value Proposition the Problem-Space layer you control most directly.',
          },
          {
            id: 'b',
            label:
              'Problem Space covers Target Customer and Market Size only; the top four layers from Needs upward belong inside Solution Space.',
            explanation:
              'Why this fails: Underserved Needs and Value Proposition still define customer benefits ("the what") before selecting features or UX.',
          },
          {
            id: 'c',
            label:
              'Problem Space holds Feature Set and UX prototypes; Solution Space covers Value Proposition, Pricing Tiers, and Sales Distribution Channels.',
            explanation:
              'Why this fails: This inverts Olsen’s definition—Feature Set and UX are tangible implementations inside Solution Space.',
          },
          {
            id: 'd',
            label:
              'All five pyramid layers belong inside Solution Space until live post-launch retention cohorts confirm unit profitability across channels.',
            explanation:
              'Why this fails: Olsen (Ch. 1, pp. 3–4) separates Product-Market Fit value creation from profitability and places Market + Value Proposition firmly in Problem Space.',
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
              'Because H&R Block had not released its desktop TaxCut product yet when Scott Cook spoke to Intuit’s Product Managers.',
            explanation:
              'Why this fails: Olsen (Ch. 2, p. 15) explicitly notes TaxCut was the other major tax software in the market at that exact time.',
          },
          {
            id: 'b',
            label:
              'Because markets are defined by the customer problem (filing taxes), and far more Americans filed on paper than used software.',
            explanation:
              'Why this works: Olsen (Ch. 2, pp. 15–16) uses Cook’s lesson to prove that problem-defined markets reveal true everyday alternatives and disruptive threats.',
          },
          {
            id: 'c',
            label:
              'Because Intuit was planning to sell printed paper tax organizers alongside Quicken desktop software inside retail office stores.',
            explanation:
              'Why this fails: Intuit competed digitally against manual filing; understanding pen-and-paper habits informed easier software onboarding.',
          },
          {
            id: 'd',
            label:
              'Because federal tax rules prevented third-party software vendors from simplifying paper tax schedules without special IRS approval.',
            explanation:
              'Why this fails: Nothing about IRS barriers drove Cook’s insight—it was purely about Problem-Space market definition.',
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
              'Startups are smaller enterprises that mainly need shorter 1-year financial forecasts rather than 5-year corporate spreadsheets.',
            explanation:
              'Why this fails: Blank and Mkrtchyan explicitly reject treating a startup as a smaller version of a large corporation.',
          },
          {
            id: 'b',
            label:
              'Startups search for an unproven business model where no internal facts exist, whereas enterprises execute an established model.',
            explanation:
              'Why this works: Empower Part C (pp. 28–30) and Four Steps (Ch. 1–2) show why searching requires testing business-model hypotheses outside the building.',
          },
          {
            id: 'c',
            label:
              'Established enterprises depend on Customer Development loops while startups rely strictly on linear Product Development launch dates.',
            explanation:
              'Why this fails: It is the exact opposite—linear Product Development can fit enterprises launching follow-on products into known markets, while startups need Customer Development.',
          },
          {
            id: 'd',
            label:
              'Traditional business plans fail in early startups only when venture investors refuse to fund launch marketing and PR budgets.',
            explanation:
              'Why this fails: Webvan raised $800M+ and Furniture.com burned $34M on ads; abundant cash actually masks missing Product-Market Fit and accelerates premature scaling.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1–2, pp. 1–12, 19–20' },
          { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 28–30' },
        ],
      },
      {
        id: 'q-2-1-4',
        category: 'scenario',
        prompt:
          'Your team built an AI contract-clause redlining plugin after secondary analyst reports proved legal teams waste hours reviewing NDAs. After 20 demos, legal ops managers say "Super cool tech—happy to try a free beta!" yet zero teams sign paid pilots. Applying Olsen and Mkrtchyan, what is your highest-leverage next step?',
        options: [
          {
            id: 'a',
            label:
              'Add ten extra AI contract-clause templates and slash annual pricing by 60% so legal managers say yes immediately.',
            explanation:
              'Why this fails: Adding features in Solution Space or slashing price before diagnosing the underlying Problem Space repeats FastOffice’s and the Berkeley 3D team’s blind spots.',
          },
          {
            id: 'b',
            label:
              'Hire a seasoned enterprise VP of Sales to run formal procurement negotiations with the twenty free beta leads.',
            explanation:
              'Why this fails: Classic premature scaling from Blank Ch. 1—hiring a VP of Sales before validating must-have pain triggers the Startup Death Spiral.',
          },
          {
            id: 'c',
            label:
              'Pause solution building, revisit those prospects to uncover their real upstream blocker, and target Level 4–5 workaround builders.',
            explanation:
              'Why this works: Mirrors Mkrtchyan’s Berkeley 3D plugin pivot (Empower Part E, pp. 4–5) and Blank’s Customer Validation → Discovery backward loop.',
          },
          {
            id: 'd',
            label:
              'Launch a $50K LinkedIn awareness campaign to attract legal operations teams who actively want AI redlining plugins.',
            explanation:
              'Why this fails: Spending Customer Creation dollars before Customer Validation violates Blank’s core sequence and wastes cash runway.',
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
              'Prospect 1: "Our warehouse inventory counts look fine overall, and nobody on the floor has brought up stockouts."',
            explanation:
              'Why this fails: Level 1 Latent Need—Blank (Ch. 3, p. 34) explicitly warns they will not buy in Years 1–2 and their feedback will mislead you.',
          },
          {
            id: 'b',
            label:
              'Prospect 2: "Stockouts frustrate us during holiday peaks, so we just pay floor staff overtime for manual recount shifts."',
            explanation:
              'Why this fails: Level 2 symptom-papering—like the bank president handing out water cups; unlikely to buy an early unfinished release.',
          },
          {
            id: 'c',
            label:
              'Prospect 3: "Our analyst built an internal spreadsheet script that crashes weekly, and ops approved $60K to replace it."',
            explanation:
              'Why this works: Hits both Level 4 (cobbled homegrown piece-part solution) and Level 5 (committed budget)—Blank’s exact Earlyvangelist sweet spot.',
          },
          {
            id: 'd',
            label:
              'Prospect 4: "I scout emerging supply-chain software and would love an early test login to share with our team."',
            explanation:
              'Why this fails: Pure technology enthusiast with no burning operational pain or budget—both Blank and Cagan warn against mistaking hobbyists for paying Earlyvangelists.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35, 46–47' }],
      },
      {
        id: 'q-2-1-6',
        category: 'scenario',
        prompt:
          'During a product critique, your VP of Design argues against testing early Figma prototypes with customers, citing Henry Ford’s "faster horse" quote and Apple’s Touch ID success. How do you respond using Dan Olsen’s Problem Space vs. Solution Space framework?',
        options: [
          {
            id: 'a',
            label:
              'Agree—customer testing mainly produces tiny incremental tweaks, so strong teams should protect their vision until Version 1.',
            explanation:
              'Why this fails: Olsen (Ch. 2, pp. 17–20) exposes this as a common rationalization for Inside-Out product blindness.',
          },
          {
            id: 'b',
            label:
              'Propose letting customers sketch the main navigation layout during workshops so the team avoids internal design bias.',
            explanation:
              'Why this fails: Olsen agrees customers are not designers and will not invent breakthroughs—solution creation remains the product team’s craft.',
          },
          {
            id: 'c',
            label:
              'Explain that users do not invent breakthroughs, yet prototype testing acts as a flashlight exposing painful UX traps early.',
            explanation:
              'Why this works: Captures Olsen (Ch. 2, pp. 17–21) accurately—Jobs’s 1997 WWDC quote, Touch ID vs. the 2013 MacBook power button, and alternating spaces.',
          },
          {
            id: 'd',
            label:
              'Send a 500-person survey asking target buyers to rank unbuilt breakthrough concepts before designing any screens.',
            explanation:
              'Why this fails: Customers struggle to articulate abstract breakthroughs in surveys; reacting to concrete prototypes yields far sharper insights.',
          },
        ],
        correctOptionId: 'c',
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
              'Spending too much time on Phase 0 discovery alignment and slowing engineering release velocity across the first quarter.',
            explanation:
              'Why this fails: The memo shows zero Customer Discovery—it skips straight to scaling around First Customer Ship.',
          },
          {
            id: 'b',
            label:
              'Tying sales hiring and PR spend to First Customer Ship with zero paid validation—triggering the Death Spiral.',
            explanation:
              'Why this works: Matches Blank’s Webvan and Furniture.com failure mechanics in Four Steps Ch. 1 (pp. 5–12) almost line for line.',
          },
          {
            id: 'c',
            label:
              'Mistaking a core Kano Satisfier feature for a temporary Delighter that competitors already copied during launch week.',
            explanation:
              'Why this fails: Kano drift is not the operational failure shown in this board memo.',
          },
          {
            id: 'd',
            label:
              'Hiring fewer enterprise account executives than required to cover regional sales territories for an October product rollout.',
            explanation:
              'Why this fails: Blank argues pre-Validation headcount should fit in a phone booth—6 AEs + VP Sales + $300K PR before one paid order is reckless overscaling.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12; Ch. 2, pp. 19–22' }],
      },
      {
        id: 'q-2-1-8',
        category: 'anti-pattern',
        prompt:
          'Audit this team’s discovery problem statement written after 3 founder brainstorms (0 customer interviews): "WE KNOW THAT all business professionals WANT an AI calendar chatbot SO THAT we can achieve 50% market share." Which three errors from Mkrtchyan and Olsen break this statement?',
        options: [
          {
            id: 'a',
            label:
              'It skips an upfront Gantt milestone schedule, leaves out patent checks, and names no launch PR agency.',
            explanation: 'Why this fails: None of those belong inside a Problem Statement.',
          },
          {
            id: 'b',
            label:
              'It focuses on business professionals rather than retail consumers and omits a specific monthly revenue target.',
            explanation:
              'Why this fails: B2B targeting is fine—the errors are epistemic certainty, vague segment breadth, and Solution-Space framing.',
          },
          {
            id: 'c',
            label:
              'It claims "WE KNOW", blurs the user to "all professionals", and smuggles a chatbot solution instead of emotional pain.',
            explanation:
              'Why this works: Violates Mkrtchyan’s WE ASSUME THAT <TARGET> FEEL <EMOTION> ABOUT <PROBLEM> BECAUSE <REASON> (Empower Part E, p. 27) and Olsen’s Problem-vs.-Solution separation (Ch. 2, pp. 13–17).',
          },
          {
            id: 'd',
            label:
              'It commits to artificial intelligence tools upfront, which directly breaks Agile Manifesto rules around minimal technical documentation.',
            explanation:
              'Why this fails: AI is fine in Solution Space later; the error is baking a specific solution into the Problem Statement before validating the pain.',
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
