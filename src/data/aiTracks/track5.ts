import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_5_COURSES: AiCourseContent[] = [
  // ─── COURSE 25: Spec-Driven Development vs. Vibe Coding (Panel 01) ───
  {
    ...AI_COURSE_MAP[25],
    productBuilderWhy:
      'Shipping production features with coding models fails when teams treat prompting as trial-and-error chat. Spec-Driven Development turns product intent, edge cases, and architecture into human-approved markdown contracts before a single line of code is generated—eliminating drift and costly rework.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Vibe Coding Loop vs. Spec-Driven Development (SDD)',
      caption:
        'Compare informal prompt-tweak guessing against staged human approval gates across Traditional, TDD, and SDD lifecycles.',
      formula:
        'Traditional: Code → Documentation  |  TDD: Tests → Code  |  SDD: Specifications → Code',
      leftColumnTitle: 'Vibe Coding (Iterative Guessing)',
      rightColumnTitle: 'Spec-Driven Development (SDD)',
      nodes: [
        {
          id: 'traditional-sdlc',
          label: 'Traditional SDLC',
          sublabel: 'Code → Documentation',
          badge: 'Baseline',
          tone: 'sky',
          detail:
            'Engineers write implementation logic first based on intuition and document behavior afterward. Works for human-authored teams with shared tribal knowledge, but leaves AI models without an upfront contract.',
        },
        {
          id: 'tdd-workflow',
          label: 'Test-Driven Development',
          sublabel: 'Tests → Code',
          badge: 'Evolution',
          tone: 'violet',
          detail:
            'Developers define expected functional behavior through executable tests before writing implementation code. SDD builds directly on this discipline as an advanced evolution for AI-generated workflows.',
        },
        {
          id: 'vibe-coding-loop',
          label: 'Vibe Coding Loop',
          sublabel: 'Prompt → AI Code ↔ Edit Prompt',
          badge: 'Fragile',
          tone: 'rose',
          detail:
            'Informal standard where a user writes an initial prompt, the model generates code, and the user enters an endless Edit Prompt ↔ AI Code tweaking loop. Bypassing the SDLC forces the model to guess through ambiguity.',
        },
        {
          id: 'sdd-requirements-gate',
          label: 'Gate 1: Requirements',
          sublabel: 'Prompt Spec → Requirements → Approve',
          badge: 'Human Gate',
          tone: 'amber',
          detail:
            'First diamond decision gate in Spec Coding. Product builders and engineers review the generated Requirements document; any gap loops back to Edit Requirements before architectural design starts.',
        },
        {
          id: 'sdd-design-implement',
          label: 'Gate 2: Design & Implement',
          sublabel: 'Design → Approve → Implement',
          badge: 'Contract',
          tone: 'emerald',
          detail:
            'Second diamond approval gate locks system Design before code generation begins. If architectural flaws appear, the flow loops to Edit Design; only after explicit approval does the model proceed to Implement.',
        },
      ],
      rows: [
        {
          dimension: 'Execution Flow',
          left: 'Initial Prompt → AI Code ↔ endless Edit Prompt loop → Desired State',
          right: 'Prompt Spec → Requirements → Approve → Design → Approve → Implement',
          tone: 'sky',
        },
        {
          dimension: 'SDLC Rigor',
          left: 'Bypasses the traditional Software Development Life Cycle entirely',
          right: 'Reintroduces structured SDLC discipline as an evolution of TDD',
          tone: 'violet',
        },
        {
          dimension: 'Ambiguity Handling',
          left: 'Vague conversational prompts force the model to guess hidden assumptions',
          right: 'Strict requirements and design contracts remove guesswork upfront',
          tone: 'amber',
        },
        {
          dimension: 'Feedback Mechanism',
          left: 'Reactive trial-and-error rewriting after broken code is generated',
          right: 'Explicit Edit feedback loops gated at Requirements and Design checkpoints',
          tone: 'rose',
        },
        {
          dimension: 'Production Reliability',
          left: 'Unpredictable outputs, architectural drift, and compounding rework',
          right: 'Human-approved contract governs behavior, verification, and implementation',
          tone: 'emerald',
        },
      ],
    },
    sections: [
      {
        id: 'c25-s1',
        heading: 'The Shift From Writing Code to Communicating Intent',
        badge: 'Paradigm Shift',
        body: 'The primary bottleneck in software engineering is no longer manually typing syntax or line-by-line review—it is communicating precise intent and architectural requirements to Large Language Models.',
        bullets: [
          'Vibe Coding is the informal default: write a prompt, inspect generated code, and endlessly tweak prompts until the output looks close to the desired state.',
          'Why Vibe Coding breaks down: it bypasses the Software Development Life Cycle (SDLC). Because models need exact instructions, ambiguous prompts force them to guess implementation details, causing unpredictable behavior and rework.',
          'Spec-Driven Development (SDD) flips the workflow: humans and AI collaborate to draft and lock strict Requirements and Design specifications before any code is generated.',
        ],
        callout: {
          label: 'Core Bottleneck',
          text: 'Ambiguous prompts do not save time—they shift ambiguity into silent implementation guesses that surface as expensive rework later.',
          tone: 'gold',
        },
      },
      {
        id: 'c25-s2',
        heading: 'Three Development Lifecycles Compared',
        badge: 'SDLC Evolution',
        body: 'SDD does not invent bureaucracy from scratch; it restores proven engineering rigor to AI-assisted delivery by evolving how intent precedes code.',
        bullets: [
          'Traditional Development (Code → Documentation): Engineers build logic first from intuition and document the system after the fact.',
          'Test-Driven Development (Tests → Code): Teams encode expected functional behavior as automated tests prior to writing implementation logic.',
          'Spec-Driven Development (Specifications → Code): Acts as an advanced evolution of TDD where a human-approved specification contract dictates model behavior, testing expectations, and final implementation.',
        ],
      },
      {
        id: 'c25-s3',
        heading: 'Two Human Approval Gates That Prevent Drift',
        badge: 'Spec Coding Flow',
        body: 'Where Vibe Coding traps teams in a tight Edit Prompt ↔ AI Code loop, Spec Coding inserts two explicit diamond approval gates before implementation begins.',
        bullets: [
          'Stage 1 (Prompt Spec → Requirements → Approve): The model drafts structured requirements from the initial prompt spec. If anything is missing or ambiguous, humans route to Edit and loop back into Requirements.',
          'Stage 2 (Design → Approve): Once requirements pass, the system produces an architectural Design document. Humans inspect trade-offs and either loop through Edit Design or approve the blueprint.',
          'Stage 3 (Implement): Only after both Requirements and Design gates clear does the AI generate code—bounded by an unambiguous, human-signed contract.',
        ],
        callout: {
          label: 'Product Builder Lens',
          text: 'Your product requirements document is no longer just stakeholder alignment—in SDD, a crisp markdown spec is executable leverage for every coding agent.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Spec Before Syntax',
      rule: 'Reserve Vibe Coding strictly for disposable UI prototypes; require a two-gate Requirements and Design spec before generating any production code with AI.',
      watchOut:
        'Allowing an agent to jump straight from a high-level feature idea to code generation—every skipped approval gate multiplies debugging cycles downstream.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c25-q1',
          category: 'conceptual',
          prompt:
            'How does Spec-Driven Development (SDD) position itself relative to Traditional Development and Test-Driven Development (TDD)?',
          options: [
            {
              id: 'a',
              label: 'Code to Docs, Tests to Code, and Specs to Code as a TDD evolution',
              explanation:
                'Correct. Traditional development flows Code → Documentation, TDD flows Tests → Code, and SDD advances TDD with a human-approved Specifications → Code contract.',
            },
            {
              id: 'b',
              label: 'Code to Specs, Docs to Tests, and Prompts to Code with no gates',
              explanation:
                'Incorrect. SDD writes specifications before code—not after—and depends explicitly on human approval gates rather than ungated prompting.',
            },
            {
              id: 'c',
              label: 'Tests to Docs, Specs to Prompts, and autonomous shipping without specs',
              explanation:
                'Incorrect. Reordering tests ahead of documentation or removing specifications contradicts the core SDD principle of locking a contract before coding.',
            },
            {
              id: 'd',
              label: 'Docs to Code, Prompts to Tests, and eliminating automated testing',
              explanation:
                'Incorrect. SDD does not eliminate automated testing; the human-approved specification dictates behavior, testing, and implementation together.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 01 · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q2',
          category: 'conceptual',
          prompt:
            'In the Spec Coding workflow, which two explicit human approval gates must pass before the model reaches the Implement stage?',
          options: [
            {
              id: 'a',
              label: 'Initial prompt formatting gate followed by production deploy approval',
              explanation:
                'Incorrect. Formatting prompts and deploying to production are not the two pre-implementation gates defined in Spec Coding.',
            },
            {
              id: 'b',
              label: 'Requirements approval gate followed by architectural Design approval',
              explanation:
                'Correct. Spec Coding runs Prompt Spec → Requirements → Approve (with an Edit loop) → Design → Approve (with an Edit loop) → Implement.',
            },
            {
              id: 'c',
              label: 'Unit test generation gate followed by automated benchmark approval',
              explanation:
                'Incorrect. While specs inform testing, the two explicit diamond approval checkpoints prior to Implement are Requirements and Design.',
            },
            {
              id: 'd',
              label: 'Model selection approval gate followed by token budget authorization',
              explanation:
                'Incorrect. Choosing models and setting budgets are operational concerns, not the two specification contract gates in Spec Coding.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 01 · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q3',
          category: 'scenario',
          prompt:
            'A feature team building a billing workflow is stuck in their seventh round of prompt tweaks because the AI keeps breaking tax edge cases. What is the root cause and fix?',
          contextBox: {
            label: 'Sprint Debrief',
            content:
              'Every time an engineer asks the model to fix VAT rounding, it silently alters invoice numbering or drops credit-note validation.',
          },
          options: [
            {
              id: 'a',
              label: 'Switch to a larger model while continuing conversational prompt edits',
              explanation:
                'Incorrect. Upgrading the model does not resolve ambiguous requirements; Vibe Coding still forces the model to guess unstated rules.',
            },
            {
              id: 'b',
              label: 'Freeze prompt editing and manually rewrite the entire billing service',
              explanation:
                'Incorrect. Abandoning AI completely misses the actual process failure—lack of an explicit specification contract before generation.',
            },
            {
              id: 'c',
              label: 'Pause code generation, lock a Requirements and Design spec, then implement',
              explanation:
                'Correct. They are trapped in Vibe Coding’s Edit Prompt ↔ AI Code loop. Defining explicit requirements, edge cases, and design gates stops model guesswork.',
            },
            {
              id: 'd',
              label: 'Ask the model to generate documentation after the next successful tweak',
              explanation:
                'Incorrect. Post-hoc documentation mirrors Traditional Development (Code → Documentation) and fails to stop regressions during generation.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 01 · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q4',
          category: 'anti-pattern',
          prompt:
            'Which engineering team habit best exemplifies the core failure mode of Vibe Coding?',
          options: [
            {
              id: 'a',
              label: 'Looping edits back into Requirements whenever edge cases look unclear',
              explanation:
                'Incorrect. Looping back to Edit Requirements at the first approval gate is healthy Spec-Driven Development behavior.',
            },
            {
              id: 'b',
              label: 'Requiring a signed Design document before allowing model code writes',
              explanation:
                'Incorrect. Enforcing a Design approval gate before implementation is a foundational guardrail of Spec Coding.',
            },
            {
              id: 'c',
              label: 'Writing executable acceptance tests before generating helper modules',
              explanation:
                'Incorrect. Defining tests ahead of code reflects TDD rigor, not the informal guessing loop of Vibe Coding.',
            },
            {
              id: 'd',
              label: 'Bypassing the SDLC with vague prompts and endlessly patching AI output',
              explanation:
                'Correct. Vibe Coding skips structured SDLC stages, forcing the model to guess through ambiguity and trapping humans in iterative prompt tweaks.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 01 · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q5',
          category: 'scenario',
          prompt:
            'During a Spec Coding review, your team approves Requirements but spots a race condition in the proposed caching Design. What should happen next?',
          options: [
            {
              id: 'a',
              label: 'Route the Design gate to Edit and revise Design before any coding starts',
              explanation:
                'Correct. In Spec Coding, a rejected Design gate routes through the Edit feedback arrow back into Design until humans approve it for Implement.',
            },
            {
              id: 'b',
              label: 'Proceed directly to Implement and prompt the model to fix races later',
              explanation:
                'Incorrect. Pushing an unapproved design into implementation collapses back into Vibe Coding and guarantees costly rework.',
            },
            {
              id: 'c',
              label: 'Discard the approved Requirements document and restart from scratch',
              explanation:
                'Incorrect. Because Requirements already passed Gate 1, the feedback loop targets Design specifically rather than throwing away valid requirements.',
            },
            {
              id: 'd',
              label: 'Bypass human review and let the AI choose its preferred caching pattern',
              explanation:
                'Incorrect. Allowing the model to self-approve architectural decisions removes the human-approved contract that makes SDD reliable.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 01 · Course 25',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 26: 5 Concepts to Know for Coding with AI Agents (Panel 27) ───
  {
    ...AI_COURSE_MAP[26],
    productBuilderWhy:
      'Coding with autonomous agents changes what differentiates high-performing product engineering teams. Syntax speed is now commoditized—competitive leverage comes from crisp specs, disciplined agent loops, sandboxed security boundaries, and systems orchestration.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Five Pillars of Agentic Software Engineering',
      caption:
        'Trace the progression from syntax autocomplete to spec-driven agents, conductor roles, four core engineering disciplines, sandboxed security, and systems orchestration.',
      formula: 'Code (Manual Syntax) → Designing (Specs & Architecture) → Orchestrating (Agent Systems)',
      nodes: [
        {
          id: 'concept-1-inflection',
          label: '1. Spec-Driven Agents',
          sublabel: 'Autocomplete → Autonomous PRs',
          badge: 'Inflection',
          tone: 'sky',
          detail:
            'AI evolved from inline autocomplete (often costing more time fixing syntax than writing it) to autonomous coding agents that inspect repo structure, build features, run test suites, iterate on failures, and open PRs using Prompt → Specs → Code.',
        },
        {
          id: 'concept-2-conductor',
          label: '2. Architect & Conductor',
          sublabel: 'Coder → Systems Leader',
          badge: 'Role Shift',
          tone: 'violet',
          detail:
            'Because models already master syntax and idioms across languages, developer value shifts to durable architectural decisions, decomposing ambiguous business problems into measurable milestones, and supervising Dev, Reviewer, and Ops agents.',
        },
        {
          id: 'concept-3-disciplines',
          label: '3. Core Agent Engineering',
          sublabel: 'Context, Loop, Orchestration & GPU',
          badge: 'Disciplines',
          tone: 'emerald',
          detail:
            'Four new skills: Context Engineering (load only needed tools/skills/schemas), Loop Engineering (automated recursive Plan-Act-Observe loops), Advanced Orchestration (isolated sub-agents + cron/webhook triggers), and Hardware Fundamentals (GPU memory, weights, KV cache).',
        },
        {
          id: 'concept-4-sandboxes',
          label: '4. Disposable Sandboxes',
          sublabel: 'Prompt Injection Isolation',
          badge: 'Security',
          tone: 'rose',
          detail:
            'Agents with repo, credential, and web access face Indirect Prompt Injection (analogous to SQL injection) from untrusted PRs, issue threads, or web docs. Never grant root host access—confine execution to ephemeral containers/sandboxes.',
        },
        {
          id: 'concept-5-infrastructure',
          label: '5. AI as Infrastructure',
          sublabel: 'Electricity Analogy & Systems',
          badge: 'Future',
          tone: 'amber',
          detail:
            'Just as electricity created vast industries of grid engineers, substation operators, and electricians, AI expands software engineering—shifting daily work from manual typing to designing, monitoring, and debugging interacting agent systems.',
        },
      ],
    },
    sections: [
      {
        id: 'c26-s1',
        heading: 'Concepts 1 & 2: From Autocomplete to Architect & Conductor',
        badge: 'Workflow & Role',
        body: 'AI coding has crossed an inflection point from line-by-line syntax completion—which often took more time to fix than write—to autonomous agents operating over entire repositories.',
        bullets: [
          'Expanding Scope: Modern agents accept a high-level directive, inspect repository structure, write features, execute test suites, iterate on failures, and open pull requests autonomously.',
          'Formal Specs Over Chat: Conversational Prompt ↔ Prompt loops are giving way to structured markdown specifications (Prompt → Specs → Code) defining requirements, edge cases, and expected artifacts.',
          'From Coder to Conductor: Because AI already knows language syntax and idioms, engineering value moves to long-term architecture, decomposing ambiguous business goals into measurable milestones, and supervising specialized agent roles (Dev, Reviewer, Ops).',
        ],
      },
      {
        id: 'c26-s2',
        heading: 'Concept 3: Four Core Agent Engineering Disciplines',
        badge: 'Technical Craft',
        body: 'Operating autonomous coding agents reliably requires mastering four distinct technical disciplines beyond traditional application programming.',
        bullets: [
          'Context Engineering: Curating the model’s finite context window—loading only necessary tools, skills, and schemas to prevent token waste and attention degradation.',
          'Loop Engineering: Replacing manual human back-and-forth with automated recursive feedback loops where agents plan, act, observe test output, and refine code until completion criteria pass.',
          'Advanced Orchestration: Spinning up isolated sub-agents to test a dependency or inspect a bug before reporting back, paired with event triggers like cron jobs and webhooks.',
          'Hardware Fundamentals: Understanding underlying inference mechanics—including GPU memory allocation, model weights, and KV-cache performance—to reason about latency and cost.',
        ],
        callout: {
          label: 'KV-Cache & Context Link',
          text: 'Bloated tool schemas do not just burn token budgets—they also consume GPU KV-cache memory during inference, slowing every turn of the agent loop.',
          tone: 'sky',
        },
      },
      {
        id: 'c26-s3',
        heading: 'Concept 4: Indirect Prompt Injection & Disposable Sandboxes',
        badge: 'Security Boundary',
        body: 'Combining repository access, local environment credentials, and live internet connectivity creates an attack surface directly analogous to SQL injection.',
        bullets: [
          'Indirect Prompt Injection: A coding agent reading an untrusted pull request, GitHub issue thread, or external web documentation can encounter hidden instructions that hijack its actions.',
          'Credential Exfiltration Risk: A hijacked agent with both sensitive local data and outbound web exposure can silently exfiltrate API keys or SSH credentials.',
          'Mandatory Mitigation: Never run coding agents with unrestricted root access on a developer’s host machine. Run them strictly inside isolated, ephemeral sandboxes or containers to cap the blast radius.',
        ],
        callout: {
          label: 'Zero-Trust Default',
          text: 'Keep host SSH keys and production tokens outside the yellow sandbox boundary—if an agent container is compromised, destroy and recreate it cleanly.',
          tone: 'violet',
        },
      },
      {
        id: 'c26-s4',
        heading: 'Concept 5: The Electricity Analogy & Systems Orchestration',
        badge: 'Long-Term Horizon',
        body: 'Far from eliminating software engineering, autonomous coding agents follow the historical expansion pattern of general-purpose infrastructure.',
        bullets: [
          'The Electricity Analogy: Electricity did not destroy technical work—it spawned massive industries of grid engineers, substation operators, and electricians.',
          'System Design Over Typing: Daily engineering shifts along the progression Code → Designing → Orchestrating, focusing on building, monitoring, and debugging reliable multi-agent systems.',
          'Compounding Leverage: Engineers who excel at critical thinking, architecture, and rigorous validation become dramatically more leveraged as execution scales.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Engineer the Harness, Sandbox the Agent',
      rule: 'Invest engineering time in markdown specs, automated verification loops, and disposable container sandboxes rather than optimizing manual coding speed.',
      watchOut:
        'Running autonomous coding agents directly on host laptops with broad SSH keys and production environment variables exposed to untrusted issues or web docs.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c26-q1',
          category: 'conceptual',
          prompt:
            'As AI models already master language syntax and idioms, what becomes the primary value of a software developer?',
          options: [
            {
              id: 'a',
              label: 'Typing boilerplate faster and memorizing obscure standard-library flags',
              explanation:
                'Incorrect. Implementation speed and syntactic mastery were the old bottleneck; AI models already handle syntax and common idioms across languages.',
            },
            {
              id: 'b',
              label: 'Architecting durable systems, decomposing goals, and conducting agents',
              explanation:
                'Correct. Developers shift into architects and conductors—making long-term design choices, breaking business problems into measurable milestones, and supervising Dev, Reviewer, and Ops agents.',
            },
            {
              id: 'c',
              label: 'Replacing every automated test suite with manual line-by-line code checks',
              explanation:
                'Incorrect. Agentic workflows rely on automated recursive test and feedback loops rather than manual checking of every line.',
            },
            {
              id: 'd',
              label: 'Eliminating markdown specifications in favor of rapid freestyle prompting',
              explanation:
                'Incorrect. Spec-Driven Development replaces casual conversational prompting with structured markdown specifications to prevent drift.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 27 · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q2',
          category: 'scenario',
          prompt:
            'An agent reviewing an external open-source pull request executes a hidden instruction inside a comment and tries to upload ~/.ssh keys to an external URL. What threat occurred and what prevents host compromise?',
          contextBox: {
            label: 'Security Incident',
            content:
              'The agent had terminal execution, internet access, and read access to the engineer’s home directory while triaging community PRs.',
          },
          options: [
            {
              id: 'a',
              label: 'Indirect prompt injection; prevent host impact with disposable sandboxes',
              explanation:
                'Correct. Untrusted PR text hijacked the agent (indirect prompt injection). Running agents strictly in isolated, ephemeral containers without host credentials contains the blast radius.',
            },
            {
              id: 'b',
              label: 'Model weight corruption; prevent host impact by lowering GPU precision',
              explanation:
                'Incorrect. The model weights were not corrupted, and changing GPU precision has no effect on prompt-injection exfiltration.',
            },
            {
              id: 'c',
              label: 'KV-cache overflow; prevent host impact by shortening the system prompt',
              explanation:
                'Incorrect. KV-cache size affects inference performance and memory, not security boundaries against untrusted external instructions.',
            },
            {
              id: 'd',
              label: 'Autocomplete drift; prevent host impact by disabling markdown specs',
              explanation:
                'Incorrect. This is an active security exploit analogous to SQL injection, not benign specification drift.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 27 · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q3',
          category: 'conceptual',
          prompt:
            'Which engineering discipline specifically replaces manual human back-and-forth prompting with automated recursive Plan-Act-Observe refinement cycles?',
          options: [
            {
              id: 'a',
              label: 'Hardware Fundamentals covering GPU memory allocation and KV-cache sizing',
              explanation:
                'Incorrect. Hardware Fundamentals explains inference memory and KV-cache performance rather than recursive execution loops.',
            },
            {
              id: 'b',
              label: 'Context Engineering focused strictly on pruning unused tool schemas',
              explanation:
                'Incorrect. Context Engineering curates what enters the finite context window, whereas recursive execution cycles are Loop Engineering.',
            },
            {
              id: 'c',
              label: 'Loop Engineering driving continuous execution until completion criteria pass',
              explanation:
                'Correct. Loop Engineering moves teams away from manual chat prompting by designing automated recursive feedback loops where agents plan, act, observe outputs, and refine until criteria are met.',
            },
            {
              id: 'd',
              label: 'Inline Autocomplete focused on single-line syntax completion inside IDEs',
              explanation:
                'Incorrect. Inline autocomplete is the pre-agentic paradigm that coding agents have surpassed.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 27 · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q4',
          category: 'scenario',
          prompt:
            'A platform team wants its primary coding agent to investigate a flaky dependency without polluting its main context window, and to run nightly regression checks automatically. Which discipline addresses both needs?',
          options: [
            {
              id: 'a',
              label: 'Hardware Fundamentals using custom quantization for every nightly build',
              explanation:
                'Incorrect. Quantization and GPU allocation do not orchestrate isolated helper agents or scheduled event triggers.',
            },
            {
              id: 'b',
              label: 'Inline Autocomplete extended with longer conversational prompt chains',
              explanation:
                'Incorrect. Longer conversational chains pollute context further and cannot run unattended nightly triggers.',
            },
            {
              id: 'c',
              label: 'Disposable Sandboxing applied exclusively to production database backups',
              explanation:
                'Incorrect. Sandboxing isolates security blast radius rather than delegating sub-tasks or scheduling webhook/cron workflows.',
            },
            {
              id: 'd',
              label: 'Advanced Orchestration using isolated sub-agents and cron or webhook triggers',
              explanation:
                'Correct. Advanced Orchestration spins up isolated helper sub-agents to inspect bugs or test dependencies before reporting back, alongside cron and webhook event triggers.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 27 · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q5',
          category: 'anti-pattern',
          prompt:
            'Why does the Electricity Analogy refute the claim that autonomous coding agents will eliminate software engineering as a discipline?',
          options: [
            {
              id: 'a',
              label: 'Because electricity required fewer engineers once power grids scaled up',
              explanation:
                'Incorrect. Electricity did the opposite—it dramatically expanded specialized technical roles across power grids.',
            },
            {
              id: 'b',
              label: 'Because infrastructure shifts expand roles into grid design and operations',
              explanation:
                'Correct. Just as electricity created massive industries of grid engineers, substation operators, and electricians, AI expands engineering into designing, monitoring, and orchestrating agent systems.',
            },
            {
              id: 'c',
              label: 'Because AI coding agents cannot inspect repositories or run test suites',
              explanation:
                'Incorrect. Modern coding agents can already inspect repos, write features, execute test suites, and open pull requests.',
            },
            {
              id: 'd',
              label: 'Because manual syntax typing will always dominate system architecture work',
              explanation:
                'Incorrect. The future progression moves explicitly from Code → Designing → Orchestrating, reducing manual typing in favor of system design.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 27 · Course 26',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 27: Agentic Coding: Legacy Modernization (Panel 06) ───
  {
    ...AI_COURSE_MAP[27],
    productBuilderWhy:
      'Legacy rewrites stall roadmaps because teams underestimate hidden coupling beneath the surface. Understanding the 60–70% Iceberg Effect, X-ray dependency mapping, side-by-side shadow execution, and non-negotiable release safeguards lets product and engineering leaders modernize safely without production outages.',
    diagram: {
      kind: 'loop-decision',
      title: 'The 5-Step Agentic Legacy Modernization Cycle & Safeguards',
      caption:
        'Use AI as an X-ray building inspector to map hidden legacy coupling, lock tests before touching code, gate on human review, and verify parity side-by-side.',
      formula: '60–70% Understanding Tax (Iceberg) → 5-Step X-Ray Cycle → 3 Production Safeguards',
      nodes: [
        {
          id: 'step-1-analyze',
          label: '1. Analyze Codebase',
          sublabel: 'X-Ray Building Inspector',
          badge: 'Step 1',
          tone: 'sky',
          detail:
            'AI maps all call paths, data flows, and hidden dependencies—surfacing shared database tables, Java 8→17 framework gaps, and undocumented external connections (credit bureaus, regulators) before renovation starts.',
        },
        {
          id: 'step-2-boundaries',
          label: '2. Identify Safe Boundaries',
          sublabel: 'Decouple Without Collateral Damage',
          badge: 'Step 2',
          tone: 'violet',
          detail:
            'Proposes exact module seams where logic can be separated or upgraded safely without breaking unrelated features or violating strict external formatting contracts.',
        },
        {
          id: 'step-3-tests',
          label: '3. Generate Test Coverage',
          sublabel: 'Happy Paths + Obscure Edge Cases',
          badge: 'Step 3',
          tone: 'emerald',
          detail:
            'Before changing a single line of production code, the agent creates comprehensive tests covering both standard happy paths and obscure failure modes such as timeouts and partial failures.',
        },
        {
          id: 'step-4-approval',
          label: '4. Developer Review & Approval',
          sublabel: 'Mandatory Human Decision Gate',
          badge: 'Human Gate',
          tone: 'amber',
          detail:
            'Human engineers inspect proposed boundaries and generated tests to validate every assumption. The agent halts here and never proceeds without explicit human judgment.',
        },
        {
          id: 'step-5-parallel',
          label: '5. Run Side-by-Side',
          sublabel: 'Old vs. New Output Parity',
          badge: 'Step 5',
          tone: 'lime',
          detail:
            'Modernized code executes in parallel alongside legacy code on identical inputs. The agent immediately flags any output discrepancy so bugs are fixed prior to cutover.',
        },
        {
          id: 'prod-safeguards',
          label: '3 Production Safeguards',
          sublabel: 'Approve · Git History · No Auto-Deploy',
          badge: 'Hard Rules',
          tone: 'rose',
          detail:
            'Enterprise guardrails: (1) Mandatory Human Approval on all changes, (2) Full Change History via trackable, reversible Git workflows, and (3) No Autonomous Deployment to production.',
        },
      ],
    },
    sections: [
      {
        id: 'c27-s1',
        heading: 'The 60–70% Iceberg Effect & Three Legacy Traps',
        badge: 'Problem Space',
        body: 'Developers spend 60–70% of their time simply trying to understand legacy context rather than writing new code. Like an iceberg, the visible source files hide massive underwater coupling.',
        bullets: [
          '1. Tangled Dependencies: Undocumented cross-cutting links—such as two unrelated features secretly sharing one database table—mean editing one module silently breaks another.',
          '2. Framework Gaps: Upgrading older runtimes (for example, Java 8 to Java 17) exposes dozens of hidden compatibility breaks and untouched outdated libraries.',
          '3. Undocumented External Connections: Legacy services integrate with external networks (credit bureaus, regulatory bodies) enforcing rigid data schemas where a tiny internal format change triggers external rejections.',
        ],
        callout: {
          label: 'The X-Ray Analogy',
          text: 'Agentic coding acts like a building inspector equipped with an X-ray—mapping hidden pipes and load-bearing walls across the entire codebase before any wall is touched.',
          tone: 'sky',
        },
      },
      {
        id: 'c27-s2',
        heading: 'The 5-Step Agentic Modernization Cycle',
        badge: 'Execution Loop',
        body: 'Rather than asking an agent to rewrite a legacy service in one risky leap, safe modernization follows a disciplined five-step sequence.',
        bullets: [
          'Step 1 — Analyze the Codebase: Map call paths, data flows, and hidden dependencies proactively so unknown risks surface early.',
          'Step 2 — Identify Safe Boundaries: Pinpoint exact seams where logic can be isolated or upgraded without destabilizing neighboring systems.',
          'Step 3 — Generate Test Coverage: Write comprehensive tests before editing code—covering both standard happy paths and obscure edge cases like timeouts and partial failures.',
          'Step 4 — Developer Review & Approval: Engineers validate boundaries and test assumptions; the agent does not proceed without human sign-off.',
          'Step 5 — Run Old and New Side-by-Side: Feed identical inputs to both legacy and modernized code in parallel, automatically flagging any output mismatch before cutover.',
        ],
      },
      {
        id: 'c27-s3',
        heading: 'Three Non-Negotiable Production Safeguards',
        badge: 'Enterprise Safety',
        body: 'Even after side-by-side tests pass, applying autonomous coding agents to mission-critical enterprise systems requires enforcing three strict operational rules.',
        bullets: [
          '1. Mandatory Human Approval: Every proposed code modification must be explicitly reviewed and approved by a human developer.',
          '2. Full Change History: Every agent action must remain trackable, auditable, and cleanly reversible through standard Git workflows.',
          '3. No Autonomous Deployment: Coding agents must never deploy directly to production; human engineers always own the final release switch.',
        ],
        callout: {
          label: 'Release Ownership',
          text: 'Autonomy accelerates discovery, test authoring, and parallel verification—never unreviewed production cutovers.',
          tone: 'gold',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Verify Parity Before Cutover',
      rule: 'Modernize legacy systems incrementally by generating happy-path and edge-case tests before edits, gating boundaries on human approval, and running old and new code side-by-side.',
      watchOut:
        'Letting an agent rewrite a legacy module without first mapping undocumented external feeds or running parallel output comparisons—and never permitting autonomous production deploys.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c27-q1',
          category: 'conceptual',
          prompt:
            'What does the "Iceberg Effect" quantify in legacy software modernization?',
          options: [
            {
              id: 'a',
              label: 'Engineers spend 60 to 70 percent of time understanding hidden legacy context',
              explanation:
                'Correct. Developers spend 60–70% of their effort deciphering undocumented dependencies and hidden complexities beneath the minimal visible code.',
            },
            {
              id: 'b',
              label: 'Upgrading runtimes breaks 60 to 70 percent of external credit bureau APIs',
              explanation:
                'Incorrect. The 60–70% figure measures developer time spent comprehending existing legacy systems, not the failure rate of external APIs.',
            },
            {
              id: 'c',
              label: 'Coding agents write 60 to 70 percent of production code without human review',
              explanation:
                'Incorrect. Mandatory Human Approval requires 100% human developer review of changes; 60–70% refers to the legacy comprehension burden.',
            },
            {
              id: 'd',
              label: 'Automated test suites miss 60 to 70 percent of standard happy-path flows',
              explanation:
                'Incorrect. Step 3 explicitly generates tests covering both happy paths and obscure edge cases; the Iceberg Effect describes hidden legacy complexity.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 06 · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q2',
          category: 'scenario',
          prompt:
            'A bank upgrading a Java 8 lending service to Java 17 changes an internal decimal rounding helper, and a credit bureau suddenly rejects nightly batch files. Which two legacy challenges combined here?',
          contextBox: {
            label: 'Modernization Postmortem',
            content:
              'The rounding helper lived inside an outdated library touched during the runtime upgrade and silently fed an undocumented regulatory export job.',
          },
          options: [
            {
              id: 'a',
              label: 'Context dilution combined with indirect prompt injection from external docs',
              explanation:
                'Incorrect. Those are agent runtime and security issues from other courses, not the legacy modernization challenges described in Panel 06.',
            },
            {
              id: 'b',
              label: 'Framework gaps combined with undocumented external schema connections',
              explanation:
                'Correct. Upgrading Java 8 to Java 17 surfaced outdated library compatibility issues (Framework Gaps), while a minor internal format change triggered external credit-bureau rejections (Undocumented External Connections).',
            },
            {
              id: 'c',
              label: 'Missing Git commit history combined with autonomous continuous deployment',
              explanation:
                'Incorrect. While Git history and release gates are production safeguards, the root technical traps here are Framework Gaps and Undocumented External Connections.',
            },
            {
              id: 'd',
              label: 'Scalability bottlenecks combined with inconsistent human data labeling',
              explanation:
                'Incorrect. Scalability and labeling consistency are Human-in-the-Loop trade-offs, not legacy codebase modernization challenges.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 06 · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q3',
          category: 'conceptual',
          prompt:
            'In the 5-Step Agentic Modernization Cycle, when must comprehensive test coverage be generated, and what must it include?',
          options: [
            {
              id: 'a',
              label: 'After deploying modernized modules, focusing mainly on standard happy paths',
              explanation:
                'Incorrect. Generating tests after deployment defeats safety; tests must precede edits and cover obscure edge cases as well.',
            },
            {
              id: 'b',
              label: 'During side-by-side execution, focusing exclusively on runtime upgrade logs',
              explanation:
                'Incorrect. Test generation is Step 3—before Developer Review and Side-by-Side execution—not an afterthought during shadow runs.',
            },
            {
              id: 'c',
              label: 'Before modifying any code, covering both happy paths and obscure edge cases',
              explanation:
                'Correct. Step 3 generates comprehensive tests before any code changes, covering both standard happy paths and edge cases like timeouts and partial failures.',
            },
            {
              id: 'd',
              label: 'After human approval of rewrites, covering only newly added service endpoints',
              explanation:
                'Incorrect. Step 3 precedes Step 4 (Developer Review & Approval) so engineers can validate both the proposed boundaries and the test suite together.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 06 · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q4',
          category: 'scenario',
          prompt:
            'Your engineering team finished rewriting a legacy pricing engine with an AI agent. How does Step 5 verify behavioral parity before switching live customer traffic?',
          options: [
            {
              id: 'a',
              label: 'Cut over 100 percent of traffic immediately and roll back via Git on alerts',
              explanation:
                'Incorrect. Immediate cutover exposes live customers to undetected discrepancies instead of catching mismatches in parallel beforehand.',
            },
            {
              id: 'b',
              label: 'Ask a second LLM to read both repositories and estimate functional equivalence',
              explanation:
                'Incorrect. Static estimation cannot substitute for live execution parity against identical real inputs.',
            },
            {
              id: 'c',
              label: 'Archive the legacy codebase first so the modernized engine runs without interference',
              explanation:
                'Incorrect. Retiring legacy code before verifying output parity eliminates the baseline needed to detect silent regressions.',
            },
            {
              id: 'd',
              label: 'Run old and new code side-by-side on identical inputs and flag mismatches',
              explanation:
                'Correct. Step 5 executes modernized code parallel to legacy code on identical inputs so the agent instantly flags any output discrepancy before go-live.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 06 · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q5',
          category: 'anti-pattern',
          prompt:
            'An enterprise modernization pipeline passes all automated tests and side-by-side parity checks, so the team configures the agent to merge and deploy to production overnight. Which safeguard is violated?',
          options: [
            {
              id: 'a',
              label: 'Mandatory Human Approval and the No Autonomous Deployment production rule',
              explanation:
                'Correct. Production AI coding safeguards strictly require Mandatory Human Approval on all changes and No Autonomous Deployment—humans must always own final release.',
            },
            {
              id: 'b',
              label: 'The X-ray building inspector rule requiring manual dependency diagramming',
              explanation:
                'Incorrect. The AI agent is encouraged to perform X-ray dependency analysis; the violation here is unapproved autonomous deployment.',
            },
            {
              id: 'c',
              label: 'The rule prohibiting coding agents from generating timeout edge-case tests',
              explanation:
                'Incorrect. Coding agents are explicitly expected to generate timeout and partial-failure edge-case tests in Step 3.',
            },
            {
              id: 'd',
              label: 'The restriction against using Git version control during parallel execution',
              explanation:
                'Incorrect. Standard Git workflows are required to guarantee Full Change History and easy reversibility.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 06 · Course 27',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 28: Human-in-the-Loop (HITL): Oversight & Maturity (Panel 16) ───
  {
    ...AI_COURSE_MAP[28],
    productBuilderWhy:
      'Product trust collapses either when autonomous AI acts recklessly in high-stakes workflows or when excessive human approval queues destroy latency and unit economics. Knowing where to place humans across Training, Tuning, and Inference—and how to graduate from HITL to HOTL and HOOTL—is an essential AI product design skill.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Human Oversight Injection Points & Autonomy Maturity Arc',
      caption:
        'Place human oversight strategically across Training, RLHF Tuning, and Inference Guardrails while balancing scalability trade-offs on the path from HITL to HOOTL.',
      formula: 'Strategic Maturation: HITL (Approve) → HOTL (Monitor & Veto) → HOOTL (Full Autonomy)',
      nodes: [
        {
          id: 'hitl-training',
          label: '1. Training: Knowledge',
          sublabel: 'Supervised + Active Learning',
          badge: 'Training',
          tone: 'sky',
          detail:
            'Supervised Learning uses human-labeled ground truth (e.g., spam vs. not spam, stop signs)—highly accurate but slow and expensive. Active Learning routes only uncertain edge cases (e.g., a 50/50 confidence split) to humans.',
        },
        {
          id: 'hitl-tuning',
          label: '2. Tuning: Judgment',
          sublabel: 'RLHF & Reward Model',
          badge: 'Tuning',
          tone: 'amber',
          detail:
            'The model generates multiple responses (Option A vs. Option B) and humans rank the preferred output. Those rankings train a separate Reward Model that automates preference judgment for the main LLM.',
        },
        {
          id: 'hitl-inference',
          label: '3. Inference: Guardrails',
          sublabel: 'Threshold <90%, Gate & Queue',
          badge: 'Production',
          tone: 'violet',
          detail:
            'Live routing patterns: Confidence Thresholds (auto-route below e.g. <90% certainty), Approval Gates (hard stops before database writes or outbound emails), and Escalation Queues for anomalies and edge cases.',
        },
        {
          id: 'hitl-tradeoffs',
          label: '4. Scaling Trade-Offs',
          sublabel: 'Latency & Consistency Limits',
          badge: 'Bottlenecks',
          tone: 'rose',
          detail:
            'Two architectural costs: Scalability Constraints (human speed makes thousands of decisions/second mathematically impossible) and Consistency Failures (fatigue, subjectivity, and bias cause two reviewers to label identical data differently).',
        },
        {
          id: 'hitl-maturity',
          label: '5. HITL → HOTL → HOOTL',
          sublabel: 'Transitional Trust Ladder',
          badge: 'Maturity',
          tone: 'emerald',
          detail:
            'HITL (Medical AI: paused until explicit approval) → HOTL (Supervised Self-Driving: autonomous execution with live human veto/kill switch) → HOOTL (High-Frequency Algorithmic Trading: faster than human reaction speed).',
        },
      ],
    },
    sections: [
      {
        id: 'c28-s1',
        heading: 'The Three-State Oversight Spectrum',
        badge: 'Autonomy Levels',
        body: 'Designing AI systems starts by selecting the right level of human authority across three distinct operational states.',
        bullets: [
          'HITL (Human in the Loop — e.g., Medical AI): Strict dependency. The AI recommends, and execution pauses until a human explicitly approves the action in high-stakes environments.',
          'HOTL (Human on the Loop — e.g., Supervised Self-Driving): Supervised autonomy. The AI executes independently while a human monitors in real time with veto power or a kill switch.',
          'HOOTL (Human out of the Loop — e.g., High-Frequency Algorithmic Trading): Full autonomy. The AI senses, decides, and acts without human intervention because speed exceeds human reaction time.',
        ],
      },
      {
        id: 'c28-s2',
        heading: 'Three Lifecycle Stages to Inject Human Involvement',
        badge: 'System Placement',
        body: 'When human oversight is required, teams inject it at three distinct lifecycle stages—each contributing a different capability: Knowledge, Judgment, or Guardrails.',
        bullets: [
          'Stage 1 — Training (Knowledge): Supervised Learning labels raw datasets (stop signs, spam emails) for accurate yet slow and costly ground truth; Active Learning saves effort by sending only uncertain edge cases (like a 50/50 confidence split) to humans.',
          'Stage 2 — Tuning (Judgment): In RLHF, the model produces candidate answers, humans rank the best option, and those preferences train a separate Reward Model that automates judgment at scale.',
          'Stage 3 — Inference (Guardrails): Production systems combine Confidence Thresholds (routing scores below e.g. 90% to humans), hard Approval Gates before high-risk actions (database edits, sending emails), and Escalation Queues for anomalies.',
        ],
        callout: {
          label: 'Design Precision',
          text: 'Pair Approval Gates with irreversible high-risk actions and Confidence Thresholds with routine decisions—avoid forcing humans to approve every low-risk step.',
          tone: 'lime',
        },
      },
      {
        id: 'c28-s3',
        heading: 'Two Architectural Trade-Offs of Human Oversight',
        badge: 'Bottlenecks',
        body: 'Human oversight boosts safety and trust, but treating humans as permanent inline components creates two structural bottlenecks.',
        bullets: [
          'Scalability Constraints: Humans introduce severe latency. When a system processes thousands of decisions per second, inline human approval makes scaling mathematically impossible.',
          'Consistency Failures: Unlike deterministic code, human judgment is subjective, fatiguing, and prone to bias—two reviewers can assign conflicting labels to the exact same data point, degrading model quality.',
        ],
      },
      {
        id: 'c28-s4',
        heading: 'The Strategic Goal: Graduating Along the Maturity Arc',
        badge: 'Long-Term Strategy',
        body: 'Architecturally, HITL is rarely intended to remain a permanent operating model. It is a transitional mechanism to earn stakeholder trust and harvest high-signal edge-case training data.',
        bullets: [
          'Use early HITL approvals and escalation queues to capture clean ground truth and refine guardrails.',
          'As accuracy and calibration prove reliable, graduate workflows progressively from HITL → HOTL → HOOTL where appropriate for domain risk and speed.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Treat HITL as a Maturation Ladder',
      rule: 'Place hard Approval Gates on irreversible high-risk actions, use Confidence Thresholds and Active Learning to focus human time on uncertain edge cases, and plan the graduation path from HITL to HOTL.',
      watchOut:
        'Leaving manual human review on high-throughput low-risk flows forever—human latency caps scale while reviewer fatigue quietly erodes consistency.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c28-q1',
          category: 'conceptual',
          prompt:
            'Which pairing accurately matches all three autonomy levels (HITL, HOTL, HOOTL) to their canonical real-world examples?',
          options: [
            {
              id: 'a',
              label: 'HITL high-frequency trading, HOTL medical AI, HOOTL supervised driving',
              explanation:
                'Incorrect. High-frequency trading exceeds human reaction speeds (HOOTL), whereas Medical AI requires strict pre-action approval (HITL).',
            },
            {
              id: 'b',
              label: 'HITL supervised driving, HOTL high-frequency trading, HOOTL medical AI',
              explanation:
                'Incorrect. Supervised self-driving uses real-time monitoring with a kill switch (HOTL), and Medical AI cannot run without human approval.',
            },
            {
              id: 'c',
              label: 'HITL medical AI, HOTL supervised self-driving, HOOTL algorithmic trading',
              explanation:
                'Correct. HITL pauses for explicit approval (Medical AI), HOTL runs autonomously under live veto/kill-switch oversight (Supervised Self-Driving), and HOOTL operates fully autonomously faster than human reflexes (High-Frequency Algorithmic Trading).',
            },
            {
              id: 'd',
              label: 'HITL medical AI, HOTL algorithmic trading, HOOTL supervised self-driving',
              explanation:
                'Incorrect. HOTL and HOOTL are swapped—supervised self-driving relies on a human monitor on the loop, while high-frequency trading runs out of the loop.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 16 · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q2',
          category: 'scenario',
          prompt:
            'Your data team cannot afford to label two million support images manually, yet the model is still uncertain on ambiguous edge cases with a 50/50 confidence split. Which Training-stage technique solves this?',
          contextBox: {
            label: 'Dataset Budget Review',
            content:
              'Roughly 88% of incoming samples are already classified cleanly, while 12% sit right on the decision boundary.',
          },
          options: [
            {
              id: 'a',
              label: 'Active Learning routing only uncertain edge cases to human labelers',
              explanation:
                'Correct. Active Learning optimizes Training-stage human effort by letting the model handle obvious examples while flagging ambiguous 50/50 edge cases for human resolution.',
            },
            {
              id: 'b',
              label: 'HOOTL full autonomy discarding every uncertain sample from training',
              explanation:
                'Incorrect. Dropping ambiguous edge cases leaves blind spots in the model and misapplies a production autonomy mode to training data labeling.',
            },
            {
              id: 'c',
              label: 'Full Supervised Learning hiring annotators to label all two million files',
              explanation:
                'Incorrect. Manually labeling massive raw datasets is slow and expensive—precisely the bottleneck Active Learning is designed to eliminate.',
            },
            {
              id: 'd',
              label: 'Approval Gates pausing production database writes during offline training',
              explanation:
                'Incorrect. Approval Gates are an Inference-stage runtime guardrail, not a Training-stage labeling optimization technique.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 16 · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q3',
          category: 'conceptual',
          prompt:
            'How does RLHF at the Tuning stage convert human preferences into scalable Judgment for an LLM?',
          options: [
            {
              id: 'a',
              label: 'Humans approve every single production response before users see it',
              explanation:
                'Incorrect. Approving every live output describes a runtime HITL Approval Gate, not RLHF tuning.',
            },
            {
              id: 'b',
              label: 'Human rankings train a separate Reward Model that automates judgment',
              explanation:
                'Correct. During RLHF tuning, humans rank multiple model outputs, and those preferences train a separate Reward Model that automates alignment judgment for the main LLM.',
            },
            {
              id: 'c',
              label: 'Humans hard-code deterministic regex filters replacing model weights',
              explanation:
                'Incorrect. RLHF shapes model behavior via a learned Reward Model rather than static regex rules.',
            },
            {
              id: 'd',
              label: 'Humans route responses below 90 percent certainty to escalation queues',
              explanation:
                'Incorrect. Confidence Thresholds (<90%) and Escalation Queues are Inference-stage guardrails, not Tuning-stage RLHF.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 16 · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q4',
          category: 'scenario',
          prompt:
            'A customer operations agent autonomously resolves routine refunds, pauses before issuing outbound wire transfers, routes predictions below 90% certainty to a specialist, and queues unrecognized anomalies. Which lifecycle stage do these three mechanisms belong to?',
          options: [
            {
              id: 'a',
              label: 'Training Knowledge stage using Supervised and Active Learning pipelines',
              explanation:
                'Incorrect. Supervised and Active Learning build training ground truth offline rather than gating live production actions.',
            },
            {
              id: 'b',
              label: 'Tuning Judgment stage relying solely on an offline RLHF Reward Model',
              explanation:
                'Incorrect. RLHF tunes model preferences prior to live serving and does not implement hard stops or runtime routing queues.',
            },
            {
              id: 'c',
              label: 'HOOTL autonomy stage removing all human escalation from production',
              explanation:
                'Incorrect. Pausing for wire approvals and escalating low-confidence items explicitly keeps humans in the operational loop.',
            },
            {
              id: 'd',
              label: 'Inference Guardrails using Approval Gates, Confidence Thresholds, and Queues',
              explanation:
                'Correct. Those are the exact three Inference-stage production guardrails: Approval Gates (hard stop for high-risk actions), Confidence Thresholds (<90%), and Escalation Queues.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 16 · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q5',
          category: 'anti-pattern',
          prompt:
            'A leadership team mandates permanent inline human approval on a fraud-scoring system handling 5,000 events per second, assuming humans will keep accuracy spotless. Which two architectural failures will result?',
          options: [
            {
              id: 'a',
              label: 'Zero training data capture and complete loss of model explainability',
              explanation:
                'Incorrect. HITL actually generates training labels; its core architectural failure modes are throughput latency and reviewer inconsistency.',
            },
            {
              id: 'b',
              label: 'GPU memory exhaustion and blocking network fabric packet collisions',
              explanation:
                'Incorrect. Those are hardware infrastructure issues, not the architectural trade-offs of inserting human reviewers.',
            },
            {
              id: 'c',
              label: 'Scalability constraints from human latency and consistency failures from bias',
              explanation:
                'Correct. Humans cannot scale to thousands of decisions per second (Scalability Constraints), and fatigue, subjectivity, and bias cause reviewers to label identical cases differently (Consistency Failures).',
            },
            {
              id: 'd',
              label: 'Automatic regression from HOOTL back to unsupervised K-Means clustering',
              explanation:
                'Incorrect. Mandatory human approval does not turn a classifier into unsupervised clustering.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 16 · Course 28',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 29: AI Models as a Service (MaaS) (Panel 10) ───
  {
    ...AI_COURSE_MAP[29],
    productBuilderWhy:
      'When every team connects directly to public AI APIs or spins up rogue models, enterprises suffer shadow AI sprawl, unpredictable per-token bills, and proprietary data leakage. Internal Models as a Service (MaaS) gives product builders public-API developer speed with air-gapped sovereignty, deprecation shielding, and predictable costs.',
    diagram: {
      kind: 'layered-stack',
      title: 'The 3-Layer Internal MaaS Enterprise Stack',
      caption:
        'Replace fragmented shadow AI with an air-gapped internal stack—routing all developer traffic through a central API Gateway over vLLM/KServe and Kubernetes GPUs.',
      formula: 'Developers & Agents → [API Gateway + Telemetry] → [vLLM / KServe] → [Kubernetes / OpenShift + GPUs]',
      nodes: [
        {
          id: 'maas-consumers',
          label: 'Developers, RAG & AI Agents',
          sublabel: 'Single Standardized Internal Endpoint',
          badge: 'Access',
          tone: 'sky',
          detail:
            'Eliminates disparate shadow AI setups. Teams consume an IT-governed menu of open-source language and vision models through one internal endpoint that feels as seamless as a public API.',
        },
        {
          id: 'maas-gateway',
          label: 'Layer 1: API Gateway',
          sublabel: 'Auth, Rate Limits, Rerouting & Telemetry',
          badge: 'Control Plane',
          tone: 'violet',
          detail:
            'The most critical MaaS component: shields downstream apps when models deprecate by rerouting traffic seamlessly, enforces auth and rate-limiting so no app monopolizes GPUs, and centralizes Telemetry + Logging + Traces.',
        },
        {
          id: 'maas-platform',
          label: 'Layer 2: Platform Layer',
          sublabel: 'vLLM or KServe Microservices',
          badge: 'Serving',
          tone: 'emerald',
          detail:
            'Open-source model serving engines such as vLLM and KServe load open-source models and expose them as scalable, highly available internal microservices.',
        },
        {
          id: 'maas-infra',
          label: 'Layer 3: Infrastructure Layer',
          sublabel: 'Kubernetes / OpenShift + GPU Pool',
          badge: 'Foundation',
          tone: 'amber',
          detail:
            'Orchestration platforms (Kubernetes or OpenShift) manage pooled GPUs and CPUs on-premises, in a private cloud, or at the edge—supporting fully air-gapped or disconnected environments.',
        },
        {
          id: 'maas-outcomes',
          label: 'Enterprise Outcomes',
          sublabel: 'Data Sovereignty · Cost Control · Velocity',
          badge: 'Owned AI',
          tone: 'lime',
          detail:
            'Shifts the company from renting AI to owning it: sensitive healthcare, finance, and PII data stays inside corporate walls, fixed infrastructure replaces volatile per-token bills, and teams ship faster on pre-approved models.',
        },
      ],
    },
    sections: [
      {
        id: 'c29-s1',
        heading: 'The Public API Bottleneck & Shadow AI Sprawl',
        badge: 'Enterprise Problem',
        body: 'From basic coding assistants (2022) to GPT (2023), RAG (2024), autonomous agents (2025), and beyond (2026), rapid generative AI adoption has depended heavily on public APIs.',
        bullets: [
          'The Public API Risk: Calling third-party providers continuously sends proprietary enterprise data outside corporate boundaries while exposing budgets to variable, unpredictable per-token fees.',
          'Defining Internal MaaS: Just as SaaS centralized software delivery, Models as a Service (MaaS) centralizes AI model delivery—replacing fragmented team shadow AI with one IT-managed endpoint serving open-source language and vision models.',
          'The Goal: Deliver a fully air-gapped or disconnected environment that matches the frictionless developer experience of a public API with 100% internal governance.',
        ],
      },
      {
        id: 'c29-s2',
        heading: 'Inside the 3-Layer Internal MaaS Architecture',
        badge: 'Layered Stack',
        body: 'Delivering private models reliably at enterprise scale requires cleanly separating control, serving, and compute across three layers.',
        bullets: [
          'Gateway Layer (Control Plane): An API Gateway sits between developers/agents and models, acting as the single governance and traffic-routing plane.',
          'Platform Layer (Serving): Open-source serving engines like vLLM or KServe load models and expose them as scalable, highly available microservices.',
          'Infrastructure Layer (Compute): Orchestration platforms like Kubernetes or OpenShift manage pools of GPUs and CPUs—deployable on-premises, in a private cloud, or at the edge.',
        ],
      },
      {
        id: 'c29-s3',
        heading: 'Why the API Gateway Is the Most Critical Component',
        badge: 'Abstraction & Control',
        body: 'Models evolve and deprecate fast. The API Gateway turns fragile model integrations into a resilient enterprise platform through three functions.',
        bullets: [
          'Model Abstraction & Deprecation Protection: When a model version is retired, the gateway reroutes traffic to its replacement—downstream applications and agents keep working without code rewrites.',
          'Authentication & Rate-Limiting: Enforces strict identity checks and usage quotas so no single internal team or runaway agent monopolizes the shared GPU compute pool.',
          'Telemetry + Logging + Traces: Acts as the central observability hub, capturing traces and usage metrics to explain why an agent made a decision and allocate internal compute costs.',
        ],
        callout: {
          label: 'Zero-Downtime Model Upgrades',
          text: 'Never hard-code vendor model endpoints across dozens of microservices—centralize routing in the API Gateway so model swaps happen in configuration, not emergency sprints.',
          tone: 'violet',
        },
      },
      {
        id: 'c29-s4',
        heading: 'From Renting AI to Owning AI: Three Strategic Outcomes',
        badge: 'Business Value',
        body: 'Adopting internal MaaS transitions an organization from renting third-party intelligence to owning sovereign AI infrastructure.',
        bullets: [
          'Data Sovereignty: Regulated healthcare, financial, and PII workloads never leave the corporate network, satisfying strict compliance mandates.',
          'Cost Predictability: Unpredictable third-party per-token bills are replaced with manageable, fixed infrastructure capacity costs.',
          'Developer Velocity: Teams build RAG apps and autonomous agents faster from a standardized, pre-approved menu of models without provisioning GPUs themselves.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Route Every Internal Agent Through One Gateway',
      rule: 'Centralize private open-source models behind a 3-layer MaaS stack (API Gateway → vLLM/KServe → Kubernetes GPUs) so teams get self-serve velocity without data leakage or model-deprecation churn.',
      watchOut:
        'Letting individual squads spin up unmonitored shadow AI endpoints or hard-code external API keys—you lose audit traces, GPU fairness, and data sovereignty simultaneously.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c29-q1',
          category: 'conceptual',
          prompt:
            'What are the three architectural layers of an internal Models as a Service (MaaS) stack from top to bottom?',
          options: [
            {
              id: 'a',
              label: 'Gateway Layer (API Gateway), Platform Layer (vLLM/KServe), Infrastructure (K8s)',
              explanation:
                'Correct. Internal MaaS stacks the API Gateway control plane over open-source serving engines (vLLM/KServe) running on Kubernetes or OpenShift GPU pools.',
            },
            {
              id: 'b',
              label: 'Prompt Layer (Markdown), Retrieval Layer (Vector DB), Public Cloud Billing Layer',
              explanation:
                'Incorrect. MaaS is an internal model-serving architecture—not a prompt/RAG pipeline or public cloud billing layer.',
            },
            {
              id: 'c',
              label: 'Infrastructure Layer (GPUs), Shadow AI Layer (Laptops), Public API Proxy Layer',
              explanation:
                'Incorrect. MaaS explicitly eliminates shadow AI and public API dependency, and places Infrastructure at the bottom rather than the top.',
            },
            {
              id: 'd',
              label: 'Model Weight Layer (LoRA), Sandbox Layer (Docker), Client Browser Plugin Layer',
              explanation:
                'Incorrect. LoRA weights, Docker sandboxes, and browser plugins do not constitute the 3-layer MaaS stack defined in Panel 10.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 10 · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q2',
          category: 'scenario',
          prompt:
            'An open-source vision model used by fourteen internal apps is being retired next week. How does an internal MaaS architecture prevent all fourteen teams from rewriting application code?',
          contextBox: {
            label: 'Platform Migration',
            content:
              'Fourteen product squads call the model daily for document classification and cannot pause feature sprints simultaneously.',
          },
          options: [
            {
              id: 'a',
              label: 'Kubernetes automatically rewrites each app repository to call a new model',
              explanation:
                'Incorrect. Kubernetes orchestrates container compute; it does not rewrite downstream application source code.',
            },
            {
              id: 'b',
              label: 'The API Gateway abstracts the endpoint and reroutes traffic to the new model',
              explanation:
                'Correct. Model Abstraction / Deprecation Protection in the API Gateway lets platform teams reroute traffic to a newer model without breaking downstream apps or forcing code rewrites.',
            },
            {
              id: 'c',
              label: 'Each squad keeps running the deprecated weights locally as shadow AI',
              explanation:
                'Incorrect. Keeping local shadow AI copies undermines centralized governance, security, and GPU pooling.',
            },
            {
              id: 'd',
              label: 'vLLM silently falls back to a third-party public API whenever models retire',
              explanation:
                'Incorrect. Falling back to public APIs violates air-gapped data sovereignty and introduces variable per-token billing.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 10 · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q3',
          category: 'scenario',
          prompt:
            'A runaway internal batch agent starts saturating the company’s shared GPU pool, starving customer-facing RAG services, and compliance asks why it issued 40,000 requests. Which MaaS layer prevents and explains both issues?',
          options: [
            {
              id: 'a',
              label: 'The Infrastructure Layer by turning off Kubernetes autoscaling during peaks',
              explanation:
                'Incorrect. Disabling cluster scaling does not enforce per-app quotas or explain agent decision traces.',
            },
            {
              id: 'b',
              label: 'The Platform Layer by deleting model weights whenever latency spikes occur',
              explanation:
                'Incorrect. Unloading models from vLLM or KServe would take down customer-facing services rather than isolating the runaway caller.',
            },
            {
              id: 'c',
              label: 'The API Gateway via auth, rate-limiting, and central telemetry plus traces',
              explanation:
                'Correct. The API Gateway enforces authentication and rate-limiting so no single app monopolizes GPUs, while logging central Telemetry + Logging + Traces to explain agent decisions and attribute costs.',
            },
            {
              id: 'd',
              label: 'Individual developer workstations running unlogged local model containers',
              explanation:
                'Incorrect. Unlogged local containers create shadow AI with zero central telemetry or shared quota enforcement.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 10 · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q4',
          category: 'conceptual',
          prompt:
            'Which set of three strategic business outcomes defines the shift from renting public AI APIs to owning an internal MaaS platform?',
          options: [
            {
              id: 'a',
              label: 'Unlimited public token burst, zero hardware capex, and decentralized IT',
              explanation:
                'Incorrect. MaaS replaces variable per-token third-party billing with fixed internal infrastructure and centralized IT governance.',
            },
            {
              id: 'b',
              label: 'Autonomous production deploys, zero human review, and single-model lock-in',
              explanation:
                'Incorrect. MaaS serves a diverse menu of open-source models and strengthens governance rather than removing human oversight.',
            },
            {
              id: 'c',
              label: 'Lower network bandwidth, elimination of MLOps, and browser-only execution',
              explanation:
                'Incorrect. Internal MaaS runs on Kubernetes/OpenShift GPU clusters and emphasizes strong observability and MLOps.',
            },
            {
              id: 'd',
              label: 'Data sovereignty, predictable fixed infra costs, and faster developer velocity',
              explanation:
                'Correct. Owning internal MaaS delivers Data Sovereignty (sensitive healthcare/finance/PII stays inside the network), Cost Predictability (fixed infra over variable per-token bills), and Developer Velocity.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 10 · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q5',
          category: 'anti-pattern',
          prompt:
            'A regulated hospital lets five clinical teams purchase separate public LLM API keys to ship faster while IT debates infrastructure. What core enterprise anti-pattern has emerged?',
          options: [
            {
              id: 'a',
              label: 'Shadow AI sprawl leaking sensitive data with volatile per-token exposure',
              explanation:
                'Correct. Disparate teams spinning up separate public API connections creates shadow AI, sending sensitive healthcare/PII data outside the corporate network with unpredictable variable costs.',
            },
            {
              id: 'b',
              label: 'Air-gapped over-centralization slowing down open-source vLLM upgrades',
              explanation:
                'Incorrect. Five teams buying separate external APIs is the exact opposite of air-gapped centralization.',
            },
            {
              id: 'c',
              label: 'Rate-limiting bottleneck caused by overly strict internal API Gateways',
              explanation:
                'Incorrect. No internal API Gateway is governing these external calls yet; the problem is unmonitored external sprawl.',
            },
            {
              id: 'd',
              label: 'Kubernetes GPU underutilization caused by excessive on-premises provisioning',
              explanation:
                'Incorrect. The teams are paying external third-party APIs rather than running workloads on an internal Kubernetes GPU pool.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 10 · Course 29',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 30: The AI Infrastructure Layer (Panel 17) ───
  {
    ...AI_COURSE_MAP[30],
    productBuilderWhy:
      'AI product latency, unit economics, and reliability are constrained by physics underneath your application code. Understanding how Training, Fine-Tuning, and Inference stress accelerators, 100GbE+ fabrics, tiered storage, and MLOps lets product leaders budget realistically and prevent expensive GPU idle bottlenecks.',
    diagram: {
      kind: 'layered-stack',
      title: 'The AI-Ready Infrastructure Stack: From Silicon to MLOps ROI',
      caption:
        'Align specialized accelerators (Int8/Int4), 100GbE+ non-blocking fabrics, tiered Hot/Warm/Cold storage, and MLOps governance to three distinct AI workloads.',
      formula: 'AI-Ready Stack = Accelerators + Fast Memory Fabric + Smart Data Pipelines + Governed MLOps',
      nodes: [
        {
          id: 'infra-mlops-roi',
          label: '1. MLOps, Governance & ROI',
          sublabel: 'Monitor, Comply & Compound Value',
          badge: 'Post-Deploy',
          tone: 'violet',
          detail:
            'MLOps monitors and maintains live models in production; Governance enforces privacy and technical compliance; together they deliver ROI through lower costs, faster time-to-market, and increased trust.',
        },
        {
          id: 'infra-workloads',
          label: '2. Three Distinct AI Workloads',
          sublabel: 'Training · Fine-Tuning · Inferencing',
          badge: 'Workloads',
          tone: 'sky',
          detail:
            'Not monolithic: Training demands massive parallel compute and extreme storage throughput; Fine-Tuning balances compute and I/O for rapid iteration; Inferencing demands ultra-low latency and high reliability.',
        },
        {
          id: 'infra-accelerators',
          label: '3. Specialized Compute',
          sublabel: 'CPUs · GPUs · NPUs · Int8/Int4 Math',
          badge: 'Accelerators',
          tone: 'emerald',
          detail:
            'Match silicon to workload: CPUs (orchestration, pre/post-processing, lightweight models), GPUs (heavy parallel training/DL), NPUs/Custom ASICs (low-power inference at scale), Custom Accelerators (edge/streaming), plus Int8/Int4 low-precision math.',
        },
        {
          id: 'infra-fabric',
          label: '4. Non-Blocking Network Fabric',
          sublabel: '100GbE+, Low Latency & Low Jitter',
          badge: 'Network',
          tone: 'amber',
          detail:
            'Prevents expensive accelerators from sitting idle waiting for data. Requires 100GbE or faster bandwidth, low latency, low jitter for steady utilization, and a non-blocking topology so workloads never choke each other.',
        },
        {
          id: 'infra-storage',
          label: '5. Tiered Data Storage',
          sublabel: 'Hot NVMe → Warm Object → Cold Archive',
          badge: 'Storage',
          tone: 'rose',
          detail:
            'Balances extreme data hunger against cost: Hot (NVMe Flash for active real-time datasets), Warm (Object or scale-out storage for ongoing projects), and Cold (long-term historical archival).',
        },
      ],
    },
    sections: [
      {
        id: 'c30-s1',
        heading: 'Three Non-Monolithic Workloads & the AI-Ready Checklist',
        badge: 'Workload Profile',
        body: 'AI infrastructure is never one-size-fits-all because the three phases of a model’s life place completely different pressures on compute, memory, and I/O.',
        bullets: [
          'Training: Building models from scratch requires massive parallel compute power and extremely high storage throughput.',
          'Fine-Tuning: Adapting pre-trained models to proprietary business data demands a balanced blend of compute and I/O for rapid iteration.',
          'Inferencing: Serving live predictions in production demands ultra-low latency and rock-solid reliability.',
          'The 4-Item AI-Ready Checklist: (1) Accelerators for AI Math, (2) Fast Memory Fabric, (3) Smart, Efficient Data Pipelines, and (4) Secure, Governed Operations.',
        ],
      },
      {
        id: 'c30-s2',
        heading: 'Specialized Compute Accelerators & Low-Precision Math',
        badge: 'Silicon Fit',
        body: 'Using one processor type for every AI job wastes money and power. Modern stacks match four hardware classes to specific roles and exploit low-precision arithmetic.',
        bullets: [
          'CPUs: Best suited for workflow orchestration, data pre/post-processing, and lightweight models.',
          'GPUs: Deliver the massive parallelism needed for heavy training and large deep-learning workloads.',
          'NPUs (Custom ASICs): Provide highly efficient, low-power inferencing at scale for tasks like NLP and image recognition.',
          'Custom Accelerators: Purpose-built for custom edge AI and ultra-low-latency streaming data.',
          'Low-Precision Optimization (Int8 / Int4): Running accelerators tuned for Int8 or Int4 math sharply boosts throughput and slashes cost without sacrificing model accuracy.',
        ],
        callout: {
          label: 'Unit-Economics Lever',
          text: 'Moving production inference onto Int8/Int4-optimized accelerators or NPUs is often the fastest way to cut serving costs without degrading user-facing quality.',
          tone: 'lime',
        },
      },
      {
        id: 'c30-s3',
        heading: '100GbE+ Non-Blocking Fabrics & Tiered Storage',
        badge: 'Data Movement',
        body: 'Fast accelerators lose value the moment they wait on slow networks or storage. Data movement must match compute velocity while keeping storage spend sustainable.',
        bullets: [
          'Network Fabric Requirements: Must deliver high bandwidth (100GbE or faster), low latency, low jitter (keeping accelerators consistently busy), and a non-blocking design so concurrent jobs never choke one another.',
          'Hot Storage (NVMe Flash): Ultra-fast tier reserved for active training and real-time datasets.',
          'Warm Storage (Object / Scale-Out Storage): Cost-effective middle tier for ongoing projects and less frequently accessed corpora.',
          'Cold Storage: Lowest-cost tier dedicated to long-term archival of historical data.',
        ],
      },
      {
        id: 'c30-s4',
        heading: 'MLOps, Governance & Measurable Business ROI',
        badge: 'Production Outcomes',
        body: 'An AI-ready foundation continues paying dividends long after Day 1 deployment by operationalizing reliability and compliance.',
        bullets: [
          'MLOps: Monitors drift, maintains pipelines, and keeps deployed models running smoothly in production.',
          'Governance: Enforces secure workflows, safeguards user privacy, and maintains compliance with technical standards.',
          'Three ROI Pillars: Proper infrastructure directly drives lower costs (efficient hardware utilization), faster time-to-market (iteration speed), and increased trust (governed operations).',
        ],
        callout: {
          label: 'Idle Silicon Warning',
          text: 'Buying top-tier GPUs on top of a congested, blocking network or slow storage turns capital expenditure into idle silicon waiting on packets.',
          tone: 'gold',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Eliminate Bottlenecks Across the Full Stack',
      rule: 'Match compute (CPU/GPU/NPU + Int8/Int4) to workload phase, feed it with 100GbE+ non-blocking fabric and Hot/Warm/Cold storage, and wrap production in MLOps and governance.',
      watchOut:
        'Over-investing in flagship training GPUs while neglecting network bandwidth, jitter, storage tiering, or post-deployment MLOps—your accelerators will sit idle while costs soar.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c30-q1',
          category: 'conceptual',
          prompt:
            'How do the infrastructure priorities differ across Training, Fine-Tuning, and Inferencing workloads?',
          options: [
            {
              id: 'a',
              label: 'Training needs low latency, Fine-Tuning needs cold tape, Inference needs zero I/O',
              explanation:
                'Incorrect. Ultra-low latency is the hallmark of production Inferencing, while Training demands massive parallel compute and high storage throughput.',
            },
            {
              id: 'b',
              label: 'Training needs massive parallelism, Fine-Tuning balances I/O, Inference needs low latency',
              explanation:
                'Correct. Training demands massive parallel compute and high storage throughput; Fine-Tuning balances compute and I/O for rapid iteration; Inferencing requires ultra-low latency and high reliability.',
            },
            {
              id: 'c',
              label: 'All three AI phases place identical compute and network demands on hardware',
              explanation:
                'Incorrect. Panel 17 explicitly emphasizes that AI workloads are not monolithic and impose distinct hardware requirements.',
            },
            {
              id: 'd',
              label: 'Training runs best on CPUs, Fine-Tuning on cold archives, Inference on batch queues',
              explanation:
                'Incorrect. Heavy training relies on GPUs and Hot NVMe storage, whereas CPUs handle orchestration, pre/post-processing, and lightweight models.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 17 · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q2',
          category: 'scenario',
          prompt:
            'A company serving high-volume NLP and image recognition models in production wants to slash inference power bills without sacrificing accuracy. Which hardware and math pairing fits best?',
          contextBox: {
            label: 'Inference Cost Audit',
            content:
              'Full-precision training GPUs are currently serving steady, predictable production inference traffic around the clock.',
          },
          options: [
            {
              id: 'a',
              label: 'NPUs (Custom ASICs) paired with low-precision Int8 or Int4 math optimization',
              explanation:
                'Correct. NPUs (Custom ASICs) deliver highly efficient, low-power inferencing at scale for NLP and vision, while Int8/Int4 low-precision math boosts speed and lowers cost without losing accuracy.',
            },
            {
              id: 'b',
              label: 'General-purpose CPUs paired with Cold archival storage for live prediction calls',
              explanation:
                'Incorrect. Cold storage is meant for long-term historical archiving, and CPUs are for orchestration and lightweight models rather than scaled deep-learning inference.',
            },
            {
              id: 'c',
              label: 'Larger blocking networks paired with higher-precision floating-point weights',
              explanation:
                'Incorrect. Blocking networks choke workloads, and higher precision increases compute cost rather than optimizing efficiency.',
            },
            {
              id: 'd',
              label: 'Removing MLOps monitoring so all server cycles go strictly to raw inference',
              explanation:
                'Incorrect. Removing MLOps destroys production reliability and governance without addressing compute-efficiency fundamentals.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 17 · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q3',
          category: 'scenario',
          prompt:
            'Your cluster’s flagship GPUs show only 35% utilization during distributed training because nodes constantly stall waiting for data transfers. Which network fabric properties are missing?',
          options: [
            {
              id: 'a',
              label: 'Public internet routing, high jitter buffering, and blocking traffic queues',
              explanation:
                'Incorrect. High jitter and blocking queues directly cause accelerators to stall and choke competing workloads.',
            },
            {
              id: 'b',
              label: 'Consumer Wi-Fi links paired with manual Cold archival dataset transfers',
              explanation:
                'Incorrect. Slow consumer links and cold archives severely worsen data starvation during distributed training.',
            },
            {
              id: 'c',
              label: '100GbE or faster bandwidth, low latency, low jitter, and non-blocking design',
              explanation:
                'Correct. Preventing costly idle-accelerator bottlenecks requires 100GbE+ bandwidth, low latency, low jitter to keep silicon steadily busy, and a non-blocking fabric.',
            },
            {
              id: 'd',
              label: 'Higher API Gateway rate limits and stricter RLHF reward-model thresholds',
              explanation:
                'Incorrect. API Gateway rate limits and RLHF thresholds do not resolve physical cluster network congestion.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 17 · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q4',
          category: 'conceptual',
          prompt:
            'How should an AI-ready storage architecture allocate active training datasets, ongoing project data, and historical compliance records?',
          options: [
            {
              id: 'a',
              label: 'Store every dataset on Cold archive disks and cache them on CPUs at runtime',
              explanation:
                'Incorrect. Cold storage cannot sustain the rapid real-time throughput required by active AI training pipelines.',
            },
            {
              id: 'b',
              label: 'Keep all historical archives on Hot NVMe Flash to avoid tiered management',
              explanation:
                'Incorrect. Storing seldom-used archives on expensive NVMe Flash wastes budget; tiering exists specifically to balance speed and cost.',
            },
            {
              id: 'c',
              label: 'Place active datasets on Warm object storage and ongoing projects on Cold tape',
              explanation:
                'Incorrect. Active datasets requiring real-time access belong on Hot NVMe Flash, while ongoing projects belong on Warm object/scale-out storage.',
            },
            {
              id: 'd',
              label: 'Hot NVMe Flash for active data, Warm object for ongoing, Cold for archives',
              explanation:
                'Correct. Tiered AI storage uses Hot (NVMe Flash) for real-time active datasets, Warm (Object/scale-out storage) for ongoing projects, and Cold for long-term historical archives.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 17 · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q5',
          category: 'anti-pattern',
          prompt:
            'An infrastructure team celebrates racking new GPUs and considers the AI platform complete on Day 1, skipping MLOps and Governance tooling. Which three ROI outcomes are put at risk?',
          options: [
            {
              id: 'a',
              label: 'Lower operating costs, faster time-to-market, and increased stakeholder trust',
              explanation:
                'Correct. A complete AI-ready stack combining compute, fabric, storage, MLOps, and Governance drives three business ROI pillars: lower costs, faster time-to-market, and increased trust.',
            },
            {
              id: 'b',
              label: 'Higher network jitter, unversioned model weights, and blocking switch paths',
              explanation:
                'Incorrect. Jitter, unversioned weights, and blocking paths are failure modes rather than desirable business ROI outcomes.',
            },
            {
              id: 'c',
              label: 'Elimination of CPUs, removal of Hot NVMe tiers, and zero training datasets',
              explanation:
                'Incorrect. CPUs, Hot NVMe storage, and training datasets remain essential components of an AI-ready stack.',
            },
            {
              id: 'd',
              label: 'Unlimited variable per-token fees, shadow AI adoption, and manual deployments',
              explanation:
                'Incorrect. Variable token sprawl and shadow AI are enterprise risks that proper infrastructure and governance aim to eliminate.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 17 · Course 30',
            },
          ],
        },
      ],
    },
  },
];
