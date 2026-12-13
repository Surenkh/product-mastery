import type { PillarCapstone } from '../../types/course';

/**
 * Registry of cross-topic Pillar Milestone Capstones.
 * Add one capstone module per pillar as soon as all lessons in that pillar are completed.
 */
export const PILLAR_CAPSTONES: Record<string, PillarCapstone> = {
  'pillar-1': {
    pillarId: 'pillar-1',
    title: 'Product Foundations, Operating Models & Strategy Synthesis',
    tagline:
      'Six integrated leadership scenarios combining Empowered Operating Models, Product Manager Competencies & Boundaries, and Vision, Strategy & Outcome-Driven Objectives and Key Results (OKRs).',
    passingPercentage: 80,
    questions: [
      {
        id: 'cap-1-1',
        category: 'scenario',
        prompt:
          'Review this executive steering memo from a 120-engineer growth-stage software company. Which systemic diagnosis integrates Marty Cagan and Rafayel Mkrtchyan across operating models, roles, and roadmaps?',
        contextBox: {
          label: 'Q2 Steering Memo — PulsePay Engineering & Product',
          content:
            '“Our squads hit 94% on-time Scrum completion! To scale further, executives will lock next year’s quarterly feature roadmap by ROI score. Strategy Product Managers will draft specs upfront and hand them to dedicated Delivery Product Owners who write Jira stories so engineers stay 100% focused on coding.”',
        },
        options: [
          {
            id: 'a',
            label:
              'Upfront ROI models need tighter finance sign-off, while two-week sprints run too short for enterprise specs.',
            explanation:
              'Incorrect. Cagan warns that upfront feature ROI spreadsheets manufacture false certainty before discovery. Longer release cycles delay customer validation even further.',
          },
          {
            id: 'b',
            label:
              'Agile stays trapped in coding, split Product Owners break context, and annual roadmaps lock unproven outputs.',
            explanation:
              'Correct. Delivery-only Scrum captures roughly 20% of Agile’s value (Inspired Ch. 6, p. 20), and splitting Product Manager from Product Owner breeds bureaucracy (Empower Part B, pp. 26–27). Output roadmaps collide directly with the Two Inconvenient Truths.',
          },
          {
            id: 'c',
            label:
              'Engineering, Design, and QA lack separate department OKRs to keep each craft accountable for quarterly velocity.',
            explanation:
              'Incorrect. Cagan explicitly warns (Inspired Ch. 29, pp. 143–145) that competing functional department OKRs pull teammates on the same squad in opposite directions.',
          },
          {
            id: 'd',
            label:
              'Core product teams lack a separate six-person Innovation Lab to run risky bets outside the annual roadmap.',
            explanation:
              'Incorrect. Cagan notes (Inspired Ch. 5, pp. 13–14) that isolated innovation labs rarely rescue a core product organization trapped in value-capture feature delivery.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6–10, pp. 15–50; Ch. 22–23, pp. 111–120' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 26–27' },
        ],
      },
      {
        id: 'cap-1-2',
        category: 'scenario',
        prompt:
          'You lead a squad at a 9-team B2B company. Sales demands a firm launch date for a regulated healthcare integration, your designer works in an isolated studio taking Jira tickets, and you spend 65% of your week chasing cross-team sign-offs. Which three moves fix all three root causes?',
        options: [
          {
            id: 'a',
            label:
              'Co-locate Design early, add a Delivery Manager for sign-offs, and grade the regulated date on a 0.7 stretch curve.',
            explanation:
              'Incorrect. Co-locating Design and enlisting a Delivery Manager are right, yet regulatory integration deadlines are binary High-Integrity Commitments (pass/fail) rather than 0.7 stretch goals (Inspired Ch. 28, p. 140).',
          },
          {
            id: 'b',
            label:
              'Have a UX Researcher run user calls, hire a Split Product Owner for blockers, and lock the launch date upfront.',
            explanation:
              'Incorrect. Qualitative learning must be witnessed firsthand by the trio (Inspired Ch. 14, pp. 68–69). Splitting Product Owner from Product Manager breeds bureaucracy, and locking dates before discovery triggers roadmap failure.',
          },
          {
            id: 'c',
            label:
              'Co-locate Design early, enlist a Delivery Manager for blockers, and clear four risks before setting a binary date.',
            explanation:
              'Correct. Pairing Design side-by-side eliminates studio handoffs (Ch. 11), while Delivery Managers clear 5–10+ team coordination drag (Ch. 19, pp. 91–92). High-Integrity Commitments wait until discovery clears all four risks for a binary regulatory outcome.',
          },
          {
            id: 'd',
            label:
              'Sketch wireframes yourself to unblock Design, track cross-team sign-offs in Jira, and give Sales a target date.',
            explanation:
              'Incorrect. Product-Manager wireframes reduce designers to visual decorators (Ch. 11, pp. 56–58). Tracking dependencies solo starves discovery, and premature roadmap dates collapse before discovery clears risk.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, pp. 56–58; Ch. 19, pp. 91–92; Ch. 23, pp. 118–120; Ch. 28, p. 140' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 18–19' },
        ],
      },
      {
        id: 'cap-1-3',
        category: 'anti-pattern',
        prompt:
          'Audit this post-launch sprint summary from a consumer video app. Which three Pillar 1 principles were violated during discovery and delivery?',
        contextBox: {
          label: 'Post-Launch Summary — KidStream Social Feed',
          content:
            '“Huge win: our squad hit 100% Definition of Done and launched two days ahead of schedule! Daily button clicks jumped 25% in Week 1. Day-30 retention stayed completely flat, and Legal just flagged unverified data collection from users under age 13 requiring an emergency rollback.”',
        },
        options: [
          {
            id: 'a',
            label:
              'Confusing Done with Success, chasing one isolated click metric without guardrails, and skipping legal viability.',
            explanation:
              'Correct. Shipping on time satisfies Definition of Done, not Definition of Success (Empower Part E, p. 11), and isolated click lifts can hide flat retention (p. 12). Skipping legal constraints invites penalties like YouTube’s $170M COPPA fine (Part B, p. 16).',
          },
          {
            id: 'b',
            label:
              'Over-investing in five-day feasibility spikes, missing a hard date, and setting an overly timid click target.',
            explanation:
              'Incorrect. The summary shows the team shipped two days early with zero evidence of feasibility spikes or legal checks. The core failures are output celebration, isolated vanity clicks, and skipped Business Viability.',
          },
          {
            id: 'c',
            label:
              'Failing to add a centralized QA sign-off gate, skipping a three-year ROI model, and omitting an Innovation Lab.',
            explanation:
              'Incorrect. Centralized QA gates, speculative three-year ROI sheets, and isolated innovation labs are Feature-Factory anti-patterns that would not have caught flat retention or COPPA viability risk.',
          },
          {
            id: 'd',
            label:
              'Running two-week Scrum sprints instead of Kanban, delegating button copy to Design, and measuring Day-30 cohorts.',
            explanation:
              'Incorrect. Scrum cadence, Design craft ownership, and tracking Day-30 retention are healthy practices. The breakdown was celebrating Definition of Done while ignoring retention and legal viability.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 26–28; Ch. 10, pp. 44–45' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 16, 19' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 11–12' },
        ],
      },
      {
        id: 'cap-1-4',
        category: 'scenario',
        prompt:
          'You join a Series C company with 14 product squads as VP of Product. Each squad writes its own separate Product Vision, Design works from Product Manager wireframes, and Engineering leadership grades developers on an independent platform OKR. What unified Pillar 1 reset aligns the entire organization?',
        options: [
          {
            id: 'a',
            label:
              'Set one shared Vision and team OKRs while keeping designers inside a central studio receiving detailed wireframes.',
            explanation:
              'Incorrect. Unifying Vision and team OKRs helps, yet leaving Design in a central studio executing Product Manager wireframes keeps teams trapped in agency handoffs (Inspired Ch. 11, pp. 56–58).',
          },
          {
            id: 'b',
            label:
              'Let squads keep separate Visions for autonomy while adding Delivery Managers to enforce weekly sprint burn-down.',
            explanation:
              'Incorrect. Delivery Managers help coordinate dependencies, yet Cagan warns (Inspired Ch. 24, p. 126) that 14 contradictory squad visions guarantee a fragmented product experience.',
          },
          {
            id: 'c',
            label:
              'Keep functional department OKRs intact for craft excellence while moving Product Managers onto executive reporting.',
            explanation:
              'Incorrect. Keeping separate department OKRs leaves engineers, designers, and product managers pulling in conflicting directions every sprint (Inspired Ch. 29, pp. 143–145).',
          },
          {
            id: 'd',
            label:
              'Set one shared Vision and team-level OKRs, pair Design from Day 1, and align four-risk ownership inside durable trios.',
            explanation:
              'Correct. Uniting the org under one Product Vision (Ch. 24) and squad-level OKRs (Ch. 29) gives shared context, while flat trios tackle Value and Viability (Product Manager), Usability (Designer), and Feasibility (Engineering) together.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8–12, pp. 25–62; Ch. 24, pp. 123–126; Ch. 29, pp. 143–145' },
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 29–31' },
        ],
      },
      {
        id: 'cap-1-5',
        category: 'scenario',
        prompt:
          'After a rival announces a flashy new feature, your executive team wants to target three new verticals simultaneously in one massive 18-month release. Which strategic counter-move best reflects Pillar 1 principles?',
        options: [
          {
            id: 'a',
            label:
              'Match the competitor’s exact checklist across all three verticals right away so enterprise prospects see feature parity.',
            explanation:
              'Incorrect. Cagan notes that sticky software resists switching on mere parity (Ch. 10, p. 45), and chasing three verticals in one release pleases nobody (Ch. 24, p. 125).',
          },
          {
            id: 'b',
            label:
              'Assign each squad its own vertical and independent five-year Vision so every market moves forward in parallel.',
            explanation:
              'Incorrect. Splitting squads onto separate visions fragments sales, marketing, and architecture rather than winning one coherent market sequentially.',
          },
          {
            id: 'c',
            label:
              'Focus on customers over rival panic: sequence one vertical by TAM, GTM fit, and TTM, building far better than parity.',
            explanation:
              'Correct. This unites Cagan’s switching-cost rule (Ch. 10, p. 45), focused single-market sequencing via Total Addressable Market, Go-To-Market fit, and Time to Market (Ch. 24, pp. 125–127), and customer obsession (Ch. 26, p. 134).',
          },
          {
            id: 'd',
            label:
              'Trigger an immediate Product Vision Pivot and freeze customer discovery until the rival’s launch numbers stabilize.',
            explanation:
              'Incorrect. Premature vision pivots undermine leadership trust (Ch. 25, p. 130), and pausing discovery blinds teams to real customer needs.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 45; Ch. 24–26, pp. 124–134' },
        ],
      },
      {
        id: 'cap-1-6',
        category: 'anti-pattern',
        prompt:
          'Inspect this Week-4 Monday Commitments snapshot from a growth squad. Confidence just fell from 50% to 20% after prototype tests failed Value Risk, so the Product Manager suggests lowering the target to ship anyway. What should happen instead?',
        contextBox: {
          label: 'Monday Commitments Snapshot — Activation Squad (Week 4)',
          content:
            'OKR Confidence: KR1 dropped 50% → 40% → 30% → 20% (5 of 6 prototype testers ignored the new flow).\nProposed Action: “Revise KR1 target from +30% to +5% to stay on track and ship the coded screens Friday.”\nHealth Guardrails: Team Mood RED (two straight weekend crunches).',
        },
        options: [
          {
            id: 'a',
            label:
              'Keep the +30% KR1 target intact, run one extra week of UI polish to test again, and trim P2s to aid Team Mood.',
            explanation:
              'Incorrect. Polishing UI when Value Risk failed 5 of 6 tests and confidence hit 20% violates Mkrtchyan’s <30% cancellation gate (Empower Part E, p. 11). Cancel and rethink the bet before spending another sprint.',
          },
          {
            id: 'b',
            label:
              'Treat 20% as cheap learning, cancel the sprint below 30% confidence, reject sandbagging, and fix RED team mood.',
            explanation:
              'Correct. This applies Mkrtchyan’s discovery-vs.-release failure rule (Empower Part B, pp. 39–40), the <30% sprint cancellation gate (Part E, p. 11), anti-sandbagging honesty (pp. 23–24), and Monday Health Guardrails (p. 25).',
          },
          {
            id: 'c',
            label:
              'Ship the coded screens Friday to gather live production traffic, while logging the 20% drop in a quarterly retro.',
            explanation:
              'Incorrect. Shipping an unvalidated release turns a cheap discovery miss into an expensive post-release failure (Empower Part B, pp. 39–40) and ignores the RED Team Mood guardrail.',
          },
          {
            id: 'd',
            label:
              'Accept the +5% KR1 adjustment as a realistic mid-quarter reset and move the squad straight into Delivery sprints.',
            explanation:
              'Incorrect. Lowering KR1 from +30% to +5% after failing prototype validation is sandbagging (Empower Part E, pp. 23–24), and Delivery should never begin below >80% confidence.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 39–40' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 10–11, 23–26' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 43' },
        ],
      },
    ],
  },

  'pillar-2': {
    pillarId: 'pillar-2',
    title: 'Customer Discovery, Problem Space & Value Proposition Synthesis',
    tagline:
      'Six integrated discovery scenarios combining Problem Space & Earlyvangelists, Segmentation, Maslow & Market Types, Opportunity Math & Kano Framing, and Unbiased Interviews & Reference Customers.',
    passingPercentage: 80,
    questions: [
      {
        id: 'cap-2-1',
        category: 'scenario',
        prompt:
          'A seed-stage startup built an AI legal-intake tool after 15 polite Zoom demos ("Looks cool, add me to the free beta!"), hired 4 account executives timed to First Customer Ship, and targeted solo lawyers, Fortune 500 general counsels, and university clinics together. Which cross-topic diagnosis fits best?',
        options: [
          {
            id: 'a',
            label:
              'They mistook polite praise for Level 4–5 demand, scaled on ship dates, and diluted focus across three groups.',
            explanation:
              'Correct. This connects Blank’s Earlyvangelist scale and Premature Scaling Death Spiral (Four Steps Ch. 1, pp. 5–12; Ch. 3, pp. 34–35), Cagan’s Single Target Market rule (Inspired Ch. 39, p. 198), and Olsen’s polite-bias warning (Ch. 9, p. 160).',
          },
          {
            id: 'b',
            label:
              'They tested on Zoom instead of 10-person focus groups, ran free betas too cheaply, and hired only four reps.',
            explanation:
              'Incorrect. Focus groups amplify social conformity and groupthink (Olsen Ch. 9, p. 144), and hiring any sales team before Customer Validation ignites Premature Scaling.',
          },
          {
            id: 'c',
            label:
              'They skipped a Startup Canvas cost model, waited until ship day to run ads, and ignored law clinics.',
            explanation:
              'Incorrect. Cagan warns pricing and cost spreadsheets stay academic until Value Risk clears, and running paid ads before Customer Validation compounds premature burn.',
          },
          {
            id: 'd',
            label:
              'They launched without Layer 5 UX polish, omitted 500 demographic surveys, and priced below enterprise norms.',
            explanation:
              'Incorrect. On Olsen’s Product-Market Fit Pyramid (Ch. 1, pp. 4–10), Layer 5 UX polish and demographic surveys can never rescue unvalidated Layer 1–2 customer pain.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–12; Ch. 3, pp. 34–35' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 198–201' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 160' },
        ],
      },
      {
        id: 'cap-2-2',
        category: 'scenario',
        prompt:
          'You enter a B2B freight-audit market where one legacy vendor owns 85% share. Your pilot tool wins 90% praise from Logistics Coordinators (End Users), yet deals stall whenever IT Directors join, AND your app suffers 5-second page loads while you debate shipping gamified "Audit Champion" badges. Which unified playbook rescues the launch?',
        options: [
          {
            id: 'a',
            label:
              'Fix the 5-second page loads and address the IT Saboteur early, while fighting the 85% giant head-on on features.',
            explanation:
              'Incorrect. Fixing lag and neutralizing the IT Saboteur are right, yet fighting an >80% monopolist head-on breaks Blank’s Market-Type threshold (Four Steps Ch. 3, p. 57).',
          },
          {
            id: 'b',
            label:
              'Niche-resegment away from the 85% giant and fix slow loads first, while bypassing IT straight to the CFO.',
            explanation:
              'Incorrect. Resegmenting and fixing Tier 2 Performance are right, yet bypassing an enterprise IT Saboteur guarantees a late-stage contract veto (Four Steps Ch. 3, pp. 44–45).',
          },
          {
            id: 'c',
            label:
              'Niche-resegment away from the 85% giant, address the IT Saboteur early, and fix 5-second page loads first.',
            explanation:
              'Correct. This unites Blank’s >80% Resegmentation rule and six-role Saboteur mitigation (Ch. 3, pp. 44–45, 57) with Olsen’s Web User Needs dip-down rule (Ch. 4, pp. 44–45) and Kano priority.',
          },
          {
            id: 'd',
            label:
              'Niche-resegment past the 85% giant and align the IT Saboteur early, while shipping Champion badges before lag.',
            explanation:
              'Incorrect. Resegmenting and aligning IT are right, yet shipping Tier 5 UX badges on top of 5-second Tier 2 Performance lag repeats Friendster’s collapse (Olsen Ch. 4, pp. 44–45).',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44–45, 57' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45, 64–66' },
        ],
      },
      {
        id: 'cap-2-3',
        category: 'scenario',
        prompt:
          'Review this Q4 Discovery Synthesis from a cold-chain medical logistics platform. Applying Olsen’s opportunity math, Kano rules, and Cagan’s Customer Misbehavior, how should your squad prioritize Q4?',
        contextBox: {
          label: 'Q4 Discovery Synthesis — MedSupply Logistics (22 Clinic Interviews)',
          content:
            'Need 1 (Temperature Breach Alerts): Industry Must-Have, currently missing.\nNeed 2 (Automated Customs Docs): 90% Importance, 25% Current Satisfaction.\nNeed 3 (Custom Branded PDF Fonts): 40% Importance, 15% Current Satisfaction.\nSupport Alert: 26% of active clinics are pasting fridge-sensor CSV logs into the "Delivery Address Line 2" field.',
        },
        options: [
          {
            id: 'a',
            label:
              'Ship Must-Have Need 1 and interview sensor-log hackers, while prioritizing Need 3 for its 15% satisfaction.',
            explanation:
              'Incorrect. Shipping Need 1 and exploring the misbehavior are right, yet picking Need 3 falls for Olsen’s lowest-satisfaction trap (0.34 opportunity vs. Need 2’s 0.675).',
          },
          {
            id: 'b',
            label:
              'Prioritize Need 2 for top opportunity and interview sensor-log hackers, while deferring Must-Have Need 1.',
            explanation:
              'Incorrect. Prioritizing Need 2 and interviewing clinics are right, yet deferring a missing Must-Have violates Kano table-stakes priority and risks immediate rejection.',
          },
          {
            id: 'c',
            label:
              'Ship Must-Have Need 1 and prioritize Need 2 for Q4, while locking down Address Line 2 to stop CSV log hacks.',
            explanation:
              'Incorrect. Shipping Need 1 and focusing on Need 2 are right, yet blocking Address Line 2 destroys unprompted Customer Misbehavior evidence (Inspired Ch. 43, pp. 217–219).',
          },
          {
            id: 'd',
            label:
              'Ship Must-Have Need 1, focus Q4 on Need 2, cut Need 3, and interview clinics hacking Address Line 2 logs.',
            explanation:
              'Correct. Delivering the missing Must-Have protects table stakes, Need 2 yields the top headroom (0.90 × 0.75 = 0.675 vs. Need 3’s 0.34), and the 26% Address Line 2 hack is high-signal Customer Misbehavior (Inspired Ch. 43, pp. 217–219).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 60–66; Ch. 5, p. 68' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' },
        ],
      },
      {
        id: 'cap-2-4',
        category: 'conceptual',
        prompt:
          'How do Abraham Maslow’s motivation rules, Dan Olsen’s Kano curve shifts, and Marty Cagan’s Value-Risk bar reinforce one another across a 24-month product horizon?',
        options: [
          {
            id: 'a',
            label:
              'Once a squad ships one standout Delighter, buyers stay locked in permanently and ignore rival launches.',
            explanation:
              'Incorrect. Both Maslow ("a satisfied want stops motivating", p. 375) and Olsen’s Kano downward shift (Ch. 4, pp. 64–66) show that yesterday’s breakthrough turns into tomorrow’s baseline expectation.',
          },
          {
            id: 'b',
            label:
              'Satisfied needs stop motivating and rivals copy Delighters, so Value Risk demands fresh "In 1 Year" bets.',
            explanation:
              'Correct. Maslow’s gratification principle, Olsen’s Kano commoditization and "In 1 Year" Value Proposition Matrix (Ch. 5, pp. 75–76), and Cagan’s substantially-better bar (Ch. 37, p. 190) all require ongoing discovery.',
          },
          {
            id: 'c',
            label:
              'Maslow’s paper proves only basic uptime drives B2B buyers, making future Kano forecasting unnecessary.',
            explanation:
              'Incorrect. Business buyers experience layered Safety (avoiding penalties), Belonging, and Esteem (professional mastery) continuously alongside technical uptime.',
          },
          {
            id: 'd',
            label:
              'Matching competitor feature parity resolves Value Risk once executives approve your internal Customer Letter.',
            explanation:
              'Incorrect. Cagan warns that feature parity rarely makes customers switch (Ch. 37, p. 190) and internal Customer Letters align teams without proving market demand (Ch. 36, p. 184).',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Sections II–III, pp. 375, 388–393' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 64–66; Ch. 5, pp. 75–76' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36–37, pp. 184, 190' },
        ],
      },
      {
        id: 'cap-2-5',
        category: 'anti-pattern',
        prompt:
          'Audit this Discovery Exit Review from a B2B fleet-dispatch startup planning to launch paid acquisition ads Monday. Which diagnosis best explains why these Pillar 2 gates failed?',
        contextBox: {
          label: 'Discovery Exit Review — FleetDock Dispatch',
          content:
            'Our Sales Manager ran one 9-person focus group pitching 12 roadmap slides ("Wouldn’t automated driver badges save hours?"). Everyone nodded politely, yet 0 of 9 joined our paid pilot waitlist. Left Hand top pains: (1) Late dock-bay handoffs, (2) Unverified fuel receipts, (3) Missed Department of Transportation (DOT) safety alerts. Right Hand v1 build: (1) Driver Gamification Badges, (2) Custom Fleet Wallpapers, (3) Dock-Bay Handoff Alerts. Launching $120K ad campaign Monday!',
        },
        options: [
          {
            id: 'a',
            label:
              'They interviewed only 9 buyers instead of 500 surveys, skipped a Gantt chart, and set ad spend too low.',
            explanation:
              'Incorrect. Qualitative sessions belong early in discovery (Olsen Ch. 4 & 9), Gantt timelines belong to Waterfall delivery, and $120K in premature ads burns runway.',
          },
          {
            id: 'b',
            label:
              'They used a Left-Hand list over a Startup Canvas, skipped a pricing model, and omitted custom deals.',
            explanation:
              'Incorrect. Blank’s Left-Hand / Right-Hand check is precisely what exposed their 1-of-3 feature mismatch, and custom one-off deals break general-product focus.',
          },
          {
            id: 'c',
            label:
              'They pitched slides in a focus group (0/9 opt-ins), failed Two-Hand (1/3), and launched early paid ads.',
            explanation:
              'Correct. This catches Olsen’s focus-group and polite-bias warnings (Ch. 9, pp. 144, 160), Blank’s zero-pitch and Two-Hand exit gate (Ch. 3, pp. 61, 73), and spending Customer Creation ad dollars before Customer Validation (Ch. 2, pp. 19–22).',
          },
          {
            id: 'd',
            label:
              'They showed only 12 roadmap slides, left out regional fleet demographics, and forgot a formal MRD.',
            explanation:
              'Incorrect. Zero slides should be pitched during discovery, demographics predict pain poorly, and heavy upfront Marketing Requirements Documents lock unvalidated assumptions.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 157–161' },
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 19–22; Ch. 3, pp. 61, 73' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–201' },
        ],
      },
      {
        id: 'cap-2-6',
        category: 'scenario',
        prompt:
          'Your B2B squad wants to take a brand-new vertical workflow product from Day 0 to repeatable sales without falling into Inside-Out building or custom-agency bloat. Which end-to-end Pillar 2 sequence integrates Olsen, Blank, Mkrtchyan, and Cagan?',
        options: [
          {
            id: 'a',
            label:
              'Pick 1 market, finalize a Startup Canvas pricing sheet, build v1, run focus groups, and hire reps at ship.',
            explanation:
              'Incorrect. Polishing pricing before Value Risk, relying on focus groups, and timing sales hiring to First Customer Ship trigger Premature Scaling and Blank’s Death Spiral.',
          },
          {
            id: 'b',
            label:
              'Sign 6 custom retainers across industries, build v1, score Value Prop, launch ads, and run interviews.',
            explanation:
              'Incorrect. Accepting upfront custom-dev money across unrelated verticals breaks Single Target Market focus and Cagan’s general-product Customer Discovery Program (Inspired Ch. 39, pp. 198–201).',
          },
          {
            id: 'c',
            label:
              'Pick 1 market, run 1-on-1 calls, launch Customer Creation ads early, pass Two-Hand, and seek 6 references.',
            explanation:
              'Incorrect. Launching Customer Creation ads before passing the Two-Hand gate and proving repeatable paid orders in Customer Validation burns cash prematurely (Four Steps Ch. 2, pp. 19–22).',
          },
          {
            id: 'd',
            label:
              'Pick 1 target market, run 1-on-1 Earlyvangelist calls, score Value Prop, pass Two-Hand, and earn 6 References.',
            explanation:
              'Correct. This unites all four Pillar 2 disciplines into one disciplined discovery loop: Single Target Market focus (2.2), unbiased 1-on-1 Earlyvangelist discovery (2.1/2.4), quantitative Value Proposition focus (2.3), and Two-Hand plus 6 paid Reference Customers before scaling (2.4).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1–5, pp. 4–76; Ch. 9, pp. 143–161' },
          { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1–3, pp. 5–75' },
          { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 1–5, 27–39' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35–39, pp. 179–204; Ch. 41 & 43, pp. 211–219' },
        ],
      },
    ],
  },
};

export function getPillarCapstone(pillarId: string): PillarCapstone | undefined {
  return PILLAR_CAPSTONES[pillarId];
}
