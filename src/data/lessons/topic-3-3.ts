import type { LessonContent } from '../../types/course';

export const TOPIC_3_3: LessonContent = {
  topicId: '3.3',
  tagline:
    'Qualify Habit Zone fit, design Trigger-Action-Variable Reward-Investment loops via Fogg B=MAT, and enforce ethical Manipulation Matrix audits with holdout Habit Tests.',
  readingTimeMinutes: 22,

  hook: {
    heading: 'Why Usability Alone Never Guarantees Return Visits, and How Ethical Habit Loops Earn Unprompted Engagement',
    problem:
      'A product can bridge cognitive gulfs and pass usability tests yet still leak users after Week 1. Without a genuine internal trigger, low-friction action, variable reward, and stored-value investment, teams fall into costly paid re-acquisition or notification spam. Nir Eyal, Sean Ellis, Morgan Brown, Abraham Maslow, and Don Norman show Product Managers how to engineer repeat utility without exploiting users.',
    outcomes: [
      'Qualify Habit Zone fit via Frequency and Perceived Utility, linking External Triggers to Maslow-grounded Internal Triggers.',
      'Lower friction across Fogg’s six simplicity factors before boosting motivation, pairing Tribe, Hunt, and Self rewards with stored value.',
      'Audit loops via Eyal’s Manipulation Matrix and Norman’s moral design lens before running Identify-Codify-Modify Habit Tests.',
    ],
    citations: [
      { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1–8' },
      { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6–7' },
      { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
      { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–295' },
    ],
  },

  chapters: [
    /* ===============================================================
       CHAPTER 01: Habit Zone, Triggers & Maslow's Emotional Drives
       =============================================================== */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Habit Zone',
      title: 'The Habit Zone, External vs. Internal Triggers & Maslow’s Emotional Drives',
      lead:
        'Usability removes drag once someone arrives, yet it cannot make people return unprompted. First, qualify Habit Zone fit and uncover the emotional trigger bringing users back.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Habit-forming products change user behavior and create unprompted user engagement. The aim is to influence customers to use your product on their own, again and again, without relying on overt calls to action such as ads or promotions.',
          attribution: 'Nir Eyal, Hooked',
          citation: {
            bookId: 'hooked',
            bookShortTitle: 'Hooked',
            location: 'Ch. 1, "The Habit Zone"',
          },
        },
        {
          type: 'concept',
          label: 'Qualifying habit potential',
          heading: 'The Habit Zone (Frequency × Perceived Utility) & Competitive Moats',
          body:
            'Not every business needs daily habits. Nir Eyal maps habit potential across Frequency and Perceived Utility. Notice a vital geometric fact: the Habit Zone curve never touches the utility axis. Infrequent purchases like life insurance never become automatic habits, regardless of utility.\n\nHabit-forming products often begin as optional "vitamins" and become psychological "painkillers" once skipping them causes a mild itch. Separate healthy habits from addiction: habits are normal automatic shortcuts, whereas addiction is destructive, compulsive dependency. True Habit Zone fit unlocks four advantages:',
          bullets: [
            'Higher Customer Lifetime Value (CLTV): habitual users return without recurring paid re-acquisition.',
            'Pricing Flexibility: Evernote’s freemium conversion rose from 0.5% in Month 1 to 11% at Month 33 and 26% at Month 42.',
            'Shorter Viral Cycle Time: frequent users invite peers sooner, compounding organic growth.',
            'Competitive Moat via Gourville’s 9x Rule & LIFO Decay: incumbents overvalue habits 3x and makers overvalue new tools 3x, demanding a 9x leap to switch (why QWERTY beat Dvorak). Last In, First Out (LIFO) decay means newer habits fade fastest.',
          ],
          takeaway:
            'Verify high Frequency alongside Perceived Utility first. Infrequent categories never cross into the Habit Zone and need strong discovery funnels instead of daily hooks.',
          citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Habit Zone Audit Across Four Product Categories',
            context:
              'A portfolio Product Manager scores four products on Frequency and Perceived Utility before funding retention loops.',
            columns: ['Product Category', 'Expected Frequency', 'Perceived Utility', 'Habit Zone Verdict'],
            rows: [
              {
                label: 'Team Messaging App',
                badge: 'In Habit Zone',
                cells: ['Hourly / Daily', 'High: resolves questions fast.', 'Strong fit: invest in full Hook loops and clean owned alerts.'],
                tone: 'green',
              },
              {
                label: 'Weekly Meal Planner',
                badge: 'Weekly Fit',
                cells: ['Weekly', 'High: trims prep time and waste.', 'Anchor triggers to Sunday planning rather than forced daily streaks.'],
                tone: 'yellow',
              },
              {
                label: 'Annual Tax Filing',
                cells: ['Once per year', 'Very High: maximizes refunds.', 'Outside Habit Zone: store prior returns for switching costs; market seasonally.'],
                tone: 'red',
              },
              {
                label: 'Term Life Insurance',
                cells: ['Once per decade', 'Very High: protects families.', 'Outside Habit Zone: curve never touches utility axis; build advisor trust.'],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Prevents teams in infrequent categories from wasting quarters on daily streaks or push alerts that annoy customers.',
            takeaway:
              'Match retention tactics to natural usage cadence; high utility never turns a rare purchase into a daily habit.',
            citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
          },
        },
        {
          type: 'visual',
          visualId: 'habit-zone-trigger-map',
        },
        {
          type: 'concept',
          label: 'From prompts to inner itch',
          heading: 'External Triggers, Internal Triggers & Maslow’s Emotional Drives',
          body:
            'New users start with External Triggers: Paid (ads), Earned (press), Relationship (referrals, avoiding dark-pattern contact spamming), and Owned (opt-in icons, emails, push alerts). Sean Ellis and Morgan Brown apply B.J. Fogg’s three trigger types: Facilitators ease action, Signals remind capable users, and Sparks lift motivation. Test every alert against holdout control groups; Kahuna’s iOS data showed 80% push opt-in for ride-sharing versus 39% for news apps.\n\nExternal cues are training wheels. Lasting habits attach to Internal Triggers, especially negative emotions like boredom, loneliness, uncertainty, or fear of missing out (FOMO). Using the 5 Whys (popularized at Toyota by Taiichi Ohno, tracing Julie’s email checks to fearing being "out of the loop"), map cues onto Abraham Maslow’s drives:',
          bullets: [
            'Love & Belonging (Maslow pp. 380–381): loneliness and craving connection power messaging and social products.',
            'Two-Part Esteem (Maslow pp. 381–382): internal self-respect and mastery drive learning tools; external reputation drives public communities.',
            'Self-Actualization & Cognitive Curiosity (Maslow pp. 382–385): realizing personal potential and relieving uncertainty power search and creative apps.',
          ],
          takeaway:
            'Measure every External Trigger against holdout cohorts, and use the 5 Whys to tie your product to an authentic emotional Internal Trigger.',
          citations: [
            { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' },
            { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "Ins and Outs of Triggers"' },
            { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'External-to-Internal Trigger Transitions & Holdout Guardrails',
            context:
              'A language-learning Product Manager plans how prompts graduate into unprompted daily practice while protecting opt-in reach.',
            columns: ['Stage', 'Trigger & Maslow Drive', 'Holdout Control Guardrail'],
            rows: [
              {
                label: 'Day 1 Setup',
                badge: 'Facilitator',
                cells: [
                  'Owned Facilitator prompt launching a 2-minute drill tied to Internal Esteem (mastery).',
                  'Holdout 10% of signups; require +4% Day-3 lift to keep sending.',
                ],
                tone: 'green',
              },
              {
                label: 'Week 2 Commute',
                badge: 'Signal',
                cells: [
                  'User-scheduled 8:15 a.m. Signal pairing routine with boredom relief and curiosity.',
                  'Pause copy variants if opt-outs exceed 1.5% weekly versus quiet holdout.',
                ],
                tone: 'green',
              },
              {
                label: 'Day 30+ Habit',
                badge: 'Internal',
                cells: [
                  'Internal Trigger: idle moments in line prompt a 90-second review for self-respect.',
                  'Suppress automated push alerts once a user is already active that day.',
                ],
                tone: 'yellow',
              },
              {
                label: 'Contact Blast',
                badge: 'Reject',
                cells: [
                  'Dark-pattern Relationship trigger emailing every address-book contact without consent.',
                  'Immediate veto: burns user trust and drives spam complaints.',
                ],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Eliminates blind push campaigns that spike short-term opens while quietly causing permanent opt-outs.',
            takeaway:
              'Graduate users from helpful Owned Signals to Internal Triggers, proving net lift against an unmessaged holdout.',
            citations: [
              { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' },
              { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "Ins and Outs of Triggers"' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Instagram’s FOMO Trigger vs. Push Abuse Backlash',
              organization: 'Instagram & Kahuna Push Benchmarks',
              context:
                'Early photo apps struggled to stand out against default phone camera rolls.',
              mechanism:
                'Instagram linked an emotional Internal Trigger (fear of losing a moment and craving belonging) to one-tap capture. Conversely, Ellis and Brown show push abuse triggers mass opt-outs: Kahuna found 39% iOS opt-in for news apps versus 80% for ride-sharing.',
              outcome:
                'Instagram earned unprompted daily habits, while noisy news apps lost their Owned channel.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' },
                { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "Ins and Outs of Triggers"' },
              ],
            },
            {
              title: 'Evernote’s Smile Graph & Pricing Flexibility',
              organization: 'Evernote (Phil Libin Cohort Study)',
              context:
                'Freemium productivity tools often doubt whether free users will eventually upgrade.',
              mechanism:
                'Evernote’s active cohorts formed a "smile graph": retention dipped, then rose as users retrieved stored notes. Paid conversion rose from 0.5% in Month 1 to 11% at Month 33 and 26% at Month 42.',
              outcome:
                'Proved Eyal’s pricing-flexibility advantage once a vitamin becomes an ingrained painkiller.',
              citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Forcing Habit Loops on Infrequent Products',
              symptom:
                'A mortgage or life-insurance team adds daily streaks and trivia push alerts trying to copy social apps.',
              spotIt:
                'Users disable push alerts within a week and ignore daily check-ins for a decade-long purchase.',
              fixIt:
                'Plot Frequency against Perceived Utility honestly. Outside the Habit Zone, invest in advisor trust and clear retrieval instead of daily hooks.',
              citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
            },
            {
              name: 'Trigger Spam Without Holdout Control Groups',
              symptom:
                'Growth teams celebrate higher raw push taps while ignoring climbing OS opt-outs and flat 30-day retention.',
              spotIt:
                'Messaging campaigns report open counts without comparing treated cohorts against an unmessaged holdout.',
              fixIt:
                'Hold back 5% to 10% of users as a quiet control, match Fogg trigger type to user state, and cut alerts that fail to lift net retention.',
              citations: [
                { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "Ins and Outs of Triggers"' },
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-3-1',
        prompt:
          'A team building a term life insurance marketplace wants to add daily streak badges and morning push notifications so shoppers form an automatic habit. What does Nir Eyal’s Habit Zone curve predict?',
        options: [
          {
            id: 'a',
            label:
              'Daily push notifications will raise Frequency enough to move life insurance safely into the automatic Habit Zone.',
          },
          {
            id: 'b',
            label:
              'High utility alone cannot create a habit because the Habit Zone curve never touches the vertical utility axis.',
          },
          {
            id: 'c',
            label:
              'Paid External Triggers work better than Owned push alerts for turning decade-long purchases into daily habits.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'In Hooked Ch. 1 ("The Habit Zone"), Eyal shows that the threshold curve never touches the utility axis: infrequent products like life insurance cannot become automatic habits regardless of how high their perceived utility is.',
        citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
      },
    },

    /* ===============================================================
       CHAPTER 02: Friction Engineering, Variable Rewards & Investment
       =============================================================== */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Hook Loop',
      title: 'Friction Engineering (Fogg B=MAT), Variable Rewards & Stored-Value Investment',
      lead:
        'Once a trigger fires, the Hook Model links a simple action, an unpredictable reward, and a stored-value investment. Getting friction math and sequence right separates durable products from badge schemes.',
      blocks: [
        {
          type: 'quote',
          quote:
            'But it’s also important to experiment with offering rewards that are not about money or savings, but instead about the experience customers have with your product. And in fact, some of the most habit-forming rewards are the intangible ones.',
          attribution: 'Sean Ellis & Morgan Brown, Hacking Growth',
          citation: {
            bookId: 'hacking-growth',
            bookShortTitle: 'Hacking Growth',
            location: 'Ch. 7, "Offer Rewards Both Tangible and Experiential"',
          },
        },
        {
          type: 'concept',
          label: 'Ability before motivation',
          heading: 'Action & Fogg’s Behavior Model (B = MAT), Heuristics & Positive Friction',
          body:
            'B.J. Fogg’s Behavior Model states that Behavior requires Motivation, Ability, and Trigger together (B = MAT). Three motivators drive action: Pleasure/Pain, Hope/Fear, and Acceptance/Rejection. Always increase Ability before trying to boost Motivation. Target the user’s scarcest resource across Fogg’s six Elements of Simplicity: Time, Money, Physical Effort, Brain Cycles, Social Deviance, and Non-Routine.\n\nFour heuristics also shape action: Scarcity, Framing, Anchoring, and the Endowed Progress Effect. A car-wash card pre-stamped with 2 of 10 boxes achieved 82% higher completion than a blank 8-stamp card, inspiring LinkedIn’s progress bar. Sean Ellis links Desire minus Friction equals Conversion Rate with "Positive Friction": brief onboarding quizzes of five or fewer questions that personalize early value.',
          bullets: [
            'Simplicity in Action: Twitter simplified its homepage to one signup box, Google stripped search clutter, and Pinterest used infinite scroll to cut pagination clicks.',
            'Six Elements Diagnostic: inspect whether Time, Money, Physical Effort, Brain Cycles, Social Deviance, or Non-Routine is blocking users right now.',
            'Positive Friction Cap: strip accidental UI friction ruthlessly; keep five or fewer setup questions only when they immediately tailor the first reward.',
          ],
          takeaway:
            'Fix the scarcest Fogg simplicity factor before writing louder marketing copy, and cap purposeful onboarding questions at five or fewer.',
          citations: [
            { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 3, "Action"' },
            { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "The Power of Positive Friction"' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Six-Factor Fogg Friction Audit on Mobile Expense Approvals',
            context:
              'Field managers ignore mobile expense approvals until finance chases them. The squad audits all six Elements of Simplicity.',
            sections: [
              {
                heading: '1. Time & 2. Physical Effort',
                body: 'Drag: seven taps and two logins take 3 minutes. Fix: biometric login plus one-tap approve cuts completion to 15 seconds.',
              },
              {
                heading: '3. Brain Cycles',
                body: 'Drag: managers open a separate PDF manual to check limits. Fix: flag out-of-policy items inline automatically.',
              },
              {
                heading: '4. Money & 5. Social Deviance',
                body: 'Drag: rejecting a peer’s lunch receipt feels awkward. Fix: supply neutral policy-cited notes so feedback feels fair.',
              },
              {
                heading: '6. Non-Routine & Endowed Progress',
                body: 'Drag: managers live in email, not a standalone portal. Fix: embed digest cards showing "3 of 4 receipts pre-verified."',
              },
            ],
            whatThisPrevents:
              'Keeps teams from sending louder reminder blasts when Brain Cycles and Non-Routine friction are the real blockers.',
            takeaway:
              'Remove the scarcest simplicity bottleneck at the moment of action before trying to boost motivation.',
            citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 3, "Action"' }],
          },
        },
        {
          type: 'visual',
          visualId: 'hook-cycle-fogg-lab',
        },
        {
          type: 'concept',
          label: 'Anticipation & stored value',
          heading: 'Variable Rewards, Autonomy & Stored-Value Investment',
          body:
            'Building on B.F. Skinner’s variable-ratio tests, Brian Knutson showed dopamine surges in the nucleus accumbens during reward anticipation. Eyal’s three reward types map onto Maslow. Tribe (Stack Overflow, League of Legends Honor Points) satisfies Belonging and External Esteem (pp. 380–382). Hunt (Pinterest’s cut-off fold, Twitter feeds) satisfies Curiosity (pp. 384–385), while Self (Codecademy, Mailbox Inbox Zero) satisfies Internal Esteem and Self-Actualization (pp. 381–383).\n\nFavor infinite human variability (World of Warcraft, user-generated communities) over finite loops (Zynga’s FarmVille). Preserve autonomy: across 42 studies, "But you are free" roughly doubled compliance, whereas Quora’s "Views" triggered backlash. Ellis adds experiential rewards like Yelp’s Elite Squad (44% of reviews), LinkedIn endorsements, and Pinterest Copytune.\n\nInvestment follows Variable Reward via reciprocation. Small effort activates the IKEA Effect (5x valuation) and consistency (76% versus 17% yard-sign study), building five forms of Stored Value and loading the next Trigger:',
          bullets: [
            'Content & Data: building an iTunes music library, curating a LinkedIn career profile, or tracking budgets in Mint.',
            'Followers, Reputation & Skill: growing Twitter followers, earning eBay, Airbnb, or TaskRabbit ratings, and mastering Adobe Photoshop workflows.',
            'Loading the Next Trigger: scheduling tasks in Any.do, swiping on Tinder, sending a Snapchat photo, or pinning on Pinterest queues future return prompts.',
          ],
          takeaway:
            'Deliver an autonomy-respecting Variable Reward before requesting a small Stored-Value Investment that loads the next Trigger.',
          citations: [
            { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"; Ch. 5, "Investment"' },
            { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Offer Rewards Both Tangible and Experiential"' },
            { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
          ],
          practicalExample: {
            artifactKind: 'quadrant-board',
            title: 'Ethical Hook Loop Blueprint for a Peer Code-Review Community',
            context:
              'A developer tools squad designs all four Hook stages for engineers seeking fast architecture feedback.',
            quadrants: [
              {
                title: '1. Trigger',
                badge: 'Curiosity & Esteem',
                tone: 'yellow',
                items: [
                  'Internal Trigger: uncertainty before merging complex code.',
                  'Owned Signal: alert only when a peer comments on your diff.',
                  'Holdout Guardrail: 10% control verifies net return lift.',
                ],
              },
              {
                title: '2. Action (B = MAT)',
                badge: 'Low Brain Cycles',
                tone: 'sky',
                items: [
                  'Paste a diff snippet with zero signup wall to browse examples.',
                  'Three Positive Friction questions tag language and goal.',
                  'Progress meter starts at 30% using Endowed Progress.',
                ],
              },
              {
                title: '3. Variable Reward',
                badge: 'Tribe + Self',
                tone: 'lime',
                items: [
                  'Tribe: constructive senior peer notes and mentor kudos.',
                  'Self: resolving review checklists and growing skill.',
                  'Autonomy: private-or-public toggle prevents Quora Views backlash.',
                ],
              },
              {
                title: '4. Investment',
                badge: 'Stored Value',
                tone: 'gold',
                items: [
                  'Reputation & Content: saved patterns and verified mentor scores.',
                  'Skill: reusable shortcuts speed up future code reviews.',
                  'Loads Next Trigger: posting a follow-up queues reply alerts.',
                ],
              },
            ],
            whatThisPrevents:
              'Blocks squads from requiring heavy setup before the first reward or shipping hollow finite-variability points.',
            takeaway:
              'Connect all four stages in order: emotional trigger, effortless action, infinite variability, and stored value.',
            citations: [
              { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"; Ch. 5, "Investment"' },
              { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Hacking Retention"' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'YouVersion: The Bible App (100M+ Installs)',
              organization: 'LifeChurch.tv / Bobby Gruenewald',
              context:
                'Gruenewald’s early desktop Bible website failed to build daily habits because desk reading broke everyday routines.',
              mechanism:
                'Pivoting to the 2008 App Store, the team added 400+ bite-sized plans and front-loaded engaging passages while saving drier sections for later. Daily alerts sparked anticipation, while highlights and notes stored value.',
              outcome:
                'Passed 100 million installs without paid ads via low friction and Self plus Tribe rewards.',
              citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 7, "Case Study: The Bible App"' }],
            },
            {
              title: 'Yelp Elite & Amazon Prime vs. Mahalo & Zappos VIP',
              organization: 'Yelp, Amazon, Mahalo & Zappos',
              context:
                'Teams often debate cash payouts, status labels, and authentic experiential recognition.',
              mechanism:
                'Mahalo Answers’ cash bounties drew spammers, and Zappos VIP’s shallow tier lacked real distinction. Yelp’s Elite Squad offered genuine Tribe recognition (44% of reviews), while Amazon Prime’s fee harnessed consistency.',
              outcome:
                'Confirmed that authentic Tribe and Self experiences beat cash bounties and empty badges.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"' },
                { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Offer Rewards Both Tangible and Experiential"' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Bolting Extrinsic Badges Onto Missing Core Utility',
              symptom:
                'A struggling product adds points and leaderboards to a tedious flow that solves no real internal trigger.',
              spotIt:
                'Users ignore points after Week 1 or game the rules with low-value spam like Mahalo’s cash-bounty writers.',
              fixIt:
                'Align Variable Rewards directly with Tribe belonging, Hunt curiosity, or Self mastery instead of painting badges over weak utility.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"' },
                { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Offer Rewards Both Tangible and Experiential"' },
              ],
            },
            {
              name: 'Asking for Investment Before Delivering Variable Reward',
              symptom:
                'Onboarding demands a 15-field profile and colleague invites before showing any useful screen.',
              spotIt:
                'Activation funnels drop 60%+ during setup before signups experience their first reward.',
              fixIt:
                'Cap upfront setup at five or fewer Positive Friction questions, deliver an immediate Variable Reward, and ask for Stored Value afterward.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 5, "Investment"' },
                { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "The Power of Positive Friction"' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-3-2',
        prompt:
          'Why must the Investment phase come immediately after the Variable Reward phase in Nir Eyal’s Hook Model rather than before the user experiences core value?',
        options: [
          {
            id: 'a',
            label:
              'Because reciprocation peaks right after a reward, making users far more willing to store value and load triggers.',
          },
          {
            id: 'b',
            label:
              'Because the IKEA Effect activates only after users accumulate Stored Value across multiple repeat sessions.',
          },
          {
            id: 'c',
            label:
              'Because Fogg’s Behavior Model requires cutting motivation triggers before asking users for profile data.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'In Hooked Ch. 5 ("Investment"), Eyal explains that investment follows Variable Reward to harness reciprocation, activating the IKEA Effect and consistency bias to build Stored Value and load the next Trigger.',
        citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 5, "Investment"' }],
      },
    },

    /* ===============================================================
       CHAPTER 03: Manipulation Matrix, Moral Design & Habit Testing
       =============================================================== */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Ethics & Test',
      title: 'Ethical Boundaries: The Manipulation Matrix, Habit Testing & Moral Design',
      lead:
        'Behavioral psychology works, making ethical boundaries essential. Responsible Product Managers pair habit loops with moral audits and cohort proof so engagement serves users.',
      blocks: [
        {
          type: 'quote',
          quote:
            'That design affects society is hardly news to designers. Many take the implications of their work seriously. But the conscious manipulation of society has severe drawbacks, not the least of which is the fact that not everyone agrees on the appropriate goals.',
          attribution: 'Don Norman, The Design of Everyday Things (Rev. Ed.)',
          citation: {
            bookId: 'design-everyday-things',
            bookShortTitle: 'Design of Everyday Things',
            location: 'Ch. 7, p. 291',
          },
        },
        {
          type: 'concept',
          label: 'Drawing ethical boundaries',
          heading: 'The Manipulation Matrix, Don Norman’s Moral Obligations & Maslow’s Preconditions',
          body:
            'Eyal’s Manipulation Matrix asks two questions: "Would I use it myself?" and "Does it materially improve users’ lives?" Facilitators (Yes / Yes) earn the highest odds by solving shared needs. Peddlers (No / Yes) fall into hubris and shallow gamification; Entertainers (Yes / No) ride a fickle hits treadmill; Dealers (No / No) exploit users, mocked by Ian Bogost’s Cow Clicker.\n\nEven Facilitators must detect and help the ~1% of users prone to compulsive attachment. Don Norman (Ch. 7, pp. 291–295) warns that conscious manipulation is contested because makers and users disagree on goals. Reject "objects of desire" over "objects of use" and planned obsolescence (Henry Ford downgrading durable scrapped Model T parts, pp. 291–292). Maslow (pp. 383–384) adds that thwarting freedom and honesty sparks defensive revolt:',
          bullets: [
            'Facilitator Safeguard for the 1%: monitor compulsive outliers and ship clear stop-cues instead of monetizing distress.',
            'Norman’s Life-Cycle Ethics (Ch. 7, pp. 291–295): audit long-term waste, artificial obsolescence, and covert behavioral steering.',
            'Maslow’s Preconditions (pp. 383–384): freedom, fairness, and honesty are immediate preconditions; dark patterns provoke abandonment.',
          ],
          takeaway:
            'Operate as a Facilitator who protects compulsive outliers, honors autonomy and honesty, and audits full life-cycle harm.',
          citations: [
            { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' },
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–295' },
            { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 383–384' },
          ],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Ethical Review: "Late-Night Streak Freeze" Retention Pitch',
            context:
              'A savings app squad proposes a 10:30 p.m. "Save your streak!" push paired with paid Streak Freeze tokens.',
            sections: [
              {
                heading: 'Manipulation Matrix (Eyal Ch. 6)',
                body: 'Maker Use: 0 of 6 team members enable late-night finance alerts. Life Improvement: monetizing 10:30 p.m. anxiety adds stress, not wealth. Verdict: Dealer drift.',
              },
              {
                heading: 'Norman’s Moral Lens (Ch. 7, pp. 291–295)',
                body: 'Selling streak tokens turns a helpful savings tool (object of use) into a guilt-driven object of desire users never requested.',
              },
              {
                heading: 'Maslow & 1% Safeguard',
                body: 'Guilt loops undermine fairness (pp. 383–384) and risk extracting fees from stressed compulsive users.',
              },
              {
                heading: 'Approved Facilitator Alternative',
                body: 'Drop paid freezes and late blasts. Ship user-scheduled payday reminders, auto-roundups, and a guilt-free Pause button.',
              },
            ],
            whatThisPrevents:
              'Stops aggressive engagement OKRs from drifting into Dealer dark patterns that monetize user anxiety.',
            takeaway:
              'If your own team turns off a prompt or refuses to pay for a mechanic, never ship it to users.',
            citations: [
              { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' },
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–293' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'manipulation-matrix-ethics',
        },
        {
          type: 'concept',
          label: 'Testing real habits',
          heading: 'Habit Testing: Identify, Codify & Modify With Cohort Rigor',
          body:
            'Ethical loops still need empirical proof through Eyal’s three-step Habit Testing cycle: Identify, Codify, and Modify. During Identify, set a realistic domain cadence instead of copying extreme power users. Rotten Tomatoes expects weekly weekend visits, whereas messaging apps expect daily use.\n\nDuring Codify, check whether at least 5% of active users hit that cadence. Eyal stresses that 5% is strictly an early diagnostic signal showing enough devotees exist to study, never enough to sustain a business on its own. Inspect devotees’ early clickstreams to find the Habit Path (such as Twitter’s 30-follows tipping point). During Modify, steer new users along that Habit Path and verify causal retention lift against holdout cohorts:',
          bullets: [
            'Identify: define domain-realistic cohort cadence without skewing around extreme 1% power users.',
            'Codify: use Eyal’s 5% early signal to spot devotees and uncover their shared Habit Path, remembering 5% alone is not sustainable Product-Market Fit.',
            'Modify: update onboarding to guide newcomers down the Habit Path, testing net lift against holdout controls (Ellis & Brown Ch. 7).',
          ],
          takeaway:
            'Run Identify, Codify, and Modify on cohorts, treat 5% strictly as a research threshold, and verify causal lift with holdouts.',
          citations: [
            { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing and Where to Look for Habit-Forming Opportunities"' },
            { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Hacking Retention"' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Habit Testing Cohort Audit: Separating Causal Paths From Noise',
            context:
              'A notes app defines habitual use as 3+ active days weekly; 8% of signups hit it, clearing Eyal’s 5% study signal.',
            columns: ['Week-1 Behavior', 'Devotees vs. Churned', 'Modify Holdout Verdict'],
            rows: [
              {
                label: 'Shared folder + 3 pinned notes',
                badge: 'Habit Path',
                cells: ['78% vs. 14%', 'Guided onboarding lifted Day-30 retention +11% vs. holdout.'],
                tone: 'green',
              },
              {
                label: 'Home-screen widget installed',
                badge: 'Secondary',
                cells: ['64% vs. 19%', 'Post-reward widget prompt lifted Day-30 retention +5% vs. holdout.'],
                tone: 'green',
              },
              {
                label: 'Uploaded custom avatar',
                badge: 'Spurious',
                cells: ['52% vs. 41%', 'Mandating avatar upload added friction with 0% holdout lift.'],
                tone: 'red',
              },
              {
                label: 'Enabled Dark Mode',
                cells: ['61% vs. 55%', 'Preference trait only; keep optional outside onboarding.'],
                tone: 'neutral',
              },
            ],
            whatThisPrevents:
              'Protects squads from confusing vanity correlations (avatars) with causal Habit Paths that raise cohort retention.',
            takeaway:
              'Extract candidate Habit Paths from devotees, then prove causality on new cohorts against an untouched holdout.',
            citations: [
              { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing and Where to Look for Habit-Forming Opportunities"' },
              { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Hacking Retention"' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Twitter’s 30-Follows Habit Path Discovery',
              organization: 'Twitter Product & Growth Team',
              context:
                'Early Twitter saw big press spikes, yet newcomers landing on empty feeds churned fast.',
              mechanism:
                'Studying devotees via Identify-Codify-Modify revealed a tipping point: following 30 accounts made feeds rewarding enough to sustain repeat visits. Twitter modified signup to recommend relevant accounts immediately.',
              outcome:
                'Steering newcomers down the 30-follows Habit Path turned visitors into habitual readers.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing and Where to Look for Habit-Forming Opportunities"' },
              ],
            },
            {
              title: 'Jake Harriman / Nuru International vs. Zynga’s Drop',
              organization: 'Nuru International & Zynga',
              context:
                'Teams often miss the gap between Facilitator empathy and finite gamified click loops.',
              mechanism:
                'Marine veteran Jake Harriman lived beside Kenyan farmers to build Nuru International as a Facilitator. Zynga’s FarmVille relied on predictable finite-variability loops that stalled once players solved the script.',
              outcome:
                'Showed why Facilitator immersion endures while finite click treadmills collapse post-novelty.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"; Ch. 6, "What Are You Going to Do with This?"' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Mistaking Eyal’s 5% Habit Signal for Sustainable Product-Market Fit',
              symptom:
                'Leaders see 6% weekly repeat usage, declare Product-Market Fit, and scale paid acquisition.',
              spotIt:
                'Paid spend rises while 94% of each new cohort still churns inside 30 days.',
              fixIt:
                'Treat 5% purely as a signal that devotees exist to interview. Codify their Habit Path and lift broad cohort retention before scaling ads.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing and Where to Look for Habit-Forming Opportunities"' },
              ],
            },
            {
              name: 'Operating as a Peddler or Dealer Under Engagement KPIs',
              symptom:
                'Squads chasing Daily Active Users ship guilt streaks or unrequested alerts they mute on their own phones.',
              spotIt:
                'Employees disable the feature personally while support tickets cite feeling tricked.',
              fixIt:
                'Run Manipulation Matrix and Norman life-cycle reviews pre-launch, add 1% compulsive safeguards, and anchor OKRs on retained user value.',
              citations: [
                { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' },
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–295' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-3-3',
        prompt:
          'Your cohort audit finds that 6% of active signups match your target weekly cadence. According to Nir Eyal’s Habit Testing framework, what should your team do next?',
        options: [
          {
            id: 'a',
            label:
              'Treat 6% as full Product-Market Fit and immediately scale Paid External Triggers to grow top-of-funnel volume.',
          },
          {
            id: 'b',
            label:
              'Pause product work and pivot segments immediately because 6% sits far below a 25% sustainable retention floor.',
          },
          {
            id: 'c',
            label:
              'Use 6% as an early signal to study devotees, codify their Habit Path, and test onboarding changes on new cohorts.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'In Hooked Ch. 8, Eyal explains that 5% is an early diagnostic bar showing enough devotees exist to investigate, not a sustainable business goal. Next, codify their common Habit Path and modify onboarding.',
        citations: [
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing and Where to Look for Habit-Forming Opportunities"' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'Ethical habit design combines behavioral architecture, empirical growth testing, foundational human motivation, and moral design responsibility.',
    perspectives: [
      {
        bookShortTitle: 'Hooked',
        author: 'Nir Eyal',
        location: 'Ch. 1–8',
        coreStance:
          'Hook Model (Trigger, Action via Fogg B=MAT, Variable Reward, Investment), Manipulation Matrix, and Identify-Codify-Modify Habit Testing.',
        bestAppliedWhen:
          'Designing high-frequency products needing unprompted return visits and clear habit diagnostics.',
        blindSpotOrLimit:
          'Maker self-checks can still overlook wider societal side effects without structural ethics.',
      },
      {
        bookShortTitle: 'Hacking Growth',
        author: 'Sean Ellis & Morgan Brown',
        location: 'Ch. 6–7',
        coreStance:
          'Cohort experiments using Fogg trigger types, holdout controls, five-question Positive Friction, and experiential rewards.',
        bestAppliedWhen:
          'Proving triggers, onboarding steps, and rewards raise net retention instead of vanity clicks.',
        blindSpotOrLimit:
          'Metric optimization can drift into manipulative nudges unless bounded by Facilitator ethics.',
      },
      {
        bookShortTitle: 'Maslow',
        author: 'Abraham Maslow',
        location: 'Section II, pp. 380–385',
        coreStance:
          'Higher needs (Belonging, two-part Esteem, Self-Actualization, Curiosity) plus freedom and honesty as essential preconditions.',
        bestAppliedWhen:
          'Tracing 5-Whys Internal Triggers and matching Tribe, Hunt, and Self rewards to durable needs.',
        blindSpotOrLimit:
          'Provides motivational psychology rather than interface mechanics or cohort testing protocols.',
      },
      {
        bookShortTitle: 'Design of Everyday Things',
        author: 'Don Norman',
        location: 'Ch. 7, pp. 291–295',
        coreStance:
          'Moral obligations warning against contested manipulation, planned obsolescence, and objects of desire over use.',
        bestAppliedWhen:
          'Auditing engagement mechanics for autonomy threats, long-term harm, and honest utility.',
        blindSpotOrLimit:
          'Establishes ethical guardrails and life-cycle critique rather than tactical retention playbooks.',
      },
    ],
    decisionRule:
      'Confirm Habit Zone fit and tie Internal Triggers to Maslow’s drives (pp. 380–385), then lower Fogg friction across Eyal’s Hook loop. Reconcile Eyal’s post-reward Investment with Ellis & Brown’s upfront Positive Friction by capping setup at five quick questions before delivering the first reward. Validate every trigger and Habit Path with holdouts, enforcing Facilitator ethics, 1% safeguards, and Norman’s life-cycle obligations (Ch. 7).',
  },

  actionChecklist: {
    intro: 'Run these six behavioral, experimental, and ethical checks before shipping any retention loop.',
    items: [
      {
        id: 'pb-3-3-1',
        phase: 'Habit Fit',
        action:
          'Plot your workflow on Frequency vs. Perceived Utility to confirm Habit Zone fit rather than an infrequent purchase.',
        verification: 'Documented daily or weekly cadence grounded in real user behavior.',
        citation: { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' },
      },
      {
        id: 'pb-3-3-2',
        phase: '5-Whys Map',
        action:
          'Run Taiichi Ohno’s 5 Whys in five user interviews to map surface usage down to an emotional Internal Trigger and Maslow need.',
        verification: 'Every Owned External Trigger maps to one verified emotional pain or curiosity.',
        citation: { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
      },
      {
        id: 'pb-3-3-3',
        phase: 'Fogg Audit',
        action:
          'Score your core action across all six Elements of Simplicity and cut the top bottleneck before tuning marketing copy.',
        verification: 'Onboarding uses five or fewer Positive Friction questions and raises completion.',
        citation: { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 3, "Action"' },
      },
      {
        id: 'pb-3-3-4',
        phase: 'Reward Check',
        action:
          'Verify your Tribe, Hunt, or Self reward uses infinite variability, preserves autonomy, and precedes Stored-Value investment.',
        verification: 'Users reach core value before heavy profile setup and can opt out freely.',
        citation: { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"; Ch. 5, "Investment"' },
      },
      {
        id: 'pb-3-3-5',
        phase: 'Ethics Gate',
        action:
          'Score the loop on the Manipulation Matrix, check Norman’s life-cycle ethics, and define a safeguard for the ~1% compulsive tier.',
        verification: 'Team members use the feature themselves and humane stop-cues are live.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–295' },
      },
      {
        id: 'pb-3-3-6',
        phase: 'Habit Test',
        action:
          'Run Identify, Codify, and Modify: verify the 5% early signal, extract devotees’ Habit Path, and test changes against holdouts.',
        verification: 'Verified net retention lift versus an untouched control cohort.',
        citation: { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Hacking Retention"' },
      },
    ],
  },

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-3-3-1',
        category: 'conceptual',
        prompt:
          'In Nir Eyal’s Habit Zone framework, why does John Gourville’s 9x Rule explain why the Dvorak keyboard failed to replace QWERTY?',
        options: [
          {
            id: 'a',
            label:
              'Because incumbents spend nine times more on Paid External Triggers than any startup challenger can match.',
            explanation:
              'Incorrect. Gourville’s 9x Rule measures psychological switching-cost bias between users and makers, not paid ad budgets.',
          },
          {
            id: 'b',
            label:
              'Because new users need nine daily variable rewards before a keyboard layout can enter the automatic Habit Zone.',
            explanation:
              'Incorrect. The 9x Rule is not a daily session count; it quantifies the valuation gap protecting entrenched habits from small gains.',
          },
          {
            id: 'c',
            label:
              'Because LIFO habit decay erases older typing skills nine times faster than newly learned keyboard shortcuts.',
            explanation:
              'Incorrect. LIFO decay says the opposite: newer habits fade fastest under stress, while older entrenched habits like QWERTY persist.',
          },
          {
            id: 'd',
            label:
              'Because users overvalue current habits 3x and makers overvalue new tools 3x, demanding a 9x leap to switch.',
            explanation:
              'Correct. Eyal cites Gourville’s 9x Rule in Ch. 1 ("The Habit Zone") to explain why marginal upgrades fail to displace habits like QWERTY.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
      },
      {
        id: 'q-3-3-2',
        category: 'scenario',
        prompt:
          'A project-management squad sees users abandon a weekly status flow. Managers want visibility, yet filling 14 dropdowns every Friday feels exhausting. What should the Product Manager change first under Fogg’s B = MAT?',
        options: [
          {
            id: 'a',
            label:
              'Launch an executive newsletter praising weekly updates to raise Social Acceptance motivation across managers.',
            explanation:
              'Incorrect. Persuasive copy is fragile when managers already feel motivated but face severe cognitive and time friction.',
          },
          {
            id: 'b',
            label:
              'Shrink Brain Cycles and Time first by pre-filling updates from tickets and cutting the form to three items.',
            explanation:
              'Correct. Eyal (Ch. 3) and Fogg teach raising Ability before Motivation, targeting the scarcest simplicity factors (Brain Cycles and Time).',
          },
          {
            id: 'c',
            label:
              'Add three extra Spark push notifications on Friday afternoon so managers see reminders right before leaving.',
            explanation:
              'Incorrect. Extra triggers fail when Ability sits below the action line; spamming reminders without cutting friction causes fatigue.',
          },
          {
            id: 'd',
            label:
              'Introduce a Friday leaderboard awarding gold badges to the first ten managers who finish all 14 dropdowns.',
            explanation:
              'Incorrect. Bolting extrinsic badges onto a taxing 14-field form leaves the core simplicity bottleneck untouched and breeds resentment.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 3, "Action"' }],
      },
      {
        id: 'q-3-3-3',
        category: 'conceptual',
        prompt:
          'How do Nir Eyal’s three Variable Reward types align with Abraham Maslow’s higher motivational drives (pp. 380–385)?',
        options: [
          {
            id: 'a',
            label:
              'Tribe meets Belonging and External Esteem; Hunt meets Curiosity; Self meets Internal Esteem and Actualization.',
            explanation:
              'Correct. Tribe meets belonging and external prestige (pp. 380–382), Hunt meets curiosity (pp. 384–385), and Self meets mastery (pp. 381–383).',
          },
          {
            id: 'b',
            label:
              'Tribe meets physiological safety needs; Hunt meets financial savings; Self replaces all need for social belonging.',
            explanation:
              'Incorrect. Tribe targets Love, Belonging, and External Esteem rather than physical safety, and Self complements rather than replaces belonging.',
          },
          {
            id: 'c',
            label:
              'Hunt rewards focus on peer recognition; Tribe rewards focus on solo completion; Self rewards focus on cash coupons.',
            explanation:
              'Incorrect. This scrambles the definitions: Tribe covers peer recognition, Hunt covers discovery, and Self covers intrinsic mastery.',
          },
          {
            id: 'd',
            label:
              'All three Variable Reward types target Maslow’s safety tier exclusively so users feel secure repeating routines.',
            explanation:
              'Incorrect. Tribe, Hunt, and Self directly engage Belonging, two-part Esteem, Self-Actualization, and Curiosity beyond basic safety.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"' },
          { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
        ],
      },
      {
        id: 'q-3-3-4',
        category: 'scenario',
        prompt:
          'Read this onboarding redesign for a career-mentoring app. Which design flaw best explains why conversions dropped 42% after launch?',
        contextBox: {
          label: 'Onboarding Redesign: MentorBridge',
          content:
            'Step 1: Require signups to upload a resume, fill 14 bio fields, verify LinkedIn, and invite 3 peers before viewing any mentor profile. Step 2: Unlock the directory. Step 3: Award a "Bronze Networker" badge.',
        },
        options: [
          {
            id: 'a',
            label:
              'It uses Stored Value Data too lightly because LinkedIn profiles never create meaningful switching costs.',
            explanation:
              'Incorrect. Career data like LinkedIn profiles is a strong Stored Value form; the error is demanding it before delivering any reward.',
          },
          {
            id: 'b',
            label:
              'It fails to include a Paid External Trigger inside Step 2 to drive stronger Motivation during profile setup.',
            explanation:
              'Incorrect. Paid External Triggers acquire users outside the app; extra ads cannot fix an inverted onboarding sequence.',
          },
          {
            id: 'c',
            label:
              'It demands heavy Investment before any Variable Reward and breaks Positive Friction’s five-question limit.',
            explanation:
              'Correct. Eyal (Ch. 5) sequences Investment after Variable Reward for reciprocation, and Ellis (Ch. 6) caps Positive Friction at five questions.',
          },
          {
            id: 'd',
            label:
              'It offers a Tribe reward badge too early before users can experience finite variability across three sessions.',
            explanation:
              'Incorrect. Finite variability is a weakness to avoid, and the 42% drop occurred at Step 1’s heavy wall before users saw any directory.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 5, "Investment"' },
          { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "The Power of Positive Friction"' },
        ],
      },
      {
        id: 'q-3-3-5',
        category: 'anti-pattern',
        prompt:
          'Audit this quarterly retention dashboard from a news app. Which error from Sean Ellis and Morgan Brown distorts the team’s conclusion?',
        contextBox: {
          label: 'Q2 Push Report: DailyBrief',
          content:
            'We raised breaking-news push alerts from 2 to 9 daily for 100% of opted-in users. Daily push taps rose 28%, so we called it a retention win. No users were held back, and OS opt-outs went untracked.',
        },
        options: [
          {
            id: 'a',
            label:
              'The team forgot to pair Paid External Triggers with push alerts to boost overall top-of-funnel volume.',
            explanation:
              'Incorrect. Paid triggers acquire new signups and cannot fix the missing holdout group or silent loss of Owned push permissions.',
          },
          {
            id: 'b',
            label:
              'The team skipped a holdout control group and ignored opt-outs, mistaking raw taps for net retention lift.',
            explanation:
              'Correct. Ellis & Brown (Ch. 6) require holdout groups for net lift and warn that trigger spam erodes news opt-ins (already ~39%).',
          },
          {
            id: 'c',
            label:
              'The team sent too few daily notifications because Kahuna data shows news apps average 80% push opt-in.',
            explanation:
              'Incorrect. Kahuna’s benchmark showed ~80% opt-in for ride-sharing apps and only ~39% for news apps, making news alerts easy to abuse.',
          },
          {
            id: 'd',
            label:
              'The team failed to convert Owned alerts into Relationship triggers by auto-texting user contacts.',
            explanation:
              'Incorrect. Auto-messaging contacts without granular consent is a trust-burning dark pattern Eyal explicitly warns against in Ch. 2.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "Ins and Outs of Triggers"' },
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' },
        ],
      },
      {
        id: 'q-3-3-6',
        category: 'anti-pattern',
        prompt:
          'Review this spec for a short-video wellness app. How do Eyal’s Manipulation Matrix and Norman’s moral obligations classify these risks?',
        contextBox: {
          label: 'Engagement Spec: CalmScroll',
          content:
            'Remove the "Daily Time Limit" toggle and auto-play clips endlessly after midnight so session minutes double. None of our Product Managers allow this app on their phones at night, yet leadership wants higher ad views.',
        },
        options: [
          {
            id: 'a',
            label:
              'It qualifies as an ethical Facilitator loop because users voluntarily tap the app icon before midnight.',
            explanation:
              'Incorrect. Makers refuse to use it themselves and degrade users’ sleep for ad views, placing it outside the Facilitator quadrant.',
          },
          {
            id: 'b',
            label:
              'It represents an Entertainer risk whose only weakness is finite variability once users watch every video.',
            explanation:
              'Incorrect. Entertainers genuinely enjoy their own products; here makers block the app at night while exploiting compulsive scrolling.',
          },
          {
            id: 'c',
            label:
              'It represents a Peddler trap because the team genuinely improves sleep quality without using the app.',
            explanation:
              'Incorrect. Peddlers aim to improve users’ lives despite not using the tool; removing stop-cues to harvest midnight ads harms sleep.',
          },
          {
            id: 'd',
            label:
              'It acts as a Dealer exploiting users while violating Norman’s autonomy ethic and Facilitator 1% safeguards.',
            explanation:
              'Correct. "No" on both maker use and life improvement defines a Dealer (Eyal Ch. 6), violating Norman’s ethics (Ch. 7) and 1% safeguards.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' },
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–295' },
        ],
      },
      {
        id: 'q-3-3-7',
        category: 'scenario',
        prompt:
          'A cooking app launches an automatic "Public Kitchen Activity" feed showing every recipe a user opens. Users complain and disable sharing. Which principle from Eyal Ch. 4 and Maslow pp. 383–384 explains this backlash?',
        options: [
          {
            id: 'a',
            label:
              'Showing public activity removes Hunt variability by making ingredient lists look overly predictable.',
            explanation:
              'Incorrect. Users did not object to predictable recipes; they objected to automatic broadcasting stripping away privacy and control.',
          },
          {
            id: 'b',
            label:
              'Recipes belong outside the Habit Zone because home cooking occurs too rarely to support weekly habits.',
            explanation:
              'Incorrect. Home cooking occurs several times weekly inside the Habit Zone; backlash stemmed from non-consensual public tracking.',
          },
          {
            id: 'c',
            label:
              'Threatening user autonomy and honesty triggers defensive reactance, echoing Quora’s Views backlash.',
            explanation:
              'Correct. Eyal cites Quora’s Views backlash and "But you are free" studies (Ch. 4), while Maslow (pp. 383–384) warns thwarting freedom sparks revolt.',
          },
          {
            id: 'd',
            label:
              'Broadcasting activity violates the Endowed Progress Effect by resetting users’ saved recipe counters.',
            explanation:
              'Incorrect. Endowed Progress concerns pre-advancing a progress bar toward a goal, not user revolt against forced public broadcasting.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"' },
          { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 383–384' },
        ],
      },
      {
        id: 'q-3-3-8',
        category: 'anti-pattern',
        prompt:
          'Inspect this Habit Testing memo from a whiteboard startup. Which error from Eyal Ch. 8 and Ellis & Brown Ch. 7 appears in the team’s decision?',
        contextBox: {
          label: 'Habit Testing Memo: BoardFlow',
          content:
            'Our Identify cadence is weekly use. Since 5.4% of signups return weekly, we passed Eyal’s 5% mark and declared sustainable PMF! Also, 70% of devotees picked a custom cursor color, so we mandated it at signup with no holdout.',
        },
        options: [
          {
            id: 'a',
            label:
              'It treats Eyal’s 5% research signal as full PMF and mandates a correlated vanity step with no holdout test.',
            explanation:
              'Correct. Eyal (Ch. 8) warns 5% is only an early study signal (not sustainable PMF), and Ellis (Ch. 7) requires holdouts to prove causality.',
          },
          {
            id: 'b',
            label:
              'It picked a weekly Identify cadence instead of benchmarking every whiteboard user against hourly power users.',
            explanation:
              'Incorrect. Eyal advises domain-realistic cadences like weekly use and explicitly warns against benchmarking around extreme power users.',
          },
          {
            id: 'c',
            label:
              'It relied on a single setup action rather than tracking whether users invited at least 30 teammates first.',
            explanation:
              'Incorrect. Twitter’s 30-follows milestone fit Twitter’s social graph; copying an arbitrary threshold onto a whiteboard tool ignores real devotee behavior.',
          },
          {
            id: 'd',
            label:
              'It ran Habit Testing on weekly cohorts instead of waiting until paid acquisition scaled top-of-funnel traffic.',
            explanation:
              'Incorrect. Habit Testing belongs before scaling paid acquisition so teams confirm and strengthen organic retention loops rather than pouring spend into a leaky funnel.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing and Where to Look for Habit-Forming Opportunities"' },
          { bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 7, "Hacking Retention"' },
        ],
      },
    ],
  },
};
