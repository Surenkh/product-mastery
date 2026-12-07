import type { LessonContent } from '../../types/course';

export const TOPIC_2_2: LessonContent = {
  topicId: '2.2',
  tagline:
    'Pinpoint a single target market, separate End Users from Economic Buyers and Saboteurs, climb Benefit Ladders into Maslow’s real prepotency psychology, and choose the right playbook across Blank’s Four Market Types.',
  readingTimeMinutes: 20,

  hook: {
    heading: 'Why Great Products Stall When You Target "Everyone"—or Misread Why Humans Actually Buy',
    problem:
      'Even when a problem is real, products collapse for three targeting blind spots: trying to please every customer at once, optimizing for end users while ignoring economic buyers and internal saboteurs, or copying an Existing-Market playbook into a New Market. Synthesizing Abraham Maslow’s original 1943 paper with Olsen, Blank, and Cagan equips you to segment with surgical precision.',
    outcomes: [
      'Segment markets across Demographic, Psychographic, Behavioral, and Needs-Based lenses—mapping End Users, Economic Buyers, and Saboteurs inside a Single Target Market.',
      'Climb Customer Benefit Ladders to Maslow’s true motivation rules (partial satisfaction, multi-motivation, gratified needs ceasing to motivate) and defend Olsen’s Web User Needs Hierarchy.',
      'Classify Existing, Low-Cost Resegmented, Niche Resegmented, and New Market Types—matching positioning artifacts and cash horizons to each.',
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
      lead: 'Trying to serve everyone produces a diluted product nobody loves. Learn to slice markets by real behaviors and needs, focus on one Single Target Market, and map every person who can approve—or sabotage—a purchase.',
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
            'Dan Olsen outlines four ways to slice a market. Demographic stats only tell you who sits in the room, while Behavioral and Needs-Based lenses reveal why someone will actually pay:\n\nCapture your buyer hypotheses in living 1-page Personas (Alan Cooper’s archetypes)—never using fake statistical averages like "2.3 children" and never treating wall posters as an excuse to stop talking to users. Pair this with Marty Cagan’s Single Target Market rule: win one concrete vertical or user role completely before expanding:',
          bullets: [
            'Demographic / Firmographic: Age, income, company size, or industry (useful context, weak predictor).',
            'Psychographic: Attitudes, fears, and personal values (sharpens messaging tone).',
            'Behavioral: Observed habits and frequency, such as sharing 3+ family photos per week.',
            'Needs-Based: Grouping buyers by a shared underlying problem while adjusting tiers per subgroup.',
          ],
          takeaway:
            'Demographics tell you who is in the room; Behavioral and Needs-Based segmentation tell you why they will actually pay—and Single Target Market focus ensures you win before expanding.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 25–35' },
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35, p. 180; Ch. 39, p. 198' },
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
                cells: ['Adults aged 28–55 earning $75K+', 'Weak — misses why two identical neighbors buy for totally different jobs.'],
                tone: 'red',
              },
              {
                label: 'Psychographic',
                cells: ['Safety-conscious homeowners & worried new parents', 'Helpful — sharpens headline words and calm visual tone.'],
                tone: 'yellow',
              },
              {
                label: 'Behavioral',
                cells: ['Parents checking nursery video 3+ times a night', 'Strong — makes finding exact interviewees effortless.'],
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
              'Stops the team from forcing nursery parents to pay for monthly cloud archive plans they never open.',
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
            'In business sales—and even family purchases—the person tapping buttons is rarely the person approving payment. Olsen separates End Users, Economic Buyers, and Blockers (Legal, Security, Finance).\n\nSteve Blank expands this into a 6-role Customer Influence Map. Crucially, each person experiences a completely different everyday pain and waves a different wish list for the exact same product:',
          bullets: [
            'End Users: Day-to-day operators (often least budget authority, high veto power via non-use).',
            'Influencers & Recommenders: Trusted voices (tech leads, department heads) whose opinion sways buyers.',
            'Economic Buyer & Decision Maker: Holds budget and signs the final contract.',
            'Saboteurs: People whose territory, headcount, or software budget feels threatened—must be turned into allies or bypassed safely.',
          ],
          takeaway:
            'Delighting End Users while ignoring the Economic Buyer’s ROI or an IT Saboteur’s veto guarantees stalled procurement—map all six roles and every role’s distinct pain.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 28–29' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 43–48; Appendix B, pp. 224–225' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Mapping All Six Voices Before Selling to a Retail Bank',
            context:
              'Before pitching check-cashing queue software to banks, a small team maps every person who touches or can block the purchase.',
            columns: ['Role', 'Who They Are', 'What Hurts Today', 'Buying Power & Risk'],
            rows: [
              {
                label: 'End User',
                cells: ['Branch Teller', 'Impatient Friday customers shouting at the window.', '4/10 — Wants calm lines and simple screens.'],
                tone: 'neutral',
              },
              {
                label: 'Recommender',
                cells: ['Branch Manager', 'Lobby crowding and slow check handling.', '6/10 — Wants speed without retraining staff.'],
                tone: 'yellow',
              },
              {
                label: 'Economic Buyer',
                badge: 'Signs Check',
                cells: ['Bank President', '$500K/yr lost accounts from Friday walk-outs.', '10/10 — Wants <6-month payback ($2M saved vs. $900K cost).'],
                tone: 'green',
              },
              {
                label: 'Internal Saboteur',
                badge: 'Veto Risk',
                cells: ['Legacy IT Lead', 'Fears risky database integration and weekend headaches.', '8/10 — Neutralize early with a plug-and-play connector.'],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Stops promising business trials from stalling in IT/Security review right after daily users fell in love with the tool.',
            takeaway:
              'Spot the internal Saboteur in Week 1 and remove their threat before asking the Economic Buyer to sign.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 43–49' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Quicken Catches Small Businesses & Dropcam’s Four Segments',
              organization: 'Intuit Quicken & Dropcam',
              context:
                'Intuit marketed Quicken strictly to consumers, while Dropcam launched a single simple Wi-Fi camera.',
              mechanism:
                'Observing who bit their bait, Intuit discovered nearly one-third of Quicken users were small businesses running company books—creating QuickBooks. Dropcam grouped Baby Monitors, Pets, Home Security, and Business Security under one live-video core while charging monthly cloud playback fees specifically to security buyers.',
              outcome:
                'Needs-Based observation unlocked massive adjacent product lines and recurring subscription margins.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 25–28' },
              ],
            },
            {
              title: 'Same Bank Line, Three Totally Different Pains',
              organization: 'Instanteller Buying Committee (Steve Blank)',
              context:
                'One operational bottleneck—long Friday payday check-cashing lines—affected every role in a retail bank.',
              mechanism:
                'Blank mapped how the Bank President felt $500K in lost deposits, the Branch Manager felt queue throughput stress, and Tellers felt angry face-to-face customers plus dread of complex new software.',
              outcome:
                'Tailoring discovery and messaging to each role’s distinct pain prevented one-dimensional user-only pitches from stalling in executive approval.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 46' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Averaging Survey Data Into Fictional Personas & Never Updating Them',
              symptom:
                'A team averages 300 survey rows into "Sarah, 34.6 years old with 2.3 children," prints glossy posters, and stops interviewing customers for 18 months.',
              spotIt:
                'Nobody references the persona during sprint design trade-offs, or your persona hasn’t been edited after your last 10 customer calls.',
              fixIt:
                'Follow Alan Cooper’s and Olsen’s rule: pick concrete individual attributes (2 or 3 children, never 2.3), treat personas as living drafts updated after every interview wave, and maintain weekly live contact.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 33–34' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-2-1',
        prompt:
          'Your B2B workflow tool scores 92% love from end-user Operations Analysts in trials, yet 8 straight enterprise deals died after Security/IT review. Which concept from Blank and Olsen best explains this failure?',
        options: [
          {
            id: 'a',
            label:
              'Your product team relied on Behavioral frequency cohorts rather than Psychographic buyer values during onboarding design.',
          },
          {
            id: 'b',
            label:
              'You won over End Users while failing to map and satisfy the Economic Buyer and internal IT/Security Saboteurs.',
          },
          {
            id: 'c',
            label:
              'Large enterprise companies reject any software that end-user operations analysts personally enjoy using.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Both Blank (6-role Customer Influence Map including Saboteurs, Ch. 3 pp. 44–45) and Olsen (Users vs. Buyers & Blockers, Ch. 3 pp. 28–29) show that winning End Users without satisfying Economic Buyers and Blockers/Saboteurs stalls enterprise adoption.',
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
      title: 'Benefit Ladders, Maslow’s Real Prepotency Rules & Web User Needs',
      lead: 'Surface feature requests are rarely what customers truly want. Climbing Benefit Ladders into Abraham Maslow’s original 1943 motivation paper—and Dan Olsen’s Web User Needs Hierarchy—reveals which foundational needs quietly override everything above them.',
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
          heading: 'Peeling the Onion with Customer Benefit Ladders',
          body:
            'Olsen groups customer needs, benefits, and pain points into one Problem-Space family—separating needs buyers already talk about from unarticulated pains they feel only after seeing a clear solution.\n\nJust like peeling an onion, surface tasks open into action-verb benefits. Asking "Why is that important to you?" up a Customer Benefit Ladder shows how dozens of small features converge onto just a few deep emotional goals (for TurboTax: Feel Confident, Save Time, and Save Money):',
          bullets: [
            'Task level: "Check tax math accuracy" or "Reduce manual typing."',
            'Functional benefit: Save hours and prevent costly mistakes.',
            'Emotional root: Feel safe from IRS penalties and proud of smart financial decisions.',
          ],
          takeaway:
            'Write benefits from the customer’s perspective starting with action verbs, then ask "Why does that matter?" until granular tasks converge on deep emotional outcomes.',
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
                  'Stops Sunday-night desk dread so users feel calm and caught up (Safety).',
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
              'Stops marketing and design from selling dry plumbing specs when buyers are really buying peace of mind.',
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
          heading: 'Maslow’s Actual Theory of Human Motivation (1943) & Olsen’s Web User Needs',
          body:
            'Pop business posters turn Abraham Maslow into a rigid five-step video-game ladder. Reading his actual 1943 paper uncovers practical psychology rules—plus Dan Olsen’s parallel Web User Needs Hierarchy shaped by Friendster’s crash:',
          bullets: [
            'Partial Simultaneous Satisfaction: Normal adults are partially satisfied across all tiers (85% / 70% / 50% / 40% / 10%)—never 100% finished before higher needs emerge.',
            'Gratified Needs Stop Motivating: "A want that is satisfied is no longer a want"; only unmet needs drive behavior.',
            'Multi-Motivated & Preconditions: One action meets several needs at once, and breaking fairness/honesty triggers instant Safety alarm.',
            'Olsen’s Web Pyramid (Bottom-Up): Availability → Speed/Performance → Bug-Free Quality → Features → UX; growth forces teams to dip down whenever speed or stability breaks.',
          ],
          takeaway:
            'Satisfied needs stop motivating, every action serves multiple needs at once, and shiny UX features mean nothing if Availability, Speed, or Quality break underneath them.',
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
                body: 'Once the app is rock-solid, design local running groups to deliver predictable schedules (Safety), real friends (Belonging), and personal-best pride (Esteem).',
              },
            ],
            whatThisPrevents:
              'Stops the app from repeating Friendster’s collapse—adding cute top-layer stickers while basic reliability drives loyal runners away.',
            takeaway:
              'Protect uptime, speed, quality, and honest privacy rules before spending sprints on top-layer gamification.',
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
                'Friendster pioneered viral social networking—users genuinely loved its features and concept.',
              mechanism:
                'Explosive traffic outstripped web servers, triggering painfully slow response times and frequent outages while competitors waited in the wings.',
              outcome:
                'Olsen distilled the failure into the 5-tier Web User Needs Pyramid (Availability → Performance → Quality → Feature Set → UX), showing why growth forces teams to dip down and harden lower tiers.',
              citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
            },
            {
              title: 'Maslow’s Ice Cream Cone & Partial Satisfaction Profile',
              organization: 'Abraham Maslow (1943 Paper)',
              context:
                'Product teams often take literal user quotes ("I want button X") as isolated single-cause preferences.',
              mechanism:
                'Maslow showed that craving an ice cream cone can reflect simple appetite OR an indirect symptom of thwarted love—warning that taking surface desires at face value creates confusion.',
              outcome:
                'Probing behind surface requests reveals deeper multi-motivated human needs that unlock far stronger product designs.',
              citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section III, pp. 388–393' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Polishing Top-Tier UX While Lower-Tier Reliability or Safety Needs Bleed',
              symptom:
                'Teams ship gamified badges or visual refreshes while pages lag, checkout errors spike, or billing feels opaque and unfair.',
              spotIt:
                'Support queues fill with latency, crash, or surprise-charge tickets while 90% of sprint points go to Tier 4–5 visual polish.',
              fixIt:
                'Dip down immediately whenever Tier 1–3 Web User Needs slip, and safeguard Maslow’s Safety (predictability) and Preconditions (honesty/fairness) first.',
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
              'Adults must achieve 100% permanent satisfaction in Safety needs before Belonging or Esteem desires can emerge.',
          },
          {
            id: 'b',
            label:
              'People live partially satisfied across all tiers simultaneously, acts serve multiple needs, and satisfied needs stop motivating.',
          },
          {
            id: 'c',
            label:
              'Every literal feature preference a customer names during research reflects their single primary psychological motivation.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Maslow explicitly rejects rigid all-or-none 100% gates in Section III (pp. 388–393): adults live with partial simultaneous satisfaction, actions are multi-motivated, surface requests are symptoms, and satisfied wants stop motivating.',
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
      lead: 'Two identical teams building nearly identical products can require completely opposite positioning, sales cycles, and cash budgets—simply because one enters an Existing Market while the other creates a New Market.',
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
            'Steve Blank calls Market Type a "late-binding decision"—you hypothesize it in Discovery and verify it before scaling sales. Two teams building nearly identical tools need completely opposite playbooks depending on which of four markets they enter:\n\nBefore writing positioning copy or raising cash, check the biggest incumbent’s market share first:',
          bullets: [
            'Existing Market (Leader ≤30% share): Known users and rivals; win with faster performance and clear cash payback (~12–18 months).',
            'Resegmented (Low-Cost): Over half of startups resegment—deliver "good enough" performance for overserved budget buyers while incumbents retreat.',
            'Resegmented (Niche · Mandatory if leader >80%): Radical focus on one underserved group; expect tough defense from the giant.',
            'New Market (Zero direct rivals): Breakthrough simplicity creates brand-new users, demanding heavy category education and patient capital (5+ years).',
          ],
          takeaway:
            'Check incumbent market share before choosing battle tactics: ≤30% invites an Existing-Market performance fight; >80% monopoly leaves Resegmentation as your only realistic move.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–26; Ch. 3, pp. 53–58; Appendix B, pp. 230–231' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Picking Market Strategy & Runway Based on Rivals’ Share',
            context:
              'A leadership team compares Steve Blank’s four Market Types so it does not raise 14 months of cash for a 5-year education climb.',
            columns: ['Market Type', 'Biggest Rival Today', 'Cash Horizon', 'How You Win (Fit Speed)'],
            rows: [
              {
                label: 'Existing Market',
                cells: ['Fragmented (leader ≤30%)', '12–18 months', '9/10 — Beat rivals clearly on speed or capability.'],
                tone: 'green',
              },
              {
                label: 'Resegmented (Low-Cost)',
                cells: ['Bloated, pricey tools', '2–3 years', '7/10 — Offer "good enough" at half the price.'],
                tone: 'yellow',
              },
              {
                label: 'Resegmented (Niche)',
                badge: 'Monopoly Rule',
                cells: ['Dominant giant (>80%)', '2–4 years', '6/10 — Serve one ignored workflow extraordinarily well.'],
                tone: 'yellow',
              },
              {
                label: 'New Market',
                badge: 'Patient Cash',
                cells: ['Zero software rivals', '5+ years', '3/10 — Heavy buyer education before mainstream sales.'],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Stops founders from burning a 14-month seed budget trying to educate a brand-new category—or fighting an 85% giant head-to-head.',
            takeaway:
              'Match positioning decks, growth expectations, and bank runway to the actual Market Type you are entering.',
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
            'Your Market Type determines the exact diagram your team needs to draw. In an Existing Market, draw a 2-axis Competitive Diagram showing how you beat known rivals on performance or speed.\n\nIn a New Market, comparing checkbox features is "like dividing by zero"—instead draw a Market Map showing your product at the center pulling users from old habits, and give the category a crisp memorable name. Pair this with Geoffrey Moore’s Adoption Curve so your team remembers Innovators tolerate rough v1 edges while mainstream buyers wait across the Chasm:',
          bullets: [
            'Existing Market → Draw a 2-Axis Competitive Diagram beating known rivals.',
            'New Market → Draw a Market Map + clear category label explaining why buyers switch.',
            'Resegmented Market → Draw BOTH diagrams to compare rivals AND show your focused niche pull.',
          ],
          takeaway:
            'In an Existing Market, prove why your features beat rivals; in a New Market, prove your vision solves a real pain worth adopting—never mix the two playbooks.',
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
                body: 'Draw BOTH a 2-axis comparison (Payout Speed vs. Setup Minutes) AND a Market Map showing startups leaving spreadsheets and slow legacy tools—adjusting Year 1–3 forecasts for education time.',
              },
            ],
            whatThisPrevents:
              'Keeps a small challenger from charging straight into an 82% monopolist’s strongest wall with a me-too feature list.',
            takeaway:
              'Re-check your Market Type after every round of sales calls and update your pitch diagrams and cash horizon immediately.',
            citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 55–57; Appendix B, pp. 230–231' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Palm (1996, New Market) vs. Handspring (1999, Existing Market)',
              organization: 'Donna Dubinsky — Palm & Handspring (Steve Blank)',
              context:
                'The same executive team led two remarkably similar handheld computer startups three years apart.',
              mechanism:
                'In 1999 at Handspring, buyers already understood PDAs, so competing head-to-head on speed and expandability drove $170M in 12 months. Three years earlier at Palm, nobody knew what a PDA was—running Handspring’s feature-comparison ads in 1996 would have produced $0 because Palm had to educate a brand-new category first.',
              outcome:
                'Proved Blank’s flagship law: identical talent and technology demand completely different playbooks across Market Types.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–24' }],
            },
            {
              title: 'In-N-Out Burger Resegments Fast Food',
              organization: 'In-N-Out Burger vs. McDonald’s (Steve Blank)',
              context:
                'McDonald’s dominated mainstream fast food with a sprawling 55+ item menu.',
              mechanism:
                'Instead of matching 55 items, In-N-Out executed a Niche Resegmentation around just 3 fresh, great-tasting items.',
              outcome:
                'Carved out an iconic, fiercely loyal profitable core right inside an entrenched category.',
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
                'Post-mortem lament: "We don’t understand what happened—we did everything that worked at our last startup!"',
              spotIt:
                'A team inventing a brand-new product category runs feature-speed comparison ads and forecasts cash-flow positivity in Month 14.',
              fixIt:
                'Explicitly classify Market Type every Discovery/Validation cycle, matching positioning diagrams (Market Map vs. Competitive Diagram) and patient capital horizons.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–26; Ch. 3, pp. 53–57' }],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-2-3',
        prompt:
          'You discover that one dominant incumbent holds 84% market share in your target B2B category. According to Steve Blank’s Competitive Hypothesis rules, what is your viable Market Type move?',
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
          'In Four Steps Ch. 3 (p. 57), Blank sets two crisp share thresholds: ≤30% invites an Existing-Market battle, while >80% signals an entrenched monopolist where Resegmentation (Low-Cost or Niche) is the only realistic opening.',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 57' }],
      },
    },
  ],

  authorComparison: {
    intro:
      'Maslow explains human drive from the inside out, Olsen turns it into operational segmentation and web reliability tiers, Blank maps B2B buying committees and Market Types, and Cagan keeps squads focused on one target market at a time.',
    perspectives: [
      {
        bookShortTitle: 'Maslow',
        author: 'Abraham H. Maslow',
        location: 'Sections I–IV, pp. 370–396',
        coreStance:
          'Human needs form a dynamic, partially satisfied hierarchy of prepotency (plus Preconditions and Cognitive needs); satisfied needs stop motivating, behaviors are multi-motivated, and conscious wants are surface symptoms.',
        bestAppliedWhen:
          'Uncovering root emotional motivations behind surface feature requests and avoiding fairness/safety trust violations.',
        blindSpotOrLimit:
          'Pure psychological theory without business segmentation, buying-committee, or competitive market-type frameworks.',
      },
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 3–4, pp. 25–45',
        coreStance:
          'Operationalizes targeting via 4 segmentation lenses, living anti-average Personas, Benefit Ladders, and the 5-tier Web User Needs pyramid (Availability → UX).',
        bestAppliedWhen:
          'Turning qualitative interviews into sharp personas, benefit hierarchies, and reliability-vs.-UX prioritization calls.',
        blindSpotOrLimit:
          'Covers Users vs. Buyers briefly compared to Blank’s 6-role enterprise map and 4 Market Types.',
      },
      {
        bookShortTitle: 'Four Steps',
        author: 'Steve Blank',
        location: 'Ch. 2–3, pp. 23–26, 43–58',
        coreStance:
          'Maps 6 purchasing roles (including Saboteurs) with distinct role pains, and proves Market Type governs positioning, adoption speed, and cash runway.',
        bestAppliedWhen:
          'Navigating complex B2B buying committees and matching positioning strategy to incumbent market share.',
        blindSpotOrLimit:
          'Less focused on day-to-day UX/reliability need hierarchies inside live software products.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 35 & 39, pp. 180, 198, 201',
        coreStance:
          'Enforces Single Target Market focus so squads solve one vertical or segment completely before expanding.',
        bestAppliedWhen:
          'Stopping roadmap dilution caused by chasing multiple dissimilar verticals simultaneously.',
        blindSpotOrLimit:
          'Delegates granular psychographic and behavioral segmentation mechanics to Olsen and Blank.',
      },
    ],
    decisionRule:
      'Lock onto ONE Single Target Market (Cagan) defined by Behavioral and Needs-Based lenses (Olsen), map all six buyer/user/saboteur roles (Blank), trace features up Benefit Ladders to Maslow’s real unsatisfied motivations while protecting lower-tier reliability (Maslow + Olsen), and match your positioning diagram and runway to your true Market Type (Blank).',
  },

  actionChecklist: {
    intro: 'Pressure-test your active target segment and positioning against these five concrete field checks.',
    items: [
      {
        id: 'pb-2-2-1',
        phase: 'Needs Cut',
        action:
          'Rewrite your primary target segment using Behavioral + Needs-Based criteria rather than demographics alone, and verify every persona uses concrete individual attributes (no "2.3 children" averages).',
        verification: 'Segment brief specifies observable actions/frequencies and distinct sub-segment willingness to pay.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 26–28, 33–34' },
      },
      {
        id: 'pb-2-2-2',
        phase: '6-Role Map',
        action:
          'Draw your customer influence map naming End User, Influencer, Recommender, Economic Buyer, Decision Maker, and likely Saboteur—plus each role’s distinct pain and "magic wand."',
        verification: 'Includes a concrete mitigation plan for the highest-risk internal Saboteur/Blocker.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 43–48' },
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
          'Audit current Availability, Performance (latency), and Quality (bug/crash rates) before approving new Tier 4–5 feature or UI redesign sprints.',
        verification: 'Any degraded Tier 1–3 metric triggers an immediate "dip down" allocation.',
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
    passingPercentage: 75,
    questions: [
      {
        id: 'q-2-2-1',
        category: 'conceptual',
        prompt:
          'Which statement accurately reflects Abraham Maslow’s original 1943 A Theory of Human Motivation—as opposed to oversimplified pop-psychology diagrams?',
        options: [
          {
            id: 'a',
            label:
              'Once Safety needs reach 100% permanent satisfaction, Esteem switches on overnight while Safety stops mattering forever.',
            explanation:
              'Why this fails: Maslow (Section III, pp. 388–389) explicitly rejects an all-or-none saltatory staircase; higher needs emerge gradually as lower needs are partially satisfied.',
          },
          {
            id: 'b',
            label:
              'Adults sit partially satisfied across all tiers together, actions serve multiple needs, and satisfied wants stop motivating.',
            explanation:
              'Why this works: Directly captures Maslow’s actual core propositions in Sections II–III (pp. 375, 388–393).',
          },
          {
            id: 'c',
            label:
              'Human motivation in complex consumer products follows simple hunger drive rules observed in laboratory animal studies.',
            explanation:
              'Why this fails: Maslow (Section I, p. 370; Section III, p. 392) rejects rat-centered hunger models as atypical emergency behavior.',
          },
          {
            id: 'd',
            label:
              'Basic social conditions such as fairness, honesty, and transparency operate separately from threat and safety responses.',
            explanation:
              'Why this fails: Maslow (Section II, p. 383) classifies these as immediate Preconditions whose thwarting triggers direct emergency threat responses.',
          },
        ],
        correctOptionId: 'b',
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
              'Because almost every Dropcam customer shared the same suburban age group, home value, and annual salary.',
            explanation:
              'Why this fails: New parents, pet owners, homeowners, and small-store owners had completely disparate demographics.',
          },
          {
            id: 'b',
            label:
              'Because four distinct buyer groups shared one core live-video need while splitting cleanly on paid cloud recording needs.',
            explanation:
              'Why this works: Olsen (Ch. 3, pp. 27–28) uses Dropcam specifically to demonstrate how Needs-Based segmentation drives both messaging and paid feature packaging.',
          },
          {
            id: 'c',
            label:
              'Because grouping users by core needs removes the requirement to write customer personas or run live interviews.',
            explanation:
              'Why this fails: Olsen stresses personas and ongoing interviews remain essential across every segment.',
          },
          {
            id: 'd',
            label:
              'Because Behavioral frequency slicing applies strictly to enterprise SaaS contracts rather than home consumer hardware.',
            explanation:
              'Why this fails: Olsen gives B2C behavioral examples such as parents sharing ≥3 baby photos/week.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 27–28' }],
      },
      {
        id: 'q-2-2-3',
        category: 'conceptual',
        prompt:
          'Why did Donna Dubinsky’s 1999 Handspring playbook ($170M Year-1 revenue competing on PDA speed and expandability) work brilliantly at Handspring, yet would have generated $0 at her earlier startup Palm in 1996?',
        options: [
          {
            id: 'a',
            label:
              'Because Handspring hired twice as many hardware and OS engineers as Palm could afford back in 1996.',
            explanation:
              'Why this fails: Blank (Ch. 2, pp. 23–24) notes essentially identical teams and products—engineering headcount was not the cause.',
          },
          {
            id: 'b',
            label:
              'Because Handspring entered an Existing Market comparing known features, while Palm in 1996 created an uneducated New Market.',
            explanation: 'Why this works: Blank’s flagship proof that "Market Type changes everything."',
          },
          {
            id: 'c',
            label:
              'Because Palm used a Low-Cost Resegmentation model while Handspring pursued a narrow vertical Niche Resegmentation.',
            explanation:
              'Why this fails: Palm created a New Market; Handspring entered the Existing Market Palm had built.',
          },
          {
            id: 'd',
            label:
              'Because Handspring sold straight to tech Innovators while Palm skipped ahead to risk-averse Laggards on Day 1.',
            explanation: 'Why this fails: Both sold to early adopters, but under completely different Market Types.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–24' }],
      },
      {
        id: 'q-2-2-4',
        category: 'scenario',
        prompt:
          'Your fast-growing consumer social app just doubled monthly signups, causing feed load times to spike from 0.8s to 5.5s and intermittent 502 outages during evening peaks. Marketing urges you to ship an exciting "Creator Story Stickers" UX redesign next sprint to lift engagement. Using Dan Olsen’s Hierarchy of Web User Needs, what do you prioritize?',
        options: [
          {
            id: 'a',
            label:
              'Ship the Creator Story Stickers redesign immediately to excite users while infrastructure engineers tune servers later.',
            explanation:
              'Why this fails: Repeats Friendster’s exact failure—Tier 5 UX delight cannot compensate for broken Tier 1 Availability and Tier 2 Performance.',
          },
          {
            id: 'b',
            label:
              'Dip down immediately to fix Tier 1 Availability and Tier 2 Speed before shipping Tier 4–5 sticker features.',
            explanation:
              'Why this works: Olsen (Ch. 4, pp. 44–45) defines Availability → Performance → Quality → Feature Set → UX and instructs teams to dip down whenever growth degrades lower tiers.',
          },
          {
            id: 'c',
            label:
              'Survey your active creators about Self-Actualization goals to pick which visual sticker pack launches next month.',
            explanation:
              'Why this fails: Higher-tier aesthetic preferences are irrelevant while foundational reliability is failing.',
          },
          {
            id: 'd',
            label:
              'Split the user base across two separate mobile apps so half receive reliable feeds and half test stickers.',
            explanation:
              'Why this fails: Does not solve underlying infrastructure scalability and fragments the user network.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
      },
      {
        id: 'q-2-2-5',
        category: 'scenario',
        prompt:
          'You are launching a B2B clinic scheduling platform that automates 12 hours/week of front-desk phone calls. Receptionists love the prototype, and the Clinic Owner (Economic Buyer) loves the ROI—yet deals stall after your third meeting whenever the outsourced Billing Coordinator joins the call. Applying Steve Blank’s Customer Types, who is this person and how should you respond?',
        options: [
          {
            id: 'a',
            label:
              'An End User who mostly objects to confusing color contrast and needs calmer dashboard typography.',
            explanation:
              'Why this fails: Receptionists are the end users; the outsourced coordinator’s resistance is political and economic, not cosmetic.',
          },
          {
            id: 'b',
            label:
              'A Saboteur whose status or billable hours feel threatened—requiring a rollout plan that removes their veto risk.',
            explanation:
              'Why this works: Directly applies Blank’s 6th customer role in Four Steps Ch. 3 (p. 45).',
          },
          {
            id: 'c',
            label:
              'A late-curve Laggard from Geoffrey Moore’s lifecycle who can safely be ignored while closing initial buyers.',
            explanation:
              'Why this fails: Inside a single enterprise buying committee, ignoring an active internal blocker kills deals even when the Economic Buyer is enthusiastic.',
          },
          {
            id: 'd',
            label:
              'A secondary Economic Buyer negotiating passively in hopes your team offers a deep 50% annual price cut.',
            explanation:
              'Why this fails: The Clinic Owner holds the budget; discounting will not appease a stakeholder whose role feels threatened.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44–45' }],
      },
      {
        id: 'q-2-2-6',
        category: 'scenario',
        prompt:
          'During a customer discovery interview for a developer CI/CD tool, an engineer says, "I want parallelized build caching." Instead of immediately adding "parallelized build caching" to the backlog, you apply Olsen’s Benefit Laddering. What is the correct sequence of probing and synthesis?',
        options: [
          {
            id: 'a',
            label:
              'Ask which programming language and storage backend the build system uses so your team checks technical feasibility first.',
            explanation:
              'Why this fails: Jumps deeper into Solution Space rather than climbing up into Problem Space.',
          },
          {
            id: 'b',
            label:
              'Repeatedly ask why faster builds matter until emotional Safety and Esteem goals surface and reveal higher-ROI options.',
            explanation:
              'Why this works: Mirrors Olsen’s SUV and TurboTax Benefit Ladders (Ch. 4, pp. 41–42) connected to Maslow’s unconscious basic goals.',
          },
          {
            id: 'c',
            label:
              'Flag the quote as an overly technical feature wish and filter it out before summarizing customer interviews.',
            explanation:
              'Why this fails: Surface requests are symptoms/clues—Maslow (pp. 392–393) shows you probe behind symptoms rather than dismissing them.',
          },
          {
            id: 'd',
            label:
              'Run a 500-person poll asking developers to vote between build caching and automated release notes.',
            explanation:
              'Why this fails: Compares two unexamined Solution-Space features instead of uncovering the underlying customer benefit ladder.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 41–42' },
          { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section III, pp. 392–393' },
        ],
      },
      {
        id: 'q-2-2-7',
        category: 'anti-pattern',
        prompt:
          'Audit this startup strategy brief prepared for a Series A board meeting. Which Market-Type and Positioning blunders from Blank and Cagan are embedded here?',
        contextBox: {
          label: 'Q1 Go-To-Market Brief — NovaGrid AI',
          content:
            'Our category has zero existing competitors because no software has ever autonomously scheduled municipal microgrids. To win fast, our launch deck leads with a 25-row feature comparison table against spreadsheet tools, targets municipalities + hospitals + residential homeowners simultaneously, and projects profitability in Month 14.',
        },
        options: [
          {
            id: 'a',
            label:
              'It fails to appoint dedicated Agile Scrum Masters early enough to coordinate a tight 14-month municipal launch.',
            explanation: 'Why this fails: Process ceremonies are not the strategic blunder here.',
          },
          {
            id: 'b',
            label:
              'It applies Existing-Market ads and a 14-month payback to a New Market while diluting across three verticals.',
            explanation:
              'Why this works: Directly catches Blank’s New-Market rules (Ch. 1 p. 12; Ch. 2 p. 25; Ch. 3 pp. 56–57) and Cagan’s Single Target Market rule (Ch. 35 p. 180; Ch. 39 p. 198).',
          },
          {
            id: 'c',
            label:
              'It omits demographic age and tenure data for municipal energy directors across those target regional hospitals.',
            explanation:
              'Why this fails: Demographics are not the core defect—Market Type mismatch and multi-vertical dilution are.',
          },
          {
            id: 'd',
            label:
              'It narrows focus onto one overly tiny segment instead of capturing a larger Total Addressable Market.',
            explanation:
              'Why this fails: It does the exact opposite—sprawling across municipalities, hospitals, and homeowners simultaneously.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, p. 12; Ch. 2, pp. 24–26; Ch. 3, pp. 56–57' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35, p. 180; Ch. 39, p. 198' },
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
              'The wall display summarizes just one primary buyer persona instead of mapping fifteen distinct secondary user profiles.',
            explanation:
              'Why this fails: Focusing on a primary target persona is healthy—the defects are how it was created and misused.',
          },
          {
            id: 'b',
            label:
              'It relies on speculation and statistical averages ("2.3 kids"), lacks behavioral needs, and replaced live customer interviews.',
            explanation:
              'Why this works: Hits every exact persona anti-pattern Olsen warns against in Ch. 3 (pp. 30–34).',
          },
          {
            id: 'c',
            label:
              'Listing a concrete salary number violates Maslow’s warning against reducing motivation to physiological security drives.',
            explanation:
              'Why this fails: Demographic details are fine as supporting context when grounded in real individual archetypes.',
          },
          {
            id: 'd',
            label:
              'Engineering leads should draft behavioral personas only after production analytics confirm paying usage trends.',
            explanation:
              'Why this fails: Olsen advocates creating living first-draft personas at Step 1 before design begins.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 3, pp. 30–34' }],
      },
    ],
  },
};
