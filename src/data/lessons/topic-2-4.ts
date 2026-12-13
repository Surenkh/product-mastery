import type { LessonContent } from '../../types/course';

export const TOPIC_2_4: LessonContent = {
  topicId: '2.4',
  tagline:
    'Recruit target customers continuously, run unbiased zero-pitch interviews and prototype tests, mine workarounds and Customer Misbehavior for hard evidence, and earn 6 paying Reference Customers.',
  readingTimeMinutes: 24,

  hook: {
    heading: 'Why Most "Customer Interviews" Manufacture False Positives, and How to Capture Hard Behavioral Truth',
    problem:
      'Talking to customers feels productive, yet leading questions, focus-group pressure, pitching mid-call, rescuing struggling testers, and trusting polite praise routinely push teams into shipping flops. Steve Blank, Dan Olsen, Rafayel Mkrtchyan, and Marty Cagan combine into a reliable field-research workflow from weekly recruiting all the way to six paying Reference Customers.',
    outcomes: [
      'Beat the Scheduling Trap with Blind Scheduling, behavioral screeners, warm referrals, and Cagan’s 6-Reference-Customer Discovery Program.',
      'Run unbiased 1-on-1 Problem Interviews and Ramen User Testing sessions as a Product Trio using open questions, bracketed stats, and the Moderator’s Judo Move.',
      'Separate polite compliments from hard behavioral evidence using workarounds, Customer Misbehavior, Honest Wrap-Up checks, and Blank’s Two-Hand Verification Gate.',
    ],
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 28–39' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, 41, 43, pp. 195–219' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 143–161' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 58–76' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01 — Recruiting Right & 6 Reference Customers
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Recruiting & Refs',
      title: 'Recruiting Right, Beating the Scheduling Trap & The Customer Discovery Program',
      lead:
        'Lessons 2.1 through 2.3 helped you map the Problem Space, narrow your target segment, and frame high-headroom bets. Now your assumptions meet real people. Bad recruiting poisons every insight downstream, so start by building a steady pipeline of true target users and, for major B2B bets, six paying Reference Customers.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Let’s be clear about what it means to be a reference customer: This is a real customer (not friends or family), who is running your product in production (not a trial or prototype), who has paid real money for the product (it wasn’t given away to entice them to use it), and, most important, who is willing to tell others how much they love your product (voluntarily and sincerely).',
          attribution: 'Marty Cagan, INSPIRED (2nd Ed.)',
          citation: {
            bookId: 'inspired',
            bookShortTitle: 'Inspired',
            location: 'Ch. 39, p. 196',
          },
        },
        {
          type: 'concept',
          label: 'Continuous recruiting engine',
          heading: 'Screeners, Warm Referrals, Blind Scheduling & Sample Sizes',
          body:
            'Run 1-on-1 interviews rather than 6 to 12 person focus groups where dominant voices and social pressure distort honesty. Screen every candidate on observed behavior first (such as placing their own stock trades instead of delegating to an advisor), and break the Scheduling Trap where teams skip testing because booking calls takes too long.\n\nAuto-book 2 to 3 target sessions every week before mockups exist ("Blind Scheduling") with a 10% no-show buffer. When calling into B2B markets, shift from consumer gift-card panels to warm network referrals:',
          bullets: [
            'Blind Scheduling (Olsen): reserve fixed weekly 1-on-1 slots ahead of time so user tests happen continuously.',
            'Pattern Saturation (Mkrtchyan): answers typically begin repeating after roughly 7 to 10 B2B interviews or 40 to 50 consumer interviews.',
            'Warm B2B Outreach (Blank, p. 60): compile a 50-name lead list, place 10 follow-up calls per day until you book up to 3 customer visits on a field day (expecting 50 calls to yield 5 to 10 visits), and end every call with "Who else should I talk to?"',
          ],
          takeaway:
            'Beat the Scheduling Trap with Blind Weekly Recruiting, screen on behavior rather than demographics alone, and stay 1-on-1 so groupthink never masks real pain.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144–152' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–31' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 59–60' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Weekly Auto-Booking & Screener Setup (Personal Investing App)',
            context:
              'A small investing-app team sets up an automatic weekly interview habit so mockups never sit untested for weeks.',
            sections: [
              {
                heading: 'Screener Question: Must Manage Own Trades',
                body: 'Rule: Did the person place 2+ trades themselves in the past 60 days?\nWhy: Filters out people who delegate everything to a financial advisor, whose feedback would skew a self-serve tool.',
              },
              {
                heading: 'Proof of Manual Workarounds Today',
                body: 'Rule: Do they export statements or maintain a personal tracking spreadsheet?\nWhy: Confirms active frustration rather than casual curiosity.',
              },
              {
                heading: 'Every Wednesday Afternoon Auto-Booked',
                body: 'Rule: Reserve 4 slots every Wednesday from 1 to 5 in the afternoon ahead of time (keeping 1 spare slot for no-shows) with a $100 thank-you card.',
              },
              {
                heading: 'Warm B2B Version When Reached via Network',
                body: 'Ask: "I am not selling anything today. I just want 20 minutes to learn how you handle monthly portfolio checks, and I will gladly share what industry peers see."',
              },
            ],
            whatThisPrevents:
              'Prevents the team from skipping user checks right before coding just because nobody was booked on the calendar.',
            takeaway:
              'Keep qualified target users scheduled automatically every week before screens are even drawn.',
            citations: [
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 145–152' },
              { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 59–60' },
              { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–31' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'discovery-recruiting-cohorts',
        },
        {
          type: 'concept',
          label: 'From weekly calls to B2B launch proof',
          heading: 'Cagan’s Customer Discovery Program: Developing 6 Reference Customers in Parallel',
          body:
            'Weekly consumer interviews keep day-to-day discovery moving, yet major B2B launches (a new enterprise product, vertical, or redesign) demand commercial proof before hiring a sales force. Marty Cagan solves this with the Customer Discovery Program: co-discover and validate the product alongside 6 to 8 desperate prospects inside one Single Target Market until 6 become true Reference Customers.\n\nEvery true Reference Customer must pass four strict standards, and recruiting them doubles as an immediate test of market urgency:',
          bullets: [
            'Real Buyer: external company (never friends, family, or investors), screened away from shiny-tech hobbyists.',
            'Running in Production: relying on the live product for real work, not a free pilot sandbox.',
            'Paid Real Money & Public Praise: paid standard pricing without special giveaways and gladly endorses you to peers.',
            'One General Product: zero upfront custom-development contracts; build one reusable product serving all six buyers.',
          ],
          takeaway:
            'Six paid, production Reference Customers inside one Single Target Market, all running one shared general product, is concrete B2B Product-Market Fit.',
          citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 195–204' }],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Signing Six Pilot Clinics Without Becoming a Custom Agency',
            context:
              'A clinic billing startup partners with 8 dental practices to validate its Version 1 product before hiring sales reps.',
            sections: [
              {
                heading: 'One Single Industry Cohort (8 Partners, Goal: 6 Live)',
                body: 'Invite 8 independent dental clinics of similar size (zero unrelated verticals or gadget hobbyists) aiming for 6 live paying references.',
              },
              {
                heading: 'No Upfront Custom-Build Money',
                body: 'Clinics contribute one weekly session and blunt prototype feedback without paying custom-development fees, keeping ownership of one reusable product intact.',
              },
              {
                heading: 'Shared Product Over Special One-Off Requests',
                body: 'When Clinic #3 asks for an unusual local-printer export nobody else needs, log it politely and build only workflows valuable across all six clinics.',
              },
              {
                heading: '3-Week Demand Check',
                body: 'If we cannot recruit 5 busy clinic owners willing to spend 30 minutes a week with us within 3 weeks, stop coding and re-test whether the pain is truly acute.',
              },
            ],
            whatThisPrevents:
              'Keeps young B2B teams from selling their roadmap to one loud buyer’s custom wishlist or launching with zero real references.',
            takeaway:
              'Build one general product alongside 6 to 8 hungry buyers in one vertical, then scale sales once 6 are live and paying.',
            citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204' }],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Recruiting Trouble as Instant Demand Validation',
              organization: 'Customer Discovery Program Rule (Marty Cagan)',
              context:
                'When a team starts recruiting 6 to 8 early discovery partners, many prospects say, "Come back once you have references."',
              mechanism:
                'Cagan explains those are ordinary mainstream prospects rather than desperate early partners. If a team cannot find even 4 or 5 hungry companies across an entire vertical willing to invest time, the underlying pain is not sharp enough.',
              outcome:
                'Struggling to sign six discovery partners saves a company from spending a year engineering software nobody urgently needs.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, p. 201' }],
            },
            {
              title: 'Steve Blank’s Chevron Petroleum Geology Immersion',
              organization: 'Chevron La Habra Field Research (Steve Blank)',
              context:
                'Selling graphics supercomputers into an unfamiliar specialty (petroleum geology), Blank refused to rely on shallow marketing summaries.',
              mechanism:
                'He attended geology trade shows, interviewed dozens of practitioners, and studied days in the Houston petroleum library before running a zero-pitch two-hour session at Chevron La Habra.',
              outcome:
                'The Chevron lab head mistook Blank for a practicing petroleum engineer and offered him a job, demonstrating the depth of preparation great field research demands.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 63–64' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Recruiting Focus Groups, Shiny-Tech Hobbyists, or Mixed-Vertical Custom-Dev Clients',
              symptom:
                'Teams host 10-person focus groups, recruit gadget hobbyists across four unrelated industries, or accept $50K upfront from one buyer demanding custom reports.',
              spotIt:
                'One loud voice dominates the group, or every design partner demands contradictory one-off workflows.',
              fixIt:
                'Keep sessions strictly 1-on-1, screen out pure technologists, enforce Single Target Market focus across 6 to 8 desperate prospects, and protect general-product integrity.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, p. 144' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 198–201' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-4-1',
        prompt:
          'A B2B startup recruits 6 "Customer Discovery Program" partners (2 hospitals, 2 retail chains, and 2 banks) and takes $75K upfront from one bank to build custom mainframe reports. Which two Cagan Ch. 39 rules did they break?',
        options: [
          {
            id: 'a',
            label:
              'They split across 3 dissimilar verticals and took $75K upfront for custom work instead of building one shared product.',
          },
          {
            id: 'b',
            label:
              'They invited only 6 companies instead of 50+ prospects and skipped paying hourly cash stipends to participants.',
          },
          {
            id: 'c',
            label:
              'They excluded friends and friendly investors even though close allies supply far faster early design feedback.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Cagan (Ch. 39, pp. 196, 198–201) requires one Single Target Market so references carry weight with peers in the same industry, and forbids upfront custom-development contracts so the team builds one reusable general product.',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196, 198–201' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Problem Interviews vs. Prototype Moderation
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Interview Craft',
      title: 'Unbiased Discovery Craft: Problem Interviews vs. Prototype Moderation',
      lead:
        'Getting the right target customers onto your calendar solves only half the challenge. A single leading question or an awkward-silence rescue can contaminate an entire hour. Keep two distinct interview playbooks sharp: zero-pitch Problem Interviews first, followed by disciplined Ramen User Testing once you have prototypes.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Do not, I repeat, do not, try to “convince” customers they really have the problems you describe. They are the ones with the checkbooks, and you want them to convince you.',
          attribution: 'Steve Blank, The Four Steps to the Epiphany',
          citation: {
            bookId: 'four-steps',
            bookShortTitle: 'Four Steps',
            location: 'Ch. 3, p. 61',
          },
        },
        {
          type: 'concept',
          label: 'Playbook 1 · Problem interviews',
          heading: 'Trio Learning, Four Interview Modes, Zero-Pitch Scripts & Blank’s IPO Questions',
          body:
            'Cagan and Mkrtchyan both warn against outsourcing discovery to a solo researcher mailing slide decks. Bring the Product Trio live (Product Manager, Designer, and rotating Engineer; max three teammates in the room) and debrief straight into a shared comparison table.\n\nMkrtchyan tailors problem discovery across four cohorts: Idea Stage, Competitor-Solution (currently using a rival), Existing Customers, and Prospective Customers in the Execution Stage (prospects actively evaluating alternatives who are not yet buying, Empower Part E pp. 29–30). Pair his structured B2B flow with Steve Blank’s zero-pitch Problem Presentation and "IPO magic-wand" probes:',
          bullets: [
            'Warm Zero-Pitch Opening & Bracketed Stats (Min 0–12): promise zero sales pitch and offer simple multiple-choice ranges ("under 100 orders/week vs. 500+") so sensitive business figures feel comfortable.',
            'Workaround Cost & Blank’s IPO Questions (Min 12–32): dig into hours wasted per month, 1–5 pain severity, and Blank’s "IPO questions" (so named because nailing the answers can take a startup public: "What is the biggest pain in how you work? If you could wave a magic wand and change anything, what would it be?", Ch. 3, p. 62).',
            '3-Column Problem Presentation & Budget Anchor (Min 32–45): walk buyers through Assumed Problems, Today’s Solutions, and Big Idea, pausing after each column. To reveal real budgets later, ask if they would deploy it for free first, then shock high ("$1 million?") so they blurt out their actual ceiling.',
          ],
          takeaway:
            'Keep your own pitch locked away until the final minutes, bring Designer and Engineer live, and probe real workaround hours, magic-wand wishes, and switching friction.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 41, pp. 211–213' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 28–39' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61–62, 68–69' },
          ],
          practicalExample: {
            artifactKind: 'interview-script',
            title: '45-Minute Zero-Pitch Interview Guide (Team Cloud Hosting)',
            context:
              'Adapted from Rafayel Mkrtchyan’s scripts so the Product Manager, Designer, and rotating Engineer uncover honest pain in 45 minutes.',
            sections: [
              {
                heading: 'Minutes 0–5 · Honest Learner Opening',
                body: 'Skip: Opening with a 10-slide product pitch deck.\nAsk: "We are researching how small engineering teams keep cloud hosting bills predictable. I will not pitch anything today; blunt feedback helps most."',
              },
              {
                heading: 'Minutes 5–12 · Bracketed Quick Numbers',
                body: 'Ask: "Roughly where does your monthly server spend sit: under $10K, $10K–$50K, $50K–$250K, or over $250K?"\nListen for: Wide ranges keep interviewees relaxed rather than defensive about private finances.',
              },
              {
                heading: 'Minutes 12–32 · Today’s Hacks, Hours Lost & Magic Wand',
                body: 'Ask: "Walk me through the last surprise hosting bill. How many hours a month does your workaround take, how painful is it from 1 to 5, and if you could wave a magic wand to fix one part, what would it be?"\nListen for: Ugly scripts, wasted Friday hours, or repeated leadership escalations.',
              },
              {
                heading: 'Minutes 32–40 · Existing Tools & Switching Friction',
                body: 'Ask: "Which tools or consultants have you already tried, and what keeps you stuck with them today?"\nListen for: Real switching hurdles instead of vague feature wishes.',
              },
              {
                heading: 'Minutes 40–45 · Short Concept Check & Referral Ask',
                body: 'Say: Share two plain sentences describing your direction only now, watching genuine energy rather than polite nods.\nAsk: "Who is the sharpest peer you know battling this same headache who might spare 20 minutes?"',
              },
            ],
            whatThisPrevents:
              'Keeps discovery calls from turning into disguised sales demos while surfacing real hours lost and switching blockers.',
            takeaway:
              'Lock your own idea away until Minute 40 so the first 40 minutes yield uncontaminated buyer truth.',
            citations: [
              { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–39' },
              { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 41, pp. 211–213' },
            ],
          },
        },
        {
          type: 'concept',
          label: 'Playbook 2 · Prototype moderation',
          heading: 'Ramen User Testing, Open Questions & The Moderator’s Judo Move',
          body:
            'Once your trio shifts from 45-minute open problem interviews to 60-minute moderated prototype sessions, Dan Olsen’s Ramen User Testing (Ch. 9, pp. 153–154) strips testing down to essentials without needing a formal usability lab. Meet in an ordinary office conference room with a moderator and note-taker, capping teammates at three in the room with the customer (streaming video elsewhere for extras). Always have participants use their own familiar laptop or mobile device.\n\nDuring the session, four strict moderation habits stop teammates from accidentally coaching testers into fake 8/10 scores:',
          bullets: [
            'Invite Candor & Think Aloud: ask users to narrate thoughts and criticize bluntly before touching a screen.',
            'Open Over Closed Questions: lead with "What," "How," or "Walk me through" instead of "Do/Is/Would you," and sit comfortably through 3-second silences.',
            'Moderator’s Judo Move (Zero Rescuing): answer "Should I click here?" with "What would you expect to happen if you did?" instead of pointing to the right button.',
            'Honest Wrap-Up Check: compare smiling verbal ratings against real behavioral sign-ups like checking "Notify me at launch" on the payment receipt.',
          ],
          takeaway:
            'Silence is a tool, not an awkward mistake. Stay open-ended, test on the user’s own device, deflect questions with questions, and verify polite praise with commitment checkboxes.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 153–161' },
          ],
          practicalExample: {
            artifactKind: 'interview-script',
            title: 'Fixing Six Common Interview Traps Word for Word',
            context:
              'Before running Wave 1 mockup tests, a product trio rewrites six biased habits into neutral moderation prompts.',
            sections: [
              {
                heading: '1. Leading Praise Trap',
                body: 'Skip: "That onboarding screen felt super clear, didn’t it?"\nAsk: "What were your honest reactions looking at this screen?"',
              },
              {
                heading: '2. Yes/No Closed Trap',
                body: 'Skip: "Do you pick flights mostly by ticket price?"\nAsk: "Walk me through the exact steps you took booking your last flight."',
              },
              {
                heading: '3. Filling Awkward Silence',
                body: 'Skip: "Should we sort bills by due date or vendor name?"\nAsk: "How would you expect your bills to be sorted here?" (Then stay silent.)',
              },
              {
                heading: '4. Rescuing a Stuck Mouse',
                body: 'Skip: "Oh, just click the blue Export button in the top right."\nAsk: "What would you expect to happen there? Do whatever you would try alone."',
              },
              {
                heading: '5. Selling When Skeptical',
                body: 'Skip: "Wait, let me show you why this feature saves hours!"\nAsk: "Got it. What is the single biggest headache in your week right now?"',
              },
              {
                heading: '6. Hypothetical Price Question',
                body: 'Skip: "Would you pay $49 a month for this app?"\nAsk: "What does this problem cost you today? Picture rolling this out free: what gets in the way?"',
              },
            ],
            whatThisPrevents:
              'Guards against teammates unintentionally coaching interviewees into inflated 8/10 scores.',
            takeaway:
              'Catch every "Do/Is/Would" or rescue impulse in real time and reframe on the spot with "What/How/Walk me through."',
            citations: [
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 156–161' },
              { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61–62, 69' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'discovery-interview-anatomy',
        },
        {
          type: 'stories',
          items: [
            {
              title: 'PlayEngine’s Bracketed Competitor-Solution Field Scripts',
              organization: 'PlayEngine Discovery Sprint (Rafayel Mkrtchyan)',
              context:
                'Before building PlayEngine, Mkrtchyan and his co-founder needed candid pain data from European and African sports-betting operators.',
              mechanism:
                'Running Competitor-Solution interviews with bracketed Gross Gaming Revenue and active-player ranges, they probed exact incumbent failures and switching friction.',
              outcome:
                'Operators shared honest commercial benchmarks and switching hurdles that open pitch decks would never have unlocked.',
              citations: [{ bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 32–39' }],
            },
            {
              title: 'E.piphany’s "$0 to $1M" Enterprise Pricing Anchor',
              organization: 'E.piphany (Steve Blank)',
              context:
                'During early enterprise discovery, polite prospects routinely dodged direct pricing questions with vague estimates.',
              mechanism:
                'First, Blank asked prospects to walk through deploying the software if it were completely free (surfacing organizational hurdles). Only after they confirmed real adoption did he throw out a shocking "$1 million" anchor.',
              outcome:
                'Prospects reflexively pushed back with their true budget ceilings (such as $250K), giving the team grounded pricing data before writing contracts.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 52, 69' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Pitching During Problem Calls, Filling Silences, or Trusting Polite Praise',
              symptom:
                'The moderator sells the product when a prospect shrugs, fills 3-second silences with guesses, points to confusing buttons, and writes "Validated!" after hearing "Nice job!"',
              spotIt:
                'The Product Manager talks for over 40% of the call, or testers give warm praise yet leave launch-notification boxes blank.',
              fixIt:
                'Hold 80/20 listening, sit patiently through silences, deflect questions with the judo move, and verify verbal praise with behavioral opt-ins.',
              citations: [
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61–62' },
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 157–161' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-4-2',
        prompt:
          'During a live 1-on-1 prototype test, a customer stares at a confusing pricing toggle for six seconds and asks you, "Should I click Annual Sync here to turn it on?" What is Dan Olsen’s prescribed response?',
        options: [
          {
            id: 'a',
            label:
              'Answer "Yes, tap Annual Sync" right away so the user finishes all remaining tasks within the scheduled window.',
          },
          {
            id: 'b',
            label:
              'Pause briefly to explain why engineering named it "Annual Sync" so they evaluate the rest of the screen accurately.',
          },
          {
            id: 'c',
            label:
              'Reflect the question neutrally ("What would you expect to happen if you clicked there?") and log the hesitation.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Rescuing a confused tester hides real usability defects. Olsen’s Moderator Judo Move (Ch. 9, pp. 157–160) reveals the user’s genuine mental model without contaminating their next action.',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 157–160' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03 — Mining Hard Evidence & Exit Verification
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Hard Evidence',
      title: 'Mining Hard Evidence: Workarounds, Customer Misbehavior & Exit Verification',
      lead:
        'Unbiased interviews give you candid insights, yet observed behavior goes deeper than anything people say in a meeting room. Look for homegrown workarounds and off-label Customer Misbehavior, sort feedback into three buckets, and refuse to exit Discovery until your top features match top verified pains hand-for-hand.',
      blocks: [
        {
          type: 'quote',
          quote:
            'The point of user testing is not to make ourselves feel good; the point is to get objective feedback from real customers... Good moderators often use the judo move of answering a question with a question.',
          attribution: 'Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 9, pp. 157–158',
          },
        },
        {
          type: 'concept',
          label: 'Unprompted behavioral proof',
          heading: 'Workarounds, Concierge Immersion & Customer / Developer Misbehavior',
          body:
            'Beyond planned interviews, Marty Cagan spotlights a powerful demand signal: Customer Misbehavior, where users bend your product in ways you never designed or intended.\n\nInstead of locking down "misused" fields to quiet support tickets, investigate why users are hacking them. Opening Public APIs (as Facebook did with its platform) invites similar Developer Misbehavior. Combine that lens with Blank’s cobbled Level 4 workarounds and Cagan’s Concierge immersion (doing the customer’s job manually alongside Design and Engineering):',
          bullets: [
            'Off-Label Customer Hacks: recurring misuse of notes or tags exposes urgent jobs buyers are already patching around.',
            'Developer Misbehavior: Public APIs let outside builders uncover high-demand workflows your internal squad never imagined.',
            'Concierge Immersion: perform the customer’s manual workflow yourself so hidden friction jumps off the screen immediately.',
          ],
          takeaway:
            'When customers repurpose your product for an unintended job or patch together ugly spreadsheets, never brush it off as "out of scope." You just uncovered unprompted behavioral proof.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 42–43, pp. 215–219' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 35, 47' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Spotting High-Value "Misbehavior" Inside Support & Usage Logs',
            context:
              'A project-tracking app reviews off-label habits in support tickets before locking down free-text fields.',
            columns: ['Observed User Hack', 'Active Accounts Doing It', 'Weekly Pain & Next Move'],
            rows: [
              {
                label: 'Agencies paste invoice amounts & billing hours into task comments',
                badge: 'High Signal',
                cells: ['26%', '6 hrs/wk manual copy-paste into accounting: run Concierge billing discovery now.'],
                tone: 'green',
              },
              {
                label: 'Ops teams type "EXP-2026-11" inside tags to track contract renewals',
                badge: 'High Signal',
                cells: ['18%', 'Missed renewals cost $10K+ penalties: interview 8 heavy taggers before editing tags.'],
                tone: 'green',
              },
              {
                label: 'One designer draws birthday emojis inside folder names',
                cells: ['1%', 'Harmless personal quirk: leave alone; not a repeatable market signal.'],
                tone: 'neutral',
              },
            ],
            whatThisPrevents:
              'Deters Support and Engineering from locking down free-text fields that are flagging major expansion opportunities.',
            takeaway:
              'Treat recurring off-label customer hacks as free discovery radar and interview heavy users before locking anything down.',
            citations: [
              { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 42–43, pp. 215–219' },
              { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 35, 47' },
            ],
          },
        },
        {
          type: 'concept',
          label: 'Structured synthesis & exit gate',
          heading: 'Three-Bucket Triage & Blank’s Two-Hand Discovery Exit Gate',
          body:
            'Interview memories fade quickly. Debrief immediately as a trio into a shared comparison table, then sort every insight into Olsen’s Three Buckets: Functionality (wrong benefit?), UX (right benefit, usability friction?), or Messaging (right tool, unclear words?).\n\nBefore writing production code or scaling sales, pass Steve Blank’s Two-Hand Discovery Exit Gate. Even if an early package misses, FastOffice’s recovery proves that strong core technology often just needs repackaging for the right buyer:',
          bullets: [
            'Trio Debrief & Comparison Table: synthesize right after each session while observations stay fresh.',
            'Three-Bucket Sort: separate missing Functionality from confusing UX and unclear Messaging.',
            'Blank’s Two-Hand Gate: Left hand lists Top 3 verified customer pains; Right hand lists Top 3 planned Version 1 features. Without a 3-for-3 match, stay in Discovery!',
          ],
          takeaway:
            'Before exiting Discovery, separate Functionality, UX, and Messaging feedback, then pass Blank’s Two-Hand Test matching Top 3 Pains 1-to-1 with Top 3 Capabilities.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, p. 161' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 32' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 66–75' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Exit Review: Do Our Top 3 Features Match Their Top 3 Pains?',
            context:
              'After nine interviews with engineering managers, a cloud cost-saving startup checks whether its Version 1 scope passes Steve Blank’s Two-Hand Test.',
            sections: [
              {
                heading: 'Left Hand: Top 3 Verified Customer Pains',
                body: '1. Forgotten test servers left running overnight waste 35% of monthly spend.\n2. Engineers fear shutting down something live by accident.\n3. Managers only see surprise bills weeks later.',
              },
              {
                heading: 'Right Hand: Top 3 Planned Version 1 Features (3-for-3 Match)',
                body: '1. Auto-detect idle test servers.\n2. Safe dry-run check plus Slack owner confirmation before pause.\n3. Weekly Monday Slack cost summary.\nDecision: Cut the planned "Multi-Cloud AI Predictor" since zero interviewees asked for it.',
              },
              {
                heading: 'Olsen Three-Bucket Cleanup',
                body: 'Functionality: Validated · UX: Simplified 2-step permission link · Messaging: Renamed "Cloud Garbage Collector" to "Safe Idle-Server Saver" after engineers winced.',
              },
              {
                heading: 'Gate Verdict: Clear to Test Real Paid Sales',
                body: 'All three hands match 1-to-1 and unvalidated pet features are cut, clearing the team to advance from Discovery into Customer Validation.',
              },
            ],
            whatThisPrevents:
              'Cuts unvalidated founder pet features before an engineering sprint is wasted and catches alarming copy early.',
            takeaway:
              'Never exit Discovery while your top planned features fail to map 1-to-1 onto verified customer pains.',
            citations: [
              { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 71–75' },
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, p. 161' },
              { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 32' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'evidence-and-reference-ladder',
        },
        {
          type: 'stories',
          items: [
            {
              title: 'How eBay’s "Everything Else" Category Spawned eBay Motors',
              organization: 'eBay Motors (Marty Cagan)',
              context:
                'Early eBay focused on collectibles and electronics while keeping an open "Everything Else" catch-all category.',
              mechanism:
                'Buyers and sellers unexpectedly began listing fine art, concert tickets, and used cars. Rather than blocking auto listings over support complexity, eBay studied the misbehavior and built specialized automotive workflows once demand proved real.',
              outcome:
                'eBay grew into one of the world’s largest used-car marketplaces purely by studying and nurturing unprompted Customer Misbehavior.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 218–219' }],
            },
            {
              title: 'FastOffice’s Technology Repackaging Recovery',
              organization: 'FastOffice (Steve Blank)',
              context:
                'Discovery reactions showed polite interest rather than paying orders for FastOffice’s $1,395 monolithic Small Office / Home Office (SOHO) hardware box.',
              mechanism:
                'Diagnosing a packaging failure rather than broken engineering, the surviving team unbundled its underlying voice-over-data silicon.',
              outcome:
                'Repackaging that exact core technology for telecom equipment carriers rescued the venture.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 71–72' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Shutting Down Off-Label Customer Hacks or Ignoring a Failed Two-Hand Match',
              symptom:
                'Support asks Engineering to lock down a text field users repurpose, or leadership enters delivery even though top planned features ignore top interviewed pains.',
              spotIt:
                'Tickets demand stricter input blocks on "misused" fields, or Sprint 1 features cannot trace directly to verified Top-3 interview pains.',
              fixIt:
                'Interview heavy off-label "misbehavers" first, and enforce Blank’s Two-Hand Left/Right verification gate before exiting Discovery.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, p. 218' },
                { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 71–75' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-2-4-3',
        prompt:
          'Analytics reveal that 24% of your B2B customers misuse your free-text "Project Notes" field to log vendor insurance expiration dates, prompting Support to ask Engineering to restrict the field. What does Marty Cagan (Ch. 43) recommend?',
        options: [
          {
            id: 'a',
            label:
              'Restrict the Notes field immediately so customers follow standard workflows and support ticket volume drops.',
          },
          {
            id: 'b',
            label:
              'Study this recurring Customer Misbehavior by interviewing those accounts to uncover the urgent renewal job.',
          },
          {
            id: 'c',
            label:
              'Add an automated warning banner advising accounts to track insurance renewals in external spreadsheet tools.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan’s Chapter 43 ("The Power of Customer Misbehavior," pp. 217–219) uses eBay Motors to show that recurring unintended usage is unprompted behavioral proof of high-value product demand worth investigating before blocking.',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' }],
      },
    },
  ],

  authorComparison: {
    intro:
      'All four canonical authors reject biased interviews and polite false positives, each adding one distinct link in the field-research chain.',
    perspectives: [
      {
        bookShortTitle: 'Four Steps',
        author: 'Steve Blank',
        location: 'Ch. 3 Phases 2–4, pp. 58–76',
        coreStance:
          'Warm-referral outreach (50 leads, 10 calls/day to yield 5–10 visits), zero-pitch 3-Column Problem Presentation, IPO magic-wand and "$0 to $1M" pricing probes, and the Two-Hand Verification Gate.',
        bestAppliedWhen:
          'Validating B2B or new-market pain, mapping real budget ceilings, and gating exit from Discovery into selling.',
        blindSpotOrLimit:
          'Less detailed on UX prototype moderation mechanics (think-aloud, judo deflection, behavioral screeners).',
      },
      {
        bookShortTitle: 'Empower Part E',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 28–39',
        coreStance:
          'Continuous 2+ interviews/week across 4 cohorts (7–10 B2B / 40–50 B2C saturation), structured bracketed B2B scripts (such as PlayEngine), and Persona Comparison tables.',
        bestAppliedWhen:
          'Running repeatable weekly discovery sprints with practical B2B interview scripts and structured synthesis.',
        blindSpotOrLimit:
          'Does not cover Reference Customer commercial terms or Customer Misbehavior strategies.',
      },
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 9, pp. 143–161',
        coreStance:
          '1-on-1 Ramen User Testing in waves of 5–8 (+10% buffer), Blind Scheduling, behavioral screeners, Open vs. Closed discipline, Moderator Judo Move, Zero Rescuing, Honest Wrap-Up checks, and 3-Bucket triage.',
        bestAppliedWhen:
          'Moderating live customer and prototype sessions without confirmation bias or product blindness.',
        blindSpotOrLimit:
          'Focuses on usability and MVP feedback waves rather than B2B reference-customer deal structure.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 39, 41, 43, pp. 195–219',
        coreStance:
          'Trio shared learning (2–3 hours/week), 6 paid production Reference Customers in one Single Target Market, Concierge immersion, and mining Customer & Developer Misbehavior.',
        bestAppliedWhen:
          'Securing commercial B2B proof before launch and uncovering organic high-demand expansion categories.',
        blindSpotOrLimit:
          'Assumes trios already practice line-by-line unbiased open-question phrasing (covered in detail by Olsen and Mkrtchyan).',
      },
    ],
    decisionRule:
      'Blind-schedule 1-on-1 trio sessions weekly with behavioral screeners (Olsen and Cagan). Run zero-pitch problem calls and Ramen User Testing using bracketed stats, open questions, silence, and the judo move (Mkrtchyan, Blank, and Olsen). Exit Discovery only after passing Blank’s Two-Hand Test and, for major B2B bets, earning 6 paid Reference Customers in one Single Target Market (Cagan).',
  },

  actionChecklist: {
    intro: 'Upgrade your discovery research cadence this week using these five verifiable habits.',
    items: [
      {
        id: 'pb-2-4-1',
        phase: 'Blind Schedule',
        action:
          'Kill the Scheduling Trap today: auto-book 2 to 3 qualified 1-on-1 target-user slots every week (with a 10% no-show cushion) attended live by Product Manager, Designer, and a rotating Engineer.',
        verification: 'Recurring calendar blocks and behavioral screener are active before your next wireframe begins.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 150–151' },
      },
      {
        id: 'pb-2-4-2',
        phase: 'Script Audit',
        action:
          'Rewrite every closed ("Do/Is/Would") and leading question in your guide into open ("What/How/Walk me through") prompts, add bracketed business ranges, and include Blank’s magic-wand and 1–5 severity probes.',
        verification: 'Zero leading phrases remain; your concept pitch stays strictly in the final 5 minutes.',
        citation: { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 32–39' },
      },
      {
        id: 'pb-2-4-3',
        phase: 'Honesty Check',
        action:
          'Add launch-notification and future-research opt-in boxes to consumer tests, and Blank’s "rollout if free then high anchor" pricing probe to B2B calls, so polite praise never fools your squad.',
        verification: 'Commitment opt-in rate is tracked alongside qualitative notes after every testing wave.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 160–161' },
      },
      {
        id: 'pb-2-4-4',
        phase: 'Misbehavior Radar',
        action:
          'Meet with Support and inspect free-text and tag analytics monthly to spot off-label customer hacks; interview 5 heavy "misbehavers" before locking anything down.',
        verification: 'Top 2 to 3 recurring off-label usage patterns logged into your discovery backlog.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' },
      },
      {
        id: 'pb-2-4-5',
        phase: 'Exit Gate',
        action:
          'Run Blank’s Left-Hand/Right-Hand check (Top 3 verified pains vs. Top 3 capabilities) before entering delivery, and for major B2B launches gate sales scale-up behind 6 paid production Reference Customers in one vertical.',
        verification: '3-for-3 pain-to-capability alignment confirmed and unmatched pet features cut.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 73' },
      },
    ],
  },

  nextTopicId: '3.1',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-2-4-1',
        category: 'conceptual',
        prompt:
          'Why does Dan Olsen recommend 1-on-1 user testing with Blind Scheduling rather than 8 to 10 person focus groups recruited only after wireframes are ready?',
        options: [
          {
            id: 'a',
            label:
              '1-on-1 sessions avoid groupthink while Blind Scheduling keeps weekly user slots ready ahead of mockups.',
            explanation:
              'Correct. Olsen (Ch. 9, pp. 144, 150–151) shows 1-on-1 calls remove social peer pressure while Blind Scheduling breaks the Scheduling Trap so research never stalls sprint cadence.',
          },
          {
            id: 'b',
            label:
              'Large focus groups cost less per person than 1-on-1 calls, causing participants to offer careless feedback.',
            explanation:
              'Incorrect. The structural flaw in focus groups is social bias (dominant voices, conformity, and groupthink), not participant stipend amounts.',
          },
          {
            id: 'c',
            label:
              'Blind Scheduling pulls random walk-in visitors quickly without filtering candidates through target screeners.',
            explanation:
              'Incorrect. "Blind" means you book weekly dates before knowing which prototype you will test; Olsen stresses you must STILL apply a strict behavioral target screener.',
          },
          {
            id: 'd',
            label:
              'Weekly 1-on-1 calls let designers and engineers stay heads-down coding instead of observing sessions live.',
            explanation:
              'Incorrect. Olsen, Cagan, and Mkrtchyan all emphasize live shared trio observation (up to three teammates in the room) rather than delegating interviews away.',
          },
        ],
        correctOptionId: 'a',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 148–151, 154' }],
      },
      {
        id: 'q-2-4-2',
        category: 'conceptual',
        prompt:
          'What defines a true Reference Customer in Marty Cagan’s Customer Discovery Program, and what count marks B2B Product-Market Fit in a target vertical?',
        options: [
          {
            id: 'a',
            label:
              'A willing beta partner testing free code, logging weekly bugs, signing an LOI, and praising drafts (2 accounts).',
            explanation:
              'Incorrect. Free sandboxes and non-binding Letters of Intent fail both the live-production and paid-money checks, and two accounts look like one-off custom deals.',
          },
          {
            id: 'b',
            label:
              'An internal pilot team running live code, logging daily hours, scoring 40% survey fit, and praising UX (4 teams).',
            explanation:
              'Incorrect. Internal staff are not real paying buyers, and the 40% benchmark is Sean Ellis’s external consumer survey rather than Cagan’s B2B Reference Customer standard.',
          },
          {
            id: 'c',
            label:
              'A real non-friend buyer running live in production, paying money, and praising publicly (6 in one market).',
            explanation:
              'Correct. In Inspired Ch. 39 (pp. 196, 198, 204), Cagan defines these exact four criteria and sets six happy reference customers in one Single Target Market as the B2B fit benchmark.',
          },
          {
            id: 'd',
            label:
              'A cold prospect finishing a call, rating pain high, approving a mockup, and joining a waitlist (50 leads).',
            explanation:
              'Incorrect. Problem interviews supply early discovery insight, yet verbal approval of slides never proves real production deployment or willingness to pay.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204' }],
      },
      {
        id: 'q-2-4-3',
        category: 'conceptual',
        prompt:
          'How do Rafayel Mkrtchyan’s bare-minimum interview saturation counts differ between B2B and consumer (B2C) discovery, and why does he include Competitor-Solution Interviews?',
        options: [
          {
            id: 'a',
            label:
              'B2B needs 40–50 calls while B2C needs 2–3 calls since individual consumers state their pains directly.',
            explanation:
              'Incorrect. This reverses both Mkrtchyan’s saturation counts and the reasoning: B2B buyer roles converge faster (7–10 calls) than broad consumer audiences (40–50 calls).',
          },
          {
            id: 'b',
            label:
              'Both B2B and B2C discovery tracks require finishing 100 phone calls before showing any user a mockup.',
            explanation:
              'Incorrect. Mkrtchyan sets 7–10 B2B and 40–50 B2C calls for pattern repetition, and Olsen begins prototype testing in small waves of 5 to 8 users.',
          },
          {
            id: 'c',
            label:
              'Competitor-Solution calls exist mainly to map rivals’ internal database schemas and visual styling choices.',
            explanation:
              'Incorrect. Competitor-Solution interviews focus on uncovering underserved user frustrations and switching hurdles (as in PlayEngine’s operator interviews), not copying rival specs.',
          },
          {
            id: 'd',
            label:
              'About 7–10 B2B vs. 40–50 B2C calls saturate patterns; Competitor calls expose real switching pain.',
            explanation:
              'Correct. In Empower Part E (pp. 29–31, 36–39), Mkrtchyan sets 7–10 B2B and 40–50 B2C saturation benchmarks and uses Competitor-Solution calls to surface concrete pains people struggle to describe abstractly.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–31, 36–39' }],
      },
      {
        id: 'q-2-4-4',
        category: 'scenario',
        prompt:
          'You test an early SaaS prototype with 7 prospects. Every participant smiles, gives 8/10 verbal ratings, and says "Really neat tool!", yet on the payment receipt 6 of 7 leave "Notify me at launch" and "Join future research" blank. What does Dan Olsen conclude?',
        options: [
          {
            id: 'a',
            label:
              'Accept 8/10 verbal scores as clear Value proof and move your squad directly into production sprints.',
            explanation:
              'Incorrect. Olsen (Ch. 9, p. 160) warns that paid participants routinely inflate verbal scores out of politeness because they do not want to hurt your feelings.',
          },
          {
            id: 'b',
            label:
              'Treat 6-of-7 opt-outs as polite-bias proof and audit value fit, your screener, and moderator neutrality.',
            explanation:
              'Correct. Olsen’s Honest Wrap-Up check (Ch. 9, pp. 156, 160–161) treats voluntary opt-ins as real behavioral truth; when 6 of 7 decline launch notices, verbal 8/10 scores are false positives.',
          },
          {
            id: 'c',
            label:
              'Remove optional launch checkboxes from future receipts so wrap-up feels less salesy to testers.',
            explanation:
              'Incorrect. Removing the behavioral commitment check eliminates your best detector of polite false positives and leaves the team flying blind.',
          },
          {
            id: 'd',
            label:
              'Raise tester stipends from $100 to $300 gift cards next week so participants feel happier opting in.',
            explanation:
              'Incorrect. Paying larger incentives amplifies politeness bias rather than measuring whether users actually want your product.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 155–156, 160–161' }],
      },
      {
        id: 'q-2-4-5',
        category: 'scenario',
        prompt:
          'During a B2B discovery interview, an operations VP seems genuinely engaged by your workflow concept, and you want to learn real willingness to pay without polite dodges. How does Steve Blank’s E.piphany technique uncover their actual budget?',
        options: [
          {
            id: 'a',
            label:
              'Open minute two with "Would you sign a $50,000 annual deal?" before discussing rollout steps.',
            explanation:
              'Incorrect. Asking a closed price question before verifying acute pain and organizational deployment friction produces hollow guesses.',
          },
          {
            id: 'b',
            label:
              'Avoid discussing budget in Discovery completely until Finance models cost-plus pricing post-launch.',
            explanation:
              'Incorrect. Blank explicitly tests economic-buyer budget ceilings in Phase 3 of Discovery so Phase 4 verifies a viable business model before scaling.',
          },
          {
            id: 'c',
            label:
              'Walk through deploying it free first, then anchor high ("$1 million?") so they blurt their real ceiling.',
            explanation:
              'Correct. Directly from Blank’s E.piphany case in Four Steps Ch. 3 (pp. 52, 69): confirming free deployment exposes real hurdles first, and a high shock anchor triggers candid budget numbers.',
          },
          {
            id: 'd',
            label:
              'Email a formal 20-page Request for Proposal (RFP) form right after the call to test buying intent.',
            explanation:
              'Incorrect. Premature procurement paperwork shuts down candid discovery learning and pulls the conversation into defensive vendor negotiation.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 52, 69' }],
      },
      {
        id: 'q-2-4-6',
        category: 'scenario',
        prompt:
          'After 12 interviews, your team runs Blank’s Phase 4 Verification review. Left hand lists Top 3 Verified Pains: (1) Slow client approvals, (2) Missing audit logs, (3) Manual invoice matching. Right hand lists Top 3 Planned Version 1 Features: (1) AI Slack status bot, (2) Custom team avatars, (3) Automated client-approval tracker. What must happen next?',
        options: [
          {
            id: 'a',
            label:
              'Hold Discovery open, cut the unmatched AI bot and avatars, and align Version 1 strictly to verified pains.',
            explanation:
              'Correct. Blank’s Left-Hand / Right-Hand exit test (Four Steps Ch. 3, p. 73) requires top planned features to match top verified pains 1-to-1; shipping two unmatched bets wastes core engineering.',
          },
          {
            id: 'b',
            label:
              'Advance into Customer Validation now since matching one major pain confirms partial Version 1 product fit.',
            explanation:
              'Incorrect. Two of your top three engineering investments solve unproven non-problems, failing Blank’s Two-Hand Verification Gate.',
          },
          {
            id: 'c',
            label:
              'Schedule 12 sales calls to explain why custom avatars boost team collaboration during invoice reviews.',
            explanation:
              'Incorrect. This breaks Blank’s golden rule (p. 61): never try to convince prospects they have a problem they do not actually feel.',
          },
          {
            id: 'd',
            label:
              'Keep all three planned features and append audit logs plus invoice matching so Version 1 builds five items.',
            explanation:
              'Incorrect. Keeping two unvalidated features bloats Version 1 scope and violates Blank’s Minimum Feature Set discipline.',
          },
        ],
        correctOptionId: 'a',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61, 71–73' }],
      },
      {
        id: 'q-2-4-7',
        category: 'anti-pattern',
        prompt:
          'Audit this snippet from a Product Manager’s solo Zoom discovery interview. Which diagnosis best identifies the discovery biases corrupting this session?',
        contextBox: {
          label: 'Transcript — Minute 14',
          content:
            'Product Manager (solo on call; Designer & Dev skipped): "So you hate manually tagging expense receipts, right? ... [2 seconds of silence] ... Like, would an AI auto-tagger save you tons of time? Actually, let me share my screen and pitch our 15-slide roadmap so you see why you really need this!"',
        },
        options: [
          {
            id: 'a',
            label:
              'Running calls on Zoom, omitting a demographic survey, skipping slide pacing, and ending before 60 minutes.',
            explanation:
              'Incorrect. Remote interviews are fine when in-person visits are impractical, and demographic surveys do not fix leading questions or mid-call pitching.',
          },
          {
            id: 'b',
            label:
              'Testing 1-on-1 instead of a group, asking about receipts too early, showing only 15 slides, and skipping NDAs.',
            explanation:
              'Incorrect. 1-on-1 interviews are best practice; moving to a group focus session would add conformity pressure and groupthink, and zero slides should be pitched mid-call.',
          },
          {
            id: 'c',
            label:
              'Leaving out formal price anchoring, skipping a screener stipend, using informal tone, and pausing two seconds.',
            explanation:
              'Incorrect. Brief pauses and natural rapport actually help candidates open up; the defects here are solo interviewing, leading closed questions, breaking silence, and pitching slides.',
          },
          {
            id: 'd',
            label:
              'Solo interviewing without partners, leading closed questions, filling pauses, and pitching slides mid-call.',
            explanation:
              'Correct. This captures all four canonical violations across Cagan Ch. 41 (trio learning), Olsen Ch. 9 (pp. 157–159, open questions and silence), and Blank Ch. 3 (p. 61, zero-pitch discovery).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 41, pp. 211–213' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 157–159' },
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 61' },
        ],
      },
      {
        id: 'q-2-4-8',
        category: 'anti-pattern',
        prompt:
          'Review this research ops email from a startup Head of Product. Which diagnosis best explains why this testing plan will undermine learning?',
        contextBox: {
          label: 'Internal Email — User Testing Plan',
          content:
            'To save engineering and design time, our Research Intern will run 5 usability sessions alone next week using our office MacBook (even though our users are Windows accountants). She’ll record all 5 hours on video and drop links in Slack so engineers can watch whenever they have spare time.',
        },
        options: [
          {
            id: 'a',
            label:
              'Testing with only 5 accountants per wave and skipping a 100-person statistical significance survey first.',
            explanation:
              'Incorrect. Olsen (Ch. 9, p. 145) explicitly recommends small rapid waves of 5 to 8 target users so teams iterate quickly rather than stalling on giant samples.',
          },
          {
            id: 'b',
            label:
              'Replacing live trio observation with unwatched Slack videos and testing Windows users on a MacBook.',
            explanation:
              'Correct. Olsen (Ch. 9, pp. 153–154) warns unfamiliar hardware distorts Ramen User Testing and notes busy teams almost never go back to watch raw recordings, reinforcing Cagan’s live trio observation rule (Ch. 41, pp. 211–213).',
          },
          {
            id: 'c',
            label:
              'Excluding five extra engineers from the conference room and relying on a junior intern to book slots.',
            explanation:
              'Incorrect. Olsen (Ch. 9, pp. 151, 154) welcomes junior coordinators for logistics and caps physical room attendance at three teammates, streaming live to another room for extras.',
          },
          {
            id: 'd',
            label:
              'Recording sessions over internal video links and testing five users before shipping Version 1 live.',
            explanation:
              'Incorrect. Running 5-user prototype tests before launch is ideal; the real defects are keeping the trio out of live sessions and putting Windows accountants on an unfamiliar MacBook.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 151–154' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 41, pp. 211–213' },
        ],
      },
    ],
  },
};
