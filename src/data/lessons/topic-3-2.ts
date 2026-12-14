import type { LessonContent } from '../../types/course';

export const TOPIC_3_2: LessonContent = {
  topicId: '3.2',
  tagline:
    'Design scannable interfaces that pass the Trunk Test, prevent Slips and Mistakes with layered error defenses, and run rapid usability tests that separate UX friction from Product-Market Fit.',
  readingTimeMinutes: 28,

  hook: {
    heading: 'Why Good Products Still Fail on Contact, and How to Engineer Scannable, Error-Tolerant Usability',
    problem:
      'Affordances and mental models are only half the battle. Hurried users scan rather than read, experts trigger autopilot Slips while novices fall into plan-level Mistakes, and opinion debates stall releases. Steve Krug, Don Norman, Dan Olsen, and Marty Cagan combine into a system for self-evident screens, resilient error recovery, and rapid live tests that separate UX friction from Product-Market Fit.',
    outcomes: [
      'Apply Krug’s Three Facts of Life, Three Laws, Billboard Design 101, the 6-question Trunk Test, and Reservoir of Goodwill across web, mobile, and accessible experiences.',
      'Diagnose Slips versus Mistakes via Five Whys, deploy Swiss Cheese layers (constraints, Undo, Sensibility Checks, cautious confirmation dialogs), and apply the Double-Diamond process.',
      'End opinion deadlocks with rapid live usability testing while separating UX friction from Product-Market Fit value via Olsen’s three buckets and Cagan’s four value currencies.',
    ],
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 1–12, pp. 10–181' },
      { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5–6, pp. 162–257' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 143–165' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 47, 50–53, pp. 233–262' },
    ],
  },

  chapters: [
    /* ===========================================================
       CHAPTER 01: Scannability, Trunk Test & Reservoir of Goodwill
       =========================================================== */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Scannability',
      title: 'Scanning, Satisficing, Billboard Design, The Trunk Test & Reservoir of Goodwill',
      lead:
        'Lesson 3.1 introduced mental models, affordances, signifiers, and the Gulfs of Action. Now examine how hurried people actually encounter screens: they do not study pages like literature. Designing for scanning speed, clear navigation, and emotional goodwill removes friction before help text is ever needed.',
      blocks: [
        {
          type: 'quote',
          quote:
            'What they actually do most of the time (if we’re lucky) is glance at each new page, scan some of the text, and click on the first link that catches their interest or vaguely resembles the thing they’re looking for. There are almost always large parts of the page that they don’t even look at.',
          attribution: 'Steve Krug, Don’t Make Me Think, Revisited (3rd Ed.)',
          citation: {
            bookId: 'dont-make-me-think',
            bookShortTitle: "Don't Make Me Think",
            location: 'Ch. 2, p. 21',
          },
        },
        {
          type: 'concept',
          label: 'Laws of scannable interfaces',
          heading: 'Krug’s Three Facts of Life, Three Laws of Usability & Billboard Design 101',
          body:
            'Steve Krug grounds usability in Three Facts of Life (Ch. 2, pp. 20–27). Users scan pages rather than reading them word for word. They satisfice, picking the first reasonable option (coined by Herbert Simon and observed in firefighters by Gary Klein). They also muddle through instead of reading manuals, repeating any workaround once it works.\n\nKrug converts those habits into Three Laws. His First Law ("Don’t make me think!", Ch. 1, pp. 10–19) eliminates floating question marks over clever labels. His Second Law (Ch. 4, pp. 42–47) debunks the "three-click rule" using Pirolli and Card’s scent of information: extra mindless, unambiguous clicks beat one confusing choice. His Third Law (Ch. 5, pp. 48–53) cuts half the words on every page, then half again, killing happy talk and instructions.\n\nBecause users race past pages at highway speed, Krug frames layout as Billboard Design 101 (Ch. 3, pp. 28–41):',
          bullets: [
            'Conventions Over Blind Consistency: reuse standard patterns for search and menus; break conventions only when your replacement is obviously clearer.',
            'Visual Hierarchies & Defined Areas: make prominent items larger, nest subordinate content visually, and split screens into distinct scannable zones.',
            'Obvious Clickability & Noise Removal: make clickable controls unmistakable, eliminate busy distractions, and format copy with headings, bullets, and short paragraphs.',
          ],
          takeaway:
            'Design screens like highway billboards: honor conventions, make every click mindless with clear scent of information, and cut happy talk plus instructions.',
          citations: [
            { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 1–5, pp. 10–53' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Applying Krug’s Three Laws & Billboard Design to a Billing Page',
            context:
              'An analytics team audits why admins open 40 weekly support tickets just to download VAT receipts.',
            columns: ['UI Element', 'Question-Mark Pattern', 'Billboard & Three-Laws Fix'],
            rows: [
              {
                label: 'Nav label',
                cells: [
                  'Clever tab "FinOps Hub" forces admins to guess where receipts live.',
                  'Plain convention "Billing & Invoices" erases every question mark.',
                ],
                badge: 'First Law',
                tone: 'green',
              },
              {
                label: 'Intro copy',
                cells: [
                  '85-word happy-talk welcome praising "transparent partnerships."',
                  'Deleted completely; replaced with a 7-word renewal status line.',
                ],
                badge: 'Third Law',
                tone: 'green',
              },
              {
                label: 'Click depth',
                cells: [
                  '18 filters crammed on one screen to meet a rigid 2-click rule.',
                  '3 mindless steps (Billing > Receipts > 2026 PDF) with strong scent.',
                ],
                badge: 'Second Law',
                tone: 'yellow',
              },
              {
                label: 'Click cue',
                cells: [
                  'Flat gray text "Export" hides inside dates and needs hover.',
                  'High-contrast "Download PDF" button sits in a clear action column.',
                ],
                badge: 'Billboard',
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Prevents scanners from stalling on clever internal jargon, bloated welcome paragraphs, and ambiguous links.',
            takeaway:
              'Renaming one cute tab and deleting 80 words of happy talk often cuts support tickets faster than backend rewrites.',
            citations: [
              { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 1–5, pp. 10–53' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'scannability-trunk-test',
        },
        {
          type: 'concept',
          label: 'Wayfinding, mobile & goodwill',
          heading: 'Navigation, The 6-Question Trunk Test, Home Page Big Bang, Mobile & Goodwill',
          body:
            'Digital products lack physical scale or direction, so persistent navigation acts as street signs and reassurance (Ch. 6, pp. 54–83). Keep global navigation everywhere except focused forms (checkout or signup), where only the logo and bare utilities belong. Match every page name to the exact link clicked, highlight bold "You are here" cues, and verify deep pages with Krug’s Trunk Test: dropped blindfolded onto any page, users must answer six orientation questions instantly.\n\nHome Pages must answer four big-picture questions fast (What is this? What can I do? What do they have? Why be here instead of elsewhere?) plus Where do I start? (Ch. 7, pp. 84–100). Pair a concrete tagline (never a vague motto) with strict defense against the Tragedy of the Commons, where departments hijack homepage space for banners.\n\nOn mobile, small screens, zero hover states, and flat design erase clickable affordances (Ch. 10, pp. 146–159). Meanwhile, hiding phone numbers, penalizing formatting quirks, or giving insincere excuses drains each user’s Reservoir of Goodwill (Ch. 11, pp. 164–171). Finally, Accessibility serves blind users who "scan with their ears" (Theofanos and Redish) via quick high-impact fixes (Ch. 12, pp. 172–181):',
          bullets: [
            '6 Trunk Test Questions (Ch. 6, pp. 79–83): Site ID, Page name, Major sections, Local options, "You are here" indicators, and Search.',
            'Home Page & Goodwill (Ch. 7 & 11, pp. 84–100, 164–171): use concrete taglines, block promo turf wars, accept flexible input formats, and surface key answers upfront.',
            'Mobile & Accessibility Basics (Ch. 10 & 12, pp. 146–181): preserve visible tap signifiers without hover, fix usability first, and add alt text, heading tags, keyboard order, and labeled forms.',
          ],
          takeaway:
            'Every deep page must pass all six Trunk Test checks at a glance, protect the Reservoir of Goodwill, keep mobile targets obvious, and work smoothly for screen readers.',
          citations: [
            { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6–7, pp. 54–100' },
            { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 10–12, pp. 146–181' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: '6-Question Trunk Test & Goodwill Audit (Freight Portal)',
            context:
              'A Product Manager prints a deep-linked customs page at arm’s length for a 10-minute Krug pre-launch audit.',
            sections: [
              {
                heading: '1. Trunk Test · Site ID & Link-to-Page Match',
                body: 'Logo sits top-left, but the header reads "Regulatory Intake" after users clicked "Customs Clearance." Rename the header to match the clicked link exactly.',
              },
              {
                heading: '2. Trunk Test · Sections, Local Nav, "You Are Here" & Search',
                body: 'Primary nav and search exist, yet the active tab is faint gray. Upgrade it to a bold filled pill so location is unmistakable.',
              },
              {
                heading: '3. Home Page 4+1 & Tagline Governance',
                body: 'Replace corporate motto "Moving Tomorrow Forward" with "Book and clear ocean freight in 10 minutes," and remove three competing promo banners.',
              },
              {
                heading: '4. Reservoir of Goodwill & Mobile/A11y Check',
                body: 'Move the hidden support phone number into the header, accept hyphenated phone inputs, label mobile filter icons, and add proper H1-H3 tags plus alt text.',
              },
            ],
            whatThisPrevents:
              'Eliminates disorienting deep links, hidden support numbers, flat-design guesswork, and broken screen-reader forms before launch.',
            takeaway:
              'Circle all six Trunk Test elements on a printout in 30 seconds and plug every Goodwill drain immediately.',
            citations: [
              { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6–7, 10–12, pp. 79–100, 146–181' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'eLance Jargon Failure ("RFPs") & The Clear App Gesture Catch-22',
              organization: 'eLance, Clear & ASketch Mobile Apps (Steve Krug)',
              context:
                'Usability testers on freelance marketplace eLance struggled to choose project types, while gesture-driven mobile apps Clear and ASketch hid core navigation.',
              mechanism:
                'eLance used insider jargon ("RFPs") while "Fixed-Price" meant fixed hourly rates, misleading buyers (Ch. 9, pp. 131–136). Clear’s 10-screen tour still left live demo testers unable to navigate between list levels or even reach Help (a Catch-22, pp. 157–158), while ASketch’s hidden controls caused memorability lapses days later (p. 159).',
              outcome:
                'Insider labels and invisible gesture chrome look sleek to creators, but trigger immediate hesitation, Catch-22 dead ends, and memorability failures.',
              citations: [
                { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 131–136; Ch. 10, pp. 157–159' },
              ],
            },
            {
              title: 'The Airline Strike Reservoir of Goodwill Drain',
              organization: 'Commercial Airline Site Case (Steve Krug)',
              context:
                'On the morning of an impending union strike deadline, Krug visited an airline website trying to check whether his upcoming flight would be disrupted.',
              mechanism:
                'Instead of posting a candid notice upfront, the airline omitted any mention of the impending strike across its homepage, press releases, and FAQs while still promoting tickets ("Strike? What strike?").',
              outcome:
                'The airline emptied its Reservoir of Goodwill right when candor mattered most, proving that ignoring urgent customer questions destroys trust.',
              citations: [
                { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 11, pp. 165–166' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Clever Jargon, Floating Headings & Happy Talk',
              symptom:
                'Pages open with 100-word marketing welcomes, mystery labels ("IdeaForge" instead of "Feature Requests"), and headings floating equidistant between sections.',
              spotIt:
                'First-time scanners hesitate over nav tabs or skip intro text without knowing where to click.',
              fixIt:
                'Use plain conventions, anchor headings closer to the text they introduce, and delete half the copy on every screen.',
              citations: [
                { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 1, 3, 5, pp. 14–16, 33–39, 48–53' },
              ],
            },
            {
              name: 'Tragedy of the Homepage Commons, Mobile Flat-Design & Goodwill Drains',
              symptom:
                'Departments crowd the homepage with promo banners, mobile screens strip tap signifiers or rely on hover, and support contacts hide behind picky form rules.',
              spotIt:
                'The homepage fails Krug’s 4+1 checks, mobile users tap static labels, and customers hit rigid formatting errors.',
              fixIt:
                'Enforce one clear entry point and concrete tagline, preserve visible touch signifiers, forgive input formats, and surface key answers upfront.',
              citations: [
                { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 7, 10–11, pp. 94–96, 146–171' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-2-1',
        prompt:
          'A deep-linked HR page shows a faint gray active tab and a heading titled "Talent Mobility" after users clicked "Internal Transfers." Which Krug Ch. 6 Trunk Test failures stand out most?',
        options: [
          {
            id: 'a',
            label:
              'The page lacks a Site ID logo in the top-left corner and hides primary sections behind a dropdown.',
          },
          {
            id: 'b',
            label:
              'The heading breaks link-to-page naming match while the faint active tab weakens the "You are here" cue.',
          },
          {
            id: 'c',
            label:
              'The page omits a global Search box and fails to separate local links from the main utility footer.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'In Krug Ch. 6 (pp. 66–83), every page name must obey the implicit social contract matching the clicked link ("Internal Transfers"), and "You are here" indicators must stand out boldly with high contrast.',
        citations: [{ bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 66–83' }],
      },
    },

    /* ===========================================================
       CHAPTER 02: Slips vs. Mistakes, Swiss Cheese & Double-Diamond
       =========================================================== */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Error Design',
      title: 'Slips vs. Mistakes, Swiss Cheese Defenses & The Double-Diamond Process',
      lead:
        'Scannable screens cut hesitation, but tired or interrupted humans still make errors. Don Norman shows why blaming "human error" hides broken design, why Slips and Mistakes need opposite fixes, and how layered defenses plus the Double-Diamond process prevent severe failures.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Most industrial accidents are caused by human error: estimates range between 75 and 95 percent. How is it that so many people are so incompetent? Answer: They aren’t. It’s a design problem.',
          attribution: 'Don Norman, The Design of Everyday Things (Revised Ed.)',
          citation: {
            bookId: 'design-everyday-things',
            bookShortTitle: 'Design of Everyday Things',
            location: 'Ch. 5, p. 162',
          },
        },
        {
          type: 'concept',
          label: 'Root cause & error taxonomy',
          heading: 'Five Whys Root Cause, Slips vs. Mistakes & Non-Punitive Reporting',
          body:
            'When 75 to 95 percent of industrial accidents get labeled "human error," teams stop investigating once they blame an operator (Norman Ch. 5, pp. 162–167). Sakichi Toyoda’s Five Whys pushes past surface blame to structural causes such as hidden modes or schedule pressure. Five is a guideline rather than a literal count: keep asking why until you uncover a design fix.\n\nPreventing repeat errors requires splitting two opposite cognitive failures (pp. 170–186). A Slip occurs when the goal is right, yet execution misfires subconsciously on autopilot. Ironically, Slips happen more often to experts than novices because experts automate routine steps while thinking ahead. A Mistake happens consciously when a user forms the wrong goal or flawed plan from misleading cues or bad mental models.\n\nSchedule and social pressures magnify both errors (pp. 186–194). Norman contrasts blame cultures with three proven safeguards. Toyota’s Jidoka lets any worker pull the andon cord, Shigeo Shingo’s Poka-yoke foolproofs fixtures, and NASA’s Aviation Safety Reporting System (ASRS) grants confidential immunity for near-miss reports:',
          bullets: [
            'Four Slip Subtypes (pp. 171–179): Capture (frequent habit hijacks a rare detour), Description-Similarity (hitting a lookalike neighbor control), Memory-Lapse (interruption drops a step), and Mode-Error (firing a command in a hidden mode).',
            'Three Mistake Subtypes (pp. 179–186): Rule-Based (applying the wrong stored rule), Knowledge-Based (improvising poorly in a novel crisis), and Memory-Lapse (forgetting key context while planning).',
            'Blameless Error Systems (pp. 186–194): replace retraining memos with Jidoka line stops, Poka-yoke constraints, and ASRS-style non-punitive reporting.',
          ],
          takeaway:
            'Never stop an incident review at "human error": run Five Whys, separate autopilot Slips (common in experts) from conscious Mistakes, and build structural defenses.',
          citations: [
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 162–194' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Classifying Four Production Incidents: Slip vs. Mistake Matrix',
            context:
              'A B2B operations squad stops blaming "careless admins" and classifies four repeat incidents using Norman Ch. 5.',
            columns: ['Observed Incident', 'Classification', 'Cognitive Root Cause', 'Targeted Design Fix'],
            rows: [
              {
                label: 'Senior engineer drops Production table instead of Staging',
                badge: 'Slip',
                cells: [
                  'Mode-Error Slip',
                  'Expert worked on autopilot across two visually identical tabs.',
                  'Add vivid red Production banner, distinct favicon, and typed check.',
                ],
                tone: 'red',
              },
              {
                label: 'Support rep clicks "Delete" right next to "Archive"',
                badge: 'Slip',
                cells: [
                  'Description-Similarity Slip',
                  'Two lookalike gray icons sat 6 pixels apart on one toolbar.',
                  'Separate destructive delete into a menu and add 15-second Undo.',
                ],
                tone: 'yellow',
              },
              {
                label: 'Payroll lead applies domestic tax rule to UK contractors',
                badge: 'Mistake',
                cells: [
                  'Rule-Based Mistake',
                  'Label "Standard Contractor Rule" triggered the wrong stored rule.',
                  'Show live jurisdiction preview and plain rule summary upfront.',
                ],
                tone: 'yellow',
              },
              {
                label: 'On-call lead disables retry queue during gateway outage',
                badge: 'Mistake',
                cells: [
                  'Knowledge-Based Mistake',
                  'Novel outage lacked causal telemetry, causing flawed guesswork.',
                  'Surface live dependency health map with guided safe recovery steps.',
                ],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Guards against shipping generic retraining memos or blind popups that miss whether the failure was a Slip or a Mistake.',
            takeaway:
              'Slips require mode clarity, spatial separation, and Undo; Mistakes require clearer system state and mental-model feedback.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 171–186' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'slips-vs-mistakes-lab',
        },
        {
          type: 'concept',
          label: 'Error-tolerant systems & HCD',
          heading: 'Swiss Cheese Defenses, Error Tactics, Automation Paradox & Double-Diamond',
          body:
            'James Reason’s Swiss Cheese Model shows why disasters rarely stem from one single fault (Ch. 5, pp. 208–210). Every safeguard resembles a slice of cheese with small holes; catastrophe happens when holes align across every layer. Teams counter this by stacking more slices, shrinking holes, and practicing Resilience Engineering so systems adapt and recover during unexpected shocks (pp. 211–213).\n\nNorman details core digital error tactics (pp. 198–206). Apply constraints to block invalid states, build dependable Undo for easy recovery, and run Sensibility Checks to flag implausible numbers (such as a 100x payroll transfer). Treat Confirmation Dialogs carefully: a surprise modal catches Slips by jolting an autopilot user awake, but it fails on expected closures or Mistakes, where users anticipate the prompt and reflexively click "Don’t Save" or "Confirm."\n\nAlso watch for the Paradox of Automation (pp. 213–214): automation handles calm routines well, pulling humans out of the loop until a sudden failure ambushes an unready operator. To catch flaws early, Norman pairs the Double-Diamond process (Discover and Define the problem; Develop and Deliver the solution) with the four-stage iterative Human-Centered Design spiral (Ch. 6, pp. 217–230):',
          bullets: [
            'Undo & Sensibility Checks Beat Blind Modals (pp. 201–206): prioritize reversible actions and range checks; when confirmations are mandatory, show concrete item previews.',
            'Swiss Cheese & Automation Handoffs (pp. 208–214): stack independent safeguards and keep operators continuously aware of active automation modes.',
            'Double-Diamond + Four-Stage HCD Loop (Ch. 6, pp. 217–230): validate the right problem in Diamond One before iterating Observation, Ideation, Prototyping, and Testing in Diamond Two.',
          ],
          takeaway:
            'Stack Swiss Cheese safeguards with Undo and Sensibility Checks, never rely on routine modals to catch Mistakes, keep humans in the automation loop, and solve the right problem in Diamond One.',
          citations: [
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 198–216; Ch. 6, pp. 217–230' },
          ],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'Replacing Blind Modals With Swiss Cheese Layers (Bulk Payout Tool)',
            context:
              'After two admins approved duplicate vendor runs by clicking through a routine popup, the trio redesigns payout safety.',
            sections: [
              {
                heading: 'Slice 1 · Constraints & Mode Separation',
                body: 'Auto-lock already-paid invoice IDs out of selection and tint Sandbox amber so live runs never resemble tests.',
              },
              {
                heading: 'Slice 2 · Automated Sensibility Check',
                body: 'Flag any batch exceeding 2x a vendor’s 90-day average or duplicating amounts within 72 hours right inline.',
              },
              {
                heading: 'Slice 3 · 30-Minute Reversible Undo Window',
                body: 'Hold approved runs in a 30-minute "Pending Release" queue with one-click Cancel instead of firing instant irreversible transfers.',
              },
              {
                heading: 'Slice 4 · Double-Diamond Pre-Test',
                body: 'Observe three controllers during month-end close (Diamond One) before testing two safeguard prototypes (Diamond Two) to verify zero blind-clicking.',
              },
            ],
            whatThisPrevents:
              'Blocks irreversible duplicate payouts caused by habituated confirmation clicks while reducing alert fatigue for finance operators.',
            takeaway:
              'Combine constraints, Sensibility Checks, and reversible Undo windows so no single tired click triggers financial loss.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 198–210; Ch. 6, pp. 217–230' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Airbus Autopilot Mode Error & The 1997 Royal Majesty Grounding',
              organization: 'Aviation Cockpit & Maritime Navigation (Don Norman)',
              context:
                'Modern aircraft and automated cruise ships rely on multi-mode autopilots that cut routine workload, though they require unmistakable mode visibility.',
              mechanism:
                'In an Airbus A320 crash, two descent modes shared the digits "33" for a 3.3-degree angle versus a steep 3,300 feet-per-minute drop, causing a fatal Mode-Error Slip (Ch. 5, pp. 178–179). On the cruise ship Royal Majesty in 1997, a disconnected GPS cable silently shifted navigation into dead-reckoning mode with only tiny letters "dr" on the display for several days (p. 214).',
              outcome:
                'Years of smooth automation lulled the crew out of the loop until the ship ran aground on Cape Cod causing millions in damage, illustrating the Paradox of Automation.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 178–179, 214' },
              ],
            },
            {
              title: 'Norman’s Confirmation Dialog Experiment (Cmd+W Slip vs. Blind "Don’t Save")',
              organization: 'Personal Editor Error Study (Don Norman)',
              context:
                'Software teams routinely attach "Save changes?" modals assuming they prevent data loss across every scenario.',
              mechanism:
                'When Norman pressed Cmd+W by accident (a Slip), the surprise dialog startled him awake and saved his draft. Later, he intentionally closed a temporary note window without noticing his chapter draft was the active window (a Memory-Lapse Slip); expecting the dialog, he skipped reading and clicked "Don’t Save" by reflex (Mistakes, Ch. 5, pp. 204–205).',
              outcome:
                'Confirmation dialogs catch surprise Slips, but fail when users expect the prompt on the wrong target, proving why Undo and autosave outperform routine popups.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 204–205' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Using "Are You Sure?" Modals as a Universal Cure-All',
              symptom:
                'Teams bolt identical confirmation popups onto frequent actions whenever customers complain about accidental edits or deletes.',
              spotIt:
                'Users hit "Confirm" in under half a second without reading, and data-loss tickets keep arriving.',
              fixIt:
                'Ship reversible Undo, autosave, and Sensibility Checks first; reserve confirmations for rare high-stakes actions showing exact affected items.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 201–206' },
              ],
            },
            {
              name: 'Blame-and-Train Root Cause Stops & Skipping Diamond One',
              symptom:
                'Postmortems blame "operator error" without changing the UI, or teams jump straight into Diamond Two mockups for a stakeholder request without validating the real problem.',
              spotIt:
                'The same error recurs next quarter with another expert, or tidy prototypes go unused while spreadsheets survive.',
              fixIt:
                'Run Five Whys to structural fixes, establish blameless ASRS-style reporting, and complete Diamond One observation before prototyping.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 162–167, 186–194; Ch. 6, pp. 217–230' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-2-2',
        prompt:
          'A clinic coordinator intentionally closes a temporary note window while her unsaved patient schedule is the active window, expects the usual "Discard edits?" dialog, and clicks "Discard" by reflex. How does Norman Ch. 5 explain this?',
        options: [
          {
            id: 'a',
            label:
              'It is a Mode-Error Slip caused by ambiguous keyboard shortcuts rather than an expected confirmation prompt.',
          },
          {
            id: 'b',
            label:
              'It is a Knowledge-Based Mistake requiring a Sensibility Check before any confirmation modal can work.',
          },
          {
            id: 'c',
            label:
              'Confirmation modals catch surprise Slips but fail on expected closures and Mistakes, making Undo vital.',
          },
        ],
        correctOptionId: 'c',
        explanation:
          'Norman (Ch. 5, pp. 204–205) shows confirmation dialogs jolt autopilot users out of surprise Slips, but fail when users expect the prompt on the wrong active window (combining a Memory-Lapse Slip with a Mistake). Reversible Undo and autosave prevent permanent loss.',
        citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 201–206' }],
      },
    },

    /* ===========================================================
       CHAPTER 03: DIY Testing & Separating Usability From PMF
       =========================================================== */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'Usability Tests',
      title: 'Ending Religious Debates With DIY Testing & Separating Usability From PMF',
      lead:
        'Heuristics catch big issues on paper, yet builders suffer from Product Blindness: once you memorize your own product, you cannot see it through novice eyes. Chapter 03 combines rapid live testing cadences with the rigor to separate usability friction from Product-Market Fit.',
      blocks: [
        {
          type: 'quote',
          quote:
            'It’s crucial as you conduct your user tests to differentiate between feedback on usability versus product-market fit. Feedback on usability has to do with how easy it is for customers to understand and use your product, whereas feedback on product-market fit has to do with how valuable they find your product.',
          attribution: 'Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 9, p. 163',
          },
        },
        {
          type: 'concept',
          label: 'Rapid DIY & Ramen usability testing',
          heading: 'Ending Religious Debates, 3–8 User Cadences & Moderation Discipline',
          body:
            'Without live tests, teams burn weeks in "religious debates" rooted in the Myth of the Average User (Krug Ch. 8, pp. 102–109). Craft-focused builders clash with hype-focused marketers over personal tastes, but the real answer depends on execution. Watching real people attempt tasks ends deadlocks fast and cures builders’ Product Blindness (Olsen Ch. 9, pp. 143–145).\n\nKrug’s DIY model (Ch. 9, pp. 110–141) tests 3 users one morning a month, streams live to a viewing room, debriefs over lunch, and fixes only the top serious blockers. Ignore minor self-recovering "kayak" bumps and subtract clutter instead of bolting on explanatory banners. For pure usability checks, Krug advises "recruit loosely and grade on a curve" so scheduling never stalls.\n\nDan Olsen and Marty Cagan extend rapid testing into continuous discovery. Olsen’s Ramen User Testing runs blind-scheduled waves of 5 to 8 target customers (+1 no-show buffer) on their own familiar devices with live team viewing instead of unwatched recordings (Ch. 9, pp. 145–160). Cagan tests high-fidelity prototypes pre-code with Product Manager, Designer, and rotating Engineer watching live, keeping quiet and parroting questions (Ch. 50, pp. 243–249). Notably, while Krug and Olsen endorse thinking aloud, Cagan warns that forcing unnatural narration can distort behavior:',
          bullets: [
            'Krug’s Monthly Morning (Ch. 9, pp. 110–141): 3 users/month, same-day lunch triage of top blockers, ignore "kayak" self-recoveries, and remove clutter before adding text.',
            'Olsen’s Ramen User Testing (Ch. 9, pp. 143–160): blind-scheduled waves of 5–8 target users (+1 buffer) on their own devices with live observation over Slack recordings.',
            'Cagan’s Pre-Code Moderation (Ch. 50, pp. 243–249): test clickable prototypes as a trio, parrot user questions neutrally, and avoid forcing awkward think-aloud critiques.',
          ],
          takeaway:
            'Replace opinion debates with regular 3 to 8 user live sessions, cure Product Blindness through trio viewing, and fix top blockers by removing clutter.',
          citations: [
            { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 8–9, pp. 102–141' },
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 143–160' },
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50, pp. 243–249' },
          ],
          practicalExample: {
            artifactKind: 'interview-script',
            title: '60-Minute Usability & Value Test Protocol (Clinic Shift Scheduler)',
            context:
              'A Product Manager, Designer, and rotating Engineer test a clickable clinic shift-scheduling prototype with 6 target nurse managers on their own laptops.',
            sections: [
              {
                heading: 'Minutes 0–5 · Honest Setup on User’s Own Device',
                body: 'Say: "We are testing the prototype, never you. Nothing you click can break it, and blunt criticism helps most. Open the link on your own laptop."',
              },
              {
                heading: 'Minutes 5–12 · Home Page Tour (First Impression)',
                body: 'Ask: "Without clicking, what does this product do, who is it for, and where would you start?" Check Krug’s 4+1 clarity immediately.',
              },
              {
                heading: 'Minutes 12–38 · Three Core Tasks (Zero Rescuing)',
                body: 'Task: "Fill two weekend nurse gaps and resolve one overtime clash." Stay quiet; parrot "Should I click Publish?" with "What would you expect to happen?"',
              },
              {
                heading: 'Minutes 38–52 · Value & Commitment Currency Probe',
                body: 'Ask how it compares to today’s roster sheet, then verify demand by asking for an anonymized shift roster next week (Access) or a paid pilot slot (Money).',
              },
              {
                heading: 'Minutes 52–60 · Lunch Triage (Top 3 Fixes Only)',
                body: 'Ignore 2-second "kayak" stumbles, tag top 3 serious blockers, and assign fixes immediately before Wave 2.',
              },
            ],
            whatThisPrevents:
              'Avoids turning prototype sessions into rescued demos, unread 50-page reports, or polite praise that hides zero demand.',
            takeaway:
              'Run unassisted usability tasks while the interface is fresh, then verify value with real commitment currency before lunch triage.',
            citations: [
              { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 127–141' },
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 153–163' },
              { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–53, pp. 243–262' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'usability-vs-value-matrix',
        },
        {
          type: 'concept',
          label: 'Usability risk vs. value risk',
          heading: 'Separating Usability Feedback From Product-Market Fit Value Proof',
          body:
            'Spotless usability never proves Product-Market Fit, yet bad usability can completely disguise strong value (Olsen Ch. 9, pp. 161–165). When broken UX stalls testers, they cannot reach the core value to judge it. Conversely, an intuitive flow can hit 100 percent completion while solving a non-problem. Olsen’s Table 9.1 sorts every quote into three buckets: Feature Set (PMF), User Experience (usability), and Messaging (copy clarity).\n\nMarty Cagan sequences both risks inside one session (Ch. 50–53, pp. 243–262). Test usability immediately before qualitative value while the screen is unfamiliar. Once users grasp what the product does, test demand through four hard currencies rather than polite praise: Money (pre-order or budget), Reputation (peer or boss intro), Time (ongoing discovery hours), or Access (live data).\n\nThis split also reconciles our authors’ recruiting tension. For pure usability checks, Krug’s loose recruiting works because confusing controls trip almost everyone (Ch. 9, pp. 122–125). Whenever evaluating Value or PMF, loose recruiting creates dangerous false signals, so Olsen (pp. 146–149) and Cagan (Ch. 51, pp. 251–252) require strict behavioral target screeners:',
          bullets: [
            'Olsen’s Table 9.1 Synthesis (pp. 161–165): tag every note as Feature Set (PMF), UX Design (usability), or Messaging before deciding whether to simplify UI or pivot value.',
            'Usability Before Value Sequence (Cagan Ch. 50–51, pp. 243–252): observe unassisted usability first so comprehension is genuine, then probe underlying product value.',
            'Four Hard Value Currencies (Cagan Ch. 53, pp. 260–262): ignore polite compliments; verify willingness to pay through Money, Reputation, Time, or Access.',
            'Recruiting Resolution: recruit loosely only for general usability mechanics (Krug); enforce strict behavioral target screeners whenever evaluating value or PMF (Olsen and Cagan).',
          ],
          takeaway:
            'Bad usability masks strong value while smooth usability never proves PMF; sort notes into Feature Set, UX, and Messaging, and verify value with hard currencies.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 146–149, 161–165' },
            { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–53, pp. 243–262' },
            { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 122–125' },
          ],
          practicalExample: {
            artifactKind: 'quadrant-board',
            title: 'Diagnosing Wave 1 of CargoTrack Freight Dispatch (2×2 Matrix)',
            context:
              'After a 6-user Ramen User Testing wave with freight dispatchers on CargoTrack, a trio maps task completion against Cagan’s four value currencies.',
            quadrants: [
              {
                title: 'High Usability + High Value',
                badge: 'Advance to Delivery',
                tone: 'lime',
                items: [
                  'Dispatchers reassign delayed loads smoothly with zero hints.',
                  'Four of six share live carrier CSVs or book a paid pilot.',
                  'Action: tighten edge cases and move into delivery.',
                ],
              },
              {
                title: 'Low Usability + High Value',
                badge: 'Fix UX First',
                tone: 'yellow',
                items: [
                  'Dispatchers stumble on filter labels but ask when they can buy.',
                  'UI friction slows workflows without weakening urgency.',
                  'Action: fix the top 3 UX blockers and re-test within days.',
                ],
              },
              {
                title: 'High Usability + Low Value',
                badge: 'Pivot Value Prop',
                tone: 'sky',
                items: [
                  'Screens pass the Trunk Test with 100% task completion.',
                  'Dispatchers praise the look but decline CSV data or pilots.',
                  'Action: stop polishing UI and return to Problem Space discovery.',
                ],
              },
              {
                title: 'Low Usability + Low Value',
                badge: 'Unmask Before Pivoting',
                tone: 'blush',
                items: [
                  'Broken navigation stops dispatchers from grasping route alerts.',
                  'Weak value cannot yet be separated from comprehension failure.',
                  'Action: simplify navigation first so Wave 2 tests real demand.',
                ],
              },
            ],
            whatThisPrevents:
              'Keeps squads from killing a strong value proposition over fixable UI friction, or shipping an easy-to-use product nobody pays for.',
            takeaway:
              'Clear obvious UX friction before declaring a Product-Market Fit failure, and demand hard currency before celebrating smooth usability.',
            citations: [
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 161–165' },
              { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–53, pp. 243–262' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Olsen’s Personalized Real-Time News MVP (Three Testing Waves)',
              organization: 'Personalized News App MVP (Dan Olsen)',
              context:
                'Dan Olsen ran three Ramen User Testing waves on a personalized real-time news MVP to evaluate usability and Product-Market Fit.',
              mechanism:
                'Waves 1 and 2 surfaced heavy UX friction around adding topics and filtering feeds, completely obscuring customer opinion on the news concept. Fixing those UX obstacles made Wave 3 smooth and intuitive.',
              outcome:
                'Once Wave 3 cleared usability friction, true Product-Market Fit emerged: testers split into three conflicting segments with incompatible reading habits, letting the team refocus before coding.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 164–165' },
              ],
            },
            {
              title: 'Cagan’s Prototype-First Discovery Cadence (Fixing Friction Between Users)',
              organization: 'Empowered Product Trio Discovery (Marty Cagan)',
              context:
                'Traditional usability labs often run 15 rigid sessions over three weeks and publish a 50-page report that engineers rarely read.',
              mechanism:
                'Cagan’s trios test high-fidelity prototypes with 3 to 5 target users weekly while watching live (Ch. 47, pp. 233–234; Ch. 50, pp. 243–249). When two users stumble on the same confusing label, the Designer fixes the prototype between sessions.',
              outcome:
                'Participant #3 validates the fix that very afternoon, turning slow reporting cycles into fast pre-code learning.',
              citations: [
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 47, pp. 233–234; Ch. 50, pp. 243–249' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Recruiting Loosely When Testing Product Value',
              symptom:
                'A team applies Krug’s hallway-recruiting rule to validate whether enterprise CFOs will pay for a treasury platform.',
              spotIt:
                'Non-target testers complete clicks smoothly yet give meaningless guesses about workflow urgency or budget.',
              fixIt:
                'Recruit loosely only for general usability mechanics; enforce Olsen and Cagan’s behavioral screeners whenever evaluating Value or PMF.',
              citations: [
                { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 122–125' },
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 146–149' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 51, pp. 251–252' },
              ],
            },
            {
              name: 'Rescuing Struggling Testers, Critique Mode & Clutter Banners',
              symptom:
                'Moderators hint after two seconds, ask users to critique fonts like design judges, and slap yellow helper banners onto screens whenever testers miss a button.',
              spotIt:
                'Notes log "needed a tiny hint" while live drop-offs rise and screens grow noisier every release.',
              fixIt:
                'Hold quiet silences, parrot questions neutrally, and apply Krug’s subtraction rule by removing clutter instead of adding copy.',
              citations: [
                { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 139–141' },
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 156–159' },
                { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50, pp. 246–248' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-2-3',
        prompt:
          'Six target customers finish every task on your prototype in two minutes saying "Super intuitive!", but zero will share a sample file or book a paid pilot. What does this prove?',
        options: [
          {
            id: 'a',
            label:
              'Usability risk is low, yet Product-Market Fit value remains unproven because zero commitment currency surfaced.',
          },
          {
            id: 'b',
            label:
              'The prototype still hides severe usability friction that blocked testers from grasping the core flow.',
          },
          {
            id: 'c',
            label:
              'Warm verbal praise paired with 100% task completion confirms Product-Market Fit for full delivery.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Olsen (Ch. 9, pp. 161–165) stresses that smooth usability never proves Product-Market Fit. Cagan (Ch. 53, pp. 260–262) requires hard value currencies (Money, Reputation, Time, or Access) rather than polite compliments.',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 161–165' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 53, pp. 260–262' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'All four authors reject opinion deadlocks and blame-the-user excuses, but they diverge sharply on recruiting rigor, think-aloud moderation, iteration timing, and scope.',
    perspectives: [
      {
        bookShortTitle: "Don't Make Me Think",
        author: 'Steve Krug',
        location: 'Ch. 1–12, pp. 10–181',
        coreStance:
          'Billboard Design 101, 6-question Trunk Test, Reservoir of Goodwill, and monthly DIY testing of 3 loosely recruited users with lunch triage.',
        bestAppliedWhen:
          'Eliminating obvious navigation, copy, mobile, and accessibility snags quickly without waiting for formal labs.',
        blindSpotOrLimit:
          'Loose recruiting and pure usability scope cannot prove Product-Market Fit, willingness to pay, or deep system safety.',
      },
      {
        bookShortTitle: 'Design of Everyday Things',
        author: 'Don Norman',
        location: 'Ch. 5–6, pp. 162–257',
        coreStance:
          'Five Whys RCA, Slip vs. Mistake taxonomy, Swiss Cheese layers (constraints, Undo, Sensibility Checks, cautious modals), Automation Paradox, and Double-Diamond HCD.',
        bestAppliedWhen:
          'Hardening complex or high-stakes workflows where expert Slips, mode confusion, or flawed mental models cause severe damage.',
        blindSpotOrLimit:
          'Focuses on human cognition and safety engineering rather than weekly startup testing logistics or value validation.',
      },
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 9, pp. 143–165',
        coreStance:
          'Blind-scheduled Ramen User Testing in waves of 5–8 strictly screened target customers (+1 buffer) on their own devices, think-aloud prompts, and Table 9.1 three-bucket synthesis.',
        bestAppliedWhen:
          'Running structured MVP iteration waves where UX friction may be disguising true Product-Market Fit signals.',
        blindSpotOrLimit:
          'Wave-based batch iteration moves slightly slower than mid-day tweaks, and think-aloud requires care against artificial critique.',
      },
      {
        bookShortTitle: 'Inspired',
        author: 'Marty Cagan',
        location: 'Ch. 47, 50–53, pp. 233–262',
        coreStance:
          'Trio-observed high-fidelity prototypes pre-code, fixing obvious friction between sessions, quiet parroting (cautioning against forced think-aloud), and usability-before-value checks via four hard currencies.',
        bestAppliedWhen:
          'Continuous empowered discovery where trios must de-risk Usability and Value every week before writing production code.',
        blindSpotOrLimit:
          'Assumes strong Product Design craft in scannability heuristics and cognitive error taxonomy (covered by Krug and Norman).',
      },
    ],
    decisionRule:
      'Design screens to pass Krug’s Billboard and Trunk Test checks and harden risky flows with Norman’s Slip vs. Mistake and Swiss Cheese layers. Recruit loosely only for general usability snags (Krug). Whenever validating Value alongside Usability, enforce strict behavioral screeners (Olsen and Cagan), test prototypes pre-code on users’ own devices, keep narration natural, and demand hard value currency.',
  },

  actionChecklist: {
    intro: 'Embed scannability, error-tolerant design, and rapid usability testing this week with six verifiable habits.',
    items: [
      {
        id: 'pb-3-2-1',
        phase: 'Trunk Test',
        action:
          'Print three deep pages and run Krug’s 6-question Trunk Test at arm’s length, verifying every page name matches the clicked link wording.',
        verification: 'All six orientation elements are unmistakable within 10 seconds with bold "You are here" indicators.',
        citation: { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 79–83' },
      },
      {
        id: 'pb-3-2-2',
        phase: 'Copy & Goodwill',
        action:
          'Cut half the happy talk and instructions on your busiest screen, sharpen your homepage tagline, and fix three Reservoir of Goodwill drains.',
        verification: 'Word count drops at least 40%, inputs accept flexible formats, and support options stay visible.',
        citation: { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 5, 7, 11, pp. 48–53, 88–90, 164–171' },
      },
      {
        id: 'pb-3-2-3',
        phase: 'Error Audit',
        action:
          'Take your last five "user error" tickets, run Five Whys past operator blame, and classify each as a specific Slip or Mistake subtype.',
        verification: 'Every ticket maps to a structural design fix (mode clarity, separation, or feedback) instead of user retraining.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 164–186' },
      },
      {
        id: 'pb-3-2-4',
        phase: 'Safe Recovery',
        action:
          'Audit every "Are you sure?" modal in your core workflow and replace routine popups with reversible Undo toasts, autosave, or Sensibility Checks.',
        verification: 'Routine actions recover in one click without blind modal fatigue, and rare destructive prompts show concrete previews.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 198–206' },
      },
      {
        id: 'pb-3-2-5',
        phase: 'Blind Cadence',
        action:
          'Blind-schedule a monthly morning (3 users for pure usability) or weekly discovery wave (5–8 target users + 1 buffer) tested on users’ own devices.',
        verification: 'Calendar slots are locked ahead of mockups, and Product Manager, Designer, and Engineer watch live.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 150–154' },
      },
      {
        id: 'pb-3-2-6',
        phase: 'Split Debrief',
        action:
          'Run a same-day lunch debrief sorting notes into Feature Set (PMF), UX Design (Usability), and Messaging, checking Money, Reputation, Time, or Access.',
        verification: 'Top 3 UX blockers are separated from PMF pivots before any ticket enters engineering delivery.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 161–165' },
      },
    ],
  },

  nextTopicId: '3.3',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-3-2-1',
        category: 'conceptual',
        prompt:
          'Why does Steve Krug argue that the "three-click rule" misleads teams, and what principle from his Second Law should guide navigation depth instead?',
        options: [
          {
            id: 'a',
            label:
              'Users read detailed help guides on page one whenever links stay within two levels.',
            explanation:
              'Incorrect. Krug’s Third Fact of Life (Ch. 2, pp. 25–27) shows users almost never read help guides; they scan and muddle through screens directly.',
          },
          {
            id: 'b',
            label:
              'Extra clicks work only when every tier repeats identical custom branded label names.',
            explanation:
              'Incorrect. Krug notes (Ch. 3, p. 31) that clarity beats blind consistency, and clever custom labels create question marks that stall scanning.',
          },
          {
            id: 'c',
            label:
              'Click count matters far less than keeping each choice mindless and unambiguous with clear scent.',
            explanation:
              'Correct. Under Krug’s Second Law (Ch. 4, pp. 42–47), citing Pirolli and Card’s scent of information, three mindless clicks beat one confusing click that forces thinking.',
          },
          {
            id: 'd',
            label:
              'Mobile users prefer hidden swipe gestures over multi-step menus to keep layouts empty.',
            explanation:
              'Incorrect. Krug warns (Ch. 10, pp. 155–158) that hiding actions behind invisible gestures hurts learnability and memorability far more than clear taps.',
          },
        ],
        correctOptionId: 'c',
        citations: [{ bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 4, pp. 42–47' }],
      },
      {
        id: 'q-3-2-2',
        category: 'scenario',
        prompt:
          'Review this audit of an insurance portal’s claims page. Which diagnosis best applies Krug’s Trunk Test and Reservoir of Goodwill principles?',
        contextBox: {
          label: 'Audit Snapshot · Claims Deep Link',
          content:
            'A policyholder clicks "Upload Accident Photos" and lands on a page titled "Adjuster Intake Portal." No nav tab highlights her location. Phone support hides inside a PDF footer, and typing dashes into her phone number wipes the form.',
        },
        options: [
          {
            id: 'a',
            label:
              'It breaks link-to-page naming, "You are here" cues, and drains goodwill via rigid input checks.',
            explanation:
              'Correct. Krug Ch. 6 (pp. 66–83) requires matching link and page names plus bold "You are here" cues, while Ch. 11 (pp. 166–169) flags hidden phone support and picky format penalties as Goodwill drains.',
          },
          {
            id: 'b',
            label:
              'It keeps full persistent navigation on a checkout form and exceeds Krug’s three-click depth rule.',
            explanation:
              'Incorrect. Krug explicitly calls the three-click rule a myth (Ch. 4, p. 43), and the core breakdowns here are mismatched page titles, missing location cues, hidden phone numbers, and rigid format checks.',
          },
          {
            id: 'c',
            label:
              'It fails Krug’s Home Page 4+1 Big Bang test because deep links lack a clear 6-word site tagline.',
            explanation:
              'Incorrect. The 4+1 Big Bang test and tagline govern the Home Page (Ch. 7, pp. 89–98), whereas deep task pages rely on Trunk Test navigation cues and courteous input handling.',
          },
          {
            id: 'd',
            label:
              'It violates Billboard Design by grouping related photo controls without bolding every form label.',
            explanation:
              'Incorrect. Visual grouping actually supports scanning (Ch. 3, pp. 33–36), whereas the actual failures are mismatched page titles, missing active-tab highlights, hidden support, and wiping hyphenated numbers.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 66–83; Ch. 11, pp. 166–169' },
        ],
      },
      {
        id: 'q-3-2-3',
        category: 'conceptual',
        prompt:
          'How does Don Norman separate Slips from Mistakes in Chapter 5, and why do experienced experts suffer more Slips than novices?',
        options: [
          {
            id: 'a',
            label:
              'Slips come from wrong high-level goals while Mistakes are minor typos made during routine habits.',
            explanation:
              'Incorrect. This reverses Norman’s definitions (Ch. 5, pp. 170–171): Slips happen when the goal is right yet execution misfires, whereas Mistakes happen when the goal or plan itself is wrong.',
          },
          {
            id: 'b',
            label:
              'Slips happen only under tight schedule pressure while Mistakes happen only when systems crash.',
            explanation:
              'Incorrect. Schedule pressure amplifies both Slips and Mistakes (pp. 186–190), and Mistakes routinely occur in bug-free software when misleading cues distort a user’s mental model.',
          },
          {
            id: 'c',
            label:
              'Slips hit novices lacking training manuals while Mistakes hit experts who skip modal alerts.',
            explanation:
              'Incorrect. Novices pay conscious attention to every step, making them more prone to Knowledge-Based Mistakes and less prone to subconscious autopilot Slips than seasoned experts.',
          },
          {
            id: 'd',
            label:
              'Slips execute a right goal wrongly on autopilot, so experts suffer more than cautious novices.',
            explanation:
              'Correct. Norman (Ch. 5, pp. 170–173) explains that experts automate routine moves subconsciously while thinking ahead, making them far more vulnerable to Capture, Description-Similarity, and Mode-Error Slips.',
          },
        ],
        correctOptionId: 'd',
        citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 170–186' }],
      },
      {
        id: 'q-3-2-4',
        category: 'scenario',
        prompt:
          'Examine this postmortem from an e-commerce pricing outage. Which design and engineering response best follows Norman Chapter 5?',
        contextBox: {
          label: 'Postmortem · Pricing Config Wipe',
          content:
            'A merchandising lead believed she was clearing a draft promo, saw the routine "Confirm bulk clear?" modal she clicks 12 times daily, hit Enter by reflex, and wiped live Q4 store prices. Support logged: "Human error; retrain staff."',
        },
        options: [
          {
            id: 'a',
            label:
              'Keep the routine modal, enlarge its red warning text, and mandate quarterly staff retraining.',
            explanation:
              'Incorrect. Stopping at "human error" and adding louder text to a habituated modal violates Norman’s Five Whys rule and repeats the exact blind-click failure pattern (Ch. 5, pp. 162–167, 204–205).',
          },
          {
            id: 'b',
            label:
              'Run Five Whys, separate Live vs. Draft modes clearly, add a Sensibility Check, and enable Undo.',
            explanation:
              'Correct. Norman (Ch. 5, pp. 164–167, 198–210) replaces blame with Five Whys and stacks Swiss Cheese defenses: clear mode visibility, a Sensibility Check flagging live-price wipes, and reversible Undo.',
          },
          {
            id: 'c',
            label:
              'Delete every confirmation prompt across the admin tool so managers slow down before clicking.',
            explanation:
              'Incorrect. Removing safeguards without adding mode separation, constraints, Sensibility Checks, or Undo strips away Swiss Cheese slices and increases the risk of unrecoverable Slips.',
          },
          {
            id: 'd',
            label:
              'Automate all holiday pricing resets silently in the background so humans never open the pricing UI.',
            explanation:
              'Incorrect. Silent background automation triggers Norman’s Paradox of Automation (Ch. 5, pp. 213–214), leaving operators completely out of the loop when an edge-case pricing rule fails.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 162–167, 198–214' },
        ],
      },
      {
        id: 'q-3-2-5',
        category: 'conceptual',
        prompt:
          'How do Norman’s Paradox of Automation (Ch. 5) and Double-Diamond HCD process (Ch. 6) protect teams from high-confidence failures?',
        options: [
          {
            id: 'a',
            label:
              'They keep humans aware during handoffs and force teams to define the true problem before prototyping.',
            explanation:
              'Correct. The Paradox of Automation warns that silent automation leaves humans unready for rare failures (Ch. 5, pp. 213–214), while Diamond One ensures teams define the right problem before prototyping solutions (Ch. 6, pp. 217–230).',
          },
          {
            id: 'b',
            label:
              'They assume reliable automation reduces operator monitoring risk once Diamond One prototypes clear QA.',
            explanation:
              'Incorrect. Norman’s Paradox of Automation argues the opposite: the more reliable automation becomes, the less prepared out-of-the-loop operators are when it fails, and prototypes belong in Diamond Two.',
          },
          {
            id: 'c',
            label:
              'They treat Diamond One as visual UI prototyping while delegating silent edge-case recovery to scripts.',
            explanation:
              'Incorrect. Diamond One focuses on discovering and defining the root problem before UI prototyping, and delegating rare edge cases silently to automation deepens out-of-the-loop failure risk.',
          },
          {
            id: 'd',
            label:
              'They show that physical Poka-yoke fixtures make iterative user observation unnecessary later.',
            explanation:
              'Incorrect. Even constrained systems fail when mental models diverge; Norman treats iterative Observation, Prototyping, and Testing as continuous necessities across both diamonds.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 213–214; Ch. 6, pp. 217–230' },
        ],
      },
      {
        id: 'q-3-2-6',
        category: 'scenario',
        prompt:
          'Study this three-wave MVP debrief from a personal-finance startup. Applying Olsen Ch. 9 and Cagan Ch. 50–53, what is the accurate conclusion?',
        contextBox: {
          label: 'Testing Synthesis · Waves 1 to 3 (6 Target Users Each)',
          content:
            'Waves 1 & 2: 5 of 6 users stalled connecting bank feeds and misread jargon; value feedback stayed vague. Wave 3 (after UX cleanup): 6 of 6 finished in 90 seconds, yet 4 wanted tax exports, 2 wanted daily alerts, and zero offered a $10/mo pre-order or sample CSV.',
        },
        options: [
          {
            id: 'a',
            label:
              'Wave 3 reached 100% task completion quickly, confirming Product-Market Fit for launch.',
            explanation:
              'Incorrect. Olsen (Ch. 9, pp. 163–165) proves effortless usability never equals Product-Market Fit, and zero commitment currency fails Cagan’s value test (Ch. 53, pp. 260–262).',
          },
          {
            id: 'b',
            label:
              'The squad should have pivoted after Wave 1 instead of wasting time fixing bank-feed UX.',
            explanation:
              'Incorrect. In Waves 1 and 2, heavy UX friction masked underlying demand, just like Olsen’s Personalized News MVP (Ch. 9, pp. 164–165); you must clear UX blockers to read PMF accurately.',
          },
          {
            id: 'c',
            label:
              'Fixing UX in Wave 3 unmasked a split value problem, requiring segment focus first.',
            explanation:
              'Correct. Mirrors Olsen’s Personalized News case (Ch. 9, pp. 164–165) and Cagan Ch. 53 (pp. 260–262): once UX cleared, conflicting segment needs and zero Money/Access currency proved PMF is still missing.',
          },
          {
            id: 'd',
            label:
              'Wave 3 still needs extra tooltip tours and a fourth wave of loosely recruited hallway users.',
            explanation:
              'Incorrect. Task completion is already 6 of 6 in 90 seconds, so tooltips solve nothing, and switching to loosely recruited hallway testers would destroy value-signal validity.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 161–165' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–53, pp. 243–262' },
        ],
      },
      {
        id: 'q-3-2-7',
        category: 'anti-pattern',
        prompt:
          'Audit this Product Manager’s plan for a B2B compliance prototype test. Which diagnosis pinpoints the flaws that will corrupt decisions?',
        contextBox: {
          label: 'Slack Plan · Q3 Prototype Test',
          content:
            'To check whether corporate legal teams will pay $2,000/month, I grabbed 4 friends from marketing next door to skip screening. When anyone pauses 3 seconds, I will hint where to click so they see full value, and we will add yellow helper banners wherever they hesitate.',
        },
        options: [
          {
            id: 'a',
            label:
              'Testing only 4 people instead of 50, running pre-code prototypes, and skipping formal lab rooms.',
            explanation:
              'Incorrect. Testing small waves (3 to 8 users) on pre-code prototypes outside formal labs is exactly what Krug, Olsen, and Cagan endorse; those are strengths, not flaws.',
          },
          {
            id: 'b',
            label:
              'Loose recruiting for a value test, rescuing pauses with hints, and adding clutter banners.',
            explanation:
              'Correct. Loose recruiting invalidates Value/PMF tests (Olsen pp. 146–149; Cagan p. 251). Hinting ruins usability signal (Olsen p. 158; Cagan p. 246), and Krug (p. 139) forbids bolting on clutter banners.',
          },
          {
            id: 'c',
            label:
              'Testing $2,000 pricing too early, running 1-on-1 calls, and streaming prototypes live in Slack.',
            explanation:
              'Incorrect. Running 1-on-1 sessions with live team viewing is best practice, and probing willingness to pay is essential once target buyers actually understand the product.',
          },
          {
            id: 'd',
            label:
              'Skipping a 50-page usability report, asking marketing peers about copy, and pausing 3 seconds.',
            explanation:
              'Incorrect. Skipping bloated reports and holding 3-second silences are positive habits; the defects here are non-target recruiting for PMF, breaking silences with hints, and adding clutter banners.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 122–125, 139–141' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 146–149, 158' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–51, pp. 246–252' },
        ],
      },
      {
        id: 'q-3-2-8',
        category: 'conceptual',
        prompt:
          'Steve Krug, Dan Olsen, and Marty Cagan disagree on specific testing tactics. Which synthesis accurately reconciles their real tensions?',
        options: [
          {
            id: 'a',
            label:
              'Use Cagan’s quiet parroting for every test and enforce strict Olsen screeners even on basic link checks.',
            explanation:
              'Incorrect. While strict screeners protect value tests, Krug (Ch. 9, pp. 120–121) shows loose recruiting works well for pure general usability audits and both Krug and Olsen endorse think-aloud.',
          },
          {
            id: 'b',
            label:
              'Use Krug’s loose recruiting for both usability and PMF value tests, then debrief once a month over lunch.',
            explanation:
              'Incorrect. Olsen (Ch. 9, pp. 148–149, 165) and Cagan (Ch. 51, pp. 251–252) strictly forbid loose recruiting when evaluating Product-Market Fit value, and Cagan fixes obvious snags between sessions.',
          },
          {
            id: 'c',
            label:
              'Krug insists on 8-user strict waves while Olsen and Cagan rely on automated remote lab heatmaps.',
            explanation:
              'Incorrect. This reverses their models: Krug runs 3-user monthly mornings with loose recruiting, Olsen runs 5–8 user waves with strict screeners, and Cagan runs live trio prototype tests.',
          },
          {
            id: 'd',
            label:
              'Recruit loosely only for pure usability, screen strictly for value, and avoid forced narration.',
            explanation:
              'Correct. Reconciles Krug’s loose recruiting for general usability (Ch. 9, pp. 120–121) with Olsen and Cagan’s strict screeners for value (Olsen pp. 148–149; Cagan p. 251). Also honors Cagan’s caution against forced think-aloud (p. 248).',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 113–128' },
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 145–159' },
          { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–51, pp. 243–252' },
        ],
      },
    ],
  },
};
