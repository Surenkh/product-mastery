import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_5_COURSES: AiCourseContent[] = [
  // ─── COURSE 25: Spec-Driven Development vs. Vibe Coding ───
  {
    ...AI_COURSE_MAP[25],
    productBuilderWhy:
      'Coding models write hundreds of lines in seconds, yet teams still lose sprints to silent requirement drift. Spec-Driven Development converts product intent, edge cases, and non-goals into a reviewed markdown contract before implementation starts.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Vibe Coding vs. Spec-Driven Development (SDD)',
      caption:
        'Contrast informal prompt-and-patch iteration against two-gate specification workflows across software lifecycles.',
      formula:
        'Traditional: Code → Docs  |  TDD: Tests → Code  |  SDD: Approved Spec → Code + Tests',
      leftColumnTitle: 'Vibe Coding (Prompt-and-Patch)',
      rightColumnTitle: 'Spec-Driven Development (SDD)',
      nodes: [
        {
          id: 'c25-traditional',
          label: 'Traditional SDLC',
          sublabel: 'Code First, Document Later',
          badge: 'Baseline',
          tone: 'sky',
          detail:
            'Human engineers rely on shared team memory to write modules first and record behavior afterward. Without written constraints, coding models guess unstated rules.',
        },
        {
          id: 'c25-tdd',
          label: 'Test-Driven (TDD)',
          sublabel: 'Executable Tests Before Code',
          badge: 'Verification',
          tone: 'violet',
          detail:
            'Automated assertions define pass or fail behavior before logic exists. Tests prove correctness, yet they rarely capture product non-goals or architectural trade-offs.',
        },
        {
          id: 'c25-vibe',
          label: 'Vibe Coding Loop',
          sublabel: 'Prompt → Patch → Regress',
          badge: 'Prototype Only',
          tone: 'rose',
          detail:
            'Fast for throwaway mockups and visual spikes. In stateful production code, each reactive prompt patch risks silently breaking unrelated business rules.',
        },
        {
          id: 'c25-sdd',
          label: 'Two-Gate SDD',
          sublabel: 'Requirements Gate → Design Gate',
          badge: 'Production',
          tone: 'emerald',
          detail:
            'Gate 1 freezes scope, edge cases, and non-goals; Gate 2 freezes interfaces and data flows. Coding begins only after humans sign both checkpoints.',
        },
      ],
      rows: [
        {
          dimension: 'Primary Input',
          left: 'Short conversational prompts refined through trial and error',
          right: 'Versioned markdown spec covering scope, edge cases, and non-goals',
          tone: 'sky',
        },
        {
          dimension: 'Human Checkpoints',
          left: 'Reactive review after broken code appears in the editor',
          right: 'Explicit Requirements approval and Design approval before coding',
          tone: 'amber',
        },
        {
          dimension: 'Regression Risk',
          left: 'High: fixing one edge case silently alters neighboring rules',
          right: 'Low: written constraints pair with automated verification tests',
          tone: 'rose',
        },
        {
          dimension: 'Best Fit',
          left: 'Disposable UI prototypes and 30-minute exploratory spikes',
          right: 'Production billing, permissions, state machines, and APIs',
          tone: 'emerald',
        },
      ],
    },
    sections: [
      {
        id: 'c25-s1',
        heading: 'Why Prompt-and-Patch Loops Stall Production Delivery',
        badge: 'Core Bottleneck',
        body: 'Large Language Models (LLMs) generate syntax rapidly, so the hardest engineering work shifts to specifying exact intent and verifying output. Code review remains a real bottleneck, and vague prompts make review harder by hiding silent assumptions inside generated files.',
        bullets: [
          'Vibe Coding Defined: Developers write a brief prompt, inspect the generated output, and repeatedly patch prompts until the feature looks right.',
          'Hidden Assumption Tax: When a prompt omits rounding rules, retry behavior, or permissions, the model invents plausible defaults that conflict with production policies.',
          'Specs Versus Executable Tests: A markdown specification guides code generation and human alignment, while automated tests provide executable proof that the built code obeys the spec.',
          'Product Manager Decision: Separate disposable prototype tickets from production work so teams reserve Vibe Coding strictly for throwaway exploration.',
        ],
        callout: {
          label: 'Alignment Reality',
          text: 'Skipping written requirements does not remove ambiguity; it hides guesswork inside generated pull requests where bugs cost far more to find.',
          tone: 'gold',
        },
      },
      {
        id: 'c25-s2',
        heading: 'Three Lifecycles and Two Human Approval Gates',
        badge: 'SDLC Rigor',
        body: 'Spec-Driven Development (SDD) restores Software Development Life Cycle (SDLC) discipline without abandoning AI speed. Rather than jumping from an idea straight to code, SDD inserts two explicit human review checkpoints before the coding agent writes a single file.',
        bullets: [
          'Traditional Development: Engineers build logic first and write documentation afterward, which works only when small teams share deep tribal context.',
          'Test-Driven Development (TDD): Engineers encode expected functional behavior as automated tests before writing implementation logic.',
          'Gate 1 Requirements Review: The agent drafts scope, acceptance criteria, edge cases, and non-goals; reviewers revise and loop until product intent is unambiguous.',
          'Gate 2 Design Review: Once requirements pass, the agent proposes interfaces, data schemas, and failure handling; engineers approve or revise the blueprint before implementation starts.',
          'Product Manager Decision: Own Gate 1 sign-off and block code generation whenever edge cases or non-goals remain unspecified.',
        ],
      },
      {
        id: 'c25-s3',
        heading: 'Worked Example: Refund Eligibility Specification',
        badge: 'Spec Artifact',
        body: 'A production-ready SDD artifact fits on one page of plain markdown inside the repository. Below is a concrete specification for a self-serve refund endpoint before any code is generated.',
        bullets: [
          'Goal: Allow verified customers to request full or partial refunds on settled card orders within 30 calendar days of capture.',
          'Acceptance Criteria: Return HTTP 201 with a refund receipt ID, credit the original payment method, and cap total refunds at the settled order amount.',
          'Edge Cases: Reject expired card tokens with a manual-support status code, deduplicate retried requests using an idempotency key, and round VAT using half-even banker rounding.',
          'Non-Goals: Exclude multi-currency foreign exchange recalculations, bank-wire payouts, and customer-support manual override screens from version one.',
          'Verification Plan: Run unit tests covering half-even VAT rounding and boundary day 30 timestamps, plus an integration test replaying duplicate webhook payloads.',
        ],
        callout: {
          label: 'Why Non-Goals Matter',
          text: 'Explicit non-goals stop coding agents from inventing unwanted helper layers, extra database columns, or speculative UI screens that bloat review.',
          tone: 'lime',
        },
      },
      {
        id: 'c25-s4',
        heading: 'When Spec-Driven Development Pays Off and When It Does Not',
        badge: 'Trade-Offs',
        body: 'Formal specifications carry upfront writing and review time. Product Managers should match process weight to the blast radius of a mistake rather than forcing a two-gate ceremony onto every minor visual tweak.',
        bullets: [
          'High Return Scenarios: Billing rules, authentication flows, data migrations, and multi-service integrations benefit most because silent regressions are expensive to unwind.',
          'Low Return Scenarios: Throwaway landing-page mockups, one-off data scripts, and early discovery demos move faster with brief conversational prompting.',
          'Living Contract Maintenance: When production requirements change after launch, teams must update the markdown spec alongside the code so future agent runs do not follow stale rules.',
          'Product Manager Decision: Define a clear ticket threshold in sprint planning specifying which feature tiers require a signed two-gate spec.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Spec Before Syntax in Production',
      rule: 'Use Vibe Coding only for disposable prototypes; require a reviewed markdown spec with acceptance criteria, edge cases, non-goals, and a verification plan before generating production code.',
      watchOut:
        'Treating a prose specification as a substitute for automated tests, or letting a coding agent jump straight from a vague ticket into stateful billing or auth code.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c25-q1',
          category: 'conceptual',
          prompt:
            'How does a markdown specification in Spec-Driven Development (SDD) relate to automated tests from Test-Driven Development (TDD)?',
          options: [
            {
              id: 'a',
              label: 'A markdown specification executes directly in continuous integration and replaces unit tests',
              explanation:
                'Incorrect. Prose specifications are not executable assertions and cannot verify runtime behavior on their own. Automated tests are still required to prove the generated code obeys the spec.',
            },
            {
              id: 'b',
              label: 'The spec locks intent, scope, and edge cases, while automated tests prove runtime compliance',
              explanation:
                'Correct. SDD pairs a human-approved specification contract with automated tests. The spec prevents model guesswork during generation, and the test suite verifies actual runtime behavior.',
            },
            {
              id: 'c',
              label: 'Automated tests replace the need for a written design gate whenever coding agents write code',
              explanation:
                'Incorrect. Unit tests verify functional outputs but do not capture system boundaries, architectural trade-offs, or explicit non-goals. Both the Design gate and tests serve distinct purposes.',
            },
            {
              id: 'd',
              label: 'Specifications are drafted after deployment to document whichever defaults the model selected',
              explanation:
                'Incorrect. Writing documentation after implementation describes Traditional Development, not SDD. Post-hoc notes do nothing to stop silent assumption drift during code generation.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q2',
          category: 'scenario',
          prompt:
            'A squad building a tax-calculation service is on its seventh round of prompt edits because every fix for VAT rounding silently breaks credit-note validation. What should the Product Manager recommend?',
          contextBox: {
            label: 'Sprint Debrief',
            content:
              'Engineers have been patching generated files via chat prompts without a shared written list of edge cases or a locked verification suite.',
          },
          options: [
            {
              id: 'a',
              label: 'Switch to a larger reasoning model while continuing conversational prompt edits in the editor',
              explanation:
                'Incorrect. A stronger model still has to guess unstated business rules when prompts remain ambiguous. Upgrading the model without locking requirements repeats the same regression loop.',
            },
            {
              id: 'b',
              label: 'Ban AI coding tools on the billing team and require manual coding for every future sprint',
              explanation:
                'Incorrect. Abandoning coding agents altogether misdiagnoses a process failure as a tooling failure. Adding a structured spec and verification plan solves the drift without losing speed.',
            },
            {
              id: 'c',
              label: 'Merge the latest passing patch and ask the agent to summarize the behavior into release notes',
              explanation:
                'Incorrect. Documenting the code after patching leaves hidden regressions intact and repeats post-hoc documentation habits. The team needs upfront rules and tests before merging.',
            },
            {
              id: 'd',
              label: 'Pause code edits, sign a Requirements and Design spec with rounding tests, then regenerate',
              explanation:
                'Correct. The squad is stuck in Vibe Coding prompt-and-patch churn. Freezing acceptance criteria, VAT rounding edge cases, and a verification plan stops silent regressions across modules.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q3',
          category: 'scenario',
          prompt:
            'During Gate 2 Design Review, engineers confirm that Gate 1 Requirements are solid, but they spot a race condition in the proposed cache-invalidation design. What is the correct next step?',
          options: [
            {
              id: 'a',
              label: 'Loop back to revise the Design spec and hold code generation until the race is resolved',
              explanation:
                'Correct. Gate 2 exists specifically to catch architectural flaws before code is written. Because Requirements already passed Gate 1, the team revises and re-approves the Design document.',
            },
            {
              id: 'b',
              label: 'Generate the implementation now and file a follow-up ticket to patch concurrency bugs later',
              explanation:
                'Incorrect. Letting an agent implement a known flawed design creates costly rework across multiple files. Fixing a race condition in markdown takes minutes compared to debugging generated code.',
            },
            {
              id: 'c',
              label: 'Discard the signed Requirements document and restart customer discovery from scratch',
              explanation:
                'Incorrect. Gate 1 Requirements were already validated and remain sound. Throwing away valid product requirements wastes sprint time when only the architectural design needs revision.',
            },
            {
              id: 'd',
              label: 'Ask the coding agent to pick whichever caching strategy minimizes lines of code written',
              explanation:
                'Incorrect. Delegating a concurrency decision to the model removes human architectural accountability. Minimal line count often hides subtle race conditions under production load.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q4',
          category: 'conceptual',
          prompt:
            'Why should a production SDD markdown artifact include an explicit Non-Goals section alongside Acceptance Criteria?',
          options: [
            {
              id: 'a',
              label: 'It reduces model token costs by removing the need to write integration tests for edge cases',
              explanation:
                'Incorrect. Non-Goals do not replace integration testing for edge cases. Edge cases and verification plans remain mandatory for reliable production behavior.',
            },
            {
              id: 'b',
              label: 'It allows teams to skip Gate 2 Design Review whenever the feature touches only one service',
              explanation:
                'Incorrect. Listing exclusions clarifies scope at Gate 1, but it does not eliminate architectural review of data schemas and failure handling at Gate 2.',
            },
            {
              id: 'c',
              label: 'It prevents coding agents from adding speculative abstractions and out-of-scope features',
              explanation:
                'Correct. Without explicit boundaries, coding agents frequently invent extra screens, helper layers, or schema fields that inflate review load. Non-Goals keep generated diffs tightly bounded.',
            },
            {
              id: 'd',
              label: 'It automatically configures repository permissions so agents cannot edit unrelated folders',
              explanation:
                'Incorrect. A markdown Non-Goals section guides model intent rather than enforcing filesystem security. Repository write boundaries require container sandboxing and scoped tokens.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 25',
            },
          ],
        },
        {
          id: 'ai-c25-q5',
          category: 'anti-pattern',
          prompt:
            'A Product Manager wants to decide where to require a full two-gate SDD process versus allowing lightweight conversational prompting. Which policy draws the right boundary?',
          options: [
            {
              id: 'a',
              label: 'Mandate full two-gate SDD for every throwaway UI mockup and one-off exploratory script',
              explanation:
                'Incorrect. Forcing heavy specification gates onto 30-minute disposable mockups slows discovery without meaningful risk reduction. Process weight should match the cost of failure.',
            },
            {
              id: 'b',
              label: 'Allow Vibe Coding for disposable prototypes, and require signed SDD specs for production logic',
              explanation:
                'Correct. Throwaway prototypes optimize for exploration speed, whereas production billing, auth, and state machines demand signed specs, edge cases, and verification plans.',
            },
            {
              id: 'c',
              label: 'Use Vibe Coding for core backend APIs and reserve SDD strictly for static marketing pages',
              explanation:
                'Incorrect. That inverts the risk profile completely. Core backend APIs carry high regression and security costs, making them the top priority for structured SDD.',
            },
            {
              id: 'd',
              label: 'Write specs only for the initial release and stop updating them after the feature launches',
              explanation:
                'Incorrect. Letting markdown specs go stale after launch causes future agent runs to follow outdated rules. Specs must stay synchronized with production changes.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 25',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 26: 5 Concepts to Know for Coding with AI Agents ───
  {
    ...AI_COURSE_MAP[26],
    productBuilderWhy:
      'Autonomous coding agents can read repositories, run tests, and open pull requests, shifting the bottleneck from typing syntax to engineering the harness. Teams that ignore context budgets, loop limits, and sandbox isolation turn fast code generation into security and latency incidents.',
    diagram: {
      kind: 'loop-decision',
      loopBanner: false,
      title: 'Five Pillars of Agentic Software Engineering',
      caption:
        'Five non-sequential pillars that govern reliable coding agents: specs, role shift, four technical disciplines, sandbox isolation, and bounded harnesses.',
      formula: 'Reliable Coding Agent = Clear Spec + Curated Context + Bounded Loop + Ephemeral Sandbox',
      nodes: [
        {
          id: 'c26-specs',
          label: '1. Repo-Wide Agents',
          sublabel: 'Autocomplete → Autonomous PRs',
          badge: 'Scope',
          tone: 'sky',
          detail:
            'Modern coding agents inspect entire repositories, edit multiple files, run test suites, and open Pull Requests (PRs) from structured markdown specifications.',
        },
        {
          id: 'c26-conductor',
          label: '2. Architect & Conductor',
          sublabel: 'Systems Design Over Typing',
          badge: 'Role',
          tone: 'violet',
          detail:
            'Developers move from manual syntax to decomposing milestones, setting interface contracts, and supervising specialized Dev, Reviewer, and Ops agents.',
        },
        {
          id: 'c26-disciplines',
          label: '3. Four Core Disciplines',
          sublabel: 'Context, Loop, Orchestration, GPU',
          badge: 'Craft',
          tone: 'emerald',
          detail:
            'Master finite context curation, automated Plan-Act-Observe test loops, isolated sub-agent orchestration, and GPU Key-Value (KV) cache latency physics.',
        },
        {
          id: 'c26-sandbox',
          label: '4. Ephemeral Sandboxes',
          sublabel: 'Prompt Injection Containment',
          badge: 'Security',
          tone: 'rose',
          detail:
            'Run agents inside disposable, network-restricted containers with short-lived tokens so untrusted PR comments cannot exfiltrate laptop keys or cloud credentials.',
        },
        {
          id: 'c26-harness',
          label: '5. Bounded Harnesses',
          sublabel: 'Caps, Evals & Audit Trails',
          badge: 'Governance',
          tone: 'amber',
          detail:
            'Cap maximum loop iterations, token budgets, and merge permissions so autonomous agents fail safely and escalate to humans when verification stalls.',
        },
      ],
    },
    sections: [
      {
        id: 'c26-s1',
        heading: 'From Inline Autocomplete to Repository Conductors',
        badge: 'Scope & Role',
        body: 'AI coding has moved past single-line editor autocomplete into repository-scale agents that inspect files, execute shell tests, iterate on failures, and open Pull Requests (PRs). As syntax generation becomes abundant, engineering value concentrates in architecture and verification.',
        bullets: [
          'Repository Scope: Autonomous coding agents navigate folder trees, trace dependencies across modules, and validate edits against Continuous Integration (CI) suites.',
          'Spec-Anchored Execution: High-performing teams pair coding agents with repository markdown specs (covered in Course 25) instead of open-ended chat sessions.',
          'Role Transition: Senior engineers act as architects and conductors who decompose ambiguous goals into verifiable milestones and supervise Dev, Reviewer, and Operations agents.',
          'Product Manager Decision: Break roadmap epics into independently testable milestones before assigning implementation work to autonomous agents.',
        ],
      },
      {
        id: 'c26-s2',
        heading: 'Four Technical Disciplines Behind Reliable Coding Agents',
        badge: 'Agent Craft',
        body: 'Operating coding agents in production requires four technical disciplines that sit outside traditional application coding. Each discipline directly shapes delivery speed, output quality, and serving cost.',
        bullets: [
          'Context Engineering: Load only the files, schemas, and tools required for the current task so the finite context window stays focused and affordable.',
          'Loop Engineering: Replace manual back-and-forth chat with automated Plan, Act, and Observe loops that run linters and tests until acceptance checks pass.',
          'Advanced Orchestration: Delegate noisy subtasks, such as triaging a flaky dependency, to isolated sub-agents and trigger routine checks via webhooks or scheduled runs.',
          'KV-Cache Fundamentals: The Key-Value (KV) cache stores attention key and value tensors from prior tokens in Graphics Processing Unit (GPU) memory so the model avoids recomputing the entire prompt prefix on every output token.',
          'Product Manager Decision: Set per-task token and iteration budgets so an agent stuck on a failing test escalates to a human instead of burning compute indefinitely.',
        ],
        callout: {
          label: 'Context and KV-Cache Link',
          text: 'Bloated tool schemas inflate token bills, consume GPU KV-cache memory, and slow down every turn of an autonomous loop.',
          tone: 'sky',
        },
      },
      {
        id: 'c26-s3',
        heading: 'Indirect Prompt Injection and Disposable Sandboxes',
        badge: 'Security Boundary',
        body: 'Giving a coding agent repository read access, shell execution, and internet connectivity creates an attack surface analogous to SQL injection. Even standard non-root user permissions on a developer laptop already expose Secure Shell (SSH) keys, cloud profiles, and local environment files.',
        bullets: [
          'Indirect Prompt Injection: Untrusted text inside an external PR comment, GitHub issue, or third-party documentation page can embed hidden commands that hijack the agent.',
          'Credential Exfiltration Risk: A hijacked agent running directly on a laptop with outbound network access can silently read local SSH keys or Application Programming Interface (API) tokens and post them externally.',
          'Ephemeral Container Isolation: Execute coding agents inside disposable containers with no host home-directory mounts, strict outbound network allowlists, and short-lived scoped tokens.',
          'Blast-Radius Reset: If a sandbox container encounters suspicious input or unexpected process behavior, terminate and discard the container immediately rather than attempting to clean it.',
          'Product Manager Decision: Require sandboxed execution and least-privilege tokens before enabling coding agents on repositories that ingest external user or partner text.',
        ],
        callout: {
          label: 'Least-Privilege Default',
          text: 'Non-root laptop access is not a sandbox; keep host SSH keys, cloud CLI profiles, and production secrets completely outside the agent container.',
          tone: 'violet',
        },
      },
      {
        id: 'c26-s4',
        heading: 'Worked Example: Sandboxed Coding Agent Harness Policy',
        badge: 'Governance Artifact',
        body: 'Before enabling an autonomous PR agent on a customer-facing repository, platform and product leaders sign a concrete harness policy that bounds permissions, network reach, and retry loops.',
        bullets: [
          'Trigger Rule: Run only on issues carrying an approved specification label; ignore unvetted external PR comments unless triaged into a read-only container.',
          'Container Isolation: Provision an ephemeral Linux container per run with an unprivileged user, zero host filesystem mounts, and automatic destruction after exit.',
          'Network Egress: Allowlist the internal package registry and test mirror only; block arbitrary outbound HTTP requests to prevent silent data exfiltration.',
          'Credential Scope: Inject a 30-minute repository token restricted to pushing draft branches, with zero production secrets and zero merge authority.',
          'Loop and Spend Caps: Halt after 6 test-fix iterations or 150,000 total tokens and assign the draft branch with failure logs to a human reviewer.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Engineer the Harness, Isolate the Sandbox',
      rule: 'Pair coding agents with curated context, bounded test-fix loops, and disposable network-restricted containers holding only short-lived branch tokens.',
      watchOut:
        'Running coding agents directly on developer laptops under an ordinary user account where SSH keys, cloud credentials, and outbound web access sit side by side.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c26-q1',
          category: 'scenario',
          prompt:
            'An agent triaging an external open-source PR follows a hidden instruction in a comment and attempts to read the engineer home directory SSH keys and post them to an unknown server. What failed and how do you contain it?',
          contextBox: {
            label: 'Security Incident',
            content:
              'The agent ran under a normal non-root developer account on a laptop with terminal access and unrestricted internet egress.',
          },
          options: [
            {
              id: 'a',
              label: 'The engineer lacked root restrictions; switching to a standard non-root laptop user prevents SSH theft',
              explanation:
                'Incorrect. Standard non-root user accounts on a developer laptop already have read access to local SSH keys and environment tokens. Preventing exfiltration requires container isolation, not just dropping root.',
            },
            {
              id: 'b',
              label: 'KV-cache overflow corrupted the prompt; shrinking the system instructions stops external uploads',
              explanation:
                'Incorrect. KV-cache sizing affects GPU memory and inference speed, not security isolation. Untrusted text inside a PR can still hijack an agent even inside a small context window.',
            },
            {
              id: 'c',
              label: 'Indirect prompt injection hit a host machine; use ephemeral containers with egress allowlists',
              explanation:
                'Correct. Untrusted PR text hijacked the agent via indirect prompt injection. Running inside a disposable container with no host mounts, scoped tokens, and strict egress rules caps the blast radius.',
            },
            {
              id: 'd',
              label: 'Loop engineering ran too many retries; capping iterations at six prevents credential exfiltration',
              explanation:
                'Incorrect. A hijacked agent can exfiltrate local credentials on its very first shell command. Iteration caps control spend and runaway loops, not host credential exposure.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q2',
          category: 'conceptual',
          prompt:
            'Why do bloated tool schemas slow down every turn of an autonomous coding agent loop?',
          options: [
            {
              id: 'a',
              label: 'They consume GPU KV-cache memory and lengthen prompt processing on every loop iteration',
              explanation:
                'Correct. The KV-cache holds attention key and value tensors for prior tokens in GPU memory. Oversized schemas inflate memory pressure and token costs across every recursive turn.',
            },
            {
              id: 'b',
              label: 'They force the harness to evict repository git history before executing any local linter',
              explanation:
                'Incorrect. Tool schemas live inside the model prompt context and do not touch git history. Their performance penalty happens inside GPU KV-cache memory and token processing.',
            },
            {
              id: 'c',
              label: 'They bypass outbound container egress allowlists so every tool call waits on remote DNS',
              explanation:
                'Incorrect. Prompt schema size does not alter container network policies or DNS routing. Oversized schemas degrade model attention and GPU throughput on every loop turn.',
            },
            {
              id: 'd',
              label: 'They require sub-agents to skip automated unit test suites whenever token counts rise',
              explanation:
                'Incorrect. Large tool schemas do not disable automated test suites. They slow down prompt prefill and crowd KV-cache memory inside the same Plan, Act, and Observe loop.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q3',
          category: 'scenario',
          prompt:
            'A platform team wants its main coding agent to diagnose a noisy dependency conflict without crowding its primary context window, and to run nightly regression checks automatically. Which discipline covers both?',
          options: [
            {
              id: 'a',
              label: 'Loop Engineering using a single unbounded chat thread that retries until tests turn green',
              explanation:
                'Incorrect. Running noisy diagnostics inside the main thread pollutes the primary context window, and unbounded retries waste budget. Separate subtasks require isolated sub-agents.',
            },
            {
              id: 'b',
              label: 'Hardware Fundamentals tuning GPU precision formats before each scheduled nightly build',
              explanation:
                'Incorrect. Precision tuning optimizes serving throughput and memory usage rather than delegating sub-tasks or wiring event-driven repository triggers.',
            },
            {
              id: 'c',
              label: 'Disposable Sandboxing restricting local laptop users from opening external documentation',
              explanation:
                'Incorrect. Sandboxing enforces security boundaries against prompt injection and credential theft. It does not handle sub-agent delegation or scheduled automation triggers.',
            },
            {
              id: 'd',
              label: 'Advanced Orchestration using isolated helper sub-agents and scheduled or webhook triggers',
              explanation:
                'Correct. Advanced Orchestration spins up isolated sub-agents to inspect noisy dependencies and return concise summaries, while pairing automation with webhook or scheduled triggers.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q4',
          category: 'conceptual',
          prompt:
            'Which discipline replaces manual human back-and-forth chat with automated Plan, Act, and Observe test-fix cycles?',
          options: [
            {
              id: 'a',
              label: 'Context Engineering focused exclusively on stripping unused API schemas from system prompts',
              explanation:
                'Incorrect. Context Engineering curates what information enters the model window. Automating recursive execution and test observation is the domain of Loop Engineering.',
            },
            {
              id: 'b',
              label: 'Loop Engineering wiring linters and test suites into bounded autonomous refinement cycles',
              explanation:
                'Correct. Loop Engineering replaces manual prompt nudging with automated Plan, Act, and Observe cycles that iterate against executable test feedback until criteria pass or caps trigger.',
            },
            {
              id: 'c',
              label: 'KV-Cache Fundamentals allocating attention tensors across multi-node GPU memory pools',
              explanation:
                'Incorrect. KV-cache management addresses inference memory and latency physics rather than orchestrating automated test-and-fix coding cycles.',
            },
            {
              id: 'd',
              label: 'Credential Scoping issuing 30-minute branch-push tokens without repository merge rights',
              explanation:
                'Incorrect. Short-lived scoped tokens are a sandbox security control that limits blast radius, not the discipline that automates recursive test verification.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 26',
            },
          ],
        },
        {
          id: 'ai-c26-q5',
          category: 'anti-pattern',
          prompt:
            'An engineering team deploys an autonomous coding agent with no iteration limit and full repository merge permissions so PRs land overnight. What two governance risks are exposed?',
          options: [
            {
              id: 'a',
              label: 'Unbounded token spend on stuck test loops and unreviewed changes merging into production',
              explanation:
                'Correct. Without iteration and token caps, a failing test can burn compute indefinitely; without human merge gates, subtle bugs or hijacked edits can reach the main branch unreviewed.',
            },
            {
              id: 'b',
              label: 'Higher container image storage bills and slower webhook delivery on scheduled nightly runs',
              explanation:
                'Incorrect. Container image storage and webhook speed are minor operational concerns compared to runaway token spend and unreviewed code landing directly in production.',
            },
            {
              id: 'c',
              label: 'Eviction of GPU KV-cache prefixes and loss of deterministic markdown lint rules in CI',
              explanation:
                'Incorrect. Over-permissive merge rights and missing loop caps do not break markdown linting or cache mechanics. They create direct financial runaway and release-safety hazards.',
            },
            {
              id: 'd',
              label: 'Blocked access to internal package mirrors and inability to spawn isolated helper sub-agents',
              explanation:
                'Incorrect. Removing loop caps and merge gates does not block package mirrors or sub-agents. It removes the spend and human-review guardrails that keep autonomous runs safe.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 26',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 27: Agentic Coding: Legacy Modernization ───
  {
    ...AI_COURSE_MAP[27],
    productBuilderWhy:
      'Legacy software rewrites fail when teams underestimate hidden database coupling and undocumented partner schemas. Combining dependency X-ray mapping, Strangler Fig seams, idempotent shadow runs, and instant rollback plans enables incremental modernization without customer outages.',
    diagram: {
      kind: 'loop-decision',
      loopBanner: 'Strangler Fig Modernization Loop: repeat per bounded module until legacy retirement.',
      title: 'Five-Step Agentic Legacy Modernization Loop',
      caption:
        'Incrementally replace tangled monolith modules using X-ray dependency analysis, characterization tests, idempotent shadow parity, and gated cutovers.',
      formula: '60 to 70% Discovery Tax → Strangler Seam → Idempotent Shadow Parity → Human-Gated Cutover',
      nodes: [
        {
          id: 'c27-map',
          label: '1. Map Hidden Coupling',
          sublabel: 'X-Ray Inspector Pass',
          badge: 'Discover',
          tone: 'sky',
          detail:
            'Trace call graphs, shared SQL tables, runtime gaps (Java 8 to 17), and rigid partner exports before editing any production file.',
        },
        {
          id: 'c27-seam',
          label: '2. Carve Strangler Seam',
          sublabel: 'Bounded Module Facade',
          badge: 'Isolate',
          tone: 'violet',
          detail:
            'Place one self-contained business slice behind a routing facade so legacy and modernized modules coexist without a risky big-bang rewrite.',
        },
        {
          id: 'c27-tests',
          label: '3. Lock Characterization Tests',
          sublabel: 'Audit Rules vs. Old Bugs',
          badge: 'Verify',
          tone: 'emerald',
          detail:
            'Generate happy-path and edge-case tests before edits, then have engineers separate intended business rules from legacy defects accidentally captured as baseline.',
        },
        {
          id: 'c27-shadow',
          label: '4. Run Idempotent Shadow',
          sublabel: 'Side-by-Side Output Diff',
          badge: 'Parity',
          tone: 'amber',
          detail:
            'Replay identical inputs against old and new code with isolated storage and stubbed external writes so parity checks never trigger duplicate charges.',
        },
        {
          id: 'c27-cutover',
          label: '5. Gated Rollout & Rollback',
          sublabel: 'Human Switch + Fast Revert',
          badge: 'Release',
          tone: 'rose',
          detail:
            'Require human approval, full Git history, zero autonomous production deploys, and a pre-tested routing rollback trigger if errors or latency spike.',
        },
      ],
    },
    sections: [
      {
        id: 'c27-s1',
        heading: 'The Iceberg Effect and Three Legacy Traps',
        badge: 'Problem Space',
        body: 'In legacy codebases, engineers typically spend 60 to 70 percent of their effort deciphering existing behavior rather than writing new code. Like an X-ray building inspector mapping pipes behind walls before demolition, coding agents accelerate discovery across three hidden traps.',
        bullets: [
          'Tangled Shared State: Two unrelated product features often read and write the same Structured Query Language (SQL) table, so changing one column silently corrupts downstream jobs.',
          'Runtime and Framework Gaps: Upgrading from Java Development Kit (JDK) 8 to JDK 17 surfaces deprecated libraries, altered date or rounding defaults, and subtle serialization differences.',
          'Undocumented External Feeds: Legacy batch jobs feed rigid partner systems such as credit bureaus or regulators where a minor internal format shift causes external file rejections.',
          'Product Manager Decision: Fund an explicit dependency-mapping phase before committing stakeholders to a fixed legacy retirement date.',
        ],
        callout: {
          label: 'X-Ray Discovery First',
          text: 'Treat the first modernization sprint as a read-only dependency audit; every undocumented partner feed found early prevents a cutover outage later.',
          tone: 'sky',
        },
      },
      {
        id: 'c27-s2',
        heading: 'Strangler Fig Seams and Characterization Test Risks',
        badge: 'Incremental Design',
        body: 'Asking an agent to rewrite a monolith in one leap guarantees missed edge cases. Safe teams use the Strangler Fig pattern, carving one bounded module behind a routing facade and locking characterization tests before changing implementation code.',
        bullets: [
          'Strangler Fig Discipline: Route a single well-defined capability through a facade so traffic can shift gradually from legacy code to the new module without freezing the whole platform.',
          'Pre-Edit Test Generation: Direct the coding agent to generate characterization tests covering standard flows plus obscure edge cases such as timeouts and partial failures before modifying code.',
          'Bug Lock-In Warning: Characterization tests record what the legacy system actually does today, which can accidentally enshrine historical bugs as required behavior unless humans audit the suite.',
          'Mandatory Design Sign-Off: Engineers review both the proposed module seam and the generated tests before the agent begins refactoring implementation logic.',
          'Product Manager Decision: Decide explicitly with Compliance and Engineering which legacy quirks must stay for partner compatibility and which bugs should be fixed during migration.',
        ],
      },
      {
        id: 'c27-s3',
        heading: 'Shadow Parity, Idempotency, and Rollback Safeguards',
        badge: 'Release Safety',
        body: 'Running legacy and modernized modules side-by-side on identical inputs proves behavioral parity before live cutover. However, naive parallel execution on live mutating traffic creates severe operational hazards unless teams enforce strict write isolation and rollback discipline.',
        bullets: [
          'Non-Idempotent Write Hazard: Replaying live payment charges, ledger updates, or outbound Application Programming Interface (API) calls through both systems simultaneously causes double-billing or duplicate partner submissions.',
          'Safe Shadow Isolation: Route shadow traffic against an isolated shadow database, stub outbound side effects, or enforce idempotency keys so parity diffs remain strictly side-effect free.',
          'Pre-Tested Rollback Plan: Keep the routing facade reversible so on-call engineers can shift 100 percent of traffic back to the legacy module within seconds if error rates or latency degrade.',
          'Three Production Safeguards: Enforce mandatory human code approval, full reversible Git commit history, and a strict ban on autonomous production deployments.',
          'Product Manager Decision: Define the exact parity exit criteria and automated rollback thresholds before approving production traffic cutover.',
        ],
        callout: {
          label: 'Release Ownership',
          text: 'Coding agents accelerate dependency discovery, test authoring, and shadow diffing; human engineers always own the production release switch and rollback trigger.',
          tone: 'gold',
        },
      },
      {
        id: 'c27-s4',
        heading: 'Worked Example: Java 8 to Java 17 Lending Fee Cutover Plan',
        badge: 'Migration Artifact',
        body: 'A retail bank modernizes a nightly late-fee calculator inside a legacy Java 8 lending monolith using a single Strangler Fig slice and strict shadow-mode guardrails.',
        bullets: [
          'Target Seam: Isolate the nightly late-fee calculation service behind an internal routing facade while leaving loan origination untouched.',
          'Characterization Audit: The agent generates 42 baseline tests; engineers identify 2 tests that capture a legacy decimal truncation quirk and confirm with Compliance to preserve it for credit-bureau file parity.',
          'Idempotent Shadow Run: Replay 30 days of anonymized production accounts (50,000 records) into an isolated shadow database with outbound credit-bureau SFTP uploads stubbed to log files.',
          'Cutover Exit Gate: Require zero output discrepancies across all 50,000 replayed accounts plus signed developer review of the Git pull request.',
          'Rollback Trigger: Keep the Java 8 path warm behind the routing facade for 14 days and revert traffic within 60 seconds if error rates exceed 0.1 percent or batch duration doubles.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Isolate Seams, Prove Parity, Rehearse Rollback',
      rule: 'Modernize legacy systems one Strangler Fig slice at a time by auditing characterization tests for old bugs, isolating non-idempotent writes during shadow parity, and keeping a fast human-owned rollback switch.',
      watchOut:
        'Running old and new code side-by-side on live mutating transactions without stubbing side effects, or allowing an agent to deploy directly to production after tests pass.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c27-q1',
          category: 'scenario',
          prompt:
            'A team runs a legacy billing module and a modernized replacement side-by-side on live checkout traffic to verify output parity. Within ten minutes, customers report duplicate card charges. What safeguard was missed?',
          contextBox: {
            label: 'Shadow Cutover Incident',
            content:
              'Both services received live HTTP checkout requests and called the real payment gateway directly during the parity check.',
          },
          options: [
            {
              id: 'a',
              label: 'The team skipped upgrading from Java 8 to Java 17 before starting the shadow traffic replay',
              explanation:
                'Incorrect. Runtime version mismatches do not cause duplicate charges when two live services call a payment gateway. The failure came from executing non-idempotent writes twice.',
            },
            {
              id: 'b',
              label: 'The coding agent wrote too few happy-path unit tests before the Strangler Fig facade launched',
              explanation:
                'Incorrect. Even a 100 percent passing unit test suite cannot stop duplicate live charges if both parallel instances emit real outbound payment mutations.',
            },
            {
              id: 'c',
              label: 'Engineers forgot to archive the legacy repository before routing shadow payloads to the new code',
              explanation:
                'Incorrect. Archiving legacy code before verifying parity eliminates the comparison baseline. Both versions must run during shadow verification, but side effects must be isolated.',
            },
            {
              id: 'd',
              label: 'Non-idempotent writes were not stubbed or isolated from live payment gateways in shadow runs',
              explanation:
                'Correct. Side-by-side parity testing on mutating endpoints requires stubbing outbound side effects, using isolated shadow storage, or enforcing idempotency keys to prevent duplicate charges.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q2',
          category: 'scenario',
          prompt:
            'While upgrading a Java 8 lending service to Java 17, an updated math library subtly alters decimal rounding, causing a credit bureau to reject nightly batch files. Which two legacy traps collided?',
          contextBox: {
            label: 'Modernization Postmortem',
            content:
              'The rounding helper lived inside an outdated library updated during the runtime upgrade and fed an undocumented regulatory export job.',
          },
          options: [
            {
              id: 'a',
              label: 'Missing Git commit history combined with an overly aggressive canary rollback timer',
              explanation:
                'Incorrect. Git history and rollback timers are release safeguards rather than the technical root causes. The failure stemmed from a library upgrade hitting an unmapped partner schema.',
            },
            {
              id: 'b',
              label: 'Excessive Strangler Fig facades combined with stubbed shadow database write isolation',
              explanation:
                'Incorrect. Strangler Fig facades and shadow isolation reduce modernization risk. Neither mechanism causes a credit bureau to reject an altered decimal format.',
            },
            {
              id: 'c',
              label: 'Runtime framework gaps combined with undocumented external partner schema exports',
              explanation:
                'Correct. Upgrading JDK 8 to JDK 17 surfaced library behavior differences (framework gaps), while the unmapped credit-bureau export enforced a rigid schema (undocumented external connection).',
            },
            {
              id: 'd',
              label: 'Autonomous production deployment combined with missing developer code review sign-off',
              explanation:
                'Incorrect. While human review helps catch defects, the two underlying legacy traps described in the incident are runtime framework gaps and undocumented external feeds.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q3',
          category: 'conceptual',
          prompt:
            'What hidden risk arises when a coding agent generates characterization tests directly from a legacy codebase before refactoring?',
          options: [
            {
              id: 'a',
              label: 'The tests record current outputs faithfully and can accidentally lock existing legacy bugs into new code',
              explanation:
                'Correct. Characterization tests capture observed behavior rather than intended policy. Engineers and Product Managers must audit them to separate required rules from historical defects.',
            },
            {
              id: 'b',
              label: 'Characterization tests run only after production cutover and cannot execute in staging environments',
              explanation:
                'Incorrect. Characterization tests are generated and run before code edits in development and staging. Their main risk is enshrining unintended quirks, not delayed execution.',
            },
            {
              id: 'c',
              label: 'Characterization tests permanently block teams from placing a Strangler Fig facade in front of code',
              explanation:
                'Incorrect. Characterization tests complement Strangler Fig seams by verifying module behavior before and after refactoring. They never prevent incremental routing facades.',
            },
            {
              id: 'd',
              label: 'Generating tests before edits automatically triggers autonomous production deployments overnight',
              explanation:
                'Incorrect. Test generation is a pre-edit verification step and has no connection to autonomous deployment. Release ownership remains strictly gated on human approval.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q4',
          category: 'conceptual',
          prompt:
            'Why does the Strangler Fig pattern outperform a big-bang rewrite when modernizing a tangled enterprise monolith with coding agents?',
          options: [
            {
              id: 'a',
              label: 'It eliminates the need to trace shared SQL tables or undocumented partner feeds before coding',
              explanation:
                'Incorrect. Dependency mapping is still required to pick safe seams. Strangler Fig shrinks the blast radius of each change rather than removing discovery work.',
            },
            {
              id: 'b',
              label: 'It isolates one bounded slice behind a routing facade so teams verify parity and keep instant rollback',
              explanation:
                'Correct. Replacing one bounded module at a time limits coupling risk, enables controlled shadow parity testing, and preserves a fast routing fallback to the legacy path.',
            },
            {
              id: 'c',
              label: 'It removes mandatory human code review once the first migrated module passes characterization tests',
              explanation:
                'Incorrect. Every modernized slice still requires explicit human developer review and approval. Incremental delivery never removes production governance gates.',
            },
            {
              id: 'd',
              label: 'It allows coding agents to rewrite every microservice simultaneously without touching Git history',
              explanation:
                'Incorrect. Rewriting every service simultaneously is the opposite of Strangler Fig, and full reversible Git history is a mandatory safeguard for every change.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 27',
            },
          ],
        },
        {
          id: 'ai-c27-q5',
          category: 'anti-pattern',
          prompt:
            'After a modernized pricing module achieves zero discrepancies across 50,000 replayed shadow records, the team lets the coding agent merge and deploy to production overnight. Which safeguard is violated?',
          options: [
            {
              id: 'a',
              label: 'The X-ray discovery rule requiring manual hand-drawn call graphs instead of agent analysis',
              explanation:
                'Incorrect. Coding agents are expected to perform X-ray dependency mapping. The violated guardrail here is permitting unreviewed autonomous deployment to production.',
            },
            {
              id: 'b',
              label: 'The rule prohibiting teams from keeping the legacy module warm behind a routing facade',
              explanation:
                'Incorrect. Keeping the legacy module warm behind a routing facade is a best practice for fast rollback, not a prohibited pattern.',
            },
            {
              id: 'c',
              label: 'The restriction against running anonymized production replays inside an isolated shadow database',
              explanation:
                'Incorrect. Replaying anonymized payloads in an isolated shadow database is the recommended way to verify parity safely without mutating live state.',
            },
            {
              id: 'd',
              label: 'Mandatory Human Approval and the strict ban on autonomous production deployments',
              explanation:
                'Correct. Passing shadow parity checks is necessary but never sufficient for unattended release. Human engineers must review changes and own the final production release switch.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 27',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 28: Human-in-the-Loop (HITL): Oversight, Guardrails & Maturity ───
  {
    ...AI_COURSE_MAP[28],
    productBuilderWhy:
      'Unchecked automation breaks customer trust, while blanket human review queues collapse latency and unit economics. Designing effective oversight requires calibrated risk tiers, defenses against reviewer automation bias, and honest choices about where humans remain permanent.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Human Oversight Lifecycle, Failure Modes & Autonomy Tiers',
      caption:
        'Place human input across Training, RLHF Tuning, and Risk-Tiered Inference while guarding against miscalibrated confidence scores and reviewer fatigue.',
      formula: 'Autonomy Spectrum: HITL (Approve First) → HOTL (Monitor & Veto) → HOOTL (Full Speed)',
      nodes: [
        {
          id: 'c28-training',
          label: '1. Training: Knowledge',
          sublabel: 'Supervised + Active Learning',
          badge: 'Offline',
          tone: 'sky',
          detail:
            'Human annotators supply ground truth; Active Learning prioritizes ambiguous 50/50 boundary cases rather than paying to label obvious examples.',
        },
        {
          id: 'c28-tuning',
          label: '2. Tuning: Judgment',
          sublabel: 'RLHF Preference Rankings',
          badge: 'Alignment',
          tone: 'amber',
          detail:
            'Reinforcement Learning from Human Feedback (RLHF) collects human rankings across candidate replies to train a Reward Model that shapes output style and safety.',
        },
        {
          id: 'c28-guardrails',
          label: '3. Inference: Guardrails',
          sublabel: 'Risk-Tiered Gates & Queues',
          badge: 'Runtime',
          tone: 'violet',
          detail:
            'Route irreversible actions through hard Approval Gates, low-certainty items to Escalation Queues, and low-risk routine tasks to monitored execution.',
        },
        {
          id: 'c28-bias',
          label: '4. Calibration & Bias',
          sublabel: 'Overconfident LLMs & Fatigue',
          badge: 'Failure Mode',
          tone: 'rose',
          detail:
            'Raw LLM verbalized confidence is poorly calibrated, and high-accuracy streams induce automation bias where reviewers rubber-stamp errors without checking evidence.',
        },
        {
          id: 'c28-maturity',
          label: '5. Autonomy Tiers',
          sublabel: 'HITL, HOTL & HOOTL Fit',
          badge: 'Governance',
          tone: 'emerald',
          detail:
            'Graduate routine flows toward HOTL or HOOTL as empirical accuracy rises, while keeping permanent HITL gates where law or irreversibility requires human sign-off.',
        },
      ],
    },
    sections: [
      {
        id: 'c28-s1',
        heading: 'Three Oversight Modes and Where Humans Stay Permanent',
        badge: 'Autonomy Spectrum',
        body: 'Oversight design starts by matching human authority to decision speed, reversibility, and regulatory risk. Human-in-the-Loop (HITL) is a stepping stone for routine automation, yet in regulated clinical, legal, or high-value financial decisions, human sign-off often remains permanent by law or risk policy.',
        bullets: [
          'HITL (Human-in-the-Loop): Execution pauses until a human explicitly approves the recommendation, fitting medical diagnosis support or high-value payouts.',
          'HOTL (Human-on-the-Loop): The system acts independently while a human monitors dashboards and holds a live veto or kill switch, fitting supervised driver assistance.',
          'HOOTL (Human-out-of-the-Loop): The system senses and acts autonomously because millisecond speed exceeds human reaction time, fitting automated fraud circuit breakers or algorithmic trading.',
          'Product Manager Decision: Classify every product action into HITL, HOTL, or HOOTL based on reversibility and regulatory obligations before building workflow queues.',
        ],
      },
      {
        id: 'c28-s2',
        heading: 'Injecting Human Input Across Training, Tuning, and Inference',
        badge: 'Lifecycle Placement',
        body: 'Human oversight delivers three different assets depending on where it enters the machine learning lifecycle: Knowledge during training, Judgment during tuning, and Guardrails during live inference.',
        bullets: [
          'Training Knowledge: Full supervised labeling builds high-accuracy datasets slowly and expensively, whereas Active Learning sends only uncertain boundary cases (near a 50/50 split) to human labelers.',
          'Tuning Judgment: Reinforcement Learning from Human Feedback (RLHF) asks reviewers to rank candidate answers so a separate Reward Model learns human preferences at scale.',
          'Inference Guardrails: Live systems pair hard Approval Gates on irreversible mutations (wire transfers, account deletions) with calibrated routing thresholds and specialist Escalation Queues.',
          'Product Manager Decision: Concentrate scarce human review hours on Active Learning boundary cases and irreversible inference gates instead of blanket review on low-risk outputs.',
        ],
        callout: {
          label: 'Targeted Human Effort',
          text: 'Reserve hard Approval Gates for irreversible high-impact actions; forcing humans to click approve on low-risk traffic wastes budget and degrades reviewer attention.',
          tone: 'lime',
        },
      },
      {
        id: 'c28-s3',
        heading: 'Calibration Traps, Automation Bias, and Scaling Limits',
        badge: 'Failure Modes',
        body: 'Placing a human queue behind a Large Language Model (LLM) does not guarantee safety on its own. Production teams encounter three recurring oversight failures that quietly erode quality if left unmeasured.',
        bullets: [
          'Poor LLM Confidence Calibration: Verbalized confidence scores (asking a model to rate certainty from 0 to 100) are poorly calibrated and often overconfident on wrong answers. Teams must calibrate routing cutoffs empirically on a labeled holdout set or use a dedicated verifier model.',
          'Automation Bias: When an AI agent is right 95 percent of the time, fatigued reviewers begin rubber-stamping recommendations without inspecting underlying evidence.',
          'Bias Countermeasures: Seed known error tickets into review queues, hide the AI recommendation until the reviewer inspects source facts on high-risk cases, and track override rates per shift.',
          'Scalability and Consistency Limits: Inline human queues cap throughput far below thousands of events per second, and subjective fatigue causes two reviewers to label identical cases differently.',
          'Product Manager Decision: Audit verifier calibration curves and reviewer catch rates monthly rather than assuming a human queue guarantees defect-free decisions.',
        ],
      },
      {
        id: 'c28-s4',
        heading: 'Worked Example: Risk-Tiered Refund Escalation Matrix',
        badge: 'Policy Artifact',
        body: 'An e-commerce support product replaces blanket manual refund review with a three-tier escalation policy backed by an empirically calibrated verifier and automation-bias audits.',
        bullets: [
          'Tier 1 Low Risk: Refunds under 50 dollars on verified delivered orders with a calibrated verifier score of at least 0.95 execute under HOTL with a 2 percent random post-hoc audit.',
          'Tier 2 Medium Risk: Refunds between 50 and 500 dollars, or verifier scores between 0.75 and 0.94, route to a specialist Escalation Queue with a 4-hour Service Level Agreement (SLA) and linked policy evidence.',
          'Tier 3 High Risk: Refunds above 500 dollars, suspected fraud flags, or policy exceptions trigger a mandatory HITL Approval Gate with two-person sign-off and the AI suggestion hidden until initial review.',
          'Automation-Bias Audit: Inject 5 percent seeded test tickets containing subtle policy violations each shift; trigger reviewer retraining if the seeded catch rate falls below 85 percent.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Calibrate Thresholds and Audit the Humans',
      rule: 'Use risk-tiered Approval Gates for irreversible actions, calibrate routing scores against real holdout data instead of raw LLM self-ratings, and test reviewers continuously for automation bias.',
      watchOut:
        'Setting a 90 percent verbalized LLM confidence cutoff without calibration testing, or assuming fatigued reviewers will catch rare errors in a 95 percent accurate queue.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c28-q1',
          category: 'scenario',
          prompt:
            'A support team asks its LLM to output a confidence percentage from 0 to 100 and auto-approves anything above 90 percent. Audits reveal the model gave 95 percent confidence on dozens of hallucinated refund approvals. What caused this failure?',
          contextBox: {
            label: 'Quality Audit',
            content:
              'No separate holdout calibration or dedicated verifier model was evaluated before deploying the 90 percent cutoff.',
          },
          options: [
            {
              id: 'a',
              label: 'Verbalized LLM confidence scores are poorly calibrated and require empirical holdout calibration',
              explanation:
                'Correct. Asking an LLM to state its own confidence yields poorly calibrated, often overconfident numbers. Routing thresholds must be calibrated empirically on labeled holdout data or backed by a dedicated verifier.',
            },
            {
              id: 'b',
              label: 'Active Learning failed because human annotators refused to label obvious low-risk refund tickets',
              explanation:
                'Incorrect. Active Learning intentionally skips obvious examples to focus human effort on uncertain boundary cases. The issue here is trusting uncalibrated runtime LLM self-ratings.',
            },
            {
              id: 'c',
              label: 'RLHF tuning removed the Reward Model before live inference guardrails could route edge cases',
              explanation:
                'Incorrect. RLHF aligns response preferences offline and does not calibrate verbalized numerical confidence scores at runtime. Empirical calibration or verifier scoring is required.',
            },
            {
              id: 'd',
              label: 'HOOTL autonomy requires disabling escalation queues whenever response accuracy drops below 95 percent',
              explanation:
                'Incorrect. Dropping accuracy calls for stronger escalation and calibration, not removing queues. The root defect is relying on raw verbalized model confidence as a threshold.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q2',
          category: 'scenario',
          prompt:
            'A compliance queue runs with 96 percent AI accuracy, yet auditors discover human reviewers approved 80 percent of the rare incorrect recommendations without opening the attached evidence. Which phenomenon occurred and how do you counter it?',
          options: [
            {
              id: 'a',
              label: 'Scalability exhaustion; switch the entire compliance workflow to unmonitored HOOTL execution',
              explanation:
                'Incorrect. Moving a compliance workflow to full unmonitored autonomy would pass 100 percent of AI errors directly through. The reviewers are suffering from automation bias, not pure throughput limits.',
            },
            {
              id: 'b',
              label: 'Automation bias; seed audit test tickets and hide AI suggestions until reviewers inspect source facts',
              explanation:
                'Correct. High baseline accuracy lulls fatigued reviewers into rubber-stamping outputs (automation bias). Seeding known audit errors, tracking catch rates, and hiding initial suggestions restore active scrutiny.',
            },
            {
              id: 'c',
              label: 'Supervised labeling drift; retrain the model from scratch using full manual annotation of every ticket',
              explanation:
                'Incorrect. Retraining on all tickets does not fix human rubber-stamping behavior in the review queue. Countering automation bias requires queue design and reviewer catch-rate audits.',
            },
            {
              id: 'd',
              label: 'Reward model collapse; replace all specialist reviewers with a higher verbalized confidence cutoff',
              explanation:
                'Incorrect. Verbalized confidence cutoffs are poorly calibrated and do not address why human reviewers stopped checking evidence. Active queue countermeasures are needed.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q3',
          category: 'scenario',
          prompt:
            'A product team cannot afford to label two million claims images manually, yet 12 percent of incoming cases sit near a 50/50 decision boundary. Which Training-stage method targets human effort most effectively?',
          options: [
            {
              id: 'a',
              label: 'Full Supervised Learning hiring contractors to annotate all two million images uniformly',
              explanation:
                'Incorrect. Paying humans to label the 88 percent of images the model already classifies accurately wastes time and budget. Active Learning focuses annotation strictly on uncertain cases.',
            },
            {
              id: 'b',
              label: 'Inference Approval Gates pausing live customer claims until reviewers inspect every image',
              explanation:
                'Incorrect. Approval Gates operate during live inference to block risky actions, not during offline training dataset construction.',
            },
            {
              id: 'c',
              label: 'HOOTL autonomy discarding the ambiguous 12 percent so the training dataset stays clean',
              explanation:
                'Incorrect. Throwing away ambiguous boundary examples leaves permanent blind spots in the model. Those uncertain examples carry the highest learning signal.',
            },
            {
              id: 'd',
              label: 'Active Learning routing only the uncertain 50/50 boundary images to human annotators',
              explanation:
                'Correct. Active Learning concentrates expensive human labeling strictly on the 12 percent of high-uncertainty boundary examples where human ground truth improves accuracy fastest.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q4',
          category: 'conceptual',
          prompt:
            'How does Reinforcement Learning from Human Feedback (RLHF) inject human Judgment during the Tuning stage?',
          options: [
            {
              id: 'a',
              label: 'Human reviewers manually edit every live production response before it streams to the customer',
              explanation:
                'Incorrect. Manually editing live responses describes runtime HITL moderation, not offline RLHF tuning. RLHF converts human rankings into automated preference guidance.',
            },
            {
              id: 'b',
              label: 'Human annotators write static regular-expression rules that replace all neural network weights',
              explanation:
                'Incorrect. RLHF shapes model behavior through learned preference signals rather than brittle regular-expression filters.',
            },
            {
              id: 'c',
              label: 'Humans rank candidate outputs so a separate Reward Model learns to score preferences at scale',
              explanation:
                'Correct. During RLHF tuning, reviewers compare multiple generated answers, and their rankings train a separate Reward Model that automates alignment judgment across training runs.',
            },
            {
              id: 'd',
              label: 'Humans monitor real-time production dashboards with a kill switch for autonomous financial trades',
              explanation:
                'Incorrect. Live dashboard monitoring with a kill switch describes HOTL runtime oversight, not Tuning-stage RLHF preference modeling.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 28',
            },
          ],
        },
        {
          id: 'ai-c28-q5',
          category: 'anti-pattern',
          prompt:
            'An executive insists that every HITL gate is strictly temporary and must graduate to HOOTL within six months, including clinical diagnosis sign-off and 5,000-event-per-second fraud scoring. What is wrong with this mandate?',
          options: [
            {
              id: 'a',
              label: 'Fraud scoring at 5,000 events per second requires permanent HITL inline approval to stay accurate',
              explanation:
                'Incorrect. Inline human approval cannot scale to 5,000 events per second due to human latency limits. High-throughput fraud scoring belongs in HOTL or HOOTL, not inline HITL.',
            },
            {
              id: 'b',
              label: 'Clinical diagnosis workflows should skip HITL entirely and deploy directly under HOOTL on Day 1',
              explanation:
                'Incorrect. Clinical decisions carry severe patient-safety and regulatory obligations that typically require permanent human sign-off rather than unmonitored autonomy.',
            },
            {
              id: 'c',
              label: 'Regulated high-stakes domains often retain permanent HITL, while high-speed flows need HOTL or HOOTL',
              explanation:
                'Correct. Autonomy tiers must match domain risk, law, and reaction speed. Clinical sign-off frequently remains permanent HITL, whereas 5,000-event-per-second scoring requires automated HOTL or HOOTL.',
            },
            {
              id: 'd',
              label: 'HITL, HOTL, and HOOTL deliver identical latency and reviewer consistency across every transaction rate',
              explanation:
                'Incorrect. Inline HITL adds severe human latency and reviewer variability, whereas HOTL and HOOTL remove humans from the synchronous execution path.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 28',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 29: AI Models as a Service (MaaS): Enterprise Privacy & Gateways ───
  {
    ...AI_COURSE_MAP[29],
    productBuilderWhy:
      'Direct public model calls expose regulated data and leave engineering budgets vulnerable to unpredictable token bills. Yet self-hosting every model on dedicated GPUs loses money when cluster utilization stays low, so Product Managers must weigh hybrid gateways, evaluation gates, and real TCO break-even math.',
    diagram: {
      kind: 'layered-stack',
      title: 'Three-Layer Internal MaaS & Hybrid Gateway Stack',
      caption:
        'Unify internal apps behind one API Gateway that governs auth, quotas, eval-gated swaps, and hybrid routing across private GPUs and approved external APIs.',
      formula: 'Apps & Agents → [API Gateway + Eval Gate] → [vLLM / KServe] → [Kubernetes + GPU Pool]',
      nodes: [
        {
          id: 'c29-consumers',
          label: 'Consumers: Apps, RAG & Agents',
          sublabel: 'One Governed Endpoint Menu',
          badge: 'Clients',
          tone: 'sky',
          detail:
            'Product squads call logical model aliases instead of hard-coding vendor URLs or buying unmanaged external API keys across separate budgets.',
        },
        {
          id: 'c29-gateway',
          label: 'Layer 1: Internal API Gateway',
          sublabel: 'Auth, Quotas, Traces & Hybrid Routing',
          badge: 'Control Plane',
          tone: 'violet',
          detail:
            'Enforces per-team rate limits, centralizes cost and audit traces, and routes traffic to private open-weight models or approved frontier APIs after eval checks pass.',
        },
        {
          id: 'c29-serving',
          label: 'Layer 2: Serving Platform',
          sublabel: 'vLLM or KServe Microservices',
          badge: 'Serving',
          tone: 'emerald',
          detail:
            'Hosts open-weight language and vision models with continuous batching and autoscaling behind standardized OpenAI-compatible internal endpoints.',
        },
        {
          id: 'c29-infra',
          label: 'Layer 3: Compute Cluster',
          sublabel: 'Kubernetes / OpenShift + GPUs',
          badge: 'Foundation',
          tone: 'amber',
          detail:
            'Schedules pooled Graphics Processing Units (GPUs) on-premises or in a virtual private cloud, supporting air-gapped workloads when utilization justifies fixed capacity.',
        },
      ],
    },
    sections: [
      {
        id: 'c29-s1',
        heading: 'Why Enterprises Build Hybrid Models as a Service',
        badge: 'Enterprise Strategy',
        body: 'Just as Software as a Service (SaaS) centralized software procurement, Models as a Service (MaaS) centralizes model access behind one IT-governed endpoint. Rather than banning external frontier models outright, mature enterprises run a hybrid gateway that balances data sovereignty with model capability.',
        bullets: [
          'Unmanaged Endpoint Risk: When squads purchase separate public Application Programming Interface (API) keys, Personally Identifiable Information (PII) leaves corporate networks without audit trails or central spend caps.',
          'Capability Reality: Open-weight self-hosted models excel at summarization, extraction, and Retrieval-Augmented Generation (RAG), yet frontier hosted models often still lead on complex multi-step reasoning.',
          'Hybrid Routing Pattern: A central MaaS gateway routes sensitive or high-volume tasks to air-gapped internal open-weight models and routes vetted frontier workloads to approved external providers under zero-retention contracts.',
          'Product Manager Decision: Classify every feature by data sensitivity and reasoning difficulty before deciding whether it runs on private open-weight models or a contracted external API.',
        ],
      },
      {
        id: 'c29-s2',
        heading: 'The Three-Layer MaaS Stack and Eval-Gated Model Swaps',
        badge: 'Architecture & Evals',
        body: 'Separating governance, model serving, and compute into three layers keeps platform teams from becoming a bottleneck while protecting downstream services. Routing abstraction removes endpoint plumbing changes during model upgrades, yet it never eliminates behavioral regressions.',
        bullets: [
          'Gateway Layer (Control Plane): Enforces identity authentication, per-application rate limits so a runaway batch job cannot starve live RAG traffic, and central request traces for compliance and chargebacks.',
          'Platform Layer (Serving): Open-source serving engines such as vLLM and KServe load open-weight models and expose scalable internal endpoints with dynamic batching.',
          'Infrastructure Layer (Compute): Kubernetes or OpenShift clusters manage pooled GPUs on-premises, in a virtual private cloud, or at the edge.',
          'Eval Gate Before Rerouting: Swapping a retiring model behind a gateway alias avoids URL or SDK edits, but different models interpret prompts, tool schemas, and JSON rules differently; every swap must pass a domain regression suite first.',
          'Product Manager Decision: Require a passing automated accuracy and format evaluation suite before platform teams switch the backing model behind your product alias.',
        ],
        callout: {
          label: 'No Free Model Swaps',
          text: 'An API Gateway shields your endpoint URLs when a model retires, but prompt behavior still shifts; always run an evaluation gate before shifting live traffic.',
          tone: 'violet',
        },
      },
      {
        id: 'c29-s3',
        heading: 'GPU Utilization and Total Cost of Ownership Reality',
        badge: 'Unit Economics',
        body: 'Replacing variable per-token bills with fixed GPU capacity sounds attractive on paper, yet self-hosting loses money whenever utilization stays low. Honest Total Cost of Ownership (TCO) includes idle hours, high-availability redundancy, and platform engineering overhead.',
        bullets: [
          'Utilization Floor: Dedicated GPUs bill 24 hours a day regardless of traffic; a cluster averaging 15 to 20 percent utilization often costs far more per query than pay-per-token APIs.',
          'Hidden TCO Line Items: Production self-hosting requires redundant failover nodes, peak-traffic headroom, and platform engineers to patch serving engines and monitor GPU health.',
          'When Pay-Per-Token Wins: Early-stage products, spiky seasonal workloads, and low-volume features achieve lower TCO on hosted APIs until steady query volume crosses break-even.',
          'When Self-Hosted MaaS Wins: Steady, high-volume workloads that keep GPUs busy above roughly 45 percent average utilization, or regulated air-gapped environments where external APIs are legally barred.',
          'Product Manager Decision: Require a 12-month token-volume forecast and minimum GPU utilization target before approving dedicated cluster spend.',
        ],
      },
      {
        id: 'c29-s4',
        heading: 'Worked Example: API Token Spend vs. Self-Hosted GPU Break-Even',
        badge: 'TCO Calculation',
        body: 'A financial services team compares hosted API pricing against a redundant self-hosted MaaS cluster for an internal document assistant averaging 2,000 input tokens and 500 output tokens per query.',
        bullets: [
          'Hosted API Unit Cost: Assume 1.00 dollar per million input tokens and 3.00 dollars per million output tokens. Each 1,000 queries costs 2.00 dollars input plus 1.50 dollars output, totaling 3.50 dollars per 1,000 queries.',
          'Current Volume Spend: At 1.5 million queries per month (roughly 20 percent average GPU utilization), hosted API spend equals 1,500 times 3.50 dollars, or 5,250 dollars per month.',
          'Self-Hosted Cluster TCO: Assume two redundant 2-GPU nodes (4 enterprise GPUs total) at 3.00 dollars per GPU-hour across 730 hours, totaling 8,760 dollars. Adding 3,240 dollars in monthly platform operations overhead yields 12,000 dollars per month fixed.',
          'Break-Even Threshold: Dividing 12,000 dollars by 3.50 dollars per 1,000 queries yields a break-even of 3.43 million queries per month (about 46 percent average utilization).',
          'Product Verdict: At 1.5 million queries per month, staying on a zero-retention hosted API saves 6,750 dollars monthly; migrate to self-hosted GPUs once volume approaches 3.4 million queries or if strict air-gapping is mandated.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Centralize the Gateway, Prove the Break-Even',
      rule: 'Route all teams through one hybrid API Gateway with per-app quotas and eval-gated model swaps, and self-host dedicated GPUs only when steady utilization or strict air-gapping justifies full TCO.',
      watchOut:
        'Swapping a deprecated model behind a gateway without running prompt regression evals, or buying dedicated GPUs for a spiky low-volume workload that sits 80 percent idle.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c29-q1',
          category: 'scenario',
          prompt:
            'An open-weight vision model used by fourteen internal apps is retiring next week. Platform engineers swap the backing model behind the internal API Gateway alias and tell squads zero work is needed. What critical step is missing?',
          contextBox: {
            label: 'Platform Migration',
            content:
              'Fourteen document-extraction apps rely on strict JSON output schemas and custom system prompts tuned for the retiring model.',
          },
          options: [
            {
              id: 'a',
              label: 'Rewriting every app SDK to bypass the API Gateway and connect directly to Kubernetes pods',
              explanation:
                'Incorrect. Bypassing the API Gateway destroys centralized auth, rate limiting, and audit tracing. The gateway should stay in place to abstract the endpoint.',
            },
            {
              id: 'b',
              label: 'Running an automated evaluation suite to catch prompt, tool, and JSON regressions before cutover',
              explanation:
                'Correct. A gateway alias removes endpoint URL changes, yet different models interpret prompts and JSON schemas differently. An automated eval gate must pass before shifting live traffic.',
            },
            {
              id: 'c',
              label: 'Allowing each squad to host the deprecated model weights on local laptops for another quarter',
              explanation:
                'Incorrect. Running unmanaged local copies fragments security governance and wastes resources. Teams should validate the replacement model through the central gateway.',
            },
            {
              id: 'd',
              label: 'Disabling vLLM dynamic batching so all fourteen apps receive identical network latency profiles',
              explanation:
                'Incorrect. Disabling batching hurts throughput and does not verify whether the new model still produces valid JSON and accurate document classifications.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q2',
          category: 'scenario',
          prompt:
            'A batch indexing agent saturates the shared GPU cluster, starving a customer-facing RAG service, and Compliance asks why 40,000 requests fired overnight. Which MaaS layer resolves both problems?',
          options: [
            {
              id: 'a',
              label: 'The Infrastructure Layer by turning off Kubernetes pod scheduling during business hours',
              explanation:
                'Incorrect. Disabling Kubernetes scheduling breaks cluster resilience and does not enforce per-application quotas or record request-level audit traces.',
            },
            {
              id: 'b',
              label: 'The Platform Layer by unloading model weights from vLLM whenever response latency rises',
              explanation:
                'Incorrect. Unloading models from vLLM would take down the customer-facing RAG service as well rather than throttling the runaway batch caller.',
            },
            {
              id: 'c',
              label: 'The API Gateway Layer through per-app rate limits, identity auth, and centralized request traces',
              explanation:
                'Correct. The API Gateway enforces authentication and rate limits so one batch agent cannot monopolize GPUs, while logging traces to explain request volume and attribute cost.',
            },
            {
              id: 'd',
              label: 'The Consumer Layer by asking product squads to manually pause batch scripts before peak hours',
              explanation:
                'Incorrect. Manual coordination fails under automated schedules and provides no centralized audit trail for Compliance investigations.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q3',
          category: 'scenario',
          prompt:
            'A product team processes 1.5 million queries per month at 3.50 dollars per 1,000 queries on a zero-retention hosted API (5,250 dollars monthly). A redundant self-hosted GPU cluster costs 12,000 dollars per month fixed. What should the Product Manager decide?',
          options: [
            {
              id: 'a',
              label: 'Keep the zero-retention hosted API until steady volume approaches break-even or air-gapping is required',
              explanation:
                'Correct. At 1.5 million queries monthly, the self-hosted cluster would sit roughly 80 percent idle and cost 6,750 dollars more per month. Self-hosting pays off near 3.43 million queries or under air-gap mandates.',
            },
            {
              id: 'b',
              label: 'Provision the dedicated GPU cluster immediately because fixed infrastructure is always cheaper than APIs',
              explanation:
                'Incorrect. Fixed GPU infrastructure is more expensive than pay-per-token APIs when utilization stays low. Idle GPUs still accrue full hourly compute and operations costs.',
            },
            {
              id: 'c',
              label: 'Remove the failover GPU node to cut hardware cost in half and run production without redundancy',
              explanation:
                'Incorrect. Stripping failover redundancy exposes production users to full outages during hardware or software faults and still leaves the cluster underutilized.',
            },
            {
              id: 'd',
              label: 'Let individual engineers expense separate personal API accounts to split the monthly token invoice',
              explanation:
                'Incorrect. Splitting spend across unmanaged accounts increases security risk, breaks audit logging, and does not reduce the underlying per-token cost.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q4',
          category: 'conceptual',
          prompt:
            'What are the three architectural layers of an internal Models as a Service (MaaS) platform from top to bottom?',
          options: [
            {
              id: 'a',
              label: 'Prompt Layer (Specs), Retrieval Layer (Vector Index), and Public Cloud Billing Layer',
              explanation:
                'Incorrect. Those components describe an application RAG workflow and external billing rather than the three-layer internal MaaS serving architecture.',
            },
            {
              id: 'b',
              label: 'Infrastructure Layer (GPUs), Local Workstation Layer, and Public API Passthrough Layer',
              explanation:
                'Incorrect. Infrastructure sits at the foundation rather than the top, and internal MaaS replaces unmanaged workstation endpoints with centralized serving.',
            },
            {
              id: 'c',
              label: 'Fine-Tuning Layer (RLHF), Container Sandbox Layer, and External Compliance Audit Layer',
              explanation:
                'Incorrect. RLHF tuning and coding sandboxes belong to model training and agent security, not the three-layer internal MaaS runtime stack.',
            },
            {
              id: 'd',
              label: 'Gateway Layer (API Gateway), Platform Layer (vLLM/KServe), and Infrastructure (K8s GPUs)',
              explanation:
                'Correct. Internal MaaS stacks the API Gateway control plane over model serving engines (vLLM or KServe) running on Kubernetes or OpenShift GPU clusters.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 29',
            },
          ],
        },
        {
          id: 'ai-c29-q5',
          category: 'conceptual',
          prompt:
            'Why do most large enterprises adopt a hybrid MaaS gateway rather than running 100 percent of workloads on self-hosted open-weight models?',
          options: [
            {
              id: 'a',
              label: 'Private open-weight models handle sensitive volume, while vetted frontier APIs cover peak reasoning tasks',
              explanation:
                'Correct. Self-hosted open-weight models keep regulated data inside corporate walls at predictable cost, while hybrid routing preserves access to frontier hosted models for complex reasoning under approved contracts.',
            },
            {
              id: 'b',
              label: 'Open-weight serving engines like vLLM and KServe cannot expose OpenAI-compatible internal API endpoints',
              explanation:
                'Incorrect. Both vLLM and KServe expose standardized OpenAI-compatible endpoints cleanly. Hybrid routing is driven by model capability gaps and utilization economics, not API incompatibility.',
            },
            {
              id: 'c',
              label: 'Kubernetes clusters cannot schedule GPU workloads inside virtual private clouds or on-premises racks',
              explanation:
                'Incorrect. Kubernetes and OpenShift routinely orchestrate GPU pools on-premises and in private clouds. Hybrid routing balances reasoning capability against utilization and compliance.',
            },
            {
              id: 'd',
              label: 'Internal API Gateways only support rate limiting and trace logging when forwarding to external providers',
              explanation:
                'Incorrect. An internal API Gateway enforces authentication, quotas, and centralized telemetry equally across both private self-hosted models and approved external endpoints.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 29',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 30: The AI Infrastructure Layer: Accelerators, Fabric, Storage & MLOps ───
  {
    ...AI_COURSE_MAP[30],
    productBuilderWhy:
      'Physical silicon limits govern every user-facing metric in an AI product, from time to first token to cost per thousand queries. Knowing how accelerators, quantization trade-offs, memory fabrics, and cluster networks map to Product Manager SLAs prevents expensive idle clusters and silent accuracy drops.',
    diagram: {
      kind: 'layered-stack',
      title: 'AI Infrastructure Stack Mapped to Product Manager SLAs',
      caption:
        'Connect physical compute, quantization precision, intra-node memory fabric, cluster networking, and tiered storage directly to latency and unit-cost SLAs.',
      formula: 'Product SLAs (TTFT, tok/s, p99, $/1k) ← Silicon & Precision ← Memory & Cluster Fabric ← Tiered Storage',
      nodes: [
        {
          id: 'c30-sla',
          label: '1. Product SLAs & MLOps',
          sublabel: 'TTFT · tok/s · p99 · Cost / 1k',
          badge: 'Product Layer',
          tone: 'violet',
          detail:
            'Track Time to First Token (TTFT), tokens per second, p99 latency, cost per 1,000 queries, accuracy drift, and compliance governance continuously after launch.',
        },
        {
          id: 'c30-silicon',
          label: '2. Silicon & Precision',
          sublabel: 'CPU · GPU · Cloud ASIC · Edge NPU',
          badge: 'Compute',
          tone: 'emerald',
          detail:
            'Match GPUs and datacenter ASICs (TPU, Trainium, LPU) to cloud scale, NPUs to low-power edge devices, and benchmark Int8 or Int4 quantization before shipping.',
        },
        {
          id: 'c30-fabric',
          label: '3. Memory & Cluster Fabric',
          sublabel: 'HBM/NVLink vs. 100GbE+ RDMA',
          badge: 'Interconnect',
          tone: 'amber',
          detail:
            'High Bandwidth Memory (HBM) and NVLink feed weights inside a node; non-blocking 100GbE to 800GbE RDMA or InfiniBand prevents multi-node stalls across racks.',
        },
        {
          id: 'c30-storage',
          label: '4. Tiered Data Storage',
          sublabel: 'Hot NVMe · Warm Object · Cold Archive',
          badge: 'Storage',
          tone: 'rose',
          detail:
            'Place active training sets on Hot NVMe Flash, ongoing corpora and eval logs on Warm Object storage, and long-term compliance records on Cold Archive.',
        },
      ],
    },
    sections: [
      {
        id: 'c30-s1',
        heading: 'Three Workloads and Four Product Manager SLAs',
        badge: 'Workload & SLAs',
        body: 'AI infrastructure is never monolithic because Training, Fine-Tuning, and Inference stress hardware differently. Training requires massive parallel compute and extreme storage throughput, Fine-Tuning balances compute and input-output for rapid iteration, and Inference demands predictable Service Level Agreements (SLAs).',
        bullets: [
          'Time to First Token (TTFT): Wait time before the first generated word appears, driven by prompt length and prefill compute capacity.',
          'Decode Speed (Tokens per Second): Streaming pace after the first token, governed primarily by how fast memory bandwidth loads model weights per step.',
          'p99 Latency: The 99th-percentile slowest response time users experience, sensitive to request queueing, batch scheduling, and network jitter.',
          'Cost per 1,000 Queries: Serving unit economics determined by accelerator hourly rate, sustained batch utilization, and numerical precision format.',
          'Product Manager Decision: Write explicit targets for TTFT, tokens per second, p99 latency, and cost per 1,000 queries into every AI product spec before infrastructure sizing starts.',
        ],
      },
      {
        id: 'c30-s2',
        heading: 'Silicon Classes and Honest Quantization Trade-Offs',
        badge: 'Compute & Precision',
        body: 'Matching silicon to workload avoids paying flagship training rates for lightweight serving, and low-precision math cuts memory footprint sharply. However, datacenter accelerators differ fundamentally from edge accelerators, and aggressive quantization carries real task-dependent accuracy risks.',
        bullets: [
          'CPUs and GPUs: Central Processing Units (CPUs) handle orchestration, pre-processing, and lightweight models; Graphics Processing Units (GPUs) provide flexible parallel compute for training, fine-tuning, and general serving.',
          'Datacenter ASICs: Cloud-scale Application-Specific Integrated Circuits (ASICs) such as Google Tensor Processing Units (TPUs), AWS Trainium, or Groq Language Processing Units (LPUs) optimize high-throughput datacenter training or inference.',
          'Edge NPUs: Neural Processing Units (NPUs) are compact, low-power accelerators built into laptops, smartphones, and edge devices for private on-device inference under strict battery and thermal limits.',
          'Quantization Reality (FP16 to Int8 and Int4): Compressing weights from 16-bit Floating Point (FP16) to 8-bit Integer (Int8) or 4-bit Integer (Int4) cuts memory needs and raises tokens per second. Int4 is not lossless: accuracy loss varies by task and appears first on multi-step reasoning, coding, and long-context retrieval.',
          'Product Manager Decision: Require a domain evaluation benchmark comparing FP16 against Int8 and Int4 before approving quantization cost reductions in production.',
        ],
        callout: {
          label: 'Benchmark Before Quantizing',
          text: 'Int4 quantization can cut serving cost by 40 percent or more, yet reasoning and long-context tasks can lose several accuracy points unless verified on domain evals.',
          tone: 'lime',
        },
      },
      {
        id: 'c30-s3',
        heading: 'Memory Fabrics, Cluster Networks, and Tiered Storage',
        badge: 'Data Movement & MLOps',
        body: 'Fast accelerators waste capital whenever they stall waiting for weights or training batches. Infrastructure engineers separate ultra-fast intra-node memory interconnects from inter-node cluster fabrics, pair them with tiered storage, and wrap live systems in Machine Learning Operations (MLOps).',
        bullets: [
          'Intra-Node Memory Fabric: High Bandwidth Memory (HBM) and chip-to-chip links (such as NVLink) move model weights and KV-cache tensors inside one server at terabytes per second.',
          'Inter-Node Cluster Network: Non-blocking 100GbE to 800GbE Ethernet or InfiniBand with Remote Direct Memory Access (RDMA) links servers across racks with low latency and low jitter so distributed GPUs stay busy.',
          'Tiered Storage Hierarchy: Hot Non-Volatile Memory Express (NVMe) Flash serves active training datasets and checkpoints; Warm Object storage holds ongoing corpora and evaluation logs; Cold Archive stores long-term compliance records.',
          'MLOps and Governance: Post-launch monitoring tracks latency regressions, accuracy drift, privacy compliance, and cost per 1,000 queries so hardware spend delivers measurable Return on Investment (ROI).',
          'Product Manager Decision: Challenge any hardware budget that buys flagship GPUs without funding non-blocking cluster networking, storage tiering, and continuous MLOps telemetry.',
        ],
        callout: {
          label: 'Idle Silicon Trap',
          text: 'Placing top-tier GPUs behind a congested blocking network or slow storage turns capital spend into idle silicon waiting on packets.',
          tone: 'gold',
        },
      },
      {
        id: 'c30-s4',
        heading: 'Worked Example: Translating Serving Choices Into Product SLAs',
        badge: 'SLA Trade-Off',
        body: 'A support copilot handles 1,000 input tokens and 100 output tokens per query with Product Manager SLA targets of TTFT under 600 ms and p99 latency under 4.0 seconds.',
        bullets: [
          'FP16 Baseline: Two GPUs at 6.00 dollars per hour combined serve 12 queries per second (43,200 queries per hour). Peak performance delivers 480 ms TTFT, 45 tokens per second, 3.6 s p99, and 0.14 dollars per 1,000 queries.',
          'Int4 Quantized Option: One GPU at 3.00 dollars per hour serves 10 queries per second (36,000 queries per hour). Peak performance delivers 390 ms TTFT, 62 tokens per second, 2.9 s p99, and 0.083 dollars per 1,000 queries (40 percent cheaper).',
          'Benchmark Split: On routine FAQ lookups, Int4 scores 94.2 percent versus 94.6 percent for FP16 (a 0.4-point gap), while on multi-step billing disputes Int4 drops from 89.0 percent to 83.2 percent (a 5.8-point loss).',
          'Product Routing Verdict: Route routine FAQ queries to the single Int4 GPU to capture the 40 percent unit-cost savings, and route complex billing disputes to FP16 to protect resolution quality.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Tie Every Hardware Choice to Product SLAs',
      rule: 'Define TTFT, tokens per second, p99 latency, and cost per 1,000 queries first, benchmark Int8 and Int4 accuracy per task, distinguish edge NPUs from cloud ASICs, and prevent GPU stalls with non-blocking fabrics and MLOps.',
      watchOut:
        'Assuming Int4 quantization is lossless across complex reasoning tasks, or buying flagship GPUs without verifying cluster network bandwidth, storage tiering, and post-launch MLOps.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c30-q1',
          category: 'scenario',
          prompt:
            'An engineering team proposes quantizing a customer-support model from FP16 to Int4 to cut GPU cost by 40 percent, claiming accuracy will remain identical across all workflows. What should the Product Manager require first?',
          contextBox: {
            label: 'Cost-Reduction Review',
            content:
              'The assistant handles both simple FAQ lookups and multi-step billing disputes over long account histories.',
          },
          options: [
            {
              id: 'a',
              label: 'Approve the Int4 switch immediately because 4-bit quantization cuts compute cost with zero accuracy loss',
              explanation:
                'Incorrect. Int4 quantization is not lossless; accuracy degradation varies by task and tends to surface first on multi-step reasoning, coding, and long-context retrieval.',
            },
            {
              id: 'b',
              label: 'Reject quantization permanently and move all routine FAQ traffic onto Cold archival storage disks',
              explanation:
                'Incorrect. Int4 often matches FP16 closely on routine tasks while cutting cost sharply, and Cold storage is for compliance archives rather than live inference.',
            },
            {
              id: 'c',
              label: 'Switch from GPUs to laptop edge NPUs in the datacenter so FP16 weights run at 40 percent lower power',
              explanation:
                'Incorrect. NPUs are low-power accelerators built for on-device edge hardware, not high-throughput datacenter clusters. Datacenter serving uses GPUs or cloud ASICs.',
            },
            {
              id: 'd',
              label: 'Run task-specific benchmarks comparing FP16 and Int4 on FAQs versus multi-step billing disputes',
              explanation:
                'Correct. Quantization degradation is task-dependent. Benchmarking reveals whether Int4 preserves FAQ quality while alerting the team to route complex disputes to higher precision.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q2',
          category: 'conceptual',
          prompt:
            'How do Neural Processing Units (NPUs) differ from datacenter Application-Specific Integrated Circuits (ASICs) such as TPUs or LPUs?',
          options: [
            {
              id: 'a',
              label: 'NPUs run low-power on-device inference, whereas cloud ASICs serve high-throughput datacenter scale',
              explanation:
                'Correct. NPUs are compact, battery-conscious accelerators inside phones and laptops for private edge inference, whereas TPUs, Trainium, and LPUs are custom silicon built for datacenter scale.',
            },
            {
              id: 'b',
              label: 'NPUs power multi-rack cloud pre-training clusters, whereas datacenter ASICs run inside smartphones',
              explanation:
                'Incorrect. That reverses the two hardware classes completely. Datacenter ASICs serve cloud racks, while NPUs target thermal-constrained edge devices.',
            },
            {
              id: 'c',
              label: 'NPUs replace non-blocking 100GbE cluster switches, whereas datacenter ASICs manage Cold archive storage',
              explanation:
                'Incorrect. Both NPUs and datacenter ASICs are compute accelerators for neural network math, not network switches or archival storage tiers.',
            },
            {
              id: 'd',
              label: 'NPUs execute only FP16 training runs, whereas datacenter ASICs support workflow orchestration like CPUs',
              explanation:
                'Incorrect. Edge NPUs focus on low-precision on-device inference rather than FP16 pre-training, and CPUs handle general workflow orchestration.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q3',
          category: 'scenario',
          prompt:
            'Flagship GPUs in a distributed training cluster average only 35 percent utilization because nodes stall waiting for cross-rack gradient transfers. Which infrastructure layer is bottlenecked?',
          options: [
            {
              id: 'a',
              label: 'The on-device NPU thermal controller throttling battery usage inside client smartphones',
              explanation:
                'Incorrect. Client smartphone NPUs have no involvement in cross-rack datacenter training clusters. The stall is caused by inter-node network congestion.',
            },
            {
              id: 'b',
              label: 'The Cold Archive storage tier delaying compliance audits after training checkpoints complete',
              explanation:
                'Incorrect. Cold Archive stores long-term historical records offline and does not carry live cross-rack gradient transfers during distributed training.',
            },
            {
              id: 'c',
              label: 'The inter-node cluster network lacking non-blocking 100GbE+ RDMA bandwidth and low jitter',
              explanation:
                'Correct. Multi-node training stalls when servers wait on packets across racks. Non-blocking 100GbE to 800GbE Ethernet or InfiniBand with RDMA keeps distributed GPUs fed.',
            },
            {
              id: 'd',
              label: 'The intra-node CPU orchestration script refusing to launch Int4 quantization during pre-training',
              explanation:
                'Incorrect. Cross-rack gradient stalls stem from congested inter-node network fabric rather than CPU scripts or inference quantization settings.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q4',
          category: 'conceptual',
          prompt:
            'How should an AI infrastructure team allocate active training datasets, ongoing evaluation corpora, and historical compliance logs across storage tiers?',
          options: [
            {
              id: 'a',
              label: 'Keep every historical compliance log on Hot NVMe Flash to avoid managing storage tier policies',
              explanation:
                'Incorrect. Storing rarely accessed compliance archives on expensive NVMe Flash wastes budget. Tiering exists to match storage speed to access frequency.',
            },
            {
              id: 'b',
              label: 'Hot NVMe Flash for active datasets, Warm Object for ongoing corpora, Cold Archive for compliance',
              explanation:
                'Correct. Hot NVMe Flash feeds high-throughput training, Warm Object storage balances cost for ongoing corpora and eval logs, and Cold Archive handles long-term retention.',
            },
            {
              id: 'c',
              label: 'Place active training datasets on Cold Archive disks and stream them through CPUs during training',
              explanation:
                'Incorrect. Cold Archive disks cannot sustain the real-time throughput required by GPU training pipelines, causing severe accelerator starvation.',
            },
            {
              id: 'd',
              label: 'Store active training sets on Warm Object storage and move daily evaluation logs to Hot NVMe Flash',
              explanation:
                'Incorrect. Active training pipelines need the fastest Hot NVMe Flash tier, whereas ongoing corpora and evaluation logs fit cost-effectively on Warm Object storage.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 30',
            },
          ],
        },
        {
          id: 'ai-c30-q5',
          category: 'scenario',
          prompt:
            'Users complain that a live coding assistant pauses for three seconds before the first word appears, even though tokens stream quickly once output starts. Which Product Manager SLA is failing and what drives it?',
          options: [
            {
              id: 'a',
              label: 'Decode Speed is failing because Cold Archive storage cannot stream historical compliance logs quickly',
              explanation:
                'Incorrect. Tokens stream quickly once output starts, so Decode Speed is healthy, and Cold Archive is unrelated to live inference latency.',
            },
            {
              id: 'b',
              label: 'Time to First Token (TTFT) is failing, driven by long input prompt length and prefill compute load',
              explanation:
                'Correct. TTFT measures the wait before the first generated token streams. Long prompt prefixes and saturated prefill compute raise TTFT even when subsequent decode speed is fast.',
            },
            {
              id: 'c',
              label: 'Cost per 1,000 Queries is failing because intra-node High Bandwidth Memory disabled KV-cache reuse',
              explanation:
                'Incorrect. A three-second initial pause is a latency symptom (TTFT), not a unit-cost metric, and HBM does not disable KV-cache reuse.',
            },
            {
              id: 'd',
              label: 'MLOps governance is failing because the team forgot to run FP16 fine-tuning before launching inference',
              explanation:
                'Incorrect. Missing fine-tuning affects domain accuracy rather than causing a three-second prefill pause before the first streamed token.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'AI Knowledge Hub · Course 30',
            },
          ],
        },
      ],
    },
  },
];
