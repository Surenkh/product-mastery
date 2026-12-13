import type { LessonContent } from '../../types/course';

export const TOPIC_2_2: LessonContent = {
  topicId: '2.2',
  tagline:
    'Pinpoint a single target market, separate End Users from Economic Buyers and Saboteurs, climb Benefit Ladders into Maslow’s real motivation psychology, and choose the right entry playbook across Blank’s Four Market Types.',
  readingTimeMinutes: 20,

  hook: {
    heading: 'Why Great Products Stall When You Target "Everyone" or Misread Why People Buy',
    problem:
      'Even when a customer problem is real, products fail from three targeting blind spots. Teams try to please every segment at once, ignore economic buyers and saboteurs, or run an Existing-Market playbook inside a New Market. Combining Abraham Maslow’s original 1943 motivation paper with Dan Olsen, Steve Blank, and Marty Cagan gives you a reliable way to choose your segment, read human motives, and match your market entry.',
    outcomes: [
      'Segment buyers across Demographic, Psychographic, Behavioral, and Needs-Based lenses while mapping all six B2B buying roles inside one Single Target Market.',
      'Climb Benefit Ladders to Maslow’s real motivation rules (lower unmet needs crowding out higher ones, partial satisfaction, multi-motivation) and defend Olsen’s Web User Needs Hierarchy.',
      'Classify Existing, Low-Cost Resegmented, Niche Resegmented, and New Market Types, aligning positioning diagrams and cash runway to each.',
    ],
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3–4, pp. 25–45' },
      { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Sections I–IV, pp. 370–395' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2–3, pp. 23–26, 43–57' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01 — Segmentation, Personas & Buyers vs. Users
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Segmentation',
      title: 'Market Segmentation, Personas & Mapping Buyers vs. Users',
      lead:
        'In Lesson 2.1, you learned how to stay in Problem Space and hunt for urgent Earlyvangelists. Next comes defining exactly who those buyers are: narrow onto one Single Target Market, avoid averaged personas, and map every stakeholder who can approve or kill a deal.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Matching a product with its target customer is like fishing. Your product is the bait that you put out there and the fish that you catch is your target customer.',
          attribution: 'Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 3, p. 25',
          },
        },
        {
          type: 'concept',
          label: 'Four segmentation lenses',
          heading: 'Four Segmentation Lenses, Living Personas & Single Target Market Focus',
          body:
            'Dan Olsen outlines four ways to slice a market. Demographic statistics tell you who sits in the room, while Behavioral and Needs-Based lenses reveal why people pay. For example, Intuit noticed nearly a third of Quicken buyers were small businesses running company books, launching QuickBooks.\n\nCapture buyer hypotheses in living one-page Personas (Alan Cooper’s archetypes) using real individual traits rather than statistical averages like "2.3 children." Pair them with Marty Cagan’s Single Target Market rule to win one focused segment completely before expanding:',
          bullets: [
            'Demographic / Firmographic: age, income, company size, or vertical (helpful context, weak predictor of buying behavior).',
            'Psychographic: attitudes, anxieties, and personal values (sharpens messaging tone).',
            'Behavioral: observed actions and frequency, such as parents sharing three or more baby photos a week.',
            'Needs-Based: grouping buyers by a shared underlying problem while tailoring paid tiers per subgroup.',
          ],
          takeaway:
            'Demographics tell you who is in the room; Behavioral and Needs-Based segmentation explain why they pay, and Single Target Market focus ensures you win before expanding.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 25–35' },
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, p. 125; Ch. 39, p. 198' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Picking the Best Way to Segment Smart Camera Buyers',
            context:
              'A smart Wi-Fi camera startup compares four ways to organize its homepage and paid storage plans.',
            columns: ['Lens', 'Segment Example', 'How Useful Is It for Decisions?'],
            rows: [
              {
                label: 'Demographic',
                cells: ['Adults aged 28–55 earning $75K+', 'Weak: misses why two identical neighbors buy for totally different jobs.'],
                tone: 'red',
              },
              {
                label: 'Psychographic',
                cells: ['Safety-conscious homeowners & worried new parents', 'Helpful: sharpens headline wording and calm visual tone.'],
                tone: 'yellow',
              },
              {
                label: 'Behavioral',
                cells: ['Parents checking nursery video 3+ times a night', 'Strong: makes recruiting exact interviewees straightforward.'],
                tone: 'green',
              },
              {
                label: 'Needs-Based',
                badge: 'Best Fit',
                cells: [
                  'One live-video core, split into Baby Monitors (live viewing only) vs. Store Owners (pay monthly for cloud recordings).',
                  'Directly shapes separate pricing tiers and focused landing pages.',
                ],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Prevents the team from forcing nursery parents to pay for monthly cloud archive plans they never open.',
            takeaway:
              'Lead product packaging with Behavioral and Needs-Based groups, keeping Demographics as simple background context.',
            citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 26–28' }],
          },
        },
        {
          type: 'concept',
          label: 'Who signs vs. who clicks',
          heading: 'Users vs. Buyers & Blank’s Six-Role Customer Influence Map',
          body:
            'In enterprise sales, and even in family purchases, the person tapping buttons is rarely the person approving payment. Olsen separates End Users, Economic Buyers, and Blockers (Legal, Security, Finance).\n\nSteve Blank expands this into a six-role Customer Influence Map (Ch. 3, pp. 44–45). Each role feels a distinct pain from the exact same bottleneck and evaluates your product by different criteria:',
          bullets: [
            'End Users: daily operators who touch the product; often hold the least budget authority yet can sink adoption through non-use.',
            'Influencers: internal stakeholders or technical voices whose opinions shape requirements and shortlist evaluation.',
            'Recommenders: trusted leaders (such as a department head or branch manager) who formally endorse or reject a vendor.',
            'Economic Buyer: controls the budget and must justify the Return on Investment (ROI) before funds move.',
            'Decision Maker: holds final executive authority to approve or cancel the contract regardless of other opinions.',
            'Saboteurs: individuals whose territory, headcount, or legacy systems feel threatened; you must neutralize their risk early.',
          ],
          takeaway:
            'Delighting End Users while ignoring the Economic Buyer’s payback math or an IT Saboteur’s veto guarantees stalled procurement. Map all six voices from Week 1.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 28–29' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 43–49; Appendix B, pp. 224–225' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Mapping All Six Voices Before Selling to a Retail Bank',
            context:
              'Before pitching check-cashing queue software across a 100-branch retail bank (Blank’s Figure 3.4), a startup maps every person who shapes or can block the purchase.',
            columns: ['Buying Role', 'Who They Are', 'What Hurts Today', 'Buying Power & Action Plan'],
            rows: [
              {
                label: 'End User',
                cells: ['Branch Teller', 'Angry Friday customers waiting an hour at the window.', 'Low budget power; must find screens effortless so staff adopt it.'],
                tone: 'neutral',
              },
              {
                label: 'Influencer',
                cells: ['Retail Ops Analyst', 'Manual shift overtime spikes every second Friday.', 'Shapes Request for Proposal (RFP) specs; share time-motion benchmarks early.'],
                tone: 'neutral',
              },
              {
                label: 'Recommender',
                cells: ['Branch Manager', 'Lobby crowding and slow check-processing queues.', 'Endorses pilot rollout; prove speed gains with minimal retraining.'],
                tone: 'yellow',
              },
              {
                label: 'Economic Buyer',
                badge: 'Budget Owner',
                cells: ['Regional SVP / CFO', '$500K/yr lost revenue per branch at 4% gross profit ($20K × 100 branches = $2M/yr saved).', 'Controls funds; show <6-month payback against $900K Year-1 total cost.'],
                tone: 'green',
              },
              {
                label: 'Decision Maker',
                badge: 'Final Sign-Off',
                cells: ['Bank President', 'Account attrition eroding deposit growth across 100 branches.', 'Signs enterprise deal once payback and branch pilot results are proven.'],
                tone: 'green',
              },
              {
                label: 'Saboteur',
                badge: 'Veto Risk',
                cells: ['Legacy IT Lead', 'Fears brittle database integration and weekend outages.', 'High veto power; neutralize upfront with a low-risk sandbox connector.'],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Keeps promising B2B trials from stalling in IT or Finance review right after front-line staff fell in love with the prototype.',
            takeaway:
              'Spot all six buying voices in Week 1, verify the exact ROI arithmetic, and remove the Saboteur’s threat before asking for a signature.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 43–49' }],
          },
        },
        {
          type: 'visual',
          visualId: 'enterprise-six-role-map',
        },
        {
          type: 'stories',
          items: [
            {
              title: 'How Dropcam Split Four Segments Around One Camera',
              organization: 'Dropcam (Dan Olsen Case Study)',
              context:
                'Dropcam launched a single simple Wi-Fi camera that attracted parents, pet owners, homeowners, and small-store managers with wildly different demographics.',
              mechanism:
                'Using Needs-Based segmentation, Dropcam grouped all four segments around one shared live-video core while reserving recurring cloud video-recording subscriptions specifically for security buyers.',
              outcome:
                'Focusing on underlying needs rather than age or income unlocked tailored landing pages and strong recurring subscription revenue.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 27–28' },
              ],
            },
            {
              title: 'Same Bank Line, Three Totally Different Pains',
              organization: 'Instanteller Buying Committee (Steve Blank)',
              context:
                'One operational bottleneck (long Friday payday check-cashing lines) created sharply different pressures across a 100-branch bank.',
              mechanism:
                'Blank mapped distinct pains across one 100-branch bank. The Bank President felt $2M/year in lost gross profit ($500K lost revenue per branch at 4% margin), the Branch Manager felt queue congestion, and Tellers felt frustrated customers plus fear of complex software.',
              outcome:
                'Tailoring discovery and ROI proof to each role prevented one-dimensional user-only pitches from dying during executive review.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 46–49' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Averaging Survey Data Into Fictional Personas & Stopping Live Interviews',
              symptom:
                'A team averages 300 survey rows into "Sarah, 34.6 years old with 2.3 children," prints glossy posters, and stops interviewing customers for 18 months.',
              spotIt:
                'Nobody references the persona during sprint design trade-offs, or your persona has not changed after your last 10 customer calls.',
              fixIt:
                'Follow Alan Cooper’s and Olsen’s rule: pick concrete individual attributes (2 or 3 children, never 2.3), treat personas as living drafts updated after every interview wave, and keep weekly live contact.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 33–34' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-2-1',
        prompt:
          'Your B2B workflow tool earns 92% praise from end-user Operations Analysts in trials, yet eight straight enterprise deals stall after Security and IT review. Which concept from Blank and Olsen explains this gap?',
        options: [
          {
            id: 'a',
            label:
              'Your team relied on Behavioral frequency cohorts instead of Psychographic buyer attitudes during onboarding.',
          },
          {
            id: 'b',
            label:
              'Your team spent too long optimizing end-user ergonomics before drafting a five-year enterprise roadmap.',
          },
          {
            id: 'c',
            label:
              'Your team won over End Users while failing to map the Economic Buyer and internal IT/Security Saboteurs.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Both Blank (six-role Customer Influence Map including Saboteurs, Ch. 3 pp. 44–45) and Olsen (Users vs. Buyers & Blockers, Ch. 3 pp. 28–29) show that winning End Users without addressing Economic Buyers and Blockers stalls enterprise adoption.',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44–45' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 28–29' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Benefit Ladders, Maslow (1943) & Web Hierarchy
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Human Motivation',
      title: 'Benefit Ladders, Maslow’s Motivation Rules & Web User Needs',
      lead:
        'Mapping who sits around the buying table is only half the puzzle. To build something they actually change habits for, you need to understand why humans act: climb Customer Benefit Ladders into Abraham Maslow’s original 1943 paper, then protect the technical reliability layers beneath your UX.',
      blocks: [
        {
          type: 'quote',
          quote:
            'It is quite true that man lives by bread alone—when there is no bread. But what happens to man’s desires when there is plenty of bread and when his belly is chronically filled? ... In actual fact, most members of our society who are normal, are partially satisfied in all their basic needs and partially unsatisfied in all their basic needs at the same time.',
          attribution: 'Abraham H. Maslow, A Theory of Human Motivation (1943)',
          citation: {
            bookId: 'maslow',
            bookShortTitle: 'Maslow',
            location: 'Section II, p. 375; Section III, p. 388',
          },
        },
        {
          type: 'concept',
          label: 'Peeling the onion',
          heading: 'Peeling the Onion With Customer Benefit Ladders',
          body:
            'Olsen groups customer needs, benefits, and pain points into one Problem-Space family, distinguishing needs buyers can articulate today from latent pains they recognize only after seeing a better way.\n\nLike peeling an onion, surface tasks open into action-verb benefits. Asking "Why is that important to you?" repeatedly climbs a Customer Benefit Ladder where dozens of small tasks converge on just a few emotional goals (for TurboTax: Feel Confident, Save Time, and Save Money):',
          bullets: [
            'Task level: "Check tax math accuracy" or "Reduce manual typing."',
            'Functional benefit: finish faster and avoid costly filing errors.',
            'Emotional root: feel safe from IRS penalties and proud of sound financial control.',
          ],
          takeaway:
            'Phrase benefits from the customer’s viewpoint starting with action verbs, then ask "Why does that matter?" until granular tasks converge on deep emotional outcomes.',
          citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 37–42' }],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Climbing Four "Whys" Above Feature Ideas (Freelance Money App)',
            context:
              'Before writing landing-page headlines, a consumer money app traces three requested features up to the real emotion people pay for.',
            columns: ['Feature Idea', 'Dry Technical Framing', 'Real Emotional Reason Customers Buy'],
            rows: [
              {
                label: 'Auto Receipt Scan',
                cells: [
                  'PDF and camera receipt parser for small expenses.',
                  'Ends Sunday-night desk dread so users feel calm and caught up (Safety).',
                ],
                tone: 'green',
              },
              {
                label: 'Math Error Check',
                cells: [
                  'Automated subtraction checks across tax form lines.',
                  'Removes fear of nasty IRS penalty letters and builds quiet confidence.',
                ],
                tone: 'green',
              },
              {
                label: 'Savings Goal Bar',
                cells: [
                  'Monthly progress bar comparing savings to past months.',
                  'Creates pride and clear momentum toward a family vacation or buffer (Esteem).',
                ],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Keeps marketing and design from advertising dry plumbing specs when customers are really buying peace of mind.',
            takeaway:
              'Ask "Why does that matter?" four times above every feature request until copy and design serve the true human emotion.',
            citations: [
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 39–42' },
              { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 376–382' },
            ],
          },
        },
        {
          type: 'concept',
          label: 'Beyond pop-psychology pyramids',
          heading: 'Maslow’s Real Prepotency Rules (1943) & Olsen’s Web User Needs',
          body:
            'Pop business posters misrepresent Abraham Maslow as a rigid five-level staircase where you must finish 100% of one tier before moving up. In his original 1943 paper, Maslow describes a hierarchy of relative prepotency: meaning whichever basic need is most deprived pushes higher desires to the background until partially relieved.\n\nDan Olsen applies that same priority logic to digital products through the Web User Needs Hierarchy (shaped by Friendster’s collapse). When lower reliability tiers break, top-tier visual features lose all appeal:',
          bullets: [
            'Partial Simultaneous Satisfaction: Maslow used illustrative ("arbitrary") figures (roughly 85% physiological, 70% safety, 50% love, 40% esteem, 10% self-actualization) to show adults stay partially satisfied across all tiers at once.',
            'Gratified Needs Stop Motivating: "A want that is satisfied is no longer a want"; only unmet needs drive customer switching.',
            'Multi-Motivated Behavior & Preconditions: one product action meets multiple needs together, while violating fairness or honesty triggers an immediate Safety alarm.',
            'Olsen’s Web Pyramid (Bottom-Up): Availability → Speed/Performance → Bug-Free Quality → Features → UX; rapid growth forces teams to dip down whenever uptime or latency degrades.',
          ],
          takeaway:
            'Satisfied needs stop motivating, real actions serve multiple needs at once, and polished UX features mean nothing if Availability, Speed, or Quality break underneath.',
          citations: [
            { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Sections I–IV, pp. 370–395' },
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 43–45' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Pause Shiny Badges or Fix Slow Loading? (Running Club App)',
            context:
              'A fitness community app wants to spend next sprint building animated "Streak Badges," while evening feed loads hit 6 seconds and iOS crashes doubled.',
            sections: [
              {
                heading: 'Dip Down to Fix Speed & Crashes First (Olsen Rule)',
                body: 'Tier 2 (6-second lag) and Tier 3 (frequent crashes) are bleeding runners right before evening workouts.\nAction: Freeze badge animations and restore sub-1-second feed loads first.',
              },
              {
                heading: 'Repair Broken Fairness & Privacy Trust (Maslow Preconditions)',
                body: 'Last month’s silent change sharing home run maps publicly triggered instant Safety alarm.\nAction: Make privacy controls clear and honest before asking for referrals.',
              },
              {
                heading: 'Design Features Serving Multiple Needs Together',
                body: 'Once core reliability is steady, design local running groups to deliver predictable schedules (Safety), real friendships (Belonging), and personal-best pride (Esteem).',
              },
            ],
            whatThisPrevents:
              'Guards the app from repeating Friendster’s collapse by fixing basic reliability before shipping top-layer gamification.',
            takeaway:
              'Protect uptime, speed, quality, and honest privacy rules before spending sprints on top-layer badges or stickers.',
            citations: [
              { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Sections II–III, pp. 375–393' },
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 43–45' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'maslow-and-web-hierarchy',
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Friendster’s Viral Meltdown & The Web User Needs Pyramid',
              organization: 'Friendster (Dan Olsen Case Study)',
              context:
                'Friendster pioneered viral social networking, and early adopters genuinely loved its concept and features.',
              mechanism:
                'Explosive traffic overwhelmed web servers, producing painfully slow page loads and frequent outages right as faster rivals emerged.',
              outcome:
                'Olsen distilled that collapse into the five-tier Web User Needs Pyramid (Availability → Performance → Quality → Feature Set → UX), showing why growth forces teams to dip down and harden lower tiers.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
            },
            {
              title: 'Maslow’s Ice Cream Cone & Partial Satisfaction Profile',
              organization: 'Abraham Maslow (1943 Paper)',
              context:
                'Product teams routinely treat literal user requests ("add button X") as isolated, single-cause desires.',
              mechanism:
                'Maslow pointed out that craving an ice cream cone can signal simple hunger OR an indirect symptom of thwarted affection, warning that taking surface wishes literally misleads investigators.',
              outcome:
                'Probing behind surface requests uncovers multi-motivated human needs that guide far more durable product choices.',
              citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section III, pp. 388–393' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Polishing Top-Tier UX While Lower-Tier Reliability or Safety Bleeds',
              symptom:
                'Teams ship gamified badges or visual refreshes while pages lag, checkout errors spike, or billing terms feel opaque and unfair.',
              spotIt:
                'Support queues fill with latency, crash, or surprise-charge tickets while 90% of sprint points go to Tier 4–5 visual polish.',
              fixIt:
                'Dip down immediately whenever Tier 1–3 Web User Needs slip, and safeguard Maslow’s Safety (predictability) and Preconditions (honesty and fairness) first.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' },
                { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 377–384' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-2-2',
        prompt: 'According to Abraham Maslow’s original 1943 paper, which statement about human motivation is TRUE?',
        options: [
          {
            id: 'a',
            label:
              'People live partially satisfied across all tiers together, actions serve multiple needs, and met needs stop motivating.',
          },
          {
            id: 'b',
            label:
              'Adults must hit 100% permanent satisfaction in Safety needs before Belonging or Esteem desires can emerge.',
          },
          {
            id: 'c',
            label:
              'Every literal feature preference a customer voices in research reflects their single primary psychological need.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Maslow rejects rigid all-or-none 100% gates in Section III (pp. 388–393): adults live with partial simultaneous satisfaction, actions are multi-motivated, surface requests are symptoms, and already-gratified wants stop driving behavior.',
        citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, p. 375; Section III, pp. 388–393' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03 — Blank's Four Market Types
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Market Types',
      title: 'Blank’s Four Market Types & Why Market Type Changes Everything',
      lead:
        'Now that you know who buys (Chapter 01) and what motivates them beneath surface requests (Chapter 02), one competitive reality still governs your launch: market structure. Two identical teams building similar products can need opposite positioning, sales cycles, and cash budgets depending on which of Steve Blank’s Four Market Types they enter.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Market Type changes everything. Market Type changes how you evaluate customer needs, customer adoption rate, how the customer understands his needs and how you would position the product to the customer.',
          attribution: 'Steve Blank, The Four Steps to the Epiphany',
          citation: {
            bookId: 'four-steps',
            bookShortTitle: 'Four Steps',
            location: 'Ch. 2, p. 24',
          },
        },
        {
          type: 'concept',
          label: 'Four market structures',
          heading: 'Existing, Low-Cost Resegmented, Niche Resegmented, and New Markets',
          body:
            'Steve Blank calls Market Type a "late-binding decision," meaning you hypothesize your market type in Discovery and revise it as field sales calls come in rather than locking it permanently on Day 1.\n\nBefore writing positioning copy or budgeting cash runway, inspect the largest incumbent’s market share first:',
          bullets: [
            'Existing Market (Leader ≤30% share): known buyers and competitors; win on superior performance with faster payback (Blank cites 12 to 18 months to generate cash, Ch. 1, p. 12).',
            'Resegmented (Low-Cost): over half of startups resegment; deliver "good enough" performance for price-sensitive buyers while incumbents retreat upmarket.',
            'Resegmented (Niche · Required when leader >80%): radical focus on one ignored subgroup; expect fierce defense from the category giant.',
            'New Market (Zero direct rivals): breakthrough simplicity enables non-consumers to do something new, requiring heavy education and patient capital (Blank warns 5 or more years before profitability, Ch. 1, p. 12).',
          ],
          takeaway:
            'Inspect incumbent share before picking battle tactics: 30% or less invites an Existing-Market performance fight; an 80%+ monopoly leaves Resegmentation as your realistic opening.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, p. 12; Ch. 2, pp. 23–26; Ch. 3, pp. 53–58; Appendix B, pp. 230–231' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Picking Market Strategy & Runway Based on Rivals’ Share',
            context:
              'A leadership team compares Steve Blank’s four Market Types so it does not raise 14 months of cash for a multi-year category education climb.',
            columns: ['Market Type', 'Incumbent Landscape', 'Profitability / Runway Signal', 'How You Win'],
            rows: [
              {
                label: 'Existing Market',
                cells: ['Fragmented (leader ≤30%)', 'Can generate cash in 12–18 months (Blank p. 12).', 'Outperform known rivals on speed, accuracy, or key capability.'],
                tone: 'green',
              },
              {
                label: 'Resegmented (Low-Cost)',
                cells: ['Bloated, expensive legacy tools', 'Slower than Existing; needs time to win budget switchers.', 'Offer "good enough" core workflow at a sharp price drop.'],
                tone: 'yellow',
              },
              {
                label: 'Resegmented (Niche)',
                badge: 'Monopoly Rule',
                cells: ['Dominant giant (>80% share)', 'Requires multi-year niche education and incumbent defense buffer.', 'Serve one underserved workflow extraordinarily well.'],
                tone: 'yellow',
              },
              {
                label: 'New Market',
                badge: 'Patient Cash',
                cells: ['Zero direct software rivals', 'Unprofitable for 5 or more years (Blank p. 12).', 'Educate non-consumers on why a brand-new job matters now.'],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Averts burning a 14-month seed round trying to educate a brand-new category or charging head-on into an 85% incumbent.',
            takeaway:
              'Align positioning decks, Year-1 forecasts, and investor cash runway strictly to the Market Type you are entering.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, p. 12; Ch. 2, pp. 23–26; Ch. 3, pp. 53–57' }],
          },
        },
        {
          type: 'visual',
          visualId: 'blank-market-type-selector',
        },
        {
          type: 'concept',
          label: 'Positioning diagrams & adoption',
          heading: 'Matching Positioning Tools & Adoption Expectations to Market Type',
          body:
            'Your Market Type dictates the exact positioning artifact your team should draw. In an Existing Market, draw a two-axis Competitive Diagram demonstrating how you beat familiar rivals on performance or speed.\n\nIn a New Market, comparing checkbox features is "like dividing by zero." Draw a Market Map placing your product at the center pulling buyers away from old habits, and coin a clear category label. Pair this with Geoffrey Moore’s Adoption Curve so everyone expects Innovators to tolerate rough Version 1 edges while mainstream buyers wait across the Chasm:',
          bullets: [
            'Existing Market: draw a 2-Axis Competitive Diagram beating known rivals.',
            'New Market: draw a Market Map plus a memorable category label explaining why buyers switch.',
            'Resegmented Market: draw BOTH diagrams to compare incumbents and spotlight your focused niche pull.',
          ],
          takeaway:
            'In an Existing Market, prove why your features outperform rivals; in a New Market, prove your vision solves a real pain worth adopting. Never mix the two playbooks.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 13–14; Ch. 3, pp. 54–58' },
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 29–30' },
          ],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Refocusing an Expense Tool Out of a Head-to-Head Trap',
            context:
              'A small expense-reporting startup realizes one giant rival owns 82% of big-company contracts and copies every generic feature within months.',
            sections: [
              {
                heading: 'Why Head-to-Head Fails Here (82% Incumbent Share)',
                body: 'Trying to beat an 82% category king with a generic "faster expense reports" checklist burns marketing cash with almost zero win rate.',
              },
              {
                heading: 'Course Correction: Niche Resegmentation',
                body: 'Target strictly 50–250 person remote engineering startups furious at 14-day payouts and slow corporate accounting setup.',
              },
              {
                heading: 'Updated Diagrams & Realistic Cash Plan',
                body: 'Draw BOTH a 2-axis comparison (Payout Speed vs. Setup Minutes) AND a Market Map showing startups leaving spreadsheets and slow legacy tools, adjusting Year 1–3 forecasts for buyer education time.',
              },
            ],
            whatThisPrevents:
              'Steers a small challenger away from charging straight into an 82% monopolist’s strongest wall with a me-too feature checklist.',
            takeaway:
              'Re-check your Market Type after every wave of sales calls and update your pitch diagrams and cash runway immediately.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 55–57; Appendix B, pp. 230–231' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Palm (1996, New Market) vs. Handspring (1999, Existing Market)',
              organization: 'Donna Dubinsky (Palm & Handspring, Steve Blank)',
              context:
                'The exact same executive team led two remarkably similar handheld computer startups three years apart.',
              mechanism:
                'In 1999 at Handspring, buyers already knew what Personal Digital Assistants (PDAs) did, so competing head-to-head on speed and expandability drove $170M in 12 months. Three years earlier at Palm, nobody knew what a PDA was; running Handspring’s feature-comparison ads in 1996 would have produced $0 because Palm had to educate a brand-new category first.',
              outcome:
                'Proved Blank’s flagship law: identical talent and technology require opposite playbooks across Market Types.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–24' }],
            },
            {
              title: 'In-N-Out Burger Resegments Fast Food',
              organization: 'In-N-Out Burger vs. McDonald’s (Steve Blank)',
              context:
                'McDonald’s dominated mainstream fast food with a sprawling 55+ item menu.',
              mechanism:
                'Instead of matching 55 items, In-N-Out executed a Niche Resegmentation around just three fresh, high-quality core menu items.',
              outcome:
                'Carved out a fiercely loyal, profitable segment right inside an entrenched category.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, p. 25' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Copying Your Last Company’s Existing-Market Playbook Into a New Market',
              symptom:
                'Post-mortem lament: "We did everything that worked at our last startup, and nothing sold!"',
              spotIt:
                'A team inventing a brand-new product category runs feature-speed comparison ads and forecasts cash-flow positivity in Month 14.',
              fixIt:
                'Re-classify Market Type every Discovery and Validation cycle, matching positioning diagrams (Market Map vs. Competitive Diagram) and patient capital horizons.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–26; Ch. 3, pp. 53–57' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-2-3',
        prompt:
          'You discover that one dominant incumbent holds 84% market share in your target B2B category. Under Steve Blank’s Competitive Hypothesis rules, what is your viable Market Type move?',
        options: [
          {
            id: 'a',
            label:
              'Enter head-to-head as an Existing Market challenger and win deals with slightly faster standard feature checkboxes.',
          },
          {
            id: 'b',
            label:
              'Resegment the category via Low-Cost or Niche focus, since above 80% share one monopolist defines the category.',
          },
          {
            id: 'c',
            label:
              'Position the software as an entirely New Market assuming zero entrenched rivals compete for those buyer budgets.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'In Four Steps Ch. 3 (p. 57), Blank sets two share benchmarks: 30% or less invites an Existing-Market battle, while above 80% signals an entrenched monopolist where Resegmentation (Low-Cost or Niche) is the viable opening.',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 57' }],
      },
    },
  ],

  authorComparison: {
    intro:
      'Maslow explains human drive from the inside out, while Olsen turns it into segmentation and web reliability tiers. Blank maps B2B buying committees and Market Types, and Cagan keeps squads focused on one target market at a time.',
    perspectives: [
      {
        bookShortTitle: 'Maslow',
        author: 'Abraham H. Maslow',
        location: 'Sections I–IV, pp. 370–396',
        coreStance:
          'Human needs form a dynamic, partially satisfied hierarchy of relative prepotency (plus Preconditions and Cognitive needs); satisfied needs stop motivating, behaviors are multi-motivated, and conscious wants are surface symptoms.',
        bestAppliedWhen:
          'Uncovering root emotional motivations behind surface feature requests and avoiding fairness or safety trust violations.',
        blindSpotOrLimit:
          'Pure psychological theory without business segmentation, buying-committee, or competitive market-type frameworks.',
      },
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 3–4, pp. 25–45',
        coreStance:
          'Operationalizes targeting via four segmentation lenses, living anti-average Personas, Benefit Ladders, and the five-tier Web User Needs pyramid (Availability → UX).',
        bestAppliedWhen:
          'Turning qualitative interviews into sharp personas, benefit hierarchies, and reliability-versus-UX prioritization calls.',
        blindSpotOrLimit:
          'Covers Users vs. Buyers briefly compared to Blank’s six-role enterprise map and four Market Types.',
      },
      {
        bookShortTitle: 'Four Steps',
        author: 'Steve Blank',
        location: 'Ch. 2–3, pp. 23–26, 43–58',
        coreStance:
          'Maps six purchasing roles (including Saboteurs) with distinct role pains, and proves Market Type governs positioning, adoption speed, and cash runway.',
        bestAppliedWhen:
          'Navigating complex B2B buying committees and matching positioning strategy to incumbent market share.',
        blindSpotOrLimit:
          'Less focused on day-to-day UX and reliability need hierarchies inside live software products.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 24, p. 125; Ch. 39, p. 198',
        coreStance:
          'Enforces Single Target Market focus so squads solve one vertical or user segment completely before expanding.',
        bestAppliedWhen:
          'Preventing roadmap dilution caused by chasing multiple dissimilar verticals at the same time.',
        blindSpotOrLimit:
          'Delegates granular psychographic and behavioral segmentation mechanics to Olsen and Blank.',
      },
    ],
    decisionRule:
      'Lock onto one Single Target Market (Cagan) defined by Behavioral and Needs-Based lenses (Olsen), then map all six buyer, user, and saboteur roles (Blank). Climb Benefit Ladders to Maslow’s unsatisfied motivations while protecting lower-tier web reliability (Olsen). Finally, match your positioning diagram and cash runway to your true Market Type (Blank).',
  },

  actionChecklist: {
    intro: 'Pressure-test your active target segment and positioning against these five concrete field checks.',
    items: [
      {
        id: 'pb-2-2-1',
        phase: 'Needs Cut',
        action:
          'Rewrite your primary target segment using Behavioral and Needs-Based criteria rather than demographics alone, and verify every persona uses real individual attributes (no "2.3 children" averages).',
        verification: 'Segment brief specifies observable actions and frequencies plus distinct sub-segment willingness to pay.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 26–28, 33–34' },
      },
      {
        id: 'pb-2-2-2',
        phase: '6-Role Map',
        action:
          'Draw your customer influence map naming End User, Influencer, Recommender, Economic Buyer, Decision Maker, and likely Saboteur, plus each role’s distinct pain and "magic wand."',
        verification: 'Includes a concrete mitigation plan for the highest-risk internal Saboteur or Blocker.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 43–49' },
      },
      {
        id: 'pb-2-2-3',
        phase: 'Ladder Up',
        action:
          'Take your top 3 planned features and ask "Why is that important?" four times until they ladder up to unsatisfied Safety, Belonging, Esteem, or Self-Actualization goals.',
        verification: 'Each feature connects to an unsatisfied emotional outcome rather than a bare technical spec.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 41–42' },
      },
      {
        id: 'pb-2-2-4',
        phase: 'Reliability Gate',
        action:
          'Audit current Availability, Performance (latency), and Quality (bug and crash rates) before approving new Tier 4–5 feature or UI redesign sprints.',
        verification: 'Any degraded Tier 1–3 metric triggers an immediate "dip down" engineering allocation.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' },
      },
      {
        id: 'pb-2-2-5',
        phase: 'Market Type',
        action:
          'Document incumbent leader share (≤30% vs. >80%), classify your Market Type hypothesis, and produce the matching diagram (Competitive Diagram, Market Map, or both).',
        verification: 'Positioning deck and cash-runway plan explicitly match your declared Market Type.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 53–57' },
      },
    ],
  },

  nextTopicId: '2.3',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-2-2-1',
        category: 'conceptual',
        prompt:
          'Which statement accurately reflects Abraham Maslow’s original 1943 A Theory of Human Motivation, rather than simplified pop-psychology diagrams?',
        options: [
          {
            id: 'a',
            label:
              'Adults stay partially satisfied across tiers, behaviors serve multiple needs, and satisfied wants stop motivating.',
            explanation:
              'Correct. This captures Maslow’s actual core propositions in Sections II and III (pp. 375, 388–393): relative prepotency operates with partial simultaneous satisfaction rather than rigid all-or-none gates.',
          },
          {
            id: 'b',
            label:
              'Once Safety reaches 100% permanent satisfaction, Esteem switches on overnight while Safety stops mattering forever.',
            explanation:
              'Incorrect. Maslow (Section III, pp. 388–389) explicitly rejects a rigid all-or-none staircase; higher needs emerge gradually as lower needs are partially satisfied.',
          },
          {
            id: 'c',
            label:
              'Human motivation in complex consumer products follows simple hunger drive rules observed in laboratory animal work.',
            explanation:
              'Incorrect. Maslow (Section I, p. 370; Section III, p. 392) warns against reducing rich human motives to animal hunger models, which represent extreme emergency deprivation.',
          },
          {
            id: 'd',
            label:
              'Social conditions such as fairness, honesty, and transparency operate separately from threat and safety responses.',
            explanation:
              'Incorrect. Maslow (Section II, p. 383) classifies fairness and honesty as immediate Preconditions whose violation triggers direct emergency safety responses.',
          },
        ],
        correctOptionId: 'a',
        citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Sections I–III, pp. 370, 375, 383, 388–393' }],
      },
      {
        id: 'q-2-2-2',
        category: 'conceptual',
        prompt: 'Why did Dropcam’s Needs-Based segmentation outperform Demographic segmentation in Dan Olsen’s Chapter 3 case study?',
        options: [
          {
            id: 'a',
            label:
              'Because almost every Dropcam customer shared the same suburban age group, home value, and annual income band.',
            explanation:
              'Incorrect. New parents, pet owners, homeowners, and small-store managers came from completely different demographic brackets.',
          },
          {
            id: 'b',
            label:
              'Because grouping users by core needs removes the requirement to write customer personas or run live interviews.',
            explanation:
              'Incorrect. Olsen stresses that living personas and ongoing user interviews remain vital across every segment you target.',
          },
          {
            id: 'c',
            label:
              'Because four distinct buyer groups shared one live-video need while splitting on paid cloud recording plans.',
            explanation:
              'Correct. Olsen (Ch. 3, pp. 27–28) uses Dropcam to show how Needs-Based segmentation shapes both focused messaging and recurring subscription packaging.',
          },
          {
            id: 'd',
            label:
              'Because Behavioral slicing applies strictly to enterprise software contracts rather than home hardware.',
            explanation:
              'Incorrect. Olsen uses consumer behavioral examples too, such as parents sharing three or more baby photos every week.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 27–28' }],
      },
      {
        id: 'q-2-2-3',
        category: 'conceptual',
        prompt:
          'Why did Donna Dubinsky’s 1999 Handspring playbook ($170M Year-1 revenue competing on speed and expandability) work at Handspring, yet would have generated $0 at Palm in 1996?',
        options: [
          {
            id: 'a',
            label:
              'Because Handspring hired twice as many hardware and OS engineers as Palm could afford back in 1996.',
            explanation:
              'Incorrect. Blank (Ch. 2, pp. 23–24) emphasizes that essentially the same executive team built similar devices; engineering headcount was not the difference.',
          },
          {
            id: 'b',
            label:
              'Because Palm used a Low-Cost Resegmentation model while Handspring pursued a narrow Niche Resegmentation.',
            explanation:
              'Incorrect. Palm created an entirely New Market in 1996, and Handspring later entered the Existing Market Palm had educated.',
          },
          {
            id: 'c',
            label:
              'Because Handspring sold straight to tech Innovators while Palm targeted risk-averse Laggards on Day 1.',
            explanation:
              'Incorrect. Both startups relied on early adopters at launch; the decisive shift was that buyers understood the product category by 1999.',
          },
          {
            id: 'd',
            label:
              'Because Handspring entered an Existing Market comparing specs, whereas Palm educated a brand-new market.',
            explanation:
              'Correct. Blank uses Palm vs. Handspring (Ch. 2, pp. 23–24) to prove that Market Type changes positioning, education cost, and buyer comprehension even with identical talent.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–24' }],
      },
      {
        id: 'q-2-2-4',
        category: 'scenario',
        prompt:
          'Your fast-growing consumer social app just doubled monthly signups, causing feed load times to spike from 0.8s to 5.5s and intermittent 502 outages during evening peaks. Marketing urges you to ship an exciting "Creator Story Stickers" UX redesign next sprint. Using Dan Olsen’s Hierarchy of Web User Needs, what do you prioritize?',
        options: [
          {
            id: 'a',
            label:
              'Ship the Creator Story Stickers redesign now to excite users while infrastructure teams tune servers later.',
            explanation:
              'Incorrect. That repeats Friendster’s collapse: Tier 5 UX delight cannot compensate for broken Tier 1 Availability and Tier 2 Performance.',
          },
          {
            id: 'b',
            label:
              'Dip down immediately to fix Availability and Performance before shipping Tier 4–5 sticker packs.',
            explanation:
              'Correct. Olsen (Ch. 4, pp. 44–45) orders web needs from Availability → Performance → Quality → Feature Set → UX and tells teams to dip down whenever growth degrades lower tiers.',
          },
          {
            id: 'c',
            label:
              'Survey active creators on Self-Actualization goals to pick which visual sticker pack launches next month.',
            explanation:
              'Incorrect. Higher-tier creative preferences will not retain users when feeds fail to load or time out during peak usage.',
          },
          {
            id: 'd',
            label:
              'Split the user base across two separate mobile apps so half get reliable feeds while half test stickers.',
            explanation:
              'Incorrect. Splitting apps fragments your social network and fails to fix the shared backend scaling bottleneck.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
      },
      {
        id: 'q-2-2-5',
        category: 'scenario',
        prompt:
          'You are launching a B2B clinic scheduling platform that automates 12 hours/week of front-desk phone calls. Receptionists love the prototype and the Clinic Owner (Economic Buyer) loves the ROI, yet deals stall after meeting three whenever the outsourced Billing Coordinator joins. Applying Steve Blank’s Customer Types, who is this person and how should you respond?',
        options: [
          {
            id: 'a',
            label:
              'An End User who mainly objects to screen layout contrast and needs a simpler dashboard interface.',
            explanation:
              'Incorrect. Receptionists are the End Users here; the outsourced coordinator’s resistance stems from threatened billable scope, not UI polish.',
          },
          {
            id: 'b',
            label:
              'A late-curve Laggard from Geoffrey Moore’s lifecycle who can be ignored while closing early buyers.',
            explanation:
              'Incorrect. Inside an enterprise buying committee, ignoring an active internal blocker kills contracts even when the Economic Buyer likes the payback.',
          },
          {
            id: 'c',
            label:
              'A Saboteur whose status or billable hours feel threatened, needing a plan to remove their veto.',
            explanation:
              'Correct. In Four Steps Ch. 3 (p. 45), Blank warns that Saboteurs see threats to headcount, status, or vendor budgets immediately; you must either convert them into allies or neutralize their veto early.',
          },
          {
            id: 'd',
            label:
              'A secondary Economic Buyer stalling passively in hopes your team offers a 50% annual price cut.',
            explanation:
              'Incorrect. The Clinic Owner already holds the budget and approves the ROI; slashing price will not calm a stakeholder whose own role feels threatened.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44–45' }],
      },
      {
        id: 'q-2-2-6',
        category: 'scenario',
        prompt:
          'During a discovery interview for a developer Continuous Integration and Delivery (CI/CD) tool, an engineer says, "I want parallelized build caching." Instead of putting that exact feature straight into the backlog, you apply Olsen’s Benefit Laddering. What is the right sequence?',
        options: [
          {
            id: 'a',
            label:
              'Ask which language and storage layer the pipeline uses so engineers evaluate technical feasibility right away.',
            explanation:
              'Incorrect. Diving straight into architecture pushes deeper into Solution Space instead of climbing upward into Problem Space.',
          },
          {
            id: 'b',
            label:
              'Flag the quote as an overly technical feature wish and drop it from your discovery synthesis notes.',
            explanation:
              'Incorrect. Surface requests are valuable clues; Maslow (pp. 392–393) and Olsen show you probe behind surface symptoms rather than discarding them.',
          },
          {
            id: 'c',
            label:
              'Run a 500-person poll asking developers to vote between build caching and automated release summaries.',
            explanation:
              'Incorrect. Polling unexamined Solution-Space features compares guesses without revealing the underlying benefit ladder.',
          },
          {
            id: 'd',
            label:
              'Ask repeatedly why faster builds matter until deeper Safety and Esteem goals reveal higher-value options.',
            explanation:
              'Correct. This mirrors Olsen’s Benefit Laddering (Ch. 4, pp. 41–42) linked to Maslow’s underlying goals, letting your team discover whether faster feedback loops or fewer broken deploys is the true root need.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 41–42' },
          { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section III, pp. 392–393' },
        ],
      },
      {
        id: 'q-2-2-7',
        category: 'anti-pattern',
        prompt:
          'Audit this startup strategy brief prepared for a Series A board meeting. Which Market-Type and Positioning blunders from Blank and Cagan appear here?',
        contextBox: {
          label: 'Q1 Go-To-Market Brief — NovaGrid AI',
          content:
            'Our category has zero existing competitors because no software has ever autonomously scheduled municipal microgrids. To win fast, our launch deck leads with a 25-row feature comparison table against spreadsheet tools, targets municipalities + hospitals + residential homeowners simultaneously, and projects profitability in Month 14.',
        },
        options: [
          {
            id: 'a',
            label:
              'It uses Existing-Market comparison tables and 14-month payback in a New Market while splitting three verticals.',
            explanation:
              'Correct. This violates Blank’s New-Market rules (need a Market Map and patient 5+ year horizon, Ch. 1 p. 12; Ch. 3 pp. 56–57) and Cagan’s Single Target Market focus (Ch. 24 p. 125; Ch. 39 p. 198).',
          },
          {
            id: 'b',
            label:
              'It ignores Low-Cost Resegmentation pricing tactics needed to undercut established municipal grid incumbents.',
            explanation:
              'Incorrect. The brief explicitly notes zero existing software competitors exist; Low-Cost Resegmentation applies to bloated Existing Markets, not New Markets.',
          },
          {
            id: 'c',
            label:
              'It omits demographic age and tenure profiles for municipal energy directors across the targeted regional hospitals.',
            explanation:
              'Incorrect. Demographic statistics are weak predictors anyway; the fatal blunders here are Market-Type mismatch and chasing three dissimilar verticals simultaneously.',
          },
          {
            id: 'd',
            label:
              'It restricts early launch focus to an overly narrow niche instead of chasing a wider Total Addressable Market.',
            explanation:
              'Incorrect. The brief does the exact opposite, spreading thin across municipalities, hospitals, and residential homeowners at once.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, p. 12; Ch. 2, pp. 24–26; Ch. 3, pp. 56–57' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, p. 125; Ch. 39, p. 198' },
        ],
      },
      {
        id: 'q-2-2-8',
        category: 'anti-pattern',
        prompt: 'Review this UX Research team’s persona artifact pinned to a product room wall. Which mistakes flagged by Dan Olsen (Ch. 3) are present?',
        contextBox: {
          label: 'Primary Persona — "Average Alex"',
          content:
            'Built in 2024 purely from internal executive assumptions + averaged survey stats: Age 36.4, 2.3 kids, earns $88,412, "loves innovative technology." Since publishing this poster 18 months ago, the team stopped running customer interviews to save sprint time.',
        },
        options: [
          {
            id: 'a',
            label:
              'The poster covers only one persona, omits regional sales quotas, and lacks fifteen secondary user segments.',
            explanation:
              'Incorrect. Focusing around a clear primary target persona is good practice; the errors lie in how the persona was invented and misused.',
          },
          {
            id: 'b',
            label:
              'It relies on speculation and averages ("2.3 kids"), lacks behavioral needs, and replaced live interviews.',
            explanation:
              'Correct. This hits every exact persona anti-pattern Olsen warns against in Ch. 3 (pp. 30–34): statistical averages, speculation without field validation, and treating static posters as a substitute for customer contact.',
          },
          {
            id: 'c',
            label:
              'It prints an exact annual income, breaks Maslow’s physiological tier, and skips quantitative NPS surveys.',
            explanation:
              'Incorrect. Concrete demographic details are fine as supporting context when grounded in real individual archetypes rather than averaged stats.',
          },
          {
            id: 'd',
            label:
              'It drafted a persona before live launch, ignored firmographic industry size, and lacked board sign-off.',
            explanation:
              'Incorrect. Olsen explicitly recommends building a living first-draft persona in Step 1 before designing solutions, then updating it continuously.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 30–34' }],
      },
    ],
  },
};
