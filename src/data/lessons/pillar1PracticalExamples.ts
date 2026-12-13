import type { PracticalExample } from '../../types/course';

/**
 * All 17 book-grounded Practical Workplace Examples for Pillar 1
 * (Topics 1.1: 5 concept blocks, 1.2: 6 concept blocks, 1.3: 6 concept blocks).
 * Written in plain, concrete Monday-morning scenarios grounded in the canonical books.
 */
export const PILLAR_1_PRACTICAL_EXAMPLES: Record<string, PracticalExample> = {
  /* ═══════════════════════════════════════════════════════════
     TOPIC 1.1 — 5 Concept Blocks
     ═══════════════════════════════════════════════════════════ */
  '1.1-c1': {
    artifactKind: 'comparison-table',
    title: 'Packing Boxes vs. Building a Driver Route App',
    context:
      'A delivery startup compares how it runs its physical fulfillment line versus its smartphone app for drivers.',
    columns: [
      'Work Area',
      'Warehouse Packing Line (Fits Taylor’s Rulebook)',
      'Driver Navigation App (Needs Product Discovery)',
    ],
    rows: [
      {
        label: 'What We Know Upfront',
        cells: [
          'A stopwatch shows the exact fastest hand motions to fold and tape one box.',
          'Nobody knows yet why drivers ignore certain route alerts or miss apartments.',
        ],
        tone: 'neutral',
      },
      {
        label: 'Who Decides the Steps',
        cells: [
          'An operations lead writes the station checklist; workers follow it step by step.',
          'Managers hand engineers locked screens, throwing away engineers’ best ideas.',
        ],
        tone: 'neutral',
      },
      {
        label: 'How Bonuses Work',
        cells: [
          'Extra pay (30% to 100% bonus) for beating daily box-packing targets safely.',
          'Paying teams per finished Jira ticket just ships unused buttons faster.',
        ],
        tone: 'neutral',
      },
      {
        label: 'Better Setup',
        cells: [
          'Standardize the proven physical steps and train every new hire on them.',
          'Put Product, Design, and Engineering together in weekly driver rides to discover what works.',
        ],
        tone: 'neutral',
      },
    ],
    whatThisPrevents:
      'Prevents leaders from running creative software discovery like a 1911 factory floor where workers only follow orders.',
    takeaway:
      'Strict top-down step lists fit repeatable physical tasks, but break down in software where customer value still has to be uncovered.',
    citations: [
      { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 19–32' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 18–20' },
    ],
  },

  '1.1-c2': {
    artifactKind: 'matrix-score',
    title: 'Picking the Right Process for Four Real Projects',
    context:
      'Before starting Q3, an engineering lead and product lead score how clear each project’s requirements really are.',
    columns: ['Project', 'How Clear Is the Spec?', 'Best Process', 'Why It Fits'],
    rows: [
      {
        label: '2-Day Internal CSV Export Script',
        badge: '2 Devs',
        cells: [
          '9/10: Tiny script for 3 teammates; easy to rewrite.',
          'Code & Fix',
          'Fine for fewer than 3 developers on a quick, throwaway internal tool.',
        ],
        tone: 'neutral',
      },
      {
        label: 'Government Tax Form Layout Change',
        badge: 'Locked Rules',
        cells: [
          '10/10: Exact PDF fields and tax math published in law.',
          'Linear Waterfall',
          'Both the user and exact spec are 100% known upfront, leaving zero guesswork.',
        ],
        tone: 'green',
      },
      {
        label: 'Custom Card-Reader Firmware (External Vendor)',
        badge: 'High Risk',
        cells: [
          '5/10: Hardware glitches or contract misses could stall launch.',
          'Spiral Model',
          'Runs early risk checks and small prototypes before signing a big build phase.',
        ],
        tone: 'yellow',
      },
      {
        label: 'New Self-Serve Budgeting Tool for Cafe Owners',
        badge: 'Uncertain Value',
        cells: [
          '3/10: Unsure what owners will actually check every morning.',
          'Dual-Track Discovery & Delivery',
          'Tests rough mockups with real cafe owners before writing production code.',
        ],
        tone: 'green',
      },
    ],
    whatThisPrevents:
      'Ends useless debates over "Waterfall vs. Agile" by matching the workflow to how certain the team actually is.',
    takeaway:
      'Use straight-line Waterfall only when requirements are 100% locked by law or physics; everywhere else, test ideas cheaply first.',
    citations: [
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'Things Before Agile, pp. 1–11' },
    ],
  },

  '1.1-c3': {
    artifactKind: 'checklist-audit',
    title: 'Auditing Three "On-Time" Releases That Moved Zero Needles',
    context:
      'A new product manager joins a B2B software company where every quarterly roadmap item shipped "on time," then checks what happened 90 days later.',
    sections: [
      {
        heading: 'Release 1: Custom PDF Report Builder (Took 8 Sprints)',
        body: 'Built straight from an executive pitch without showing users a mockup first.\nActual 90-day usage: Only 4% of accounts opened it; brought in $0 in upgrades.',
      },
      {
        heading: 'Release 2: Bulk Tagging Admin Page (Took 4 Sprints)',
        body: 'Shipped right on schedule.\nWithin two weeks, support tickets showed customers needed twice as many clicks as uploading a simple spreadsheet.',
      },
      {
        heading: 'Release 3: One-Click Invoice Nudge (3 Sprints + 3 Follow-Up Tweaks)',
        body: 'First version barely moved late payments. Because the squad stayed on the problem for 3 quick follow-up updates, late invoices dropped 22%.',
      },
      {
        heading: 'What the Audit Proved',
        body: 'Two out of three roadmap guesses failed outright, and the only winner needed 3 post-launch iterations that a packed feature calendar had never budgeted for.',
      },
    ],
    whatThisPrevents:
      'Exposes the illusion of celebrating launch dates when half or more shipped features fail to help users or earn back their cost.',
    takeaway:
      'Measure success by real customer behavior changes, and always budget time after Version 1 to reach "time to money."',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 18–19' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–7, 36–37' },
    ],
  },

  '1.1-c4': {
    artifactKind: 'decision-memo',
    title: 'Turning Temporary "Project Checkout" Into a Permanent Squad',
    context:
      'A travel booking site used to assemble temporary 12-week project groups that scattered on launch day, leaving broken screens behind.',
    sections: [
      {
        heading: 'Team Size & Setup (8 People, Flat Team)',
        body: '1 Product Manager, 1 Product Designer, and 6 Engineers.\nRule: Nobody reports to the Product Manager. Engineers report to an Engineering Manager and the designer reports to a Design Lead.',
      },
      {
        heading: 'Problem Owned (Instead of a Feature Shopping List)',
        body: 'Goal: Drop mobile checkout abandonments from 44% to under 28% this quarter without hurting fraud checks.',
      },
      {
        heading: 'Permanent End-to-End Ownership',
        body: 'The squad owns the entire payment, confirmation receipt, and refund flow permanently, so whoever ships a confusing refund screen is the same team that fixes it.',
      },
      {
        heading: 'Shared Weekly Habit',
        body: 'All three leads (Product Manager, Designer, Tech Lead) watch two live traveler checkout sessions every week before picking what to build next.',
      },
    ],
    whatThisPrevents:
      'Eliminates temporary project squads that rush out messy code on launch Friday and vanish before real bugs and drop-offs appear.',
    takeaway:
      'Lasting product results require a durable team that owns a problem end to end, rather than a temporary group hired for one launch.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 25–26; Ch. 9, pp. 33–39' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 15–17, 33–35' },
    ],
  },

  '1.1-c5': {
    artifactKind: 'matrix-score',
    title: '5-Day Four-Risk Check: Instant Payday Cash-Out Button',
    context:
      'Before asking 5 engineers for six weeks of build time on an instant-payout feature, a scheduling app’s trio tests all four risks in one week.',
    columns: ['Risk', 'Question to Answer', '5-Day Cheap Test', 'Score & Finding'],
    rows: [
      {
        label: 'Value Risk',
        badge: 'Will they use it?',
        cells: [
          'Will shift workers pay a $2 fee to get wages right after a shift?',
          'Show a waitlist banner inside the pay screen to 100 real workers.',
          '8/10: 34% tapped "Cash Out Now" and 9 of 12 tried to enroll live.',
        ],
        tone: 'green',
      },
      {
        label: 'Usability Risk',
        badge: 'Can they use it?',
        cells: [
          'Do workers clearly see the $2 fee vs. normal Friday direct deposit?',
          'Clickable Figma mockup tested with 8 hourly employees.',
          '9/10: Reworded one confusing date label; all 8 finished with zero errors.',
        ],
        tone: 'green',
      },
      {
        label: 'Feasibility Risk',
        badge: 'Can we build it?',
        cells: [
          'Can our payment partner send money to debit cards in under 5 minutes?',
          '2-day test spike using the bank’s test sandbox.',
          '6/10: Works in 90 seconds, though retry queues need 1 extra sprint.',
        ],
        tone: 'yellow',
      },
      {
        label: 'Business Viability',
        badge: 'Does it work for us?',
        cells: [
          'Do state payday-loan laws or card fees block a $2 flat fee?',
          '30-minute review with Legal and Finance.',
          '2/10: Blocked in 3 states due to local lending rules; launch must skip those 3 states.',
        ],
        tone: 'red',
      },
    ],
    whatThisPrevents:
      'Catches a legal showstopper in five days with a cheap review instead of after three months of coding.',
    takeaway:
      'Expose your biggest red flags in five days with prototypes and quick checks before committing months of engineering time.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 24; Ch. 8, pp. 26–30' },
    ],
  },

  /* ═══════════════════════════════════════════════════════════
     TOPIC 1.2 — 6 Concept Blocks
     ═══════════════════════════════════════════════════════════ */
  '1.2-c1': {
    artifactKind: 'comparison-table',
    title: 'When Sales and Finance Fight Over "Unlimited Free Seats"',
    context:
      'Sales wants unlimited team seats on the $29 plan to close deals faster. Finance warns it will kill upgrades to the $199 plan.',
    columns: ['Response Style', 'What the Person Does Monday', 'What Happens Next'],
    rows: [
      {
        label: '1. Escalate to the CEO',
        badge: 'Pass the Buck',
        cells: [
          'Emails the CEO: "Sales and Finance disagree. Please pick a seat limit." Writes tickets from the reply.',
          'CEO guesses without data; engineers start treating the Product Manager as an errand runner.',
        ],
        tone: 'red',
      },
      {
        label: '2. Design by Committee',
        badge: 'Split the Baby',
        cells: [
          'Books a big meeting so Sales and Finance compromise on "15 seats" to end the argument.',
          'Nobody checked how real teams actually invite teammates; upgrades drop anyway.',
        ],
        tone: 'red',
      },
      {
        label: '3. Empowered Ownership',
        badge: 'Evidence First',
        cells: [
          'Checks 6 months of billing cohorts, interviews 8 buyers, models margin with Finance, and tests pay-per-active-seat pricing.',
          'Both teams trust the recommendation because customer proof, not office politics, backs it.',
        ],
        tone: 'green',
      },
    ],
    whatThisPrevents:
      'Keeps the Product Manager from turning into a meeting scheduler or ticket writer whenever teams clash.',
    takeaway:
      'You have zero direct reports and no formal authority over teammates. You earn real influence by doing the customer and data homework nobody else has time to do.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41–43, 49' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4, 9–11' },
    ],
  },

  '1.2-c2': {
    artifactKind: 'checklist-audit',
    title: 'Day-60 Checkup: Do You Actually Know Your Four Core Domains?',
    context:
      'A new Product Manager at a dental-clinic booking tool reviews whether she truly knows her space firsthand instead of relying on slide decks.',
    sections: [
      {
        heading: 'Customer Knowledge (Seen With Your Own Eyes)',
        body: 'Sat behind the front desk at 14 real clinics with the Designer.\nDiscovered why receptionists still keep sticky notes beside the computer: patients call to reschedule while the screen is locked.',
      },
      {
        heading: 'Data Knowledge (30 Minutes Every Morning)',
        body: 'Checks activation and repeat-visit charts daily at 8:30 AM.\nSwapped out vanity "Total App Downloads" on the team TV for "Clinics Still Active at Day 30."',
      },
      {
        heading: 'Business & Legal Constraints',
        body: 'Met Legal, Support, and Sales directly.\nWrote clear guardrails: never put patient names inside lock-screen push alerts, and keep support cost under $12 per clinic.',
      },
      {
        heading: 'Market Demand vs. Industry Competitors',
        body: 'Demand: 42,000 independent dental clinics willing to pay $150/month to stop no-shows.\nIndustry: SMS reminders are crowded, but one-tap patient rescheduling without login is wide open.',
      },
    ],
    whatThisPrevents:
      'Protects teams from building off secondhand sales anecdotes or shipping popular features that violate privacy or margin rules.',
    takeaway:
      'Data analysts and researchers help you move faster, but firsthand mastery of customers, metrics, business rules, and market reality cannot be outsourced.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 43–46; Ch. 14, pp. 68–69' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 12–20' },
    ],
  },

  '1.2-c3': {
    artifactKind: 'comparison-table',
    title: 'Throwing Wireframes Over the Wall vs. Real Team Partnership',
    context:
      'A growing SaaS company defines clear partner roles for building a new "Team Roles & Permissions" feature across 6 teams.',
    columns: ['Teammate', 'Broken Handoff Habit', 'Strong Empowered Partnership'],
    rows: [
      {
        label: 'Product Designer',
        cells: [
          'Gets the Product Manager’s rough mockup on Friday with "please make this look pretty."',
          'Joins customer interviews from Day 1, sketches 3 different flows, and tests click-throughs weekly.',
        ],
        tone: 'green',
      },
      {
        label: 'Tech Lead & Engineers',
        cells: [
          'Left out of user calls; handed Jira tickets specifying database column names.',
          'Spends 30 minutes a day in discovery and spots a simple rule that cuts build work in half.',
        ],
        tone: 'green',
      },
      {
        label: 'Product Marketing',
        cells: [
          'Asked three days before launch to write an announcement blog post.',
          'Joins Week 1 to test how buyers actually describe the pain so launch messaging lands directly.',
        ],
        tone: 'green',
      },
      {
        label: 'Delivery Manager',
        badge: 'Multi-Team',
        cells: [
          'Product Manager burns 20 hours a week chasing Billing and Login teams for status updates.',
          'Delivery Manager tracks cross-team blockers so the Product Manager keeps 80% of the week on discovery.',
        ],
        tone: 'green',
      },
    ],
    whatThisPrevents:
      'Curbs habits that treat Designers as pixel decorators, shut Engineers out of discovery, or turn Product Managers into schedule coordinators.',
    takeaway:
      'Bring partners the customer problem and business constraints instead of pre-drawn UI boxes or technical orders.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11–13, pp. 53–65; Ch. 19, pp. 91–92' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 29–31, 38' },
    ],
  },

  '1.2-c4': {
    artifactKind: 'checklist-audit',
    title: 'Where Did My 40-Hour Week Actually Go?',
    context:
      'A Product Manager audits last Friday’s calendar to see whether backlog busywork and QA are crowding out real discovery.',
    sections: [
      {
        heading: 'Backlog & Ticket Housekeeping: 3.5 Hours (Under 10% Cap)',
        body: 'Stayed unified as both Product Manager and Product Owner, with zero handoff to a separate "backlog clerk" who missed user interviews.',
      },
      {
        heading: 'Unblocking Engineers & Launch Checks: 5 Hours (About 12%)',
        body: 'Answered edge-case questions quickly and ran a light final sanity check, while Engineers owned automated bug tests.',
      },
      {
        heading: 'Customer Calls, Data & Mockup Tests: 31.5 Hours (Nearly 80%)',
        body: 'Tested 3 prototype variations in 48 hours and dropped 2 weak ideas right away, saving two full months of wasted coding.',
      },
      {
        heading: 'Warning Sign to Watch',
        body: 'The moment status meetings and manual bug-clicking pass 12 hours a week, fix test automation or add Delivery help rather than splitting the role in two.',
      },
    ],
    whatThisPrevents:
      'Guards against split Discovery-Manager / Delivery-Owner org charts or turning Product Managers into manual QA testers.',
    takeaway:
      'Backlog admin belongs under 10% of your week; protect roughly 80% for talking to users, reading data, and killing bad ideas cheaply.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 49–50; Ch. 14, p. 69' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 25–31, 38–40' },
    ],
  },

  '1.2-c5': {
    artifactKind: 'comparison-table',
    title: 'Three Company Sizes, Three Completely Different Main Battles',
    context:
      'Why a strong Product Manager at an early startup often struggles when copying those exact habits inside a 1,000-person enterprise.',
    columns: ['Company Stage', 'Typical Size', 'The Real Existential Battle', 'Most Common Mistake'],
    rows: [
      {
        label: 'Early-Stage Startup',
        badge: 'Pre-Fit',
        cells: [
          '10 engineers · 2 squads',
          'Find repeatable customer value before cash runs out (usually founder-led).',
          'Founders hiring an outside Product Manager too early and stepping away from user calls.',
        ],
        tone: 'yellow',
      },
      {
        label: 'Growth-Stage Company',
        badge: 'Scaling',
        cells: [
          '80 engineers · 8 squads',
          'Scale fast without letting tech debt and silos dilute the original product vision.',
          'Assuming early sales tricks work on new product lines without hiring real Product leaders.',
        ],
        tone: 'green',
      },
      {
        label: 'Large Enterprise',
        badge: 'Incumbent',
        cells: [
          '1,000+ engineers · 80 squads',
          'Keep inventing new value instead of slowly milking legacy software while nimble rivals re-create the market.',
          'Walling off one small "Innovation Lab" while the main 80 squads only maintain old tools.',
        ],
        tone: 'red',
      },
    ],
    whatThisPrevents:
      'Averts dropping startup chaos onto a large enterprise or burying a 12-person startup under big-company approval committees.',
    takeaway:
      'Every company stage fights a different survival battle. Match your product habits to your actual size and maturity.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 3–5, pp. 9–14' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 20–25' },
    ],
  },

  '1.2-c6': {
    artifactKind: 'matrix-score',
    title: 'Who Owns Which Question on a "Free Trial" Initiative?',
    context:
      'A VP of Product shows how ownership expands from tactical feature tweaks to open business bets as a Product Manager grows.',
    columns: ['Career Level', 'Typical Ownership', 'Question They Must Answer', 'Scope Level'],
    rows: [
      {
        label: 'Associate Product Manager',
        badge: 'Early Career',
        cells: [
          '1–2 yrs · Single flow',
          'Should the trial signup form offer Google Sign-In above email?',
          '3/10: Clear scope, guided by a senior mentor.',
        ],
        tone: 'neutral',
      },
      {
        label: 'Product Manager',
        badge: 'Core Owner',
        cells: [
          '3+ yrs · Full area',
          'How should we design and test a 14-day self-serve trial so new teams actually finish setup?',
          '6/10: Owns full area across all 4 risks.',
        ],
        tone: 'neutral',
      },
      {
        label: 'Senior Product Manager',
        badge: 'Strategic',
        cells: [
          'High ambiguity',
          'Should we offer a self-serve free trial at all, or focus purely on guided team pilots?',
          '8/10: Weighs margin, sales cost, and strategy.',
        ],
        tone: 'green',
      },
      {
        label: 'Group Product Manager',
        badge: 'Craft Leader',
        cells: [
          'IC track · Product line',
          'How do Activation, Billing, and Onboarding fit together while mentoring peers across the product line?',
          '9/10: Deep hands-on craft plus peer mentorship without HR management.',
        ],
        tone: 'green',
      },
      {
        label: 'Director / VP of Product',
        badge: 'People Leader',
        cells: [
          'Mgmt track · Multi-squad',
          'Which squads do we fund, who do we hire, and how do teams line up behind one strategy?',
          '10/10: Coaches leaders and sets product structure.',
        ],
        tone: 'green',
      },
    ],
    whatThisPrevents:
      'Discourages promoting people purely for closing Jira tickets or forcing strong product builders into people-management roles they dislike.',
    takeaway:
      'Career growth in product means owning bigger, fuzzier questions. Past Senior, choose deliberately between hands-on craft and people leadership.',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 6–8, 31–36' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 46–47' },
    ],
  },

  /* ═══════════════════════════════════════════════════════════
     TOPIC 1.3 — 6 Concept Blocks
     ═══════════════════════════════════════════════════════════ */
  '1.3-c1': {
    artifactKind: 'comparison-table',
    title: 'Turning Three "Feature Orders" Into Real Business Outcomes',
    context:
      'Before Q3 kickoff, a team rewrites three old roadmap items from feature lists into problems worth solving.',
    columns: ['Old Feature Order (Output)', 'Why It Fails Even "On Time"', 'Better Business Goal (Outcome)'],
    rows: [
      {
        label: 'Onboarding',
        cells: [
          '"Ship a 5-step setup wizard by May 30."',
          'Code ships on time, yet new customers still need 25 days and 4 support calls to finish setup.',
          '"Cut new-customer go-live time from 25 days to under 3 hours by Q3."',
        ],
        tone: 'green',
      },
      {
        label: 'Checkout',
        cells: [
          '"Add Apple Pay button by June 15."',
          'Apple Pay works, checkout rate stays stuck at 61%, and the team moves on without learning why.',
          '"Lift mobile checkout completion from 61% to 68% by Q3."',
        ],
        tone: 'green',
      },
      {
        label: 'Retention',
        cells: [
          '"Build Dark Mode and 4 charts."',
          'Customers look at the charts once and still cancel when their 90-day renewal arrives.',
          '"Cut 90-day small-business cancellations from 7.2% down to 4.5%."',
        ],
        tone: 'green',
      },
    ],
    whatThisPrevents:
      'Breaks the habit of ticking off Jira tasks ("Definition of Done") when customers are still struggling ("Definition of Success").',
    takeaway:
      'Done means the code went live; Success means the customer’s life measurably improved and the business got the result.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 22–23, pp. 111–117' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–11' },
    ],
  },

  '1.3-c2': {
    artifactKind: 'decision-memo',
    title: 'How to Promise a Hard Launch Date Without Lying',
    context:
      'A retail partner needs European bank-transfer checkout live by December 15 for a holiday campaign. Here is how the squad earns a real commitment.',
    sections: [
      {
        heading: '1. Start With the Result & Written Success Rule',
        body: 'Target: Process €1.2M/month in bank-transfer orders by December 15.\nStarting confidence on Day 1: 50% (5/10, worth chasing but still risky).',
      },
      {
        heading: '2. Earn Confidence in Two Weeks of Discovery (±5% / ±10% Steps)',
        body: 'Day 3: 10 shop-owner calls confirm customers drop cards for bank transfer (+10% to 60%).\nDay 6: Prototype passes 7 of 8 shopper tests (+10% to 70%).\nDay 8: Bank sandbox spike passes technical latency check (+10% to 80%).\nDay 10: Legal signs off local debit disclosures (+5% to 85%, clearing the >80% Delivery Gate).',
      },
      {
        heading: '3. Issue One Firm Commitment (With Buffer)',
        body: 'Only after checking shared Login and Billing team schedules with a Delivery Manager does the squad promise: Live on November 20, leaving 3 weeks of safety margin before December 15.',
      },
      {
        heading: '4. Close the Loop 30 Days Later',
        body: 'Even if executives keep the date on a quarterly calendar, everyone reviews November 20 AND checks whether real orders hit €1.2M in December.',
      },
    ],
    whatThisPrevents:
      'Solves the tug-of-war where executives demand firm dates too early and teams feel forced into fake estimates.',
    takeaway:
      'Never promise a hard launch date before discovery crosses 80% confidence. Once you give a High-Integrity Commitment, treat it as sacred.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 118–120; Ch. 60, pp. 293–294' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–11' },
    ],
  },

  '1.3-c3': {
    artifactKind: 'matrix-score',
    title: 'Choosing Which Customer Market to Win First',
    context:
      'A supply-chain invoicing startup has a 5-year vision for global trade. Now leadership must pick ONE starting vertical instead of chasing three at once.',
    columns: ['Market Option', 'Market Size', 'Sales Reach Today', 'Speed to Launch (Fit Score)'],
    rows: [
      {
        label: 'Global Pharma Suppliers',
        badge: 'Save for Later',
        cells: [
          '$6.5B (Huge)',
          'Zero warm contacts; 14-month procurement cycle.',
          '3/10: 22 months of custom compliance rules first.',
        ],
        tone: 'red',
      },
      {
        label: 'US Electronics Wholesalers',
        badge: 'Pick #1',
        cells: [
          '$950M (Big enough)',
          'Fits current accounting partners + 12 warm intros.',
          '9/10: Reuses current core; launch in 4 months.',
        ],
        tone: 'green',
      },
      {
        label: 'Apparel Importers',
        badge: 'Pick #2',
        cells: [
          '$1.4B (Large)',
          'Needs new customs-broker partnerships.',
          '6/10: 9 months once core invoicing is proven.',
        ],
        tone: 'yellow',
      },
    ],
    whatThisPrevents:
      'Steers teams away from chasing the biggest dollar figure on a slide and stalling in a 2-year build with zero early adopters.',
    takeaway:
      'One inspiring Vision unites the company; smart Strategy wins one reachable market at a time where your sales channel and fast launch overlap.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24–26, pp. 123–134' },
    ],
  },

  '1.3-c4': {
    artifactKind: 'decision-memo',
    title: 'Standing Trade-Off Principles (Health Booking Marketplace)',
    context:
      'Instead of escalating every argument to the CEO, a clinic-booking marketplace publishes three tough rules modeled on eBay’s Buyer > Seller principle.',
    sections: [
      {
        heading: 'Principle 1: Patient Care Clarity Beats Sponsored Clinic Ads',
        body: 'If a paid clinic wants to rank elective cosmetic add-ons above urgent-care appointments, patient clarity wins because trusted patients keep clinics paying long term.',
      },
      {
        heading: 'Principle 2: Honest Pricing Beats Sneaky Checkout Uplift',
        body: 'Never pre-check recurring lab-membership boxes during booking just to pump up short-term subscription numbers.',
      },
      {
        heading: 'Principle 3: User Evidence Beats Competitor Copycatting',
        body: 'When a rival launches an AI symptom buzzword feature, our squads stay on real booking pain unless patient interviews show genuine demand.',
      },
      {
        heading: 'How This Resolved a Real Tuesday Debate',
        body: 'When Growth tested pre-checking a paid vitamin bundle (+11% cart size, −14% patient trust), the designer and product manager killed the test in 5 minutes using Principle 2.',
      },
    ],
    whatThisPrevents:
      'Replaces vague posters ("make it simple and fast!") with clear tie-breakers when two good goals clash.',
    takeaway:
      'Good Product Principles pick a clear winner between two things you both care about so teams resolve tough calls on their own.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 26–27, pp. 133–136' },
    ],
  },

  '1.3-c5': {
    artifactKind: 'comparison-table',
    title: 'Fixing Broken Department OKRs Into One Shared Team Scoreboard',
    context:
      'Previously, Engineering, Design, and Product sat on the same Checkout squad while being graded on completely separate boss OKRs.',
    columns: ['Area', 'Broken Functional Silos', 'Shared Squad OKRs'],
    rows: [
      {
        label: 'Checkout Team Goals',
        cells: [
          'Engineering graded on database rewrite; Design graded on new icon library; Product graded on +15% sales.',
          'One shared Objective ("Make mobile checkout effortless") with 3 joint KRs: +15% completion, fast <400ms pay tap, ≥4.6 star rating.',
        ],
        tone: 'green',
      },
      {
        label: 'What Counts as a Good Score',
        cells: [
          'Everyone picks safe sandbagged goals so every department hits 100% and protects bonuses.',
          'Stretch KRs start at 5/10 confidence aiming for ~70%; mandatory legal audits stay clear pass/fail commitments.',
        ],
        tone: 'green',
      },
      {
        label: 'Shared Platform Squads',
        cells: [
          'Infrastructure squad works on pet projects disconnected from what checkout teams actually need.',
          'Platform KRs ("keep payment sign-in under 80ms") tie directly to customer squads’ goals.',
        ],
        tone: 'green',
      },
    ],
    whatThisPrevents:
      'Prevents teammates on the same squad from pulling in three opposite directions at quarter-end.',
    takeaway:
      'Never give engineers, designers, and product managers separate departmental OKRs. Score the whole squad on one shared customer result.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28–30, pp. 137–149' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 23–25' },
    ],
  },

  '1.3-c6': {
    artifactKind: 'quadrant-board',
    title: 'Monday Morning Commitments Board: Payments Squad (Week 5)',
    context:
      'Every Monday morning at 9:30 AM, this 7-person payments squad holds a short check-in updating Mkrtchyan’s four Monday Commitments quadrants on one shared board (Empower Part E, pp. 25–26).',
    quadrants: [
      {
        title: 'This Week’s Focus (Max 3 Top Priorities)',
        badge: '3 P1 Limit',
        tone: 'yellow',
        items: [
          '[P1] Finish top 3 local bank-transfer payment flows before Friday integration.',
          '[P1] Test simplified 3-screen merchant sign-up prototype with 6 shop owners (unblocks KR2).',
          '[P1] Patch security audit item #4 (required pass/fail compliance gate).',
          '[P2] Call 2 compliance advisors to map next quarter’s regional expansion.',
        ],
      },
      {
        title: 'OKR Confidence Check (Started 5/10)',
        badge: 'Week 5 Move',
        tone: 'sky',
        items: [
          'KR1 · Grow processed payment volume +20% (7/10: sandbox test volume running 2× forecast).',
          'KR2 · Reach 5 live paying shops (3/10: stuck in 9-day identity checks; must simplify sign-up now).',
          'KR3 · Trim card processing cost 10% at ≥28% margin (6/10: steady on new partner rate sheet).',
        ],
      },
      {
        title: 'Rolling 4-Week Lookahead (Weeks 5–8)',
        badge: 'Upcoming',
        tone: 'gold',
        items: [
          'Week 5: Ship self-serve payment toggle and watch 6 merchants run live sign-up.',
          'Week 6: Pass regional security review (hard promised date).',
          'Week 7: Run peak traffic stress test (target: 3× normal checkout load).',
          'Week 8: Move first 3 pilot shops into full paid billing and review actual results.',
        ],
      },
      {
        title: 'Team Health Guardrails (Never Break)',
        badge: 'Traffic Lights',
        tone: 'lime',
        items: [
          'Team Mood: YELLOW - Two engineers worked late last week on identity bugs; cutting extra P2 tasks this week to recover.',
          'Customer Satisfaction: GREEN - Pilot shop score steady at 58 Net Promoter Score (NPS) with zero urgent broken-checkout tickets.',
          'Code Health: GREEN - 89% test coverage holding steady and zero emergency rollbacks.',
        ],
      },
    ],
    whatThisPrevents:
      'Catches KR2 slipping to 3/10 in Week 5 while there is still time to fix merchant sign-up, and protects engineers from burnout.',
    takeaway:
      'Keep OKRs alive every Monday morning: cap weekly P1s at three, track live 0–10 confidence, look 4 weeks ahead, and protect Team Mood, Customer Satisfaction, and Code Health.',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 10–26' },
    ],
  },
};
