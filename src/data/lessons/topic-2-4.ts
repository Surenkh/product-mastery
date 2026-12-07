import type { LessonContent } from '../../types/course';

export const TOPIC_2_4: LessonContent = {
  topicId: '2.4',
  tagline:
    'Recruit the right target customers continuously, run unbiased zero-pitch interviews using open questions and the moderator’s judo move, mine workarounds and Customer Misbehavior for hard evidence, and earn 6 paying Reference Customers.',
  readingTimeMinutes: 24,

  hook: {
    heading: 'Why Most "Customer Interviews" Secretly Manufacture False Positives—and How to Mine Hard Behavioral Truth',
    problem:
      'Talking to customers feels productive—yet leading questions, focus-group groupthink, pitching mid-call, rescuing struggling testers, and trusting polite "I love your idea!" praise routinely trick teams into building flops. Blank, Olsen, Mkrtchyan, and Cagan combine to give you an ironclad field-research protocol from warm recruiting all the way to 6 paying Reference Customers.',
    outcomes: [
      'Beat the Scheduling Trap with blind weekly recruiting, behavioral screeners, warm referrals, and Cagan’s 6-Reference-Customer Discovery Program.',
      'Run unbiased 1-on-1 discovery sessions as a Product Trio using Mkrtchyan’s structured B2B scripts, Blank’s zero-pitch Problem Presentation, and Olsen’s open-question and non-intervention rules.',
      'Distinguish polite praise from hard behavioral evidence—workarounds, Customer & Developer Misbehavior, Honest Wrap-Up checks, and Blank’s Two-Hand Verification Test.',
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
      lead: 'Bad recruiting poisons every insight downstream. Build a recurring pipeline of true target users—and for major B2B bets, co-discover in parallel with 6 to 8 desperate prospects who become your first paying Reference Customers.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Let’s be clear about what it means to be a reference customer: This is a real customer (not friends or family), who is running your product in production (not a trial or prototype), who has paid real money for the product... and, most important, who is willing to tell others how much they love your product.',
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
            'Always run 1-on-1 interviews—never 6–12 person focus groups where loud voices and social pressure warp honesty. Screen every candidate on behavior first (for example, trading stocks yourself rather than handing money to an advisor), and beat the Scheduling Trap where teams skip testing while scrambling to book calls.\n\nInstead of recruiting after mockups finish, auto-book 2–3 sessions every week in advance ("Blind Scheduling") with a 10% no-show cushion, aiming for pattern saturation or warm B2B intros:',
          bullets: [
            'Blind Scheduling: Reserve fixed weekly interview slots every week before wireframes exist.',
            'Pattern Saturation: Answers typically start repeating after ~7–10 B2B or ~40–50 consumer interviews.',
            'Warm Referrals (Blank Rule): Ask connectors for warm intros, call 10 leads/day to book 3 visits/day, and end every call with "Who else should I talk to?"',
          ],
          takeaway:
            'Break the Scheduling Trap with Blind Weekly Recruiting, screen sharply on behavior (not just demographics), and stay 1-on-1 so polite groupthink never hides truth.',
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
                body: 'Rule: Did the person place 2+ trades themselves in the past 60 days?\nWhy: Screens out people who hand money to an advisor—whose feedback would mislead a DIY tool.',
              },
              {
                heading: 'Proof of Manual Workarounds Today',
                body: 'Rule: Do they export statements or keep their own tracking spreadsheet?\nWhy: Confirms real frustration rather than casual curiosity.',
              },
              {
                heading: 'Every Wednesday Afternoon Auto-Booked',
                body: 'Rule: Reserve 4 slots every Wednesday 1–5 PM ahead of time (with 1 spare slot for no-shows) using a $100 thank-you card.',
              },
              {
                heading: 'Warm B2B Version When Reached via Network',
                body: 'Ask: "Not selling anything—just 20 minutes to learn how you handle monthly portfolio checks, and I’ll share what peers see."',
              },
            ],
            whatThisPrevents:
              'Stops the team from skipping user checks right before coding just because nobody was booked on the calendar.',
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
          type: 'concept',
          label: 'B2B Product-Market Fit proof',
          heading: 'Cagan’s Customer Discovery Program: Developing 6 Reference Customers in Parallel',
          body:
            'For major business bets (new product, new industry, or major redesign), Marty Cagan relies on one clear reality test: build the product alongside 6 real Reference Customers inside ONE Single Target Market before turning on sales and marketing.\n\nA true Reference Customer passes four non-negotiable checks—and trying to recruit 6–8 desperate partners doubles as instant demand proof:',
          bullets: [
            'Real Buyer: Genuine external organization (never friends or investors), screened away from pure gadget hobbyists.',
            'Running in Production: Actively relying on the live product daily—not a trial or test sandbox.',
            'Paid Real Money & Public Praise: Paid a fair price without special discounts and gladly recommends you publicly.',
            'One General Product: Zero upfront custom-build contracts—build ONE shared product that works across all six buyers.',
          ],
          takeaway:
            'Six paid, production Reference Customers inside one Single Target Market—built on ONE general product—is B2B Product-Market Fit in concrete reality.',
          citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 195–204' }],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Signing Six Pilot Clinics Without Becoming a Custom Agency',
            context:
              'A clinic billing startup partners with 8 dental practices to build its v1 product cleanly before hiring sales reps.',
            sections: [
              {
                heading: 'One Single Industry Cohort (8 Partners → Goal: 6 Live)',
                body: 'Invite 8 independent dental clinics (same office size, zero unrelated industries or gadget-loving hobbyists) aiming for 6 live paying references.',
              },
              {
                heading: 'No Upfront Custom-Build Money',
                body: 'Clinics give 1 weekly session and honest prototype feedback without paying custom-development fees—so we keep ownership of one reusable product.',
              },
              {
                heading: 'Shared Product Over Special One-Off Requests',
                body: 'When Clinic #3 asks for a weird local-printer report nobody else needs, log it politely and build only workflows useful across all 6.',
              },
              {
                heading: '3-Week Demand Check',
                body: 'If we cannot sign 5 busy clinic owners willing to spend 30 minutes a week with us in 3 weeks, stop coding and re-check whether the pain is urgent enough.',
              },
            ],
            whatThisPrevents:
              'Keeps young B2B teams from selling their roadmap to one loud buyer’s custom wishlist or launching with zero real references.',
            takeaway:
              'Build ONE general product alongside 6–8 hungry buyers in one vertical—then scale sales once 6 are live and paying.',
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
                'When a team starts recruiting 6–8 early discovery partners, many prospects respond "Come back once you have references."',
              mechanism:
                'Cagan explains those are ordinary mainstream prospects—not desperate early partners. If a team cannot find even 4–5 hungry prospects across an entire vertical willing to invest time, the pain is not acute enough.',
              outcome:
                'Struggling to recruit 6 partners saves the company from wasting a year engineering a product nobody urgently needs.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, p. 201' }],
            },
            {
              title: 'Steve Blank’s Chevron Petroleum Geology Immersion',
              organization: 'Chevron La Habra Field Research (Steve Blank)',
              context:
                'Selling graphics supercomputers into an unfamiliar domain (petroleum geology), Blank refused to rely on shallow marketing summaries.',
              mechanism:
                'He attended geology trade shows, interviewed dozens of specialists, and studied days in the Houston petroleum library until delivering a zero-pitch 2-hour technical session at Chevron La Habra.',
              outcome:
                'The Chevron lab head mistook Blank for a practicing petroleum engineer and offered him a job—setting the true bar for deep customer immersion.',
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
                'One loud voice dominates the group, or every design partner demands contradictory custom workflows.',
              fixIt:
                'Keep sessions strictly 1-on-1, screen out pure technologists, enforce Single Target Market focus across 6–8 desperate prospects, and protect general-product integrity.',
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
          'A B2B startup recruits 6 "Customer Discovery Program" partners—2 hospitals, 2 retail chains, and 2 banks—and accepts $75K upfront from one bank in exchange for building custom legacy-mainframe reports. Which two Cagan Ch. 39 rules did they break?',
        options: [
          {
            id: 'a',
            label:
              'They invited only 6 companies instead of 50+ businesses and skipped giving paid cash incentives to participants.',
          },
          {
            id: 'b',
            label:
              'They split across 3 dissimilar industries and accepted $75K upfront for one-off custom work instead of building one shared product.',
          },
          {
            id: 'c',
            label:
              'They kept friends and supportive investors out of the cohort even though friendly allies give faster feedback early.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan (Ch. 39, pp. 196, 198–201) strictly requires ONE Single Target Market so references sell peers in the same industry, and forbids upfront custom-dev cash so the team builds ONE general product.',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196, 198–201' }],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02 — Unbiased Interview Craft & Moderator Judo
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Interview Craft',
      title: 'Running Unbiased Discovery Interviews: Scripts, Open Questions & Problem Presentations',
      lead: 'A single leading question or awkward-silence rescue can contaminate an entire hour of field research. Master trio shared learning, zero-pitch problem exploration, and the disciplined phrasing that unlocks unvarnished truth.',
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
          label: 'Trio learning & B2B scripts',
          heading: 'Trio Shared Learning, Four Interview Modes & Structured B2B Discovery Scripts',
          body:
            'Both Cagan and Mkrtchyan forbid outsourcing discovery to a solo researcher mailing slide decks. Bring the Product Trio live (up to 3 teammates so users feel comfortable), watch firsthand inside their real workspace, and debrief straight afterward into a shared comparison table.\n\nMkrtchyan structures business interviews across four modes—Idea Stage, Competitor-Solution (using a rival tool today), Existing Users, and Active Buyers—moving through a calm zero-pitch flow before ever sharing your concept:',
          bullets: [
            'Warm Zero-Pitch Intro (Min 0–5): Promise zero sales pitch so buyers give blunt truth.',
            'Bracketed Stats (Min 5–12): Offer simple multiple-choice ranges ("under 100 orders/week vs. 500+") so private numbers feel easy.',
            'Problem & Workaround Cost (Min 12–32): Dig into current hacks, hours lost per month, 1–5 severity, and boss priority.',
            'Competitors & Snowball Ask (Min 32–45): Probe switching barriers, share 2 sentences on your idea at the end, and ask who else battles this.',
          ],
          takeaway:
            'Bring Designer + rotating Engineer live into 1-on-1 interviews, use bracketed ranges for sensitive business stats, and probe current workaround effort and 1–5 pain severity before ever mentioning your idea.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 41, pp. 211–213' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 28–39' },
          ],
          practicalExample: {
            artifactKind: 'interview-script',
            title: '45-Minute Zero-Pitch Interview Guide (Team Cloud Hosting)',
            context:
              'Adapted from Rafayel Mkrtchyan’s interview scripts so the Product Manager, Designer, and rotating Engineer uncover honest pain in 45 minutes.',
            sections: [
              {
                heading: 'Minutes 0–5 · Honest Learner Opening',
                body: 'Skip: Opening with a 10-slide product pitch deck.\nAsk: "We are researching how small engineering teams keep cloud hosting bills predictable. I won’t pitch anything today—blunt feedback helps most."',
              },
              {
                heading: 'Minutes 5–12 · Bracketed Quick Numbers',
                body: 'Ask: "Roughly where does your monthly server spend sit: under $10K, $10K–$50K, $50K–$250K, or over $250K?"\nListen for: Using wide brackets keeps people relaxed instead of defensive about private numbers.',
              },
              {
                heading: 'Minutes 12–32 · Today’s Hacks & Weekly Hours Lost',
                body: 'Ask: "Walk me through the last time a hosting bill surprised you. How do you handle it today, how many hours a month does that workaround eat, and how painful is it from 1 to 5?"\nListen for: Ugly scripts, wasted Friday hours, or repeated complaints from leadership.',
              },
              {
                heading: 'Minutes 32–40 · Existing Tools & Why They Haven’t Switched',
                body: 'Ask: "Which tools or consultants have you already tried—and what frustrated you or keeps you stuck with them?"\nListen for: Real switching hurdles rather than vague feature wishes.',
              },
              {
                heading: 'Minutes 40–45 · Short Concept Check & Referral Ask',
                body: 'Say: Share two plain sentences describing your direction only now, watch genuine energy (not polite nods).\nAsk: "Who is the smartest peer you know battling this same headache who might spare 20 minutes?"',
              },
            ],
            whatThisPrevents:
              'Stops discovery calls from turning into disguised sales demos while surfacing real hours lost and switching blockers.',
            takeaway:
              'Keep your own idea locked away until Minute 40 so the first 40 minutes give you clean, uncontaminated buyer truth.',
            citations: [
              { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–39' },
              { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 41, pp. 211–213' },
            ],
          },
        },
        {
          type: 'concept',
          label: 'Zero-bias moderation discipline',
          heading: 'Zero-Pitch Problem Presentations, Open vs. Closed Questions & The Moderator’s Judo Move',
          body:
            'Steve Blank’s 3-Column Problem Presentation walks buyers through Assumed Problems, Today’s Solutions, and Big Idea—pausing after every column so customers re-rank pains and picture magic-wand wishes. To uncover real budgets later without polite dodges, ask if they would roll it out for free first, then shock high ("Would you pay $1 million?") so they blurt out their actual ceiling.\n\nMeanwhile, Dan Olsen’s Ramen User Testing uses the customer’s own real device and enforces strict moderation rules so teams never accidentally coach users into fake praise:',
          bullets: [
            'Invite Honesty & Think Aloud: Ask testers to narrate thoughts and criticize openly before touching a screen.',
            'Open Over Closed: Ask "What/How/Walk me through" instead of "Do/Is/Would you?"—and sit quietly through awkward pauses.',
            'Moderator’s Judo Move: Answer "Should I click here?" with "What would you expect to happen if you did?"—zero rescuing!',
            'Honest Wrap-Up Test: Notice whether smiling testers actually check "Notify me at launch" on their gift-card receipt.',
          ],
          takeaway:
            'Silence is a tool, not an error—stay open-ended, never rescue struggling users, deflect questions with questions, and verify polite praise with commitment signals.',
          citations: [
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61–62, 68–69' },
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 153–161' },
          ],
          practicalExample: {
            artifactKind: 'interview-script',
            title: 'Fixing Six Common Interview Traps Word for Word',
            context:
              'Before running Wave 1 mockup tests, a product trio rewrites six biased habits into crisp, neutral moderation prompts.',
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
                body: 'Skip: "Oh, just click the blue Export button in the top right."\nAsk: "What would you expect to happen there? Do whatever you’d try alone."',
              },
              {
                heading: '5. Selling When Skeptical',
                body: 'Skip: "Wait—let me show you why this feature saves hours!"\nAsk: "Got it—what is the single biggest headache in your week right now?"',
              },
              {
                heading: '6. Hypothetical Price Question',
                body: 'Skip: "Would you pay $49 a month for this app?"\nAsk: "What does this problem cost you today? Picture rolling this out free—what gets in the way?"',
              },
            ],
            whatThisPrevents:
              'Stops teammates from accidentally coaching interviewees into artificial 8/10 scores.',
            takeaway:
              'Catch every "Do/Is/Would" or rescue impulse in real time—rewrite on the spot with "What/How/Walk me through."',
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
              title: 'CloudSword & PlayEngine Competitor-Solution Field Scripts',
              organization: 'Rafayel Mkrtchyan Discovery Sprints',
              context:
                'Before writing code for PlayEngine, Mkrtchyan and his co-founder needed unvarnished pain insight from European and African sports-betting operators.',
              mechanism:
                'Using structured Competitor-Solution interviews with bracketed Gross Gaming Revenue and active-player ranges, they probed exact incumbent failures and switching barriers.',
              outcome:
                'Operators shared candid commercial numbers and switching blockers that open idea pitches would never have surfaced.',
              citations: [{ bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 32–39' }],
            },
            {
              title: 'RoboVac’s Surprising Earlyvangelists & E.piphany’s "$0 → $1M" Anchor',
              organization: 'RoboVac & E.piphany (Steve Blank)',
              context:
                'RoboVac assumed neat homeowners who vacuumed frequently would buy first; E.piphany needed honest enterprise software budget ceilings.',
              mechanism:
                'Zero-pitch problem calls revealed RoboVac’s hottest early buyers were single tech-oriented men seeking "leave-and-forget" novelty who treated the robot like a pet. At E.piphany, visualizing free enterprise rollout followed by a $1M anchor caused prospects to blurt out real $250K budgets.',
              outcome:
                'Listening without pitching overturned false persona stereotypes and anchored enterprise pricing to real buyer budgets.',
              citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 62, 69' }],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Pitching During Problem Calls, Filling Silences, or Trusting Polite Praise',
              symptom:
                'The moderator sells the product when a prospect shrugs, fills 3-second silences with multiple-choice guesses, points to confusing buttons, and writes "Validated!" after hearing "Great job!"',
              spotIt:
                'The Product Manager speaks >40% of the call, or testers praise everything yet refuse launch notifications and follow-up calls.',
              fixIt:
                'Hold 80/20 listening, sit comfortably through silences, deflect with the judo move, and test behavioral commitment at wrap-up.',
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
          'During a live 1-on-1 prototype test, a customer stares at a confusing pricing toggle for six seconds and asks you, "Should I click Annual Sync here to turn it on?" What is Dan Olsen’s prescribed moderator response?',
        options: [
          {
            id: 'a',
            label:
              'Answer "Yes, tap Annual Sync" right away so the user completes the remaining tasks before the scheduled call ends.',
          },
          {
            id: 'b',
            label:
              'Pause briefly to explain why engineering chose "Annual Sync" so they give clear feedback on the rest of the screen.',
          },
          {
            id: 'c',
            label:
              'Bounce the question back neutrally—"What would you expect to happen if you clicked there?"—and log the hesitation quietly.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Rescuing a confused tester masks real usability defects. Olsen’s moderator judo move (Ch. 9, pp. 157–160) uncovers the user’s true mental model without contaminating behavior.',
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
      lead: 'Words are cheap; real behavior rarely lies. Look for cobbled workarounds and off-label Customer Misbehavior—then refuse to exit discovery until your top product features match top verified customer pains hand-for-hand.',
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
          label: 'Unprompted behavioral gold',
          heading: 'Workarounds, Concierge Immersion & The Power of Customer / Developer Misbehavior',
          body:
            'Beyond planned interviews and tech ideas, Marty Cagan highlights a powerful hidden source of demand: Customer Misbehavior—watching users bend your product in ways you never built or intended!\n\nInstead of blocking "misuse" to silence support tickets, dig in—just as opening Public APIs invites creative Developer Misbehavior. Pair that with Blank’s cobbled Level 4 workarounds and Cagan’s Concierge Test (doing the customer’s job by hand alongside Design and Engineering so the trio feels every annoyance firsthand):',
          bullets: [
            'Off-Label Customer Hacks: Recurring misuse of notes or tags reveals urgent jobs buyers are already hacking around.',
            'Developer Misbehavior: Open APIs let outside builders discover uses your own team never imagined.',
            'Concierge Immersion: Sit and perform the manual workflow yourself so hidden friction jumps off the screen.',
          ],
          takeaway:
            'When customers hack your product for an unintended job—or tape together ugly spreadsheets—never dismiss it as "out of scope"; you just struck unprompted behavioral gold.',
          citations: [
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 42–43, pp. 215–219' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 35, 47' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Spotting High-Value "Misbehavior" Inside Support & Usage Logs',
            context:
              'A project-tracking app reviews weird off-label habits in support tickets before locking down free-text fields.',
            columns: ['Observed User Hack', 'Active Accounts Doing It', 'Weekly Pain & Next Move'],
            rows: [
              {
                label: 'Agencies paste invoice amounts & billing hours into task comments',
                badge: 'High Signal',
                cells: ['26%', '6 hrs/wk manual copy-paste into accounting — Run Concierge billing discovery now.'],
                tone: 'green',
              },
              {
                label: 'Ops teams type "EXP-2026-11" inside tags to track contract renewals',
                badge: 'High Signal',
                cells: ['18%', 'Missed renewals cost $10K+ penalties — Interview 8 heavy taggers before editing tags.'],
                tone: 'green',
              },
              {
                label: 'One designer draws birthday emojis inside folder names',
                cells: ['1%', 'Harmless personal quirk — Leave alone; not a repeatable market signal.'],
                tone: 'neutral',
              },
            ],
            whatThisPrevents:
              'Stops Support and Engineering from locking down fields that are actually flagging multi-million-dollar product expansions.',
            takeaway:
              'Treat recurring off-label customer hacks as free discovery radar—interview heavy "misbehavers" before locking anything down.',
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
            'Raw interview memories fade fast unless your trio debriefs immediately into a shared comparison table and separates every piece of feedback into Olsen’s Three Buckets: Functionality (wrong benefit?), UX (right benefit, usability got in the way?), or Messaging (right tool, wrong words?).\n\nBefore writing production code or moving to selling, pass Steve Blank’s Two-Hand Discovery Verification Gate—and remember FastOffice’s lesson that brilliant core technology wrapped in the wrong product simply needs repackaging:',
          bullets: [
            'Trio Debrief + Comparison Table: Align right after each call so notes never drift.',
            'Three-Bucket Sort: Separate missing Functionality from confusing UX and unclear Messaging.',
            'Blank’s Two-Hand Gate: Left hand = Top 3 verified pains; Right hand = Top 3 planned v1 features. No 3-for-3 match? Loop back!',
          ],
          takeaway:
            'Before writing production code or selling at scale, separate Functionality, UX, and Messaging feedback—and pass Blank’s Two-Hand Test matching Top 3 Pains directly to Top 3 Capabilities.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, p. 161' },
            { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 32' },
            { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 66–75' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Exit Review: Do Our Top 3 Features Match Their Top 3 Pains?',
            context:
              'After nine interviews with engineering managers, a small cost-saving tool checks if its Version 1 plan passes Steve Blank’s Two-Hand Test.',
            sections: [
              {
                heading: 'Left Hand — Top 3 Verified Customer Pains',
                body: '1. Forgotten test servers left running overnight waste 35% of monthly spend.\n2. Engineers fear shutting down something live by accident.\n3. Managers only see surprise bills weeks later.',
              },
              {
                heading: 'Right Hand — Top 3 Planned v1 Features (Exact 3-for-3 Match)',
                body: '1. Auto-detect idle test servers.\n2. Safe dry-run check + Slack owner confirmation before pause.\n3. Weekly Monday Slack cost summary.\nDecision: Cut the planned "Multi-Cloud AI Predictor" since zero interviewees asked for it.',
              },
              {
                heading: 'Olsen Three-Bucket Cleanup',
                body: 'Functionality: Validated · UX: Simplified 2-step permission link · Messaging: Renamed "Cloud Garbage Collector" to "Safe Idle-Server Saver" after engineers winced.',
              },
              {
                heading: 'Gate Verdict: Clear to Test Real Paid Sales',
                body: 'All three hands match 1-to-1 and unvalidated pet features are cut—ready to move from Discovery into Customer Validation.',
              },
            ],
            whatThisPrevents:
              'Cuts unvalidated founder pet features before a sprint is wasted and catches scary wording early.',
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
              title: 'eBay’s "Everything Else" Category & Facebook’s Public API',
              organization: 'eBay Motors & Facebook Platform (Marty Cagan)',
              context:
                'Early eBay targeted collectibles and electronics, keeping an open "Everything Else" catch-all category.',
              mechanism:
                'Users unexpectedly began listing fine art, concert tickets, and used cars. Rather than shutting down auto listings over support complexity, eBay studied the misbehavior and built specialized automotive workflows once demand proved itself. Facebook similarly opened its social graph via Public APIs to harness Developer Misbehavior.',
              outcome:
                'eBay became one of the largest used-car marketplaces in the world—powered entirely by nurturing unprompted Customer Misbehavior.',
              citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 218–219' }],
            },
            {
              title: 'FastOffice’s Technology Repackaging Recovery',
              organization: 'FastOffice (Steve Blank)',
              context:
                'Discovery reactions showed polite curiosity rather than urgent orders for FastOffice’s $1,395 monolithic SOHO box.',
              mechanism:
                'Recognizing a Technology Packaging failure rather than broken core engineering, the surviving team unbundled their voice-over-data chip.',
              outcome:
                'Repackaging the exact same core technology for telecom equipment carriers rescued the venture.',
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
          'Analytics reveal that 24% of your B2B customers are misusing your free-text "Project Notes" field to log vendor insurance expiration dates, causing Support to ask Engineering to lock down the field. What does Marty Cagan (Ch. 43) recommend?',
        options: [
          {
            id: 'a',
            label:
              'Lock down the Notes field immediately so customers follow standard workflows cleanly and support ticket volume drops.',
          },
          {
            id: 'b',
            label:
              'Study this recurring Customer Misbehavior—interview those accounts to uncover the urgent job behind renewal-date hacks.',
          },
          {
            id: 'c',
            label:
              'Charge those 24% an add-on support fee right away to discourage misusing project note fields for contract dates.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Cagan’s Chapter 43 ("The Power of Customer Misbehavior," pp. 217–219) uses eBay Motors to show that recurring unintended usage is unprompted behavioral proof of high-value expansion demand.',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' }],
      },
    },
  ],

  authorComparison: {
    intro:
      'All four canonical authors reject biased interviews and polite false positives, each contributing one indispensable link in the discovery research chain.',
    perspectives: [
      {
        bookShortTitle: 'Four Steps',
        author: 'Steve Blank',
        location: 'Ch. 3 Phases 2–4, pp. 58–76',
        coreStance:
          'Warm-referral outreach (50 calls → 5–10 visits), zero-pitch 3-Column Problem Presentation, IPO magic-wand & "$0 → $1M" pricing probes, and the Two-Hand Verification Gate.',
        bestAppliedWhen:
          'Validating B2B/new-market pain, mapping real budget ceilings, and gating exit from Discovery into selling.',
        blindSpotOrLimit:
          'Less granular on UX prototype moderation mechanics (think-aloud, judo deflection, behavioral screeners).',
      },
      {
        bookShortTitle: 'Empower Part E',
        author: 'Rafayel Mkrtchyan',
        location: 'pp. 28–39',
        coreStance:
          'Continuous ≥2 interviews/week across 4 modes (7–10 B2B / 40–50 B2C saturation), battle-tested bracketed B2B scripts (CloudSword & PlayEngine), and Persona Comparison tables.',
        bestAppliedWhen:
          'Running repeatable weekly discovery sprints with ready-to-use B2B interview scripts and structured synthesis.',
        blindSpotOrLimit:
          'Does not detail Reference Customer commercialization governance or Customer Misbehavior strategies.',
      },
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 9, pp. 143–161',
        coreStance:
          '1-on-1 Ramen User Testing in waves of 5–8 (+10% buffer), Blind Scheduling, behavioral screeners, Open vs. Closed discipline, Moderator Judo Move, Zero Rescuing, Honest Wrap-Up checks, and Functionality/UX/Messaging triage.',
        bestAppliedWhen:
          'Moderating live customer and prototype sessions without confirmation bias or product blindness.',
        blindSpotOrLimit:
          'Focuses primarily on usability/MVP feedback waves rather than B2B reference-customer deal structure.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 39, 41, 43, pp. 195–219',
        coreStance:
          'Trio shared learning (2–3 hrs/week), 6 paid production Reference Customers in ONE Single Target Market, Concierge immersion, and mining Customer & Developer Misbehavior.',
        bestAppliedWhen:
          'Securing commercial B2B proof before launch and uncovering organic high-demand expansion categories.',
        blindSpotOrLimit:
          'Assumes trios already practice line-by-line unbiased open-question phrasing (covered in detail by Olsen & Mkrtchyan).',
      },
    ],
    decisionRule:
      'Blind-schedule 1-on-1 trio sessions every week with sharp behavioral screeners (Olsen + Cagan), run structured zero-pitch interviews using bracketed stats, open questions, silence, and the judo move (Mkrtchyan + Blank + Olsen), mine workarounds and Customer Misbehavior for behavioral truth (Blank + Cagan), and exit Discovery only after passing Blank’s Two-Hand Test—and for major B2B bets, earning 6 paid Reference Customers in one Single Target Market (Cagan).',
  },

  actionChecklist: {
    intro: 'Upgrade your discovery research cadence this week using these five verifiable habits.',
    items: [
      {
        id: 'pb-2-4-1',
        phase: 'Blind Schedule',
        action:
          'Kill the Scheduling Trap right now: auto-book 2–3 qualified 1-on-1 target-user slots every week (with 10% no-show buffer) attended live by Product Manager, Designer, and a rotating Engineer.',
        verification: 'Recurring calendar blocks and behavioral screener are active before your next wireframe begins.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 150–151' },
      },
      {
        id: 'pb-2-4-2',
        phase: 'Script Audit',
        action:
          'Rewrite every closed ("Do/Is/Would") and leading question in your guide into open ("What/How/Walk me through") prompts, add bracket ranges for sensitive business stats, and include workaround cost + 1–5 severity probes.',
        verification: 'Zero leading phrases remain; your concept pitch stays strictly in the final 5 minutes.',
        citation: { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 32–39' },
      },
      {
        id: 'pb-2-4-3',
        phase: 'Honesty Check',
        action:
          'Add launch-notification and future-research opt-in boxes to consumer tests—and Blank’s "rollout if free → high anchor" pricing probe to B2B calls—so polite praise never fools your squad.',
        verification: 'Commitment opt-in rate is tracked alongside qualitative notes after every wave.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 160–161' },
      },
      {
        id: 'pb-2-4-4',
        phase: 'Misbehavior Radar',
        action:
          'Meet with Support and inspect free-text/tag analytics monthly to spot off-label customer hacks; interview 5 heavy "misbehavers" before locking anything down.',
        verification: 'Top 2–3 recurring off-label usage patterns logged into your discovery backlog.',
        citation: { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' },
      },
      {
        id: 'pb-2-4-5',
        phase: 'Exit Gate',
        action:
          'Run Blank’s Left-Hand/Right-Hand check (Top 3 verified pains vs. Top 3 capabilities) before entering delivery—and for major B2B launches, gate full sales scale-up behind 6 paid production Reference Customers in one vertical.',
        verification: '3-for-3 pain-to-capability alignment confirmed and unmatched pet features cut.',
        citation: { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 73' },
      },
    ],
  },

  nextTopicId: '3.1',

  masteryCheck: {
    passingPercentage: 75,
    questions: [
      {
        id: 'q-2-4-1',
        category: 'conceptual',
        prompt:
          'Why does Dan Olsen recommend 1-on-1 user testing with Blind Scheduling rather than 8–10 person focus groups recruited only after wireframes are ready?',
        options: [
          {
            id: 'a',
            label:
              'Because large focus groups cost less per participant than 1-on-1 interviews, causing users to share careless opinions.',
            explanation:
              'Why this fails: The defect in focus groups is social bias—dominant voices, fear of judgment, and groupthink—not cost.',
          },
          {
            id: 'b',
            label:
              '1-on-1 calls avoid groupthink while Blind Scheduling keeps weekly user slots ready before mockups are done.',
            explanation: 'Why this works: Directly captures Olsen Ch. 9 (pp. 144, 150–151).',
          },
          {
            id: 'c',
            label:
              'Because Blind Scheduling invites random walk-in visitors without filtering them through a behavioral target screener first.',
            explanation:
              'Why this fails: "Blind" means you do not yet know the exact prototype you will test—Olsen insists you STILL apply a strict target-market screener.',
          },
          {
            id: 'd',
            label:
              'Because booking weekly 1-on-1 calls lets designers and engineers stay focused on coding instead of watching live.',
            explanation:
              'Why this fails: Olsen, Cagan, and Mkrtchyan all emphasize live shared trio observation (up to 3 teammates).',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 148–151, 154' }],
      },
      {
        id: 'q-2-4-2',
        category: 'conceptual',
        prompt:
          'Which four strict criteria define a true Reference Customer in Marty Cagan’s Customer Discovery Program, and what is Cagan’s benchmark count for declaring B2B Product-Market Fit in a target vertical?',
        options: [
          {
            id: 'a',
            label:
              'Two enterprise buyers who signed non-binding Letters of Intent while testing an early sandbox version for free.',
            explanation:
              'Why this fails: Free betas and LOIs fail both the "production" and "paid real money" tests, and 2 looks like a one-off custom special.',
          },
          {
            id: 'b',
            label:
              'A real non-friend customer running live in production, paying money, and praising you publicly—6 in one target market.',
            explanation: 'Why this works: Verbatim from Cagan, Inspired Ch. 39 (pp. 196, 198, 204).',
          },
          {
            id: 'c',
            label:
              'At least 40% of internal staff members reporting they would miss the tool if shut down next quarter.',
            explanation:
              'Why this fails: Internal employees are not paying customers; the 40% benchmark is Sean Ellis’s external consumer Product-Market Fit survey.',
          },
          {
            id: 'd',
            label:
              'Fifty cold target buyers who finished a 20-minute Problem Presentation call and liked your conceptual mockup.',
            explanation: 'Why this fails: Interviews gather discovery evidence—they are not paid production Reference Customers.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204' }],
      },
      {
        id: 'q-2-4-3',
        category: 'conceptual',
        prompt:
          'How do Rafayel Mkrtchyan’s bare-minimum interview saturation counts differ between B2B and consumer (B2C) discovery—and why does he include Competitor-Solution Interviews alongside Idea-Stage Interviews?',
        options: [
          {
            id: 'a',
            label:
              'B2B needs 40–50 calls while B2C needs only 2–3 calls since individual consumers state their pains clearly.',
            explanation: 'Why this fails: Reverses both the saturation counts and the underlying reasoning.',
          },
          {
            id: 'b',
            label:
              'Roughly 7–10 B2B vs. 40–50 B2C calls hit saturation; Competitor interviews reveal frustrations users struggle to describe abstractly.',
            explanation: 'Why this works: Directly matches Empower Part E (pp. 29–31).',
          },
          {
            id: 'c',
            label:
              'Both B2B and B2C research tracks require finishing 100 phone calls before showing a prototype to customers.',
            explanation:
              'Why this fails: Mkrtchyan sets 7–10 B2B and 40–50 B2C for pattern repetition, and Olsen tests prototypes in waves of 5–8.',
          },
          {
            id: 'd',
            label:
              'Competitor-Solution interviews exist mainly to benchmark rivals’ internal database schemas and visual button styles.',
            explanation:
              'Why this fails: They exist purely to expose underserved customer pains and switching barriers (as in PlayEngine’s operator interviews).',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–31, 36–39' }],
      },
      {
        id: 'q-2-4-4',
        category: 'scenario',
        prompt:
          'You are testing an early SaaS prototype with 7 prospects. Every participant smiles politely, gives you 8/10 verbal ratings, and says "Really neat product!"—yet when you hand them the payment receipt form at wrap-up, 6 of 7 leave "Notify me at launch" and "Join future research" completely unchecked. What does Dan Olsen conclude, and what should you do?',
        options: [
          {
            id: 'a',
            label:
              'Treat 8/10 verbal ratings as clear Value confirmation and move your team straight into production sprint delivery.',
            explanation:
              'Why this fails: Olsen (Ch. 9, p. 160) explicitly warns that compensation politeness inflates verbal ratings when testers do not want to hurt your feelings.',
          },
          {
            id: 'b',
            label:
              'Spot polite bias via 6-of-7 opt-out behavior and audit your value proposition, screener, and moderator neutrality first.',
            explanation: 'Why this works: Directly applies Olsen’s Honest Wrap-Up check (Ch. 9, pp. 156, 160–161).',
          },
          {
            id: 'c',
            label:
              'Drop the optional opt-in checkboxes from future gift-card forms so wrap-up looks less pushy to participants.',
            explanation: 'Why this fails: Removing the honesty check blinds your squad to polite false positives.',
          },
          {
            id: 'd',
            label:
              'Triple tester pay from $100 to $300 gift cards next week so participants feel happier checking Yes.',
            explanation: 'Why this fails: Higher compensation actually increases positive politeness bias rather than measuring authentic demand.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 155–156, 160–161' }],
      },
      {
        id: 'q-2-4-5',
        category: 'scenario',
        prompt:
          'During a B2B Customer Discovery interview, an operations VP seems genuinely excited by your workflow concept, and you want to discover real willingness to pay without getting a polite dodge. How does Steve Blank’s E.piphany pricing technique uncover their true budget?',
        options: [
          {
            id: 'a',
            label:
              'Lead in minute two with "Would your company sign a $50,000 annual contract?" before walking through rollout details.',
            explanation:
              'Why this fails: Leading with a closed price question before verifying pain or deployment commitment yields meaningless guesses.',
          },
          {
            id: 'b',
            label:
              'Walk them through deploying it free first, then shock high ("$1 million?") so they blurt out their real ceiling.',
            explanation: 'Why this works: Verbatim from Blank’s E.piphany method in Four Steps Ch. 3 (pp. 52, 69).',
          },
          {
            id: 'c',
            label:
              'Avoid discussing money during Customer Discovery altogether until Finance models cost-plus tiers after Version 1 launches.',
            explanation:
              'Why this fails: Blank explicitly probes economic-buyer budget ceilings in Phase 3C of Discovery so Phase 4 verifies a profitable business model.',
          },
          {
            id: 'd',
            label:
              'Send them a 20-page procurement RFP form right after the call before sharing your conceptual workflow idea.',
            explanation: 'Why this fails: Premature procurement paperwork kills candid discovery learning.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 52, 69' }],
      },
      {
        id: 'q-2-4-6',
        category: 'scenario',
        prompt:
          'After 12 customer interviews, your team holds Blank’s Phase 4 Verification review. Left hand shouts Top 3 Customer Problems: (1) Slow client approvals, (2) Missing audit logs, (3) Manual invoice reconciliation. Right hand shouts Top 3 Planned v1 Features: (1) AI Slack status bot, (2) Customizable team avatars, (3) Automated client-approval tracker. What must your team do next?',
        options: [
          {
            id: 'a',
            label:
              'Advance into Customer Validation now because matching one major pain proves at least partial Version 1 product fit.',
            explanation: 'Why this fails: Two of your top three engineering bets solve non-problems—violating Blank’s Two-Hand exit gate.',
          },
          {
            id: 'b',
            label:
              'Hold Discovery open, cut the unmatched AI bot and avatars, and align Version 1 strictly to verified pains.',
            explanation: 'Why this works: Directly applies Blank’s Left-Hand / Right-Hand exit test in Four Steps Ch. 3 (p. 73).',
          },
          {
            id: 'c',
            label:
              'Schedule 12 follow-up sales calls to persuade interviewees why custom avatars actually boost team productivity.',
            explanation: 'Why this fails: Violates Blank’s golden rule: never try to convince customers they have a problem they do not feel.',
          },
          {
            id: 'd',
            label:
              'Keep all three planned features and append audit logs plus invoice matching so Version 1 ships five core items.',
            explanation: 'Why this fails: Bloats v1 with two proven non-value features instead of enforcing Blank’s Minimum Feature Set.',
          },
        ],
        correctOptionId: 'b',
        citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61, 71–73' }],
      },
      {
        id: 'q-2-4-7',
        category: 'anti-pattern',
        prompt:
          'Audit this snippet from a Product Manager’s solo Zoom discovery interview. Which four specific biases from Olsen and Blank are corrupting the data?',
        contextBox: {
          label: 'Transcript — Minute 14',
          content:
            'Product Manager (solo on call—Designer & Dev didn’t join): "So you hate manually tagging expense receipts, right? ... [2 seconds of silence] ... Like, would an AI auto-tagger save you tons of time? Actually, let me share my screen and pitch our 15-slide roadmap so you see why you really need this!"',
        },
        options: [
          {
            id: 'a',
            label:
              'Scheduling on video instead of meeting inside a cafe and forgetting to send $500 compensation afterward.',
            explanation:
              'Why this fails: Remote calls are acceptable when in-person is impractical, and $500 is unnecessary; the flaws are moderation and team-learning violations.',
          },
          {
            id: 'b',
            label:
              'Solo interviewing without partners, asking leading closed questions, filling pauses with answers, and pitching slides mid-call.',
            explanation:
              'Why this works: Catches all four canonical anti-patterns across Cagan Ch. 41, Olsen Ch. 9 (pp. 157–159), and Blank Ch. 3 (p. 61).',
          },
          {
            id: 'c',
            label:
              'Running a single 1-on-1 video session instead of hosting a lively 10-person focus group discussion.',
            explanation: 'Why this fails: 1-on-1 is actually best practice—focus groups would introduce groupthink.',
          },
          {
            id: 'd',
            label:
              'Mentioning receipt workarounds upfront instead of recording full buyer demographics before touching software workflows.',
            explanation: 'Why this fails: Probing manual workarounds is essential—the error is leading and pitching.',
          },
        ],
        correctOptionId: 'b',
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
          'Review this research ops email from a startup Head of Product. Which two discovery anti-patterns from Dan Olsen (Ch. 9) and Marty Cagan (Ch. 41) will undermine the team’s learning?',
        contextBox: {
          label: 'Internal Email — User Testing Plan',
          content:
            'To save engineering and design time, our Research Intern will run 5 usability sessions alone next week using our office MacBook (even though our users are Windows accountants). She’ll record all 5 hours on video and drop links in Slack so engineers can watch whenever they have spare time.',
        },
        options: [
          {
            id: 'a',
            label:
              'Running only 5 user sessions per testing round is statistically weak compared to running 100+ moderated calls.',
            explanation: 'Why this fails: Olsen (Ch. 9, p. 145) recommends waves of 5–8 users.',
          },
          {
            id: 'b',
            label:
              'Replacing live trio observation with unwatched Slack videos and forcing Windows users onto an unfamiliar office MacBook.',
            explanation: 'Why this works: Directly cites Olsen Ch. 9 (pp. 153–154) and Cagan Ch. 41 (pp. 211–213).',
          },
          {
            id: 'c',
            label:
              'Failing to pack 6+ engineers into the same physical interview room beside each accountant during testing.',
            explanation:
              'Why this fails: Olsen (p. 154) caps room attendance at max 3 people so the user is not intimidated—use a live stream to a second room for extra observers.',
          },
          {
            id: 'd',
            label:
              'Having a junior coordinator book interview calendar slots instead of having the CEO personally schedule calls.',
            explanation:
              'Why this fails: Olsen (p. 151) explicitly welcomes junior staff/interns handling recruiting logistics—just not replacing live trio observation.',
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
