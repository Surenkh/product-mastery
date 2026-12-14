import type { LessonContent } from '../../types/course';

export const TOPIC_3_1: LessonContent = {
  topicId: '3.1',
  tagline:
    'Bridge the Gulfs of Execution and Evaluation with clear signifiers and constraints, build user experiences bottom-up across the UX Design Iceberg, and resist featuritis before polishing visual surfaces.',
  readingTimeMinutes: 24,

  hook: {
    heading: 'Why Technically Brilliant Products Still Lose Users in the First Ten Seconds',
    problem:
      'Pillar 2 showed how to uncover urgent customer problems and shape a clear value proposition. Yet even validated value collapses when users open your product and cannot tell what to click or what just happened. Don Norman explains the cognitive psychology behind intuitive interaction, while Dan Olsen provides a team process for building usable, delightful UX from the base upward.',
    outcomes: [
      'Diagnose breakdowns across the Gulf of Execution and Gulf of Evaluation using affordances, signifiers, natural mapping, feedback, conceptual models, and Norman’s Seven Stages.',
      'Shift effort from Knowledge in the Head into Knowledge in the World using four design constraints, safe forcing functions, conventions, and sound signifiers.',
      'Build UX bottom-up across Dan Olsen’s four-layer UX Design Iceberg, draft real-copy divergent wireframes, and avoid featuritis and local-maxima hill climbing.',
    ],
    citations: [
      { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1–4, 7' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 7–8, pp. 100–141' },
    ],
  },

  chapters: [
    /* ═══════════════════════════════════════════════════════════
       CHAPTER 01: Gulfs, Signifiers & Conceptual Models
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-1',
      number: '01',
      shortNavLabel: 'Gulfs & Models',
      title: 'Affordances, Signifiers, Conceptual Models & The Seven Stages of Action',
      lead:
        'Before drawing a single screen, Product Managers must understand how human minds interpret unfamiliar objects. Don Norman’s principles reveal why people misread doors, appliances, and software, and how to make the right action obvious.',
      blocks: [
        {
          type: 'quote',
          quote:
            'In design, signifiers are more important than affordances, for they communicate how to use the design. A signifier can be words, a graphical illustration, or just a device whose perceived affordances are unambiguous. Creative designers incorporate the signifying part of the design into a cohesive experience.',
          attribution: 'Don Norman, The Design of Everyday Things',
          citation: {
            bookId: 'design-everyday-things',
            bookShortTitle: 'Design of Everyday Things',
            location: 'Ch. 1, p. 19',
          },
        },
        {
          type: 'concept',
          label: 'The building blocks of discoverability',
          heading: 'Affordances, Signifiers, Natural Mapping, Feedback & The System Image',
          body:
            'Psychologist J. J. Gibson defined an affordance as a relationship between an object’s properties and an agent’s capabilities, not a standalone property. A heavy chair affords lifting to an adult but not to a toddler, while glass creates an anti-affordance by blocking passage while affording sight (Ch. 1, pp. 10–13).\n\nAfter his 1988 edition, designers misused affordance to mean any visible clue. In 2013, Norman corrected that by elevating signifiers: affordances define possible actions, whereas signifiers communicate where and how to act (pp. 13–20). Signifiers can be deliberate (a push plate), accidental (footprints in snow), or misleading (a pull bar on a push-only Norman Door). Three companion elements complete discoverability:',
          bullets: [
            'Natural Mapping: spatial alignment between controls and outcomes, such as the Mercedes-Benz seat-shaped door switch (Fig. 1.7, p. 22) and burner-matched stove knobs (Ch. 3, pp. 113–118).',
            'Feedback: immediate results (within 0.1 seconds) that stay informative, unobtrusive, and prioritized so critical alerts stand out (Ch. 1, pp. 23–25).',
            'System Image Triangle: users form a Mental Model purely from the System Image (screens, shape, labels, and docs), not the hidden Designer’s Model. The System Image carries the entire communication burden (pp. 25–32).',
          ],
          takeaway:
            'Users never see your internal design docs. Every missing signifier, awkward mapping, or slow feedback state fractures the System Image.',
          citations: [
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 10–32; Ch. 3, pp. 113–118' },
          ],
          practicalExample: {
            artifactKind: 'comparison-table',
            title: 'Discoverability Audit: Fixing Broken System Image Cues',
            context:
              'A Product Manager and designer audit three dashboard cues causing Week-1 support tickets.',
            columns: ['UI Element', 'Broken Cue', 'Norman Fix', 'Principle'],
            rows: [
              {
                label: 'Save Link',
                cells: [
                  'Gray text with no border; users assume auto-save.',
                  'High-contrast "Save workflow" button with 0.1s saved toast.',
                  'Signifier & Feedback',
                ],
                tone: 'green',
              },
              {
                label: 'Zone Lights',
                cells: [
                  'Six identical toggle rows labeled Zone A to Zone F.',
                  'Floor-plan layout placing each toggle on its room.',
                  'Natural Mapping',
                ],
                tone: 'green',
              },
              {
                label: 'Locked Field',
                cells: [
                  'White input looks editable yet ignores keystrokes silently.',
                  'Muted read-only row with lock icon and admin note.',
                  'Anti-Affordance',
                ],
                tone: 'green',
              },
            ],
            whatThisPrevents:
              'Prevents teams from masking missing signifiers and silent delays behind help tooltips.',
            takeaway:
              'Fix signifiers, spatial mapping, and 0.1-second feedback before writing longer onboarding docs.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 13–32' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'gulf-seven-stages-explorer',
        },
        {
          type: 'concept',
          label: 'How humans act, feel, and explain failures',
          heading: 'The Seven Stages of Action, Two Gulfs, Three Levels & Blaming the User',
          body:
            'Every interaction moves through Norman’s Seven Stages of Action (Ch. 2, pp. 38–44). A user forms a Goal, crosses the Gulf of Execution (Plan, Specify, Perform) via feedforward, and crosses the Gulf of Evaluation (Perceive, Interpret, Compare) via feedback and a shared conceptual model.\n\nBoth gulfs depend on root goals. Theodore Levitt noted people want a quarter-inch hole, not a drill. Norman pushes further (pp. 42–44): stopping at the hole stops too soon. Ask "Why?" again: they want shelves for books, opening broader solutions.\n\nCognition and emotion also work across three brain levels (pp. 49–56), while hidden rules breed folk theories and self-blame:',
          bullets: [
            'Visceral Level: automatic gut reactions to aesthetics, sound, and immediate feel.',
            'Behavioral Level: learned habits and control when immediate feedback matches expectation.',
            'Reflective Level: conscious judgment, identity, and whether users trust and recommend your product.',
            'Folk Theories & Taught Helplessness: hidden mechanics breed false folk theories, like cranking a thermostat to maximum expecting faster heating (pp. 56–60). Confusing errors like Return versus Enter losing a form cause self-blame and taught helplessness (pp. 61–67).',
          ],
          takeaway:
            'Never blame users for errors or odd workarounds. Trace which of the Seven Stages broke and align Visceral, Behavioral, and Reflective signals inside the System Image.',
          citations: [
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 38–67, 71–72' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Seven-Stage Friction Audit: Mobile Expense Upload',
            context:
              'Field reps abandon 44% of receipt uploads. Five usability tests score breakdowns across Norman’s action cycle.',
            columns: ['Stage', 'Gulf & Level', 'Observed Breakdown', 'Score'],
            rows: [
              {
                label: 'Goal & Plan',
                cells: [
                  'Execution · Reflective',
                  '"Submit Receipt" sits hidden inside a tab labeled "Ledger."',
                  '9/10',
                ],
                tone: 'red',
              },
              {
                label: 'Specify & Perform',
                cells: [
                  'Execution · Behavioral',
                  'Hitting Return submits an incomplete draft instead of moving to Notes.',
                  '8/10',
                ],
                tone: 'red',
              },
              {
                label: 'Perceive & Interpret',
                cells: [
                  'Evaluation · Visceral',
                  'Tapping Send flashes a blank white screen for 3 seconds with zero confirmation.',
                  '9/10',
                ],
                tone: 'red',
              },
              {
                label: 'Compare',
                cells: [
                  'Evaluation · Reflective',
                  'No payout status appears, causing duplicate uploads and user self-blame.',
                  '7/10',
                ],
                tone: 'yellow',
              },
            ],
            whatThisPrevents:
              'Keeps squads from shipping visual reskins while broken Execution labels and silent Evaluation states remain.',
            takeaway:
              'Map every drop-off to Execution feedforward or Evaluation feedback so you repair the exact broken stage.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 38–56, 61–67' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'The GE Two-Compartment Refrigerator vs. Nest Labs Thermostat',
              organization: 'General Electric & Nest Labs (Don Norman)',
              context:
                'Home appliances often hide internal mechanics behind simple dials, creating contradictory user mental models.',
              mechanism:
                'Norman’s GE refrigerator had two dials labeled Fresh Food and Freezer, implying two separate cooling units. Actually, one cooling coil and a shared baffle chilled both compartments, so adjusting one dial unpredictably froze lettuce or thawed ice cream. By contrast, Nest Labs built an explicit System Image: glowing orange for heating, blue for cooling, and black when idle, plus exact time-to-target feedback ("In 15 min").',
              outcome:
                'GE trapped owners in endless guesswork, while Nest aligned user mental models immediately and cured the thermostat valve myth.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 28–31; Ch. 2, pp. 68–69' },
              ],
            },
            {
              title: 'Three Mile Island: Reframing "Human Error" as System Design Error',
              organization: 'Three Mile Island Nuclear Plant (Don Norman)',
              context:
                'After the 1979 Three Mile Island incident, initial investigations blamed control room operators for "human error."',
              mechanism:
                'Norman served on the review committee investigating the accident and showed that a simple mechanical failure had been misdiagnosed because the control rooms were poorly designed, making operator error inevitable.',
              outcome:
                'What initial reports blamed on operator incompetence turned out to be a system design failure, catalyzing Norman’s lifelong push to fix the System Image before blaming users.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, p. 7' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Norman Doors & Invisible Signifiers',
              symptom:
                'Minimalist screens strip borders, shadows, and clear action verbs until users cannot tell what is clickable, draggable, or disabled.',
              spotIt:
                'Test participants hover aimlessly over headers or click static status pills expecting buttons.',
              fixIt:
                'Use deliberate signifiers (shape, contrast, action labels) for interactive elements and clear anti-affordances for read-only states.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 13–20' },
              ],
            },
            {
              name: 'Blaming Users for System Image Failures',
              symptom:
                'Teams dismiss recurring mistakes as user carelessness and write longer help articles instead of fixing misleading screens.',
              spotIt:
                'Support docs warn customers "Do not hit Return inside field two" or "Read the setup guide first."',
              fixIt:
                'Treat repeated user errors as design bugs: expose the true conceptual model in the System Image and deliver 0.1-second feedback.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 7, 31; Ch. 2, pp. 61–67' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-1-1',
        prompt:
          'Why did Don Norman’s GE two-compartment refrigerator cause constant user frustration despite offering two clearly labeled temperature controls?',
        options: [
          {
            id: 'a',
            label:
              'Its two dials suggested independent cooling units, creating a misleading System Image that clashed with the hidden single-coil baffle.',
          },
          {
            id: 'b',
            label:
              'Its mechanical dials lacked digital LED readouts, preventing owners from seeing exact degree targets during routine kitchen use.',
          },
          {
            id: 'c',
            label:
              'Its fresh-food compartment lacked physical shelving constraints, allowing heavy containers to block airflow vents near the back wall.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'The refrigerator’s System Image implied two independent temperature controls, so users built a false mental model. Because one cooling unit and a shared baffle actually controlled both compartments, turning one dial altered both sections unpredictably (Norman Ch. 1, pp. 28–31).',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 28–31' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 02: Knowledge in the World & Four Design Constraints
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-2',
      number: '02',
      shortNavLabel: 'Constraints',
      title: 'Knowledge in the Head vs. the World & Four Design Constraints',
      lead:
        'Once you spot breakdowns across the Two Gulfs, lower the memory burden on users. Norman shows how shifting rules from human memory into visible cues, constraints, forcing functions, and sound keeps workflows fast and safe.',
      blocks: [
        {
          type: 'quote',
          quote:
            'We bridge the Gulf of Execution through the use of signifiers, constraints, mappings, and a conceptual model. We bridge the Gulf of Evaluation through the use of feedback and a conceptual model.',
          attribution: 'Don Norman, The Design of Everyday Things',
          citation: {
            bookId: 'design-everyday-things',
            bookShortTitle: 'Design of Everyday Things',
            location: 'Ch. 2, p. 40',
          },
        },
        {
          type: 'concept',
          label: 'Designing for real human memory',
          heading: 'Knowledge in the Head vs. Knowledge in the World & Prospective Reminders',
          body:
            'When Norman borrowed a colleague’s Saab, he could not remove the ignition key because a hidden interlock required shifting into reverse first (Ch. 3, p. 74). That rule lived strictly as Knowledge in the Head instead of Knowledge in the World.\n\nMemory splits into declarative knowledge ("knowledge of" facts, easy to state yet easy to forget) and procedural knowledge ("knowledge how" practiced skills, fast once learned; pp. 78–79). Table 3.1 (pp. 109–111) outlines the tradeoff: Knowledge in the World requires zero study and reminds on sight, while Knowledge in the Head is fast once memorized yet fails under interruption.\n\nPeople also achieve precise behavior from imprecise knowledge (pp. 75–82). In Nickerson and Adams’s 1979 penny study (p. 75), adults could not recall exact penny layouts because copper color and small size already separated pennies from silver coins. Uniform green US bills force close reading, whereas Euro notes encode value through distinct sizes and colors.',
          bullets: [
            'Arbitrary vs. Meaningful Memory (pp. 98–100): arbitrary rules decay rapidly, whereas meaningful mappings stick. Professor Sayeki taught a confusing motorcycle turn switch by linking thumb motion to natural handlebar shoulder tilt.',
            'Prospective Memory Reminders (pp. 107–108): effective future reminders need both a Signal (alerting you that something is due) and a Message (stating what to do). A finger string gives only a signal; a note inside a drawer gives only a message.',
            'Context-Bound Reminders: placing your car keys underneath a library book you must return tomorrow unites both Signal and Message right at departure.',
          ],
          takeaway:
            'Put enough Knowledge in the World to guide infrequent tasks on sight, keep shortcuts optional for experts, and pair every reminder with both a timely signal and a clear message.',
          citations: [
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, pp. 74–82, 98–100, 107–111' },
          ],
          practicalExample: {
            artifactKind: 'quadrant-board',
            title: 'Memory-Load Redesign: Quarterly Payroll Tax Filing',
            context:
              'A fintech squad redesigns a payroll tax flow owners open four times a year.',
            quadrants: [
              {
                title: 'Knowledge in the World',
                badge: 'Default',
                tone: 'sky',
                items: [
                  'Inline example ("12-3456789") beside the EIN input.',
                  'Size- and color-distinct Tax Owed vs. Refund cards.',
                ],
              },
              {
                title: 'Knowledge in the Head',
                badge: 'Experts',
                tone: 'lime',
                items: [
                  'Shortcuts shown beside menu actions for repeat CPAs.',
                  'Saved filing presets auto-filling recurring state accounts.',
                ],
              },
              {
                title: 'Signal + Message',
                badge: 'Reminders',
                tone: 'gold',
                items: [
                  'Signal: 72-hour calendar alert plus red header badge.',
                  'Message: "Approve Q2 Form 941 ($4,820) by Friday 5:00 p.m."',
                ],
              },
              {
                title: 'Head-Only Traps Cut',
                badge: 'Removed',
                tone: 'blush',
                items: [
                  'Cut hidden Saab-style rule blocking submit from another tab.',
                  'Replaced raw IRS box codes ("Line 5e") with plain labels.',
                ],
              },
            ],
            whatThisPrevents:
              'Protects occasional quarterly filers from memorizing hidden rules while keeping expert bookkeepers fast.',
            takeaway:
              'Put key rules on screen for rare tasks, and pair Signal with Message in every reminder.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, pp. 74–82, 107–111' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'constraints-forcing-functions',
        },
        {
          type: 'concept',
          label: 'Guiding action without instructions',
          heading: 'Four Kinds of Constraints, Forcing Functions, Conventions & Sound Signifiers',
          body:
            'Constraints narrow possible actions so users succeed without manuals. Norman illustrates all four types with a 15-piece Lego police motorcycle (Ch. 4, pp. 123–130), where physical fit, culture, meaning, and logic rule out wrong moves.\n\nFor severe errors, designers use forcing functions (pp. 141–145), where failing one step blocks the next dangerous move. Yet Norman warns that annoying forcing functions get sabotaged, like propping fire doors open. Cultural conventions (pp. 145–149) and sound signifiers (pp. 155–161) also govern safety:',
          bullets: [
            'Four Constraints (Lego Motorcycle, pp. 123–130): Physical (studs fit matching holes) and Cultural (red taillights sit at the rear). Semantic (the rider faces forward) and Logical (one leftover piece fits one leftover gap).',
            'Interlocks, Lock-ins & Lockouts (pp. 141–145): Interlocks enforce sequence (microwave cuts power when opened). Lock-ins prevent premature exit ("Save changes?" dialogs; Saab reverse-gear key lock). Lockouts block danger (ground-floor fire gates stopping evacuees from entering basements).',
            'Conventions (pp. 145–149): Destination-Control Elevators boost throughput by collecting floors in the lobby. Removing inside buttons broke deep cultural expectations until clear lobby signifiers appeared.',
            'Sound as Signifiers ("When Silence Kills", pp. 155–161): silent electric motors removed engine audio pedestrians rely on. BMW acoustic tests and NHTSA standards required audible cues below roughly 30 km/h.',
          ],
          takeaway:
            'Layer physical, cultural, semantic, and logical constraints so correct use feels effortless. Reserve forcing functions for true hazards, and honor established conventions and sound cues.',
          citations: [
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 123–130, 141–149, 155–161' },
          ],
          practicalExample: {
            artifactKind: 'checklist-audit',
            title: 'Constraint & Forcing Function Audit: Cloud Production Console',
            context:
              'After an engineer accidentally wiped staging thinking it was a local sandbox, the platform team audits destructive actions.',
            sections: [
              {
                heading: 'Physical, Cultural & Logical Constraints',
                body: 'Separate production clusters under a crimson header banner, disable invalid combinations upfront, and logically hide "Delete Cluster" while live traffic is active.',
              },
              {
                heading: 'Targeted Interlock, Lock-in & Lockout',
                body: 'Interlock: require maintenance mode before delete unlocks. Lock-in: preserve unsaved migration drafts on tab close. Lockout: block delete completely for non-owner roles.',
              },
              {
                heading: 'Bypass-Risk Check',
                body: 'Remove pointless "Are you sure?" modals from harmless tag edits so engineers never build blind habits that click through real production warnings.',
              },
            ],
            whatThisPrevents:
              'Eliminates accidental production wipes while keeping everyday safe edits fast enough that engineers never bypass safeguards.',
            takeaway:
              'Save strong forcing functions for irreversible risks; if every safe click triggers a warning, users stop reading.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 123–130, 141–145' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'The French 10-Franc Coin Cancellation in Nine Weeks',
              organization: 'French National Mint (Don Norman)',
              context:
                'In October 1986, France launched a redesigned 10-franc coin for everyday cash transactions.',
              mechanism:
                'The coin closely matched the existing half-franc coin in size, weight, and silver-gray color. Because shoppers rely on fast perceptual cues rather than reading small numbers, constant mix-ups broke out nationwide.',
              outcome:
                'Public backlash forced the government to suspend the coin in five weeks and cancel it four weeks later.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, p. 80' },
              ],
            },
            {
              title: 'Destination-Control Elevators & Silent Electric Vehicles',
              organization: 'High-Rise Elevators & BMW / NHTSA (Don Norman)',
              context:
                'Smart elevator grouping and whisper-quiet electric motors delivered real engineering wins while stripping familiar human cues.',
              mechanism:
                'Destination-control elevators improved building throughput yet startled riders when inside floor buttons vanished without clear lobby guidance. Likewise, silent EVs removed engine sound cues for pedestrians, prompting BMW sound studies and NHTSA warning standards below 30 km/h.',
              outcome:
                'Engineering breakthroughs fail humans when they quietly erase cultural conventions or natural auditory signifiers without replacement cues.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 146–149, 157–161' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Overloading Knowledge in the Head',
              symptom:
                'Apps hide monthly tasks behind unlabeled icons, arbitrary codes, or invisible rules like the Saab reverse-gear interlock.',
              spotIt:
                'Returning users forget basic workflows after two weeks and ask support where core actions live.',
              fixIt:
                'Shift key rules into visible labels, inline examples, and contextual constraints so users recognize steps on sight.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, pp. 74, 109–111' },
              ],
            },
            {
              name: 'Breaking Cultural Conventions Without Clear Signifiers',
              symptom:
                'Teams invert familiar navigation, warning colors, or scrolling habits for novelty without clear feedforward cues.',
              spotIt:
                'Experienced users stumble worse on the redesigned screen than on the legacy version.',
              fixIt:
                'Respect shared conventions unless the gain is huge, and pair any necessary change with unmistakable signifiers and safe recovery.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 145–149' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-1-2',
        prompt:
          'A software deployment tool prevents engineers from clicking "Publish to Production" unless automated security checks have passed. Which type of forcing function is this?',
        options: [
          {
            id: 'a',
            label:
              'A lock-in that keeps the deployment tab open so engineers cannot accidentally lose unsaved release notes.',
          },
          {
            id: 'b',
            label:
              'An interlock that enforces a required sequence of steps before allowing the hazardous publish action to run.',
          },
          {
            id: 'c',
            label:
              'A cultural constraint that relies on shared engineering habits rather than technical rules inside the interface.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'An interlock forces operations to occur in a strict sequence (just as a microwave cuts power when opened or a car requires the brake before shifting out of Park). Lock-ins prevent premature exit from an active task, while cultural constraints rely on learned conventions rather than enforced blocks (Norman Ch. 4, pp. 141–145).',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 141–145' },
        ],
      },
    },

    /* ═══════════════════════════════════════════════════════════
       CHAPTER 03: UX Design Iceberg, Copy & Innovation Tension
       ═══════════════════════════════════════════════════════════ */
    {
      id: 'ch-3',
      number: '03',
      shortNavLabel: 'UX Iceberg',
      title: 'The UX Design Iceberg, Copy & Incremental vs. Radical Innovation',
      lead:
        'Norman explains the cognitive mechanics inside every interaction. Dan Olsen turns those mechanics into a bottom-up four-layer team process, while Norman’s warning on featuritis and hill climbing keeps squads from polishing a dead end.',
      blocks: [
        {
          type: 'quote',
          quote:
            'Strong usability helps avoid a poor UX, but it is not enough to deliver a great UX. Usability answers the question, “Can customers use your product?” Delight answers the question, “Do customers enjoy using your product?”',
          attribution: 'Dan Olsen, The Lean Product Playbook',
          citation: {
            bookId: 'lean-product-playbook',
            bookShortTitle: 'Lean Product Playbook',
            location: 'Ch. 8, p. 114',
          },
        },
        {
          type: 'concept',
          label: 'Building UX from the base upward',
          heading: 'Dan Olsen’s UX Design Iceberg, Usability vs. Delight, Copy & The A-Team',
          body:
            'Dan Olsen’s Law of Usability (Ch. 8, p. 113) states that the harder a product is to use, the fewer customers persist. Easier products widen adoption immediately.\n\nOlsen pairs Usability ("Can customers use your product?") with Delight ("Do customers enjoy using your product?", pp. 112–116), echoing Norman’s Visceral and Reflective levels. Olsen’s four-layer UX Design Iceberg (pp. 111–141) builds strictly bottom-up:',
          bullets: [
            '1. Conceptual Design (pp. 116–118): the core organizing metaphor, like Quicken’s paper checkbook register.',
            '2. Information Architecture (pp. 118–122): navigation and grouping validated with sitemaps and card sorting.',
            '3. Interaction Design (pp. 122–131): user-product dialogue across flowcharts, modes, states, feedback, and wireframes.',
            '4. Visual Design (pp. 131–140): color, typography, iconography, and 12-column grids above the waterline.',
            'Copy Is UX & The A-Team (pp. 140–141): clear copy guides decisions inside the UI, delivered by Product Management, Interaction Design, Visual Design, and Front-End Development.',
          ],
          takeaway:
            'Polishing colors above the waterline cannot rescue a broken Conceptual Design or Information Architecture underneath. Climb Olsen’s Iceberg bottom-up with the full A-Team.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 111–141' },
          ],
          practicalExample: {
            artifactKind: 'matrix-score',
            title: 'Bottom-Up Iceberg Audit: Why a Benefits Portal Refresh Stalled',
            context:
              'An HR tech team spent two months refreshing fonts and icons, yet enrollment completion stayed stuck at 51%.',
            columns: ['Iceberg Layer', 'Team Effort', 'Real User Diagnosis', 'Score'],
            rows: [
              {
                label: '4. Visual Design',
                cells: [
                  '80% of hours on 12-column grid, icons, and palette.',
                  'Users liked the look yet still dropped off on Step 2.',
                  '8/10',
                ],
                tone: 'green',
              },
              {
                label: '3. Interaction Design',
                cells: [
                  'Kept legacy 14-field form with no live cost preview.',
                  'Employees feared picking wrong plans without paycheck feedback.',
                  '4/10',
                ],
                tone: 'yellow',
              },
              {
                label: '2. Info Architecture',
                cells: [
                  'Used internal HR codes ("FSA-Tier2") with zero card sorting.',
                  '8 of 10 employees failed to locate dental deductibles.',
                  '3/10',
                ],
                tone: 'red',
              },
              {
                label: '1. Conceptual Design',
                badge: 'Broken Base',
                cells: [
                  'Modeled as a static paperwork binder instead of guided choice.',
                  'Switching to guided Q&A lifted completion from 51% to 84%.',
                  '2/10',
                ],
                tone: 'red',
              },
            ],
            whatThisPrevents:
              'Avoids repainting visual surfaces while broken mental models and internal-jargon navigation sink conversion.',
            takeaway:
              'When visual refreshes fail to lift activation, diagnose Conceptual Design, IA, and Interaction flows bottom-up.',
            citations: [
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 111–131' },
            ],
          },
        },
        {
          type: 'visual',
          visualId: 'ux-design-iceberg',
        },
        {
          type: 'concept',
          label: 'Prototyping smartly & resisting bloat',
          heading: 'Real-Copy Wireframes, Divergent Exploration, Featuritis & Hill Climbing',
          body:
            'Dan Olsen advises starting with lightweight wireframes before high-fidelity visual mockups (Ch. 7, pp. 100–105; Ch. 8, pp. 127–129). Always write real copy instead of lorem ipsum inside wireframes, because dummy text hides awkward headings and confusing labels. Generate multiple divergent conceptual sketches before converging on one flow to refine.\n\nAfter launch, Don Norman warns of two long-term traps. First, featuritis (creeping featurism; Ch. 7, pp. 261–264) piles on requested options until complexity buries usability. Second, Norman’s hill-climbing metaphor (pp. 279–282) exposes a structural limit of pure iterative testing:',
          bullets: [
            'Real Copy & Divergent Sketches (Olsen Ch. 7–8, pp. 100–105, 127–129): test 2 to 3 distinct wireframe concepts with authentic labels and error copy before locking one direction.',
            'Featuritis (Norman Ch. 7, pp. 261–264): competitive feature checklists win spec comparisons while quietly wrecking conceptual simplicity and onboarding speed.',
            'Incremental Hill Climbing vs. Radical Innovation (Norman Ch. 7, pp. 279–282): iterative testing climbs steadily to the top of your current hill, yet can trap you on a local maximum. Radical innovation steps into the valley to jump onto a taller hill by rethinking the conceptual model, then climbs that new hill incrementally.',
          ],
          takeaway:
            'Explore divergent real-copy wireframes before visual polish, prune featuritis regularly, and ask whether a taller conceptual hill sits across the valley.',
          citations: [
            { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 7, pp. 100–105; Ch. 8, pp. 127–129, 140' },
            { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 261–264, 279–282' },
          ],
          practicalExample: {
            artifactKind: 'decision-memo',
            title: 'UX Reset Memo: Escaping Featuritis & Hill Climbing',
            context:
              'An analytics app grew to 28 toolbar buttons over three years. Sales asks for 6 more filters while activation fell 18%.',
            sections: [
              {
                heading: 'Diagnosis: Local-Maximum Bloat',
                body: 'Sprints kept tweaking filters (hill climbing), yet 70% of new buyers only want a weekly anomaly summary.',
              },
              {
                heading: 'Decision: Three Divergent Real-Copy Wireframes',
                body: 'Freeze new filters. Sketch three divergent models (Guided Cards, Weekly Digest, Split Canvas) using real metrics and zero lorem ipsum.',
              },
              {
                heading: 'Pruning Commitment',
                body: 'Move 14 rare filters (under 1.5% weekly use) into an Advanced Drawer to restore simple clarity.',
              },
            ],
            whatThisPrevents:
              'Guards against turning a focused tool into a cluttered cockpit on a dated conceptual model.',
            takeaway:
              'Pair divergent real-copy wireframes with regular pruning so teams jump to taller conceptual hills.',
            citations: [
              { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 261–264, 279–282' },
              { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 7, pp. 100–105; Ch. 8, pp. 127–129' },
            ],
          },
        },
        {
          type: 'stories',
          items: [
            {
              title: 'Intuit Quicken ("47th Mover Advantage") & TurboTax EasyStep vs. Forms Mode',
              organization: 'Intuit (Dan Olsen)',
              context:
                'Intuit entered personal finance behind 46 rivals and later tackled intimidating US paper tax filings.',
              mechanism:
                'Quicken anchored Conceptual Design to a familiar paper checkbook register instead of accounting journals. TurboTax added EasyStep, a friendly Q&A interview translating tax law into simple choices, while keeping Forms Mode available for experienced filers.',
              outcome:
                'Quicken climbed from #47 to category leader, and TurboTax’s dual-mode flow proved how to pair novice usability with expert speed.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 7–8; Ch. 8, pp. 117, 124–125' },
              ],
            },
            {
              title: 'Featuritis Strikes Lego: From 15 Pieces to 29 Pieces',
              organization: 'The Lego Group (Don Norman)',
              context:
                'In 1988, Norman praised a 15-piece Lego police motorcycle whose natural constraints required zero instructions.',
              mechanism:
                'By his 2013 edition, added decorative details had inflated the comparable Lego police motorcycle to 29 pieces. Natural constraints no longer sufficed alone, so the set now required a printed instruction booklet.',
              outcome:
                'Even legendary design companies drift into creeping featurism unless Product Managers actively protect core simplicity.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 262–263' },
              ],
            },
          ],
        },
        {
          type: 'mistakes',
          items: [
            {
              name: 'Polishing Visual Design Over Broken Conceptual Design',
              symptom:
                'Critiques debate colors, icons, and shadows while users remain confused by the core mental model and navigation underneath.',
              spotIt:
                'A full visual redesign wins internal praise yet leaves activation and task completion flat.',
              fixIt:
                'Validate Conceptual Design, card-sorted IA, and real-copy Interaction wireframes before starting Visual Design polish.',
              citations: [
                { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 115–131, 140' },
              ],
            },
            {
              name: 'Creeping Featurism & Local-Maxima Hill Climbing',
              symptom:
                'Every quarter adds rival checkboxes and settings while incremental usability tests produce shrinking gains.',
              spotIt:
                'Core flows inflate from 15-piece simplicity into 29-piece manuals while new-user activation slides.',
              fixIt:
                'Run regular pruning reviews, tuck rare options into progressive disclosure, and ask root "Why?" questions to spot taller hills.',
              citations: [
                { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 261–264, 279–282' },
              ],
            },
          ],
        },
      ],
      quickCheck: {
        id: 'qc-3-1-3',
        prompt:
          'When Dan Olsen advises teams to build UX bottom-up across the UX Design Iceberg, why must Conceptual Design and Information Architecture precede Visual Design?',
        options: [
          {
            id: 'a',
            label:
              'Because surface styling cannot rescue a confusing mental model or broken navigation hierarchy underneath the waterline.',
          },
          {
            id: 'b',
            label:
              'Because visual designers rarely participate in customer discovery and only join the A-Team right before launch week.',
          },
          {
            id: 'c',
            label:
              'Because visual grids lock layout widths before card sorting can validate whether users find core workflows.',
          },
        ],
        correctOptionId: 'a',
        explanation:
          'Each upper layer of Olsen’s UX Design Iceberg depends directly on the layers below it. Polishing typography, color, and grids above the waterline cannot save a product whose Conceptual Design or Information Architecture confuses customers (Olsen Ch. 8, pp. 115–131).',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 115–131' },
        ],
      },
    },
  ],

  authorComparison: {
    intro:
      'Don Norman and Dan Olsen both center product design on human understanding from two angles: cognitive error prevention versus cross-functional product-market execution.',
    perspectives: [
      {
        bookShortTitle: 'Design of Everyday Things',
        author: 'Don Norman',
        location: 'Ch. 1–4, 7',
        coreStance:
          'Cognitive-safety lens: aligns Designer and User models via System Image, Seven Stages, Knowledge in the World, constraints, forcing functions, and Visceral-Behavioral-Reflective emotion.',
        bestAppliedWhen:
          'Diagnosing user errors, designing high-stakes flows, auditing feedback latency, or challenging featuritis and hill climbing.',
        blindSpotOrLimit:
          'Focuses on interaction psychology more than commercial PMF prioritization, A-Team staffing roles, or sprint wireframing rituals.',
      },
      {
        bookShortTitle: 'Lean Product Playbook',
        author: 'Dan Olsen',
        location: 'Ch. 7–8, pp. 100–141',
        coreStance:
          'Commercial UX-execution lens: translates MVP scope bottom-up across the four-layer UX Design Iceberg, balancing Usability and Delight with real-copy divergent wireframes and the A-Team.',
        bestAppliedWhen:
          'Running design reviews, card sorting, wireframing, aligning Product Management with design and front-end engineering, and lifting conversion.',
        blindSpotOrLimit:
          'Lighter on cognitive error taxonomies, physical or auditory forcing functions, and local-maxima limits of incremental usability iteration.',
      },
    ],
    decisionRule:
      'Use Dan Olsen’s bottom-up UX Design Iceberg and divergent real-copy wireframes to guide your A-Team from MVP scope to testable software. Then apply Don Norman’s Two Gulfs, Constraints, Forcing Functions, and anti-featuritis checks to protect System Image clarity.',
  },

  actionChecklist: {
    intro:
      'Run these six UX checks on your active product flow this week, marking each item done only after verifying real evidence.',
    items: [
      {
        id: 'pb-3-1-1',
        phase: 'Gulf Audit',
        action:
          'Watch three first-time users across Norman’s Seven Stages, logging every Gulf of Execution hesitation and every Gulf of Evaluation pause slower than 0.1 seconds.',
        verification: 'Written table links each drop-off to a specific Execution or Evaluation fix.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1–2, pp. 13–25, 38–40' },
      },
      {
        id: 'pb-3-1-2',
        phase: 'System Image Check',
        action:
          'Ask five target users to explain how your feature works without coaching, then compare their folk theories against your Designer’s Model.',
        verification: 'At least four of five users explain core behavior accurately without manual help.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 25–32; Ch. 2, pp. 56–60' },
      },
      {
        id: 'pb-3-1-3',
        phase: 'Constraints & Safety',
        action:
          'Audit your highest-risk user action to add constraints plus a targeted interlock, lock-in, or lockout while removing nagging popups from harmless edits.',
        verification: 'High-risk mistakes are blocked structurally while low-risk actions remain undoable.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 123–130, 141–145' },
      },
      {
        id: 'pb-3-1-4',
        phase: 'Iceberg Review',
        action:
          'Structure your next design critique to approve Conceptual Design, card-sorted Information Architecture, and Interaction states before debating colors or icons.',
        verification: 'Review notes sign off on bottom three Iceberg layers before Visual Design starts.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 115–131' },
      },
      {
        id: 'pb-3-1-5',
        phase: 'Copy & Divergence',
        action:
          'Replace all lorem ipsum in active wireframes with real headlines, button verbs, and error copy, comparing at least two divergent sketches before converging.',
        verification: 'Zero placeholder text remains and at least two conceptual flows were compared.',
        citation: { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 7, pp. 100–105; Ch. 8, pp. 127–129, 140' },
      },
      {
        id: 'pb-3-1-6',
        phase: 'Featuritis Prune',
        action:
          'Audit your busiest screens for creeping featurism, tuck rarely used controls behind progressive disclosure, and ask root "Why?" to check for taller hills.',
        verification: 'Quarterly roadmap includes at least one simplification alongside new additions.',
        citation: { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 261–264, 279–282' },
      },
    ],
  },

  nextTopicId: '3.2',

  masteryCheck: {
    passingPercentage: 80,
    questions: [
      {
        id: 'q-3-1-1',
        category: 'conceptual',
        prompt:
          'Why did Don Norman revise his 1988 terminology in the 2013 edition of The Design of Everyday Things to emphasize signifiers over affordances?',
        options: [
          {
            id: 'a',
            label:
              'Because digital touchscreens lack real physical properties, making Gibson’s concept of affordances obsolete in modern apps.',
            explanation:
              'Incorrect. Digital devices still have real affordances (screens afford tapping, scrolling, and reading); Norman clarified terminology rather than discarding affordances.',
          },
          {
            id: 'b',
            label:
              'Because affordances define possible actions, whereas signifiers explicitly communicate where and how users should act.',
            explanation:
              'Correct. Norman (Ch. 1, pp. 13–19) explains that designers misused affordance when they meant visible cues; signifiers carry the actual communication burden in design.',
          },
          {
            id: 'c',
            label:
              'Because affordances apply strictly to industrial hardware products, whereas signifiers apply strictly to graphical user labels.',
            explanation:
              'Incorrect. Both affordances and signifiers exist across physical and digital products, from glass doors and footprints in snow to buttons and sound alerts.',
          },
          {
            id: 'd',
            label:
              'Because signifiers replace the need for feedback and conceptual models once every primary control carries a clear text label.',
            explanation:
              'Incorrect. Signifiers help bridge the Gulf of Execution, yet users still require immediate feedback and a coherent conceptual model to cross the Gulf of Evaluation.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 10–20' },
        ],
      },
      {
        id: 'q-3-1-2',
        category: 'conceptual',
        prompt:
          'In Norman’s System Image model and Two Gulfs framework, how do teams bridge the Gulf of Execution versus the Gulf of Evaluation?',
        options: [
          {
            id: 'a',
            label:
              'Execution relies on immediate status alerts after clicking, while Evaluation relies on deliberate signifiers and spatial controls.',
            explanation:
              'Incorrect. This reverses the two halves of the action cycle: signifiers and mappings guide Execution beforehand, while feedback supports Evaluation afterward.',
          },
          {
            id: 'b',
            label:
              'Both gulfs are bridged primarily by detailed onboarding manuals that teach the internal Designer’s Model before first login.',
            explanation:
              'Incorrect. Norman stresses that designers cannot talk directly to users and people rarely read manuals; the System Image itself must carry the communication.',
          },
          {
            id: 'c',
            label:
              'Execution is bridged purely by Visceral aesthetic polish, while Evaluation is bridged purely by Reflective brand storytelling.',
            explanation:
              'Incorrect. While Visceral, Behavioral, and Reflective levels intertwine, bridging the Two Gulfs requires concrete feedforward cues and informative feedback.',
          },
          {
            id: 'd',
            label:
              'Execution is bridged by signifiers, constraints, mappings, and a conceptual model, while Evaluation uses feedback and that model.',
            explanation:
              'Correct. Norman (Ch. 2, p. 40) defines this exact split: feedforward cues bridge Execution, feedback bridges Evaluation, and a shared conceptual model underpins both.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 25–32; Ch. 2, pp. 38–40' },
        ],
      },
      {
        id: 'q-3-1-3',
        category: 'scenario',
        prompt:
          'Read the customer support transcript below. Applying Norman’s System Image and Nest Labs principles, what is the strongest root-cause fix?',
        contextBox: {
          label: 'Support Log: Smart Climate App (B2C Hardware)',
          content:
            'Customer: "My smart heater never warms the nursery fast enough, so I cranked the app slider to 88 degrees to push extra heat. Now the room stays roasting while the app just shows a static gray dot, and I probably broke my schedule again because I am awful with tech."',
        },
        options: [
          {
            id: 'a',
            label:
              'Redesign the System Image with clear active-heating color states and estimated time-to-target feedback to cure the valve myth.',
            explanation:
              'Correct. Like Nest Labs (Ch. 2, pp. 68–69), showing explicit heating state and minutes-to-target aligns the User’s Mental Model and stops self-blame.',
          },
          {
            id: 'b',
            label:
              'Cap the temperature slider at 75 degrees silently without an explanation so customers cannot accidentally overheat the nursery.',
            explanation:
              'Incorrect. Adding a silent cap without clear signifiers or feedback deepens confusion and fuels folk theories about why the slider stopped working.',
          },
          {
            id: 'c',
            label:
              'Email a two-page PDF guide explaining HVAC furnace output curves so homeowners stop misusing the mobile temperature slider.',
            explanation:
              'Incorrect. Blaming users and shipping external manuals ignores Norman’s core rule that the System Image itself must communicate real behavior.',
          },
          {
            id: 'd',
            label:
              'Add a two-step confirmation modal whenever users drag the slider past 78 degrees to slow down hasty temperature changes.',
            explanation:
              'Incorrect. Adding a confirmation modal slows down edits without correcting the underlying valve folk theory or silent Gulf of Evaluation.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 28–32; Ch. 2, pp. 56–69' },
        ],
      },
      {
        id: 'q-3-1-4',
        category: 'conceptual',
        prompt:
          'According to Norman’s analysis of prospective memory and Knowledge in the World, why does placing your car keys underneath a library book outperform tying a string around your finger?',
        options: [
          {
            id: 'a',
            label:
              'Because the physical weight of the book creates an emotional Visceral warning that strengthens long-term declarative recall.',
            explanation:
              'Incorrect. Prospective reminders fail or succeed based on whether both Signal and Message appear in context, not because physical weight boosts long-term recall.',
          },
          {
            id: 'b',
            label:
              'Because hiding your keys enforces a lockout forcing function that permanently stops you from leaving home without finishing chores.',
            explanation:
              'Incorrect. While keys under a book act as a gentle interlock in context, Norman specifically uses this example in Ch. 3 to explain two-part prospective reminders.',
          },
          {
            id: 'c',
            label:
              'Because it delivers both a timely Signal when leaving and the exact Message of what to return, unlike a string’s signal alone.',
            explanation:
              'Correct. Norman (Ch. 3, pp. 107–108) shows effective reminders need both a Signal (triggering memory at the right moment) and a Message (specifying what to do).',
          },
          {
            id: 'd',
            label:
              'Because procedural motor habits always erase verbal sticky notes unless paired with an unfamiliar physical obstacle on your desk.',
            explanation:
              'Incorrect. Sticky notes fail when placed out of sight (Message without Signal), whereas keys under the book unite Signal and Message right at departure.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, pp. 107–108' },
        ],
      },
      {
        id: 'q-3-1-5',
        category: 'scenario',
        prompt:
          'Inspect this engineering proposal for a hospital pharmacy dispensing app. Which flaw from Norman Chapter 4 will make this rollout fail on busy wards?',
        contextBox: {
          label: 'Design Proposal: MedTrack Ward Terminal v4',
          content:
            'To cut medication errors, we will swap the red "Allergy Alert" banner for a monochrome badge and mute all barcode scan chimes for quieter wards. We will also force nurses to type their 12-character password twice before every routine saline or vitamin scan.',
        },
        options: [
          {
            id: 'a',
            label:
              'Relying on a monochrome allergy badge without adding a second modal asking nurses to re-read every patient chart first.',
            explanation:
              'Incorrect. Stacking extra modal interruptions worsens alert fatigue on busy wards; the real defects are removing red cultural cues, muting audio, and adding bypass-prone passwords.',
          },
          {
            id: 'b',
            label:
              'Muting barcode chimes while keeping monochrome alerts, even though repeated routine password prompts act as a safe interlock.',
            explanation:
              'Incorrect. Norman (Ch. 4, pp. 142–145) warns that overly annoying forcing functions on routine low-risk scans cause busy staff to prop them open or share passwords.',
          },
          {
            id: 'c',
            label:
              'Expecting nurses to rely on Knowledge in the World through barcode labels instead of memorizing each ward patient allergy.',
            explanation:
              'Incorrect. Putting safety cues in the world (red allergy signs and clear scan tones) is actually essential in healthcare; stripping those cues forces unsafe reliance on head memory.',
          },
          {
            id: 'd',
            label:
              'Breaking red cultural conventions, removing audible feedback, and adding annoying forcing functions nurses will bypass.',
            explanation:
              'Correct. Norman (Ch. 4, pp. 144–161) warns that stripping cultural warning cues and natural sound signifiers harms safety, while annoying forcing functions get sabotaged.',
          },
        ],
        correctOptionId: 'd',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 141–149, 155–161' },
        ],
      },
      {
        id: 'q-3-1-6',
        category: 'scenario',
        prompt:
          'Review this product launch debrief. Applying Dan Olsen’s UX Design Iceberg, what should the UX A-Team do next?',
        contextBox: {
          label: 'Post-Launch Debrief: FinPlan Small-Business Forecasting',
          content:
            'Visual Design delivered an award-worthy dark-mode palette, custom icons, and an exact 12-column grid. Yet 68% of shop owners quit within 5 minutes, saying "I do not understand how Accrual Buckets relate to my bank balance, and I cannot find where to enter monthly rent."',
        },
        options: [
          {
            id: 'a',
            label:
              'Drop to the Iceberg base to rebuild Conceptual Design around cash flow, run card sorting for IA, and test real-copy wireframes.',
            explanation:
              'Correct. Olsen (Ch. 8, pp. 115–131) shows visual polish cannot rescue broken Conceptual Design ("Accrual Buckets") and unclear IA.',
          },
          {
            id: 'b',
            label:
              'Switch from dark mode to a lighter high-contrast color theme and enlarge the custom navigation icons across every page.',
            explanation:
              'Incorrect. Tweaking color themes and icon sizes stays above the waterline in Visual Design without repairing the mental model.',
          },
          {
            id: 'c',
            label:
              'Add celebratory confetti animations whenever a shop owner enters an expense to lift emotional delight during onboarding.',
            explanation:
              'Incorrect. Olsen (Ch. 8, pp. 114–115) notes that delight cannot compensate for broken usability when core tasks still fail.',
          },
          {
            id: 'd',
            label:
              'Keep the Accrual Buckets layout intact and embed a four-minute introductory finance video before the dashboard opens.',
            explanation:
              'Incorrect. Relying on video lectures to teach an unintuitive Conceptual Design breaks both Olsen’s Law and Norman’s System Image.',
          },
        ],
        correctOptionId: 'a',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 112–131, 140–141' },
        ],
      },
      {
        id: 'q-3-1-7',
        category: 'anti-pattern',
        prompt:
          'Audit this sprint kickoff note from a B2B product team. Which combined mistakes from Dan Olsen and Don Norman are actively undermining this release?',
        contextBox: {
          label: 'Sprint 14 Design Kickoff Note: TeamSync Calendar',
          content:
            'To save time, we are building straight from our first wireframe sketch using lorem ipsum so Marketing can drop in real button labels next Thursday. We also added 9 competitor filter checkboxes to the toolbar so our feature checklist matches rivals, and support will teach users any confusing toggles.',
        },
        options: [
          {
            id: 'a',
            label:
              'Involving Marketing too late in front-end coding and choosing low-fidelity wireframes instead of jumping straight into visual themes.',
            explanation:
              'Incorrect. Starting with low-fidelity wireframes before visual polish is actually good practice; the mistakes are skipping divergence, using lorem ipsum, and piling on features.',
          },
          {
            id: 'b',
            label:
              'Using lorem ipsum is fine in wireframes, yet adding 9 rival checkboxes still leaves the toolbar below feature parity.',
            explanation:
              'Incorrect. Olsen (Ch. 8, pp. 127–129, 140) forbids lorem ipsum because real copy is part of UX, and Norman (Ch. 7, pp. 261–264) warns competitor checkbox chasing drives featuritis.',
          },
          {
            id: 'c',
            label:
              'Skipping divergent sketches, hiding UX flaws behind lorem ipsum, inviting featuritis, and outsourcing design defects to support.',
            explanation:
              'Correct. This violates Olsen’s real-copy and divergent wireframing rules (Ch. 7–8, pp. 100–105, 127–129, 140) alongside Norman’s warnings on featuritis and blaming users (Ch. 7, pp. 261–264).',
          },
          {
            id: 'd',
            label:
              'Shipping directly from a single wireframe works once support trains users, so the sole risk is waiting on Marketing.',
            explanation:
              'Incorrect. Single-sketch convergence traps teams at local maxima (Olsen Ch. 8, p. 128), and asking support to train away confusing toggles violates Norman’s core design accountability.',
          },
        ],
        correctOptionId: 'c',
        citations: [
          { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 7, pp. 100–105; Ch. 8, pp. 127–129, 140' },
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 261–264' },
        ],
      },
      {
        id: 'q-3-1-8',
        category: 'anti-pattern',
        prompt:
          'A team has run 40 consecutive usability tests optimizing its paper-style PDF invoice builder, yet growth has stalled while startups offering automatic payment links are taking share. How does Norman explain this trap?',
        options: [
          {
            id: 'a',
            label:
              'Usability testing fails on B2B software because business buyers prioritize raw feature checklists over intuitive conceptual models.',
            explanation:
              'Incorrect. Neither Norman nor Olsen rejects usability testing for B2B; the issue is climbing higher on an outdated hill instead of questioning the root goal.',
          },
          {
            id: 'b',
            label:
              'Incremental hill climbing perfected a local maximum while stopping at the "hole" instead of asking the root "Why?" to find a taller hill.',
            explanation:
              'Correct. Norman (Ch. 2, pp. 42–44; Ch. 7, pp. 279–282) explains that iterative testing reaches the peak of the current hill, whereas radical innovation rethinks the root goal ("getting paid faster") to jump onto a higher hill.',
          },
          {
            id: 'c',
            label:
              'Forty usability tests introduced severe alert fatigue and broke cultural conventions across the company’s Visual Design grid.',
            explanation:
              'Incorrect. Running iterative usability tests does not cause alert fatigue or break conventions; it simply cannot discover a radically superior conceptual model on another hill.',
          },
          {
            id: 'd',
            label:
              'The team shifted too much Knowledge in the World onto invoice screens instead of training repeat bookkeepers on keyboard shortcuts.',
            explanation:
              'Incorrect. Visible cues are not why growth stalled; rivals jumped to a taller conceptual hill (automatic payment links) that solved the deeper goal directly.',
          },
        ],
        correctOptionId: 'b',
        citations: [
          { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 42–44; Ch. 7, pp. 279–282' },
        ],
      },
    ],
  },
};
