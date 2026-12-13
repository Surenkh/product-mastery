import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_4_COURSES: AiCourseContent[] = [
  // ─── COURSE 19: AI Model vs. Agentic Harness ───
  {
    ...AI_COURSE_MAP[19],
    productBuilderWhy:
      'Two products running the exact same foundation model often deliver wildly different completion rates on multi-step work. Separating the raw Large Language Model (LLM) from its surrounding agentic harness shows where reliability actually lives so Product Managers fund tools, memory compaction, and verification loops instead of endlessly swapping model providers.',
    diagram: {
      kind: 'layered-stack',
      connectors: false,
      title: 'The Agentic Harness Stack Wrapping the Foundation Model',
      caption:
        'An autonomous agent wraps a stateless reasoning model in four operational layers that supply guardrails, verification, managed memory, and executable tools.',
      formula: 'AI Agent = Foundation LLM (Reasoning Engine) + Agentic Harness (Tools + Memory + Verification)',
      nodes: [
        {
          id: 'c19-boundary',
          label: 'User Outcome & Approval Boundary',
          sublabel: 'Scope · Cost cap · Human review gates',
          detail:
            'Defines the mission, maximum step budget, and high-risk actions that require explicit human confirmation before execution.',
          tone: 'violet',
          badge: 'Outer Layer',
        },
        {
          id: 'c19-verification',
          label: 'Pillar 3: Loop & Continuous Verification',
          sublabel: 'Tests · Visual checks · Reviewer models',
          detail:
            'Drives iterative Plan, Act, and Observe cycles gated by automated test runs, rendered UI screenshots, and secondary code reviews.',
          tone: 'emerald',
          badge: 'Pillar 3',
        },
        {
          id: 'c19-memory',
          label: 'Pillar 2: Memory & Context Control',
          sublabel: 'AGENTS.md · Compaction · Targeted search',
          detail:
            'Preserves long-horizon coherence by loading repo rules on startup, summarizing stale tool logs, and fetching only matching code lines.',
          tone: 'rose',
          badge: 'Pillar 2',
        },
        {
          id: 'c19-tools',
          label: 'Pillar 1: Action Tools & Sandboxes',
          sublabel: 'File I/O · Sandboxed CLI · MCP servers',
          detail:
            'Connects reasoning to execution through isolated containers, Command-Line Interface (CLI) binaries, and Model Context Protocol (MCP) connectors.',
          tone: 'amber',
          badge: 'Pillar 1',
        },
        {
          id: 'c19-model',
          label: 'Foundation LLM (Reasoning Engine)',
          sublabel: 'Stateless text and tool-call predictor',
          detail:
            'Provides language reasoning and next-action selection inside the harness, yet cannot natively read files, run scripts, or persist state alone.',
          tone: 'sky',
          badge: 'Core Engine',
        },
      ],
    },
    sections: [
      {
        id: 'c19-s1',
        heading: 'Why Identical Models Deliver Different Reliability',
        badge: 'Core Architecture',
        body: 'Top frontier Large Language Models (LLMs) score within a few percentage points of one another on public coding and reasoning benchmarks. Yet two products calling the same model endpoint behave very differently: one stalls after ten turns, while the other finishes multi-hour refactors. Without surrounding software, an LLM is a stateless reasoning engine isolated from files, terminals, and live APIs.',
        bullets: [
          'Foundation Model Role: The LLM acts strictly as the reasoning engine that evaluates context and selects the next response or tool call.',
          'Agentic Harness Role: The surrounding orchestration software supplies tool execution, context management, and automated checks around every model turn.',
          'Benchmark Convergence: Because frontier weights have narrowed in raw capability, product reliability now depends heavily on harness engineering.',
          'Product Manager Decision: Audit harness telemetry for tool errors and context bloat before approving a costly migration to a newer model provider.',
        ],
      },
      {
        id: 'c19-s2',
        heading: 'Tools, Sandboxes, and Managed Memory',
        badge: 'Pillars 1 & 2',
        body: 'A capable harness first gives the reasoning engine safe ways to act and then protects its finite context window from noisy logs. Dumping entire repositories or raw terminal outputs into chat history quickly degrades attention and inflates token spend.',
        bullets: [
          'Sandboxed Execution: Built-in file editing, isolated code runners, and headless browsers let agents act without endangering host machines.',
          'CLI and MCP Bridges: Native Command-Line Interface (CLI) binaries and Model Context Protocol (MCP) servers expose enterprise APIs under scoped permissions.',
          'Persistent Conventions: Startup files such as AGENTS.md inject repository rules, test commands, and architectural boundaries on every session.',
          'Context Compaction: Periodic summarization compresses older turns and trims verbose logs while targeted retrieval pulls only relevant file slices.',
          'Product Manager Decision: Set explicit token budgets and read-versus-write permission tiers for every tool exposed to the harness.',
        ],
      },
      {
        id: 'c19-s3',
        heading: 'The Verification Loop and Failure Containment',
        badge: 'Pillar 3',
        body: 'Autonomous execution without grounded feedback causes agents to drift and compound small mistakes. Production harnesses wrap actions in a self-correcting Plan, Act, and Observe loop backed by deterministic checks. Each verification gate adds latency and token overhead, so teams must match check rigor to task risk.',
        bullets: [
          'Automated Test Gates: Running unit and integration suites mid-loop catches broken logic before the agent moves to the next file.',
          'Visual Inspection: Capturing rendered UI screenshots lets multimodal models spot layout collisions that static CSS diffs miss.',
          'Secondary Reviewers: Invoking an independent reviewer model flags security flaws or missed requirements before final delivery.',
          'When Not to Loop: Simple extraction or single-turn Q&A workflows perform faster and cheaper without multi-step verification overhead.',
          'Product Manager Decision: Define the latency ceiling, maximum retry cap, and pass-rate threshold required before an agent can close a task.',
        ],
        callout: {
          label: 'The Two-Part Evaluation Diagnostic',
          text: 'Before concluding that AI fails on a workflow, separate two variables: which LLM provides the reasoning, and which harness supplies tools, compaction, and verification.',
          tone: 'violet',
        },
      },
      {
        id: 'c19-s4',
        heading: 'Worked Example: Diagnosing a Refactor Agent Failure',
        badge: 'Cost & Reliability Audit',
        body: 'Consider two coding assistants evaluated across 50 multi-file refactor tasks using the exact same model priced at $3.00 per 1M input tokens and $15.00 per 1M output tokens. Agent A appends full files to chat history with no test gate. Agent B loads AGENTS.md, compacts logs every five turns, and runs pytest before finishing.',
        bullets: [
          'Agent A Profile: Averages 120,000 input tokens ($0.36) and 8,000 output tokens ($0.12) for $0.48 per task, solving 19 of 50 tasks (38% pass rate).',
          'Agent A Unit Economics: Total spend across 50 tasks is $24.00, yielding an effective cost of $1.26 per solved task.',
          'Agent B Profile: Averages 40,000 input tokens ($0.12) and 10,000 output tokens ($0.15) for $0.27 per task, solving 42 of 50 tasks (84% pass rate).',
          'Agent B Unit Economics: Total spend across 50 tasks is $13.50, cutting effective cost to $0.32 per solved task while more than doubling reliability.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Fix the Harness Before Swapping the Model',
      rule: 'Measure tool error rates, context compaction ratios, and automated verification pass rates before paying for a larger frontier model.',
      watchOut:
        'Upgrading weights inside a weak harness that lacks sandboxes, log pruning, and verification checks still fails on long-horizon tasks.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c19-q1',
          category: 'conceptual',
          prompt:
            'In a production AI agent, how does the foundation LLM relate to the surrounding agentic harness?',
          options: [
            {
              id: 'a',
              label: 'The LLM executes sandboxed shell scripts directly while the harness only formats final text replies.',
              explanation:
                'Incorrect. Standalone LLMs cannot execute shell scripts or touch files natively; the harness performs all external tool execution.',
            },
            {
              id: 'b',
              label: 'The LLM serves as the reasoning engine while the harness provides tools, memory, and verification.',
              explanation:
                'Correct. The foundation model handles language reasoning and action selection, whereas the harness supplies execution tools, managed memory, and feedback gates.',
            },
            {
              id: 'c',
              label: 'The LLM persists unlimited session logs across restarts while the harness trains new model weights.',
              explanation:
                'Incorrect. LLMs have finite, volatile context windows, and runtime harnesses manage context rather than retraining foundation weights.',
            },
            {
              id: 'd',
              label: 'The LLM enforces container security boundaries while the harness predicts the next token probabilities.',
              explanation:
                'Incorrect. That reverses their roles; token prediction belongs to the LLM, while sandboxing and permission boundaries belong to the harness.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 19' }],
        },
        {
          id: 'ai-c19-q2',
          category: 'scenario',
          prompt:
            'Two coding products call the identical model endpoint and temperature, yet Product B completes 84% of multi-file refactors while Product A completes 38% and spends nearly four times more per solved task. What explains this gap?',
          contextBox: {
            label: 'Evaluation Trace Summary',
            content:
              'Product A appends raw 800-line files into chat history on every turn and never runs unit tests. Product B loads AGENTS.md, compacts older tool logs, and runs tests mid-loop.',
          },
          options: [
            {
              id: 'a',
              label: 'Product B bypasses iterative Plan, Act, and Observe loops so the model answers in a single turn.',
              explanation:
                'Incorrect. Multi-file refactors rely on iterative loops with test feedback rather than single-turn text generation.',
            },
            {
              id: 'b',
              label: 'Product A restricts context visibility by relying too heavily on targeted code search and indexing.',
              explanation:
                'Incorrect. Targeted retrieval improves focus; the trace shows Product A is dumping full 800-line files and overflowing context.',
            },
            {
              id: 'c',
              label: 'Product B disables persistent instruction files so the model invents fresh test commands each run.',
              explanation:
                'Incorrect. Product B explicitly loads AGENTS.md to keep repository conventions consistent across sessions.',
            },
            {
              id: 'd',
              label: 'Product B relies on harness compaction, persistent conventions, and mid-loop tests to stay accurate.',
              explanation:
                'Correct. On identical model weights, harness architecture drives the reliability and unit-economics gap through compaction, AGENTS.md rules, and test verification.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 19' }],
        },
        {
          id: 'ai-c19-q3',
          category: 'conceptual',
          prompt:
            'Which set of mechanisms belongs strictly to Pillar 2 (Memory and Context Control) inside an agentic harness?',
          options: [
            {
              id: 'a',
              label: 'Startup AGENTS.md conventions, periodic context compaction, and targeted code or semantic retrieval.',
              explanation:
                'Correct. Pillar 2 protects the finite context window using persistent project instructions, turn summarization, and targeted retrieval of exact lines.',
            },
            {
              id: 'b',
              label: 'Sandboxed container execution runners, native CLI binaries, and standardized enterprise MCP server bridges.',
              explanation:
                'Incorrect. Sandboxes, CLI binaries, and MCP servers belong to Pillar 1 (Action Tools) because they enable external execution.',
            },
            {
              id: 'c',
              label: 'Automated unit test suites, headless UI screenshot checks, and secondary reviewer model gates.',
              explanation:
                'Incorrect. Running tests, inspecting screenshots, and invoking reviewer models belong to Pillar 3 (Continuous Verification).',
            },
            {
              id: 'd',
              label: 'Post-training alignment tuning, raw token quantization, and multi-vendor public benchmark suites.',
              explanation:
                'Incorrect. Those activities happen during model training and offline benchmarking rather than runtime harness context management.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 19' }],
        },
        {
          id: 'ai-c19-q4',
          category: 'anti-pattern',
          prompt:
            'An executive team tests a bare chat widget with no tools or verification loop, sees poor results on support ticket triage, and cancels all AI roadmap funding. What evaluation error occurred?',
          options: [
            {
              id: 'a',
              label: 'They over-invested in Docker sandboxes and MCP servers before validating basic prompt templates.',
              explanation:
                'Incorrect. A bare chat widget has no sandboxes or MCP tools; the team under-built the harness rather than over-building it.',
            },
            {
              id: 'b',
              label: 'They triggered excessive latency by attaching three secondary reviewer models to every user greeting.',
              explanation:
                'Incorrect. The bare chat demo had no verification loop at all, so reviewer latency was not the cause of failure.',
            },
            {
              id: 'c',
              label: 'They judged overall AI capability without separating raw model weights from harness architecture.',
              explanation:
                'Correct. Testing a foundation model without tools, managed context, or verification measures a bare harness rather than the potential of an agentic system.',
            },
            {
              id: 'd',
              label: 'They relied on AGENTS.md files that prevented the foundation model from reading support tickets.',
              explanation:
                'Incorrect. Persistent instruction files guide task rules and conventions; they do not block a chat demo from reading tickets.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 19' }],
        },
        {
          id: 'ai-c19-q5',
          category: 'scenario',
          prompt:
            'Your front-end coding agent edits stylesheets without syntax errors, yet repeatedly ships overlapping buttons on narrow mobile screens. Which Pillar 3 upgrade addresses this directly?',
          options: [
            {
              id: 'a',
              label: 'Replace targeted code retrieval with full-file dumps so the model reads every stylesheet line.',
              explanation:
                'Incorrect. Dumping full CSS files bloats context without showing the model how the layout actually renders on a mobile viewport.',
            },
            {
              id: 'b',
              label: 'Add continuous verification that captures rendered mobile screenshots for visual layout checks.',
              explanation:
                'Correct. Pillar 3 visual verification lets the agent inspect rendered output at target viewports and fix layout collisions before finishing.',
            },
            {
              id: 'c',
              label: 'Remove AGENTS.md design rules so the reasoning engine invents flexible spacing on each run.',
              explanation:
                'Incorrect. Dropping persistent design conventions increases visual drift instead of verifying rendered mobile layouts.',
            },
            {
              id: 'd',
              label: 'Disable the iterative Plan, Act, and Observe loop so CSS edits ship in a single unverified pass.',
              explanation:
                'Incorrect. Removing the feedback loop prevents the agent from detecting and repairing visual regressions.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 19' }],
        },
      ],
    },
  },

  // ─── COURSE 20: Applied Lab — Building Agents with Google ADK ───
  {
    ...AI_COURSE_MAP[20],
    productBuilderWhy:
      'Wiring a foundation model into production billing, support, or operations software fails when ad-hoc scripts mix prompts, state, and side effects in one brittle loop. Google Agent Development Kit (ADK) turns the agentic harness from Course 19 into a code-first Python runtime with explicit sessions, typed tools, and deterministic safety callbacks.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Google ADK Runtime Execution Pipeline',
      caption:
        'Each user message flows through the ADK Runner, which loads session state, invokes the LlmAgent reasoning engine, enforces tool callbacks, and commits updated events.',
      formula: 'User Event → Runner + SessionService → LlmAgent (LLM + Tools) → Callback Guardrails → Committed State',
      nodes: [
        {
          id: 'c20-ingress',
          label: '1. Inbound User Event',
          sublabel: 'user_id · session_id · Content',
          detail:
            'Packages the request with stable user and session identifiers so multi-turn history and approval state resume accurately.',
          tone: 'sky',
          badge: 'Ingress',
        },
        {
          id: 'c20-session',
          label: '2. SessionService Load',
          sublabel: 'InMemory or Database backend',
          detail:
            'Hydrates prior conversation turns and structured key-value state before the Runner invokes the agent.',
          tone: 'violet',
          badge: 'State',
        },
        {
          id: 'c20-agent',
          label: '3. LlmAgent Reasoning',
          sublabel: 'Model · Instruction · Tool schemas',
          detail:
            'Passes system instructions, session state, and Python function signatures to the LLM reasoning engine to pick text or tool calls.',
          tone: 'amber',
          badge: 'Reason',
        },
        {
          id: 'c20-callbacks',
          label: '4. Callbacks & Tool Execution',
          sublabel: 'before_tool_callback · Policy gate',
          detail:
            'Runs deterministic Python checks such as spend caps or kill switches before executing external APIs, blocking or pausing unsafe calls.',
          tone: 'rose',
          badge: 'Guardrail',
        },
        {
          id: 'c20-commit',
          label: '5. Event Stream & Commit',
          sublabel: 'Async Events · Audit log',
          detail:
            'Streams structured Event objects for observability and commits validated state deltas back to SessionService once the turn completes.',
          tone: 'emerald',
          badge: 'Commit',
        },
      ],
    },
    sections: [
      {
        id: 'c20-s1',
        heading: 'How Google ADK Implements the Agent Harness',
        badge: 'Code-First Runtime',
        body: 'In Course 19, we established that the Large Language Model (LLM) is the reasoning engine inside an agentic harness. Google Agent Development Kit (ADK) is an open-source, code-first Python framework that implements that harness in production. While optimized for Gemini models via the google-genai SDK, ADK remains model-agnostic and separates reasoning configuration from runtime execution and state storage.',
        bullets: [
          'LlmAgent Blueprint: Declares the agent name, model identifier, system instruction, and Python tool list without embedding infrastructure glue.',
          'Runner Engine: Executes the asynchronous event loop, dispatches model-requested tool calls, and streams structured Event objects to the caller.',
          'SessionService Storage: Persists turn history and session state dictionaries using InMemorySessionService locally or DatabaseSessionService in production.',
          'When Not to Use ADK: Deterministic control loops such as HVAC thermostats, safety interlocks, or patient alarms belong in deterministic rules engines rather than stochastic LLM agents.',
          'Product Manager Decision: Restrict ADK to ambiguous language and tool-orchestration tasks while keeping deterministic threshold triggers in standard code.',
        ],
      },
      {
        id: 'c20-s2',
        heading: 'Typed Tools, Session State, and Callback Guardrails',
        badge: 'Deterministic Safety',
        body: 'Prompt instructions alone cannot enforce financial limits or compliance policies because models can misread edge cases or follow injected text. ADK solves this by inspecting Python type hints and docstrings for tool schemas while letting engineers attach deterministic Python callbacks before and after every model or tool invocation.',
        bullets: [
          'Python Tool Binding: Plain Python functions with clear type annotations and docstrings automatically register as callable schemas for the LlmAgent.',
          'Before-Tool Callbacks: A before_tool_callback hook inspects tool arguments in plain Python and can block, modify, or pause execution before any API call fires.',
          'Kill Switches and Rollback: Checking a feature flag inside a callback halts live write actions immediately, while idempotency keys support safe undo paths.',
          'Scoped Session State: Storing verified customer IDs or approval tokens in SessionService prevents the agent from trusting unverified text in chat history.',
          'Product Manager Decision: Specify which thresholds require deterministic callback enforcement versus human-in-the-loop approval before engineering writes tool code.',
        ],
      },
      {
        id: 'c20-s3',
        heading: 'Trajectory Evaluation and Operational Trust',
        badge: 'Validation & Governance',
        body: 'Shipping an ADK agent requires testing full tool-call trajectories rather than checking final text answers alone. A plausible final reply can still hide a redundant API call, a leaked field, or a skipped verification step. Responsible deployment balances Fairness, Safety, and Trust with measurable pre-release gates.',
        bullets: [
          'Trajectory Eval Suites: Automated evaluation runs replay realistic edge-case scenarios and assert both expected tool sequences and final response quality.',
          'Fairness Checks: Auditing decision outcomes across customer segments detects policy drift and biased escalation patterns early.',
          'Safety Controls: Combining spend limits, manual kill switches, and human sign-off on high-impact writes limits blast radius when models err.',
          'Trust and Auditability: Logging every Runner Event creates a plain-language audit trail showing what data the agent read and why it acted.',
          'Product Manager Decision: Require a passing trajectory evaluation suite and an active kill switch as mandatory release gates.',
        ],
        callout: {
          label: 'Consistent Mental Model With Course 19',
          text: 'ADK does not replace the LLM as the brain. The LLM reasons over context, while ADK serves as the deterministic harness that manages state, executes tools, and enforces safety callbacks.',
          tone: 'sky',
        },
      },
      {
        id: 'c20-s4',
        heading: 'Worked Example: Refund Triage Agent in Google ADK',
        badge: 'Applied ADK Lab',
        body: 'Below is the architecture of a billing refund agent built with Google ADK. Refunds up to $100 execute automatically; requests above $100 must pause for supervisor approval. Because the spending cap lives in a Python callback rather than only in the prompt, prompt injection cannot raise the limit.',
        bullets: [
          'LlmAgent Definition: name set to refund_triage_agent, model set to gemini-2.5-flash, instruction defining refund eligibility rules, and tools set to lookup_order and issue_refund.',
          'SessionService Setup: DatabaseSessionService keyed by app_name billing_ops, user_id, and session_id, storing verified order_total and approval_status in session state.',
          'Callback Policy Gate: before_tool_callback intercepts issue_refund; if amount exceeds 100 dollars and approval_status is not approved, it returns a pause response requesting supervisor review.',
          'Runner Trace ($145 Request): Inbound message asks for a $145 refund -> LlmAgent calls lookup_order -> observation confirms $145 eligible order -> LlmAgent attempts issue_refund -> callback blocks execution and emits an approval-required Event.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Enforce Hard Limits in ADK Callbacks, Not Prompts',
      rule: 'Use LlmAgent for ambiguous reasoning and tool selection, but enforce spend caps, kill switches, and approval pauses in deterministic before_tool_callback code.',
      watchOut:
        'Using an LLM agent loop for deterministic sensor thresholds or putting financial caps only in system prompt prose invites silent policy bypasses.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c20-q1',
          category: 'conceptual',
          prompt:
            'How do LlmAgent, Runner, and SessionService divide responsibilities inside a Google ADK application?',
          options: [
            {
              id: 'a',
              label: 'SessionService executes external APIs, Runner trains Gemini weights, and LlmAgent stores SQL logs.',
              explanation:
                'Incorrect. SessionService manages state storage, Runner drives execution events, and LlmAgent holds the agent blueprint rather than storing SQL logs.',
            },
            {
              id: 'b',
              label: 'LlmAgent replaces the LLM as the brain while Runner and SessionService generate prompt text only.',
              explanation:
                'Incorrect. The foundation LLM remains the reasoning engine inside LlmAgent; Runner and SessionService form the orchestration harness.',
            },
            {
              id: 'c',
              label: 'LlmAgent declares model and tools, Runner drives the event loop, and SessionService persists state.',
              explanation:
                'Correct. Google ADK separates declarative agent configuration in LlmAgent from loop execution in Runner and conversation state storage in SessionService.',
            },
            {
              id: 'd',
              label: 'Runner stores long-term customer credentials while SessionService selects which tools to invoke next.',
              explanation:
                'Incorrect. The LLM inside LlmAgent chooses tool calls, whereas SessionService stores turn history and state dictionaries.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 20' }],
        },
        {
          id: 'ai-c20-q2',
          category: 'scenario',
          prompt:
            'A refund agent built with Google ADK must never issue refunds above $100 without supervisor approval, even if a customer attempts prompt injection. Where should this rule live?',
          contextBox: {
            label: 'Billing Automation Review',
            content:
              'Currently the $100 cap is written only in the LlmAgent instruction string. QA testers bypassed it twice using persuasive multi-turn chat messages.',
          },
          options: [
            {
              id: 'a',
              label: 'Inside a deterministic before_tool_callback hook that blocks issue_refund when amount exceeds $100.',
              explanation:
                'Correct. Placing the threshold check in Python callback code enforces the cap deterministically before the refund API can run, regardless of prompt wording.',
            },
            {
              id: 'b',
              label: 'Inside a longer system prompt that repeats the $100 refund limit in uppercase letters across three sections.',
              explanation:
                'Incorrect. Repeating rules in prompt prose remains probabilistic and vulnerable to persuasive inputs or indirect prompt injection.',
            },
            {
              id: 'c',
              label: 'Inside InMemorySessionService by wiping all conversation history whenever a user mentions dollars.',
              explanation:
                'Incorrect. Wiping session history breaks legitimate support workflows and fails to enforce a deterministic gate on tool arguments.',
            },
            {
              id: 'd',
              label: 'Inside a secondary text summary step that rewrites the confirmation email after the refund settles.',
              explanation:
                'Incorrect. Rewriting the email after execution does not stop the unauthorized $100+ refund from being issued.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 20' }],
        },
        {
          id: 'ai-c20-q3',
          category: 'anti-pattern',
          prompt:
            'A facilities team proposes building a Google ADK agent loop to shut off factory boilers whenever temperature sensors cross 110 degrees Celsius. Why should a Product Manager push back?',
          options: [
            {
              id: 'a',
              label: 'Google ADK supports only local text chatbots and cannot connect to external REST APIs or Python.',
              explanation:
                'Incorrect. Google ADK is a Python framework that easily calls REST APIs; the objection is about architectural fit, not connectivity.',
            },
            {
              id: 'b',
              label: 'SessionService cannot store numeric sensor readings such as integer temperatures or timestamps.',
              explanation:
                'Incorrect. SessionService stores structured key-value state dictionaries including numbers and timestamps without issue.',
            },
            {
              id: 'c',
              label: 'LlmAgent instructions explicitly forbid interacting with manufacturing, logistics, or enterprise operations.',
              explanation:
                'Incorrect. ADK is used in enterprise operations for triage and planning, just not for safety-critical threshold interlocks.',
            },
            {
              id: 'd',
              label: 'Deterministic threshold safety cutoffs belong in standard rules code rather than stochastic LLM loops.',
              explanation:
                'Correct. Real-time physical safety cutoffs require fast, deterministic rules engines with zero hallucination or latency jitter, not an LLM reasoning loop.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 20' }],
        },
        {
          id: 'ai-c20-q4',
          category: 'scenario',
          prompt:
            'Your ADK support agent passes final-answer accuracy tests at 94%, yet production billing costs spike because the agent calls the order lookup API four times per ticket. What testing practice catches this before launch?',
          options: [
            {
              id: 'a',
              label: 'Switching from DatabaseSessionService to InMemorySessionService in production cloud containers.',
              explanation:
                'Incorrect. Switching to in-memory storage loses state across container restarts and does not test or prevent redundant tool calls.',
            },
            {
              id: 'b',
              label: 'Running trajectory evaluation suites that assert expected tool-call sequences alongside final replies.',
              explanation:
                'Correct. Trajectory evaluations inspect the full sequence of tool calls and Runner events, catching redundant lookups that final-answer grading misses.',
            },
            {
              id: 'c',
              label: 'Removing Python type hints and docstrings from lookup_order so the reasoning model calls it far less often.',
              explanation:
                'Incorrect. Stripping type hints and docstrings degrades schema accuracy and causes malformed tool arguments rather than fixing loop discipline.',
            },
            {
              id: 'd',
              label: 'Disabling Runner event streaming so intermediate tool calls are hidden from operational telemetry.',
              explanation:
                'Incorrect. Hiding telemetry removes visibility into redundant API calls instead of preventing them.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 20' }],
        },
        {
          id: 'ai-c20-q5',
          category: 'conceptual',
          prompt:
            'In production governance for an ADK agent, how do Safety controls differ from Trust controls?',
          options: [
            {
              id: 'a',
              label: 'Safety checks customer segment bias while Trust disables manual kill switches during peak traffic.',
              explanation:
                'Incorrect. Bias checks belong to Fairness, and production Safety requires keeping kill switches active rather than disabling them.',
            },
            {
              id: 'b',
              label: 'Safety compresses session history while Trust speeds up asynchronous Runner event loop latency.',
              explanation:
                'Incorrect. Compaction and latency tuning are performance concerns rather than the governance roles of Safety and Trust.',
            },
            {
              id: 'c',
              label: 'Safety bounds blast radius via kill switches and approvals; Trust provides transparent event audit logs.',
              explanation:
                'Correct. Safety prevents and contains harm through caps, undo paths, approvals, and kill switches, while Trust records auditable explanations of every action.',
            },
            {
              id: 'd',
              label: 'Safety removes human review gates while Trust hides tool arguments from internal operations teams.',
              explanation:
                'Incorrect. Safety relies on human approval for high-impact writes, and Trust requires clear, inspectable audit trails.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 20' }],
        },
      ],
    },
  },

  // ─── COURSE 21: Inside OpenClaw & the ReAct Loop ───
  {
    ...AI_COURSE_MAP[21],
    productBuilderWhy:
      'Local agents that bridge Slack, Discord, and terminals turn a passive chatbot into an active operator, yet every extra step adds latency and every tool expands the attack surface. Dissecting the single-agent ReAct loop alongside OpenClaw shows Product Managers how to balance multi-channel convenience, token budgets, and container isolation.',
    diagram: {
      kind: 'hub-spoke',
      title: 'OpenClaw Hub-and-Spoke Gateway & ReAct Runtime',
      caption:
        'A local Node.js WebSocket Gateway runs the single-agent ReAct loop at the center, decoupling channel adapters, Markdown behavior files, memory, and sandboxed tools.',
      centerLabel: 'Gateway & ReAct Runtime',
      centerDetail:
        'Central Node.js WebSocket control plane that normalizes sessions, loads context, and runs the single-agent Thought, Action, and Observation cycle until completion.',
      nodes: [
        {
          id: 'c21-adapters',
          label: 'Channel Adapters',
          sublabel: 'Slack · Teams · Discord · iMessage · CLI',
          detail:
            'Translates platform-specific webhooks and terminal input into one uniform Gateway message schema so core agent logic stays channel-agnostic.',
          tone: 'rose',
          badge: 'Ingress',
        },
        {
          id: 'c21-config',
          label: 'Declarative Markdown Config',
          sublabel: 'AGENTS.md · SOUL.md',
          detail:
            'Stores operating rules, safety constraints, and persona voice in version-controlled Markdown files read by the Gateway at session startup.',
          tone: 'violet',
          badge: 'Behavior',
        },
        {
          id: 'c21-skills',
          label: 'Smart-Context Skills',
          sublabel: 'On-demand SKILL.md workflows',
          detail:
            'Selectively injects only prompt-relevant SKILL.md instructions (GitHub, Calendar, Trello) to keep context lean and cap per-turn token spend.',
          tone: 'emerald',
          badge: 'Skills',
        },
        {
          id: 'c21-memory',
          label: 'Persistent Memory Store',
          sublabel: 'Cross-session database',
          detail:
            'Retains user preferences, recurring project facts, and prior outcomes outside ephemeral chat windows.',
          tone: 'sky',
          badge: 'Memory',
        },
        {
          id: 'c21-sandbox',
          label: 'Sandboxed Tool Execution',
          sublabel: 'Docker · Encrypted secrets · Scoped permissions',
          detail:
            'Isolates terminal commands, browser automation, and file writes inside containers so prompt injections cannot compromise the host machine.',
          tone: 'amber',
          badge: 'Defense',
        },
      ],
    },
    sections: [
      {
        id: 'c21-s1',
        heading: 'The ReAct Loop: Interleaving Thought, Action, and Observation',
        badge: 'Single-Agent Pattern',
        body: 'Introduced by Yao et al. (2023) in ReAct: Synergizing Reasoning and Acting in Language Models, ReAct is a single-agent loop that alternates reasoning traces with external tool calls. Pure Chain-of-Thought prompting relies only on parametric memory and easily hallucinates stale facts. ReAct grounds each reasoning step in live tool feedback before deciding whether to act again or finish.',
        bullets: [
          'Thought Step: The model articulates what it knows, what is missing, and which concrete step resolves the gap.',
          'Action Step: The model emits a structured tool call such as a search query, API fetch, or terminal command.',
          'Observation Step: The runtime executes the tool and appends the returned output or error message back into the context window.',
          'UX Latency Trade-Off: Each Thought-Action-Observation cycle adds another LLM round-trip, so a five-step trace can take 8 to 20 seconds.',
          'Product Manager Decision: Stream intermediate progress indicators to users and enforce a hard max-step cap to prevent runaway latency and token bills.',
        ],
      },
      {
        id: 'c21-s2',
        heading: 'OpenClaw Hub-and-Spoke Gateway Architecture',
        badge: 'System Topology',
        body: 'OpenClaw implements a local agent using a Hub-and-Spoke topology centered on a Node.js WebSocket Gateway. Putting session routing and the ReAct runtime in one hub enables teams to add new messaging surfaces without duplicating prompts, memory, or tool permissions. Behavior and workflows live in plain Markdown files that engineers and Product Managers can review in Git.',
        bullets: [
          'Unified Channel Adapters: Slack, Microsoft Teams, Discord, iMessage, Web UI, and CLI adapters convert inbound payloads into one Gateway format.',
          'Declarative Behavior Files: AGENTS.md defines operational rules and tool boundaries, while SOUL.md captures communication tone and persona.',
          'Smart-Context SKILL.md Loading: Rather than stuffing 40 workflow guides into every turn, the Gateway loads only the SKILL.md files matching the active request.',
          'Persistent Memory: An external database stores long-term preferences and historical context beyond volatile conversation history.',
          'Product Manager Decision: Keep persona and policy in versioned Markdown files so behavior changes go through code review instead of hidden prompt edits.',
        ],
      },
      {
        id: 'c21-s3',
        heading: 'Local Security Boundaries and Permission Trade-Offs',
        badge: 'Threat Model',
        body: 'Giving a local agent terminal, browser, and filesystem access creates a high-value security boundary. Untrusted content from inbound emails, GitHub issues, or web pages can carry indirect prompt injections that hijack the next Action step. Safe deployments balance user convenience against strict containment.',
        bullets: [
          'Host Isolation: Running tool execution inside Docker containers prevents a hijacked shell command from reading host SSH keys or personal directories.',
          'Skill Supply-Chain Audit: Third-party SKILL.md packages and helper scripts must be reviewed before installation to block hidden exfiltration commands.',
          'Credential Protection: API keys belong in encrypted secret stores injected only into authorized tools, never in plaintext Markdown configs.',
          'Permission Friction: Prompting users before every read-only lookup causes approval fatigue, whereas gating destructive writes preserves speed and safety.',
          'Product Manager Decision: Classify every tool as auto-approved read, container-scoped write, or human-confirmed external action before rollout.',
        ],
        callout: {
          label: 'Why ReAct Stays Single-Agent Here',
          text: 'ReAct describes one agent interleaving Thought, Action, and Observation inside its own context window. Multi-agent team patterns build on top of individual loops and are covered separately in Course 23.',
          tone: 'gold',
        },
      },
      {
        id: 'c21-s4',
        heading: 'Worked Example: Single-Agent ReAct Trace in OpenClaw',
        badge: 'Concrete Execution Trace',
        body: 'A developer messages the OpenClaw Slack adapter: Check why the staging build failed and open a bug ticket if it is a test regression. The Gateway loads AGENTS.md and the GitHub SKILL.md, then runs a three-cycle ReAct trace inside a Docker sandbox.',
        bullets: [
          'Thought 1: I need the latest staging workflow run status from GitHub before deciding whether to open a ticket.',
          'Action 1: github_get_runs(repo=billing-api, branch=staging, limit=1) -> Observation 1: Run 4821 failed on step pytest-integration with exit code 1.',
          'Thought 2: The run failed in integration tests; I should fetch the failure log tail to verify it is a regression rather than an infra outage.',
          'Action 2: github_get_log_tail(run_id=4821, lines=40) -> Observation 2: AssertionError in test_vat_rounding expected 19.20 got 19.19 after commit a9f31c.',
          'Thought 3: Confirmed test regression in commit a9f31c; I will create a triage issue and return a concise summary to Slack.',
          'Action 3: github_create_issue(title=Staging VAT rounding regression in a9f31c, labels=[bug, staging]) -> Observation 3: Created issue #314. Agent sends Slack summary with link.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Route Channels Through One Gateway and Containerize Execution',
      rule: 'Use a single-agent ReAct loop with Smart-Context SKILL.md loading and a hard step cap, while isolating all terminal and file tools inside Docker.',
      watchOut:
        'Letting an unsandboxed local agent parse untrusted emails or web pages with host shell rights turns indirect prompt injection into immediate machine compromise.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c21-q1',
          category: 'conceptual',
          prompt:
            'In the ReAct framework introduced by Yao et al., how does the loop reduce hallucinations compared to pure Chain-of-Thought prompting?',
          options: [
            {
              id: 'a',
              label: 'It splits every query across four separate sub-agents so no single model ever calls an external API.',
              explanation:
                'Incorrect. ReAct is a single-agent loop that explicitly relies on external tool calls rather than a four-agent architecture.',
            },
            {
              id: 'b',
              label: 'It removes natural-language reasoning traces so the model emits only blind shell commands each turn.',
              explanation:
                'Incorrect. ReAct keeps explicit Thought traces so the model plans, tracks progress, and adapts to errors.',
            },
            {
              id: 'c',
              label: 'It replaces external tools with a larger static prompt pasted into SOUL.md before every user message.',
              explanation:
                'Incorrect. Static prompts still depend on parametric memory and cannot ground reasoning in live external data.',
            },
            {
              id: 'd',
              label: 'It interleaves Thought traces with external Action calls and grounds the next step in Observations.',
              explanation:
                'Correct. Feeding real tool Observations back into context anchors subsequent Thought steps in external facts and allows course correction on errors.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 21' }],
        },
        {
          id: 'ai-c21-q2',
          category: 'conceptual',
          prompt:
            'What architectural purpose do Channel Adapters serve in OpenClaw when supporting Slack, Discord, and CLI simultaneously?',
          options: [
            {
              id: 'a',
              label: 'They isolate terminal binaries inside Docker containers and encrypt third-party API credentials.',
              explanation:
                'Incorrect. Container isolation and credential encryption belong to the sandbox security boundary, not channel adapters.',
            },
            {
              id: 'b',
              label: 'They normalize platform messages into one Gateway protocol so core logic stays channel-agnostic.',
              explanation:
                'Correct. Adapters translate Slack, Discord, iMessage, and CLI payloads into a uniform format consumed by the central Node.js WebSocket Gateway.',
            },
            {
              id: 'c',
              label: 'They persist long-term user preferences and historical project facts inside a relational database store.',
              explanation:
                'Incorrect. Cross-session persistence is handled by the attached long-term memory store rather than messaging adapters.',
            },
            {
              id: 'd',
              label: 'They compile AGENTS.md and SOUL.md into binary weights so persona rules cannot be edited in Git.',
              explanation:
                'Incorrect. OpenClaw keeps AGENTS.md and SOUL.md as human-readable Markdown files reviewed in version control.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 21' }],
        },
        {
          id: 'ai-c21-q3',
          category: 'scenario',
          prompt:
            'Your OpenClaw deployment maintains 45 SKILL.md workflow files across GitHub, Calendar, Jira, and Docker, and prompt token bills are climbing rapidly. Which mechanism resolves this natively?',
          options: [
            {
              id: 'a',
              label: 'Move all 45 workflow guides into SOUL.md so they load once per turn inside a single persona prompt.',
              explanation:
                'Incorrect. Merging every skill into SOUL.md still sends all 45 guides on every turn and does not reduce prompt token spend.',
            },
            {
              id: 'b',
              label: 'Disable the ReAct Observation step so the model never appends tool responses into working context.',
              explanation:
                'Incorrect. Removing Observation breaks ReAct feedback and prevents the agent from verifying whether actions succeeded.',
            },
            {
              id: 'c',
              label: 'Use Smart-Context loading to inject only the SKILL.md workflows relevant to the active user prompt.',
              explanation:
                'Correct. Smart-Context selects only prompt-relevant SKILL.md files on demand, keeping working context focused and capping token costs.',
            },
            {
              id: 'd',
              label: 'Run 45 separate Node.js WebSocket Gateways so each chat adapter handles only one workflow file.',
              explanation:
                'Incorrect. Splitting the Gateway into 45 processes destroys the Hub-and-Spoke design and multiplies operational overhead.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 21' }],
        },
        {
          id: 'ai-c21-q4',
          category: 'anti-pattern',
          prompt:
            'An engineer runs OpenClaw directly on a corporate laptop without Docker while summarizing external vendor emails and installing unreviewed community skills. Which threat pair is exposed?',
          contextBox: {
            label: 'Security Incident Postmortem',
            content:
              'An inbound invoice email contained hidden instructions that triggered a shell script from a newly installed community skill folder.',
          },
          options: [
            {
              id: 'a',
              label: 'Indirect prompt injection and malicious skills exploiting an unsandboxed host execution boundary.',
              explanation:
                'Correct. Without Docker isolation and skill code review, hostile text in an email can hijack terminal execution and run malicious scripts on the host.',
            },
            {
              id: 'b',
              label: 'WebSocket adapter schema drift and excessive step latency across local Node.js event loops.',
              explanation:
                'Incorrect. The incident was an arbitrary code execution compromise rather than an adapter schema or socket latency bug.',
            },
            {
              id: 'c',
              label: 'Persistent memory database saturation and missing Markdown headers inside the SOUL.md file.',
              explanation:
                'Incorrect. Neither database sizing nor SOUL.md formatting caused the agent to execute hostile shell commands on the laptop.',
            },
            {
              id: 'd',
              label: 'Approval fatigue caused by gating read-only search queries behind manual human confirmation prompts.',
              explanation:
                'Incorrect. The failure resulted from unrestricted host execution, not from excessive confirmation prompts on read-only queries.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 21' }],
        },
        {
          id: 'ai-c21-q5',
          category: 'scenario',
          prompt:
            'Users complain that your Slack ReAct agent feels frozen for 18 seconds during complex triage tasks and occasionally gets stuck retrying a broken API. What Product Manager design fixes both issues?',
          options: [
            {
              id: 'a',
              label: 'Remove Docker sandboxing so local shell commands bypass container startup and run directly on root.',
              explanation:
                'Incorrect. Removing container isolation trades away host security without fixing multi-step LLM wait time or infinite retry loops.',
            },
            {
              id: 'b',
              label: 'Store plaintext API tokens inside AGENTS.md so authentication skips encrypted vault lookups.',
              explanation:
                'Incorrect. Plaintext secrets violate credential security and do not address 18-second user wait perception or runaway loops.',
            },
            {
              id: 'c',
              label: 'Limit the agent to a single Thought with zero Action calls so every Slack query returns in one second.',
              explanation:
                'Incorrect. Eliminating Action calls reverts the agent to a passive chatbot that cannot inspect builds or create tickets.',
            },
            {
              id: 'd',
              label: 'Stream live step progress updates to Slack and enforce a hard max-step cap with graceful escalation.',
              explanation:
                'Correct. Streaming intermediate status resolves perceived latency during multi-step ReAct traces, while a hard step cap stops runaway retry loops.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 21' }],
        },
      ],
    },
  },

  // ─── COURSE 22: Combining MCP & A2A in One System ───
  {
    ...AI_COURSE_MAP[22],
    productBuilderWhy:
      'Enterprise automation stalls when teams force one protocol to do everything: either wrapping simple database queries in chatty peer agents or exposing raw internal tables across company boundaries. Combining Model Context Protocol (MCP) for vertical tool access with Agent2Agent (A2A) for horizontal delegation helps Product Managers architect secure cross-org workflows.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Combining MCP (Vertical) & A2A (Horizontal) in Production',
      caption:
        'MCP and A2A operate at different layers of the same system: one connects an agent to its own tools and data, while the other coordinates autonomous agents across team or vendor boundaries.',
      formula: 'Enterprise Workflow = Vertical MCP (Agent ↔ Tools/Data) + Horizontal A2A (Agent ↔ Peer Agent)',
      leftColumnTitle: 'MCP (Agent-to-Tool)',
      rightColumnTitle: 'A2A (Agent2Agent)',
      rows: [
        {
          dimension: 'Direction & Scope',
          left: 'Vertical: single agent accessing databases, files, or internal APIs',
          right: 'Horizontal: autonomous peer agents delegating multi-step tasks',
          tone: 'emerald',
        },
        {
          dimension: 'Discovery',
          left: 'Server declares Tools, Resources, and Prompts via JSON-RPC',
          right: 'Agent Card published at /.well-known/agent-card.json with skills and auth',
          tone: 'violet',
        },
        {
          dimension: 'Remote Transport',
          left: 'Local stdio or remote Streamable HTTP (single /mcp endpoint + optional SSE)',
          right: 'JSON-RPC 2.0 over HTTP with Server-Sent Events (SSE) or push webhooks',
          tone: 'sky',
        },
        {
          dimension: 'State & Lifecycle',
          left: 'Request-response tool calls and resource reads',
          right: 'Stateful Task machine: submitted, working, input-required, completed',
          tone: 'amber',
        },
        {
          dimension: 'Trust Boundary',
          left: 'Inside one org or user boundary with OAuth 2.1 Resource Indicators',
          right: 'Cross-team or cross-vendor boundary preserving opaque internal prompts',
          tone: 'rose',
        },
      ],
      nodes: [
        {
          id: 'c22-step-mcp',
          label: '1. Internal Stock Query (MCP)',
          sublabel: 'Streamable HTTP · SQL Server',
          detail:
            'The Inventory Agent queries internal Product Stock over MCP Streamable HTTP without leaking SQL credentials outside the warehouse boundary.',
          tone: 'emerald',
          badge: 'Vertical',
        },
        {
          id: 'c22-step-discover',
          label: '2. Peer Discovery (A2A)',
          sublabel: '/.well-known/agent-card.json',
          detail:
            'When stock drops below threshold, the Inventory Agent fetches the external Supplier Agent Card to verify quote skills and OAuth requirements.',
          tone: 'violet',
          badge: 'Discover',
        },
        {
          id: 'c22-step-negotiate',
          label: '3. Task Negotiation (A2A)',
          sublabel: 'working → input-required → completed',
          detail:
            'The Order Agent submits a restock task over A2A, streams SSE progress updates, pauses for human approval above $5,000, and receives a PO artifact.',
          tone: 'amber',
          badge: 'Horizontal',
        },
        {
          id: 'c22-step-governance',
          label: '4. Unified Auth & Tracing',
          sublabel: 'OAuth 2.1 · Correlation IDs',
          detail:
            'Propagates trace IDs across both protocols so operations teams audit every internal MCP query alongside every external A2A delegation.',
          tone: 'sky',
          badge: 'Govern',
        },
      ],
    },
    sections: [
      {
        id: 'c22-s1',
        heading: 'Vertical Tool Access Versus Horizontal Peer Delegation',
        badge: 'System Boundary',
        body: 'Course 13 covered Model Context Protocol (MCP) primitives in depth, and Course 18 detailed Agent2Agent (A2A) Agent Cards and task lifecycles. In production, these two open standards solve adjacent problems inside the same architecture. MCP connects an agent vertically to its own databases, files, and APIs, whereas A2A connects autonomous agents horizontally across team or company boundaries.',
        bullets: [
          'MCP Vertical Boundary: Keeps database schemas, file paths, and internal API tokens scoped inside the owning agent environment.',
          'A2A Horizontal Boundary: Lets independent agents exchange goals, files, and structured data across frameworks without exposing internal prompts or private tools.',
          'Clean Separation: Decoupling tool wiring from peer negotiation lets a vendor upgrade its internal models or ERP database without breaking partner integrations.',
          'Product Manager Decision: Draw a clear boundary diagram showing which capabilities stay internal behind MCP and which are published externally via A2A.',
        ],
      },
      {
        id: 'c22-s2',
        heading: 'Modern Transports: Streamable HTTP and A2A Task Streams',
        badge: 'Wire & Lifecycle',
        body: 'Protocol transport choices directly affect firewall compatibility, scaling, and long-running user experiences. Both protocols build on standard web infrastructure so enterprise proxies, load balancers, and identity providers work out of the box.',
        bullets: [
          'MCP Local and Remote Transports: The MCP specification defines local standard input/output (stdio) for IDE plugins and Streamable HTTP for remote servers, replacing the legacy dual-endpoint HTTP+SSE transport.',
          'Streamable HTTP Mechanics: Clients send JSON-RPC POST requests to a single /mcp endpoint and optionally upgrade to Server-Sent Events (SSE) for streaming responses, backed by OAuth 2.1 Resource Indicators.',
          'A2A Discovery and Wire Format: Remote agents publish metadata at /.well-known/agent-card.json (early implementations used /.well-known/agent.json) and accept JSON-RPC 2.0 over HTTP with SSE or webhook push updates.',
          'A2A Stateful Task Lifecycle: Long-running delegations move through explicit states (submitted, working, input-required, completed, failed, or canceled) so callers track progress without blind polling.',
          'Product Manager Decision: Require Streamable HTTP for new remote MCP deployments and verify that partner A2A endpoints support input-required pauses for high-value approvals.',
        ],
      },
      {
        id: 'c22-s3',
        heading: 'Choosing MCP, A2A, or Both Without Over-Engineering',
        badge: 'Architecture Trade-Offs',
        body: 'Every protocol hop adds serialization latency, authentication setup, and debugging surface area. Teams lose velocity when they add A2A between two tightly coupled functions that belong in one agent, or when they expose raw MCP database tools to external partners.',
        bullets: [
          'Use MCP Alone: Choose MCP when a single agent needs structured access to internal data sources, codebases, or deterministic SaaS APIs.',
          'Use A2A Alone: Choose A2A only when delegating an open-ended goal to a separate autonomous system whose internals you do not own.',
          'Combine Both: Pair MCP and A2A when an internal agent must read private operational state before negotiating with external vendor or cross-department agents.',
          'Hidden Cost Warning: Turning a 50-millisecond SQL lookup into an A2A peer call adds LLM reasoning latency, token cost, and non-deterministic failure modes.',
          'Product Manager Decision: Reject A2A wrappers around deterministic CRUD operations; reserve A2A for genuinely autonomous cross-boundary delegation.',
        ],
        callout: {
          label: 'Boundary Rule of Thumb',
          text: 'Need to read a table, call a billing endpoint, or edit a local file? Use MCP. Need to delegate a multi-step goal to an opaque external agent? Use A2A.',
          tone: 'gold',
        },
      },
      {
        id: 'c22-s4',
        heading: 'Worked Example: Retail Restocking Across MCP and A2A',
        badge: 'End-to-End Trace',
        body: 'A retail company automates warehouse replenishment for SKU-4092 using an internal Inventory Agent, an internal Order Agent, and an external Supplier Agent operated by a partner distributor. Both protocols work in sequence under one correlation ID.',
        bullets: [
          'Step 1 (MCP Streamable HTTP): Inventory Agent sends a JSON-RPC POST to https://erp.internal/mcp calling get_sku_stock(sku=SKU-4092), returning 38 units against a 50-unit reorder floor.',
          'Step 2 (A2A Discovery): Order Agent fetches https://supplier.example/.well-known/agent-card.json, verifying the quote_and_reserve skill, SSE streaming support, and OAuth 2.1 bearer auth.',
          'Step 3 (A2A Task Execution): Order Agent sends a JSON-RPC task requesting 200 units; Supplier Agent transitions from submitted to working and streams a $6,400 quote.',
          'Step 4 (Human Gate & Completion): Because $6,400 exceeds the $5,000 auto-buy cap, the task enters input-required until a buyer approves; Supplier Agent then transitions to completed and returns a signed PDF purchase order artifact.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Keep Tools Vertical in MCP and Delegation Horizontal in A2A',
      rule: 'Connect each agent to its private data and APIs over MCP (stdio or Streamable HTTP), and coordinate cross-boundary peer agents over A2A Agent Cards and stateful tasks.',
      watchOut:
        'Exposing raw internal MCP database servers to external partners breaks security isolation, while wrapping simple queries in A2A adds unnecessary LLM latency and cost.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c22-q1',
          category: 'scenario',
          prompt:
            'An operations team runs internal MCP stock queries and external A2A supplier negotiations in one workflow, but struggles to trace which internal stock lookup triggered a specific vendor purchase order. What governance mechanism closes this gap?',
          options: [
            {
              id: 'a',
              label: 'Propagate a unified correlation trace ID across both internal MCP calls and external A2A tasks.',
              explanation:
                'Correct. Carrying one correlation ID across vertical MCP tool calls and horizontal A2A delegations lets operations audit every stock check alongside its resulting vendor order.',
            },
            {
              id: 'b',
              label: 'Publish internal SQL connection strings inside the public A2A Agent Card for external logging.',
              explanation:
                'Incorrect. Agent Cards advertise public skills and auth schemes, never private database credentials, which would shatter security boundaries.',
            },
            {
              id: 'c',
              label: 'Replace OAuth 2.1 bearer tokens with unsigned local stdio pipes across external supplier networks.',
              explanation:
                'Incorrect. Local stdio only works on the same host and cannot span external vendors, nor does removing auth solve cross-protocol observability.',
            },
            {
              id: 'd',
              label: 'Disable Server-Sent Events streaming so every remote tool call runs as an untracked batch job.',
              explanation:
                'Incorrect. Turning off streaming removes real-time progress visibility and does nothing to link internal MCP lookups with external A2A task records.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 22' }],
        },
        {
          id: 'ai-c22-q2',
          category: 'conceptual',
          prompt:
            'How does MCP Streamable HTTP improve upon the legacy HTTP+SSE transport for remote tool servers?',
          options: [
            {
              id: 'a',
              label: 'It eliminates JSON-RPC payloads entirely and restricts remote tool servers to local stdio pipes.',
              explanation:
                'Incorrect. Streamable HTTP still carries JSON-RPC messages over HTTP; stdio remains a separate transport for local processes.',
            },
            {
              id: 'b',
              label: 'It replaces OAuth 2.1 tokens with public Agent Cards published at /.well-known/agent-card.json.',
              explanation:
                'Incorrect. Well-known Agent Cards belong to A2A discovery, whereas remote MCP Streamable HTTP servers integrate with OAuth 2.1 Resource Indicators.',
            },
            {
              id: 'c',
              label: 'It unifies POST requests and optional SSE streams on a single /mcp endpoint for simpler scaling.',
              explanation:
                'Correct. Streamable HTTP consolidates remote MCP traffic onto one HTTP endpoint with optional SSE streaming, simplifying stateless routing and proxy compatibility.',
            },
            {
              id: 'd',
              label: 'It forces every remote tool lookup to enter a stateful A2A input-required human approval lifecycle.',
              explanation:
                'Incorrect. Stateful task lifecycles with input-required pauses belong to A2A, whereas MCP Streamable HTTP supports direct request-response and streaming tool calls.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 22' }],
        },
        {
          id: 'ai-c22-q3',
          category: 'scenario',
          prompt:
            'In an automated retail restocking system, an internal Inventory Agent checks a private SQL stock table and then requests quotes from three external distributors. Which protocol pairing is correct?',
          contextBox: {
            label: 'Supply Chain Integration Design',
            content:
              'Warehouse inventory lives in an internal Postgres cluster. Each distributor runs its own proprietary pricing models and ERP stack.',
          },
          options: [
            {
              id: 'a',
              label: 'Use A2A to query the internal Postgres stock table and MCP to inspect each distributor ERP schema.',
              explanation:
                'Incorrect. That inverts both boundaries: Postgres access is a vertical MCP tool call, and external distributors will not expose raw ERP schemas over MCP.',
            },
            {
              id: 'b',
              label: 'Use MCP to query the internal Postgres stock table and A2A to negotiate quotes with distributor agents.',
              explanation:
                'Correct. MCP keeps internal database access vertical and private, while A2A delegates quote negotiation horizontally to opaque external distributor agents.',
            },
            {
              id: 'c',
              label: 'Expose the internal Postgres MCP server publicly so external distributor agents can edit stock rows.',
              explanation:
                'Incorrect. Exposing private database MCP servers across company boundaries breaks security isolation and leaks internal schemas.',
            },
            {
              id: 'd',
              label: 'Connect all three external distributors over local MCP stdio pipes to avoid HTTP authentication.',
              explanation:
                'Incorrect. Local stdio only works for co-located processes on the same host and cannot span external network vendors.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 22' }],
        },
        {
          id: 'ai-c22-q4',
          category: 'scenario',
          prompt:
            'A partner distributor upgrades its internal pricing LLM and migrates from Oracle to Postgres behind its A2A Supplier Agent. Why does your internal Order Agent keep working without code edits?',
          options: [
            {
              id: 'a',
              label: 'Because MCP automatically rewrites your internal SQL queries whenever a remote vendor changes databases.',
              explanation:
                'Incorrect. Your Order Agent never touches the distributor database over MCP; isolation comes from the opaque horizontal A2A boundary.',
            },
            {
              id: 'b',
              label: 'Because A2A forces every partner company to run the exact same model weights and database engine.',
              explanation:
                'Incorrect. A2A is explicitly vendor- and framework-agnostic, allowing partners to swap internal models and databases freely.',
            },
            {
              id: 'c',
              label: 'Because OAuth 2.1 Resource Indicators automatically translate Oracle schemas into Postgres tables.',
              explanation:
                'Incorrect. OAuth 2.1 Resource Indicators scope token audiences for security; they do not perform database schema translation.',
            },
            {
              id: 'd',
              label: 'Because A2A decouples horizontal peer contracts from each vendor private internal tools and models.',
              explanation:
                'Correct. Separating internal MCP wiring from the external A2A contract lets a supplier swap its private LLM or ERP database without breaking partner integrations.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 22' }],
        },
        {
          id: 'ai-c22-q5',
          category: 'anti-pattern',
          prompt:
            'An engineering team wraps a 40-millisecond internal tax-rate lookup table in a standalone A2A agent instead of exposing it as an MCP tool. What operational trade-off did they introduce?',
          options: [
            {
              id: 'a',
              label: 'Unnecessary LLM reasoning latency, extra token cost, and non-deterministic failure modes on CRUD work.',
              explanation:
                'Correct. Wrapping a deterministic internal lookup in an autonomous A2A agent adds LLM round-trips, token bills, and probabilistic errors where MCP suffices.',
            },
            {
              id: 'b',
              label: 'Complete loss of HTTP proxy compatibility because A2A cannot run over standard corporate web infrastructure.',
              explanation:
                'Incorrect. A2A runs over standard HTTP and JSON-RPC 2.0; the flaw is over-engineering a deterministic lookup as an autonomous agent.',
            },
            {
              id: 'c',
              label: 'Inability to return structured JSON numbers because A2A supports only unstructured plain text.',
              explanation:
                'Incorrect. A2A supports text, files, and structured data artifacts; the issue is unnecessary latency and complexity.',
            },
            {
              id: 'd',
              label: 'Automatic exposure of internal SQL passwords inside the public /.well-known/agent-card.json card.',
              explanation:
                'Incorrect. Agent Cards advertise skills and auth schemes, not raw database passwords; the actual cost is latency and complexity.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 22' }],
        },
      ],
    },
  },

  // ─── COURSE 23: Multi-Agent Team Patterns & Optimization ───
  {
    ...AI_COURSE_MAP[23],
    productBuilderWhy:
      'Adding six specialized agents on day one rarely improves accuracy; it multiplies token bills, compounds handoff errors, and slows responses. Knowing when to graduate from a single agent to proven multi-agent topologies, model right-sizing, and code-level resilience protects both unit economics and reliability.',
    diagram: {
      kind: 'hub-spoke',
      title: 'Multi-Agent Coordination Patterns & Resilience Controls',
      caption:
        'A lightweight routing or supervisor layer selects among four proven multi-agent patterns while enforcing deterministic timeouts, retries, and budget caps.',
      centerLabel: 'Orchestrator & Policy Layer',
      centerDetail:
        'Routes incoming tasks, tracks per-run token budgets, and enforces code-level timeouts, retries, and circuit breakers across all participating sub-agents.',
      nodes: [
        {
          id: 'c23-router',
          label: 'Router / Supervisor',
          sublabel: 'Intent classification → Specialist',
          detail:
            'Inspects an inbound request and dispatches it to the single best domain specialist (billing, technical support, compliance) without running unused agents.',
          tone: 'violet',
          badge: 'Pattern 1',
        },
        {
          id: 'c23-pipeline',
          label: 'Sequential Pipeline',
          sublabel: 'Stage 1 → Stage 2 → Stage 3',
          detail:
            'Chains deterministic handoffs such as extract, validate, and draft where each stage passes a strict structured schema to the next.',
          tone: 'sky',
          badge: 'Pattern 2',
        },
        {
          id: 'c23-parallel',
          label: 'Parallel Fan-Out',
          sublabel: 'Concurrent workers + Aggregator',
          detail:
            'Splits independent sub-tasks (competitor pricing, security checks, doc search) across simultaneous workers to cut end-to-end wall-clock latency.',
          tone: 'emerald',
          badge: 'Pattern 3',
        },
        {
          id: 'c23-critic',
          label: 'Generator-Critic Loop',
          sublabel: 'Draft → Eval rubric → Bounded retry',
          detail:
            'Pairs a builder agent with an independent reviewer agent checking accuracy or policy compliance, capped at two or three revision cycles.',
          tone: 'amber',
          badge: 'Pattern 4',
        },
        {
          id: 'c23-resilience',
          label: 'Code-Level Resilience',
          sublabel: 'Timeouts · Backoff · Circuit breaker',
          detail:
            'Handles slow APIs and transient 503 errors deterministically in harness code using explicit timeouts, exponential backoff, and fallback routes.',
          tone: 'rose',
          badge: 'Guardrail',
        },
      ],
    },
    sections: [
      {
        id: 'c23-s1',
        heading: 'Start With One Agent, Then Pick a Multi-Agent Pattern',
        badge: 'Topology Selection',
        body: 'The most reliable v1 architecture is almost always a single well-harnessed agent running its own ReAct loop (covered in Course 21). Graduate to multiple agents only when one context window overflows, conflicting toolsets hurt accuracy, or independent quality review is required. Unlike single-agent ReAct, multi-agent systems coordinate distinct specialists through explicit patterns.',
        bullets: [
          'Router or Supervisor: Classifies inbound work and delegates to one focused specialist, keeping prompts short and preventing irrelevant tools from polluting context.',
          'Sequential Pipeline: Passes validated JSON outputs step by step (for example, extract fields, verify policy, then draft reply) when order is fixed.',
          'Parallel Fan-Out: Dispatches independent lookups simultaneously and merges results in an aggregator to cut wall-clock latency.',
          'Generator-Critic (Reflection): Separates creation from quality review using an explicit rubric and a strict maximum revision count.',
          'Product Manager Decision: Require evidence of single-agent context saturation or quality failure before approving multi-agent orchestration overhead.',
        ],
      },
      {
        id: 'c23-s2',
        heading: 'Model Right-Sizing and Budget Discipline',
        badge: 'Unit Economics',
        body: 'Running every sub-agent on your most expensive frontier reasoning model burns budget without improving narrow tasks. Multi-agent teams unlock strong unit economics when teams match model size to cognitive complexity and restrict each specialist to only the context it needs.',
        bullets: [
          'Model Right-Sizing: Assign frontier reasoning models to complex planning and rubric critique, while running small fast models on intent routing and structured extraction.',
          'Context Scoping: Give each specialist only the fields and documents required for its step; extra history inflates token spend and distracts attention.',
          'Offline Tuning Last: Fine-tune model weights only after prompt clarity, context scoping, and model right-sizing plateau, because tuning adds ongoing maintenance cost.',
          'Runaway Loop Caps: Enforce a per-ticket token ceiling and maximum handoff depth in the orchestrator so a confused Critic cannot loop indefinitely.',
          'Product Manager Decision: Track cost per resolved task by role so expensive models are reserved strictly for high-impact reasoning steps.',
        ],
      },
      {
        id: 'c23-s3',
        heading: 'Operational Resilience: Timeouts, Retries, and Circuit Breakers',
        badge: 'Production Reliability',
        body: 'When a multi-agent workflow calls external billing, CRM, or inventory APIs, network timeouts and rate limits are inevitable. A common mistake is trying to fix transport failures by adding retry instructions to a system prompt. LLMs cannot reliably count elapsed seconds or enforce deterministic backoff schedules.',
        bullets: [
          'Harness-Level Timeouts: Configure explicit HTTP read and connect timeouts (such as 5 seconds) in the tool wrapper code so slow endpoints never hang an entire team.',
          'Exponential Backoff and Jitter: Retry transient 429 or 503 errors deterministically in code with capped attempts and idempotency keys to avoid duplicate charges.',
          'Circuit Breakers: Trip a circuit breaker after repeated downstream failures, returning a structured error so the Supervisor escalates to a human or fallback queue.',
          'Prompt Responsibility: Use system instructions to tell the agent how to communicate a graceful fallback to the user once the harness reports a tool outage.',
          'Product Manager Decision: Define the maximum wait time and fallback user experience when a critical partner API goes down.',
        ],
        callout: {
          label: 'Code Handles Transport, Prompts Handle Policy',
          text: 'Never rely on prompt prose to enforce 10-second timeouts or retry counts. Put timeouts, backoff, idempotency, and circuit breakers in tool wrapper code, and let the agent react to clean error states.',
          tone: 'lime',
        },
      },
      {
        id: 'c23-s4',
        heading: 'Worked Example: Right-Sizing a Support Triage Team',
        badge: 'Monthly Cost Math',
        body: 'Assume a support team processes 10,000 tickets per month using three roles: Router (500 output tokens), Data Fetcher (1,000 output tokens), and Resolution Planner/Critic (1,500 output tokens), totaling 3,000 output tokens per ticket. Compare a uniform frontier setup ($15.00 per 1M output tokens) against a right-sized team using a small model ($0.60 per 1M output tokens) for Router and Data Fetcher.',
        bullets: [
          'Uniform Frontier Team: 10,000 tickets times 3,000 output tokens equals 30M output tokens per month, costing $450.00 per month at $15.00 per 1M.',
          'Right-Sized Narrow Roles: Router (500) plus Data Fetcher (1,000) equals 15M output tokens per month on the small model, costing $9.00 per month at $0.60 per 1M.',
          'Right-Sized Reasoning Role: Resolution Planner/Critic uses 15M output tokens per month on the frontier model, costing $225.00 per month at $15.00 per 1M.',
          'Net Economic Impact: Total output spend drops from $450.00 to $234.00 per month, saving $216.00 (48%) while preserving frontier quality on final resolution decisions.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Start With One Agent, Right-Size Roles, and Code Your Retries',
      rule: 'Ship v1 with a single well-tooled agent, adopt multi-agent topologies only when clear bottlenecks appear, right-size models per role, and enforce timeouts in harness code.',
      watchOut:
        'Launching a seven-agent roster on day one or relying on prompt wording to handle API timeouts inflates token spend and causes silent pipeline hangs.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c23-q1',
          category: 'conceptual',
          prompt:
            'Which multi-agent pattern is best suited when three independent compliance, pricing, and inventory checks must finish quickly before an aggregator writes one decision?',
          options: [
            {
              id: 'a',
              label: 'A single sequential pipeline where each check waits for the previous stage to finish completely.',
              explanation:
                'Incorrect. Running independent checks sequentially sums their latencies instead of taking advantage of concurrency.',
            },
            {
              id: 'b',
              label: 'A single-agent ReAct loop without tool access that answers strictly from pre-trained model weights.',
              explanation:
                'Incorrect. Answering without tools cannot fetch live compliance, pricing, or inventory records.',
            },
            {
              id: 'c',
              label: 'A Parallel Fan-Out topology that runs independent workers concurrently and merges their outputs.',
              explanation:
                'Correct. Parallel Fan-Out dispatches independent checks simultaneously and combines results in an aggregator, cutting wall-clock latency.',
            },
            {
              id: 'd',
              label: 'A Generator-Critic loop that rewrites the pricing check ten times before starting inventory lookups.',
              explanation:
                'Incorrect. Generator-Critic focuses on iterative quality review of a draft rather than running independent lookups concurrently.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 23' }],
        },
        {
          id: 'ai-c23-q2',
          category: 'scenario',
          prompt:
            'Your three-role support team achieves 92% accuracy but runs 2x over budget because Router, Data Fetcher, and Resolution Critic all call your largest frontier model. Which lever fixes this fastest?',
          contextBox: {
            label: 'Monthly Token Audit',
            content:
              'Half of all output tokens come from routine intent classification (Router) and structured API extraction (Data Fetcher), while complex edge-case judgment lives in Resolution Critic.',
          },
          options: [
            {
              id: 'a',
              label: 'Remove the Resolution Critic role so unverified drafts ship straight to customers without review.',
              explanation:
                'Incorrect. Dropping the quality gate harms accuracy instead of fixing the mismatch between model size and task complexity.',
            },
            {
              id: 'b',
              label: 'Fine-tune three separate frontier models from scratch on raw support logs before changing any routing rules.',
              explanation:
                'Incorrect. Fine-tuning is expensive and slow; right-sizing models solves the unit-economics mismatch immediately.',
            },
            {
              id: 'c',
              label: 'Paste the full company help center into the Router prompt so it skips calling the Data Fetcher.',
              explanation:
                'Incorrect. Bloating the Router context window increases input token bills and degrades routing precision.',
            },
            {
              id: 'd',
              label: 'Right-size models by moving Router and Data Fetcher to a small model while keeping Critic on frontier.',
              explanation:
                'Correct. Matching model tier to cognitive complexity cuts nearly half of output spend while preserving frontier quality where judgment matters.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 23' }],
        },
        {
          id: 'ai-c23-q3',
          category: 'anti-pattern',
          prompt:
            'For a v1 onboarding assistant, a team spends two months building six specialized agents and custom fine-tuned weights before testing a single user flow. What scaling mistake did they make?',
          options: [
            {
              id: 'a',
              label: 'They skipped starting with one well-harnessed agent and added multi-agent complexity before proving need.',
              explanation:
                'Correct. Best practice is shipping a single well-tooled agent first and introducing multi-agent topologies only when real context or quality bottlenecks emerge.',
            },
            {
              id: 'b',
              label: 'They failed to redefine the single-agent ReAct loop as a six-agent pipeline before writing code.',
              explanation:
                'Incorrect. ReAct is a single-agent reasoning loop and should not be redefined as a multi-agent pipeline.',
            },
            {
              id: 'c',
              label: 'They restricted each specialist to scoped context instead of sharing full logs across all six agents.',
              explanation:
                'Incorrect. Scoping context per role is a sound optimization once a multi-agent team is actually justified.',
            },
            {
              id: 'd',
              label: 'They placed per-run token ceilings inside the orchestrator instead of letting critique loops run unbounded.',
              explanation:
                'Incorrect. Per-run token ceilings are essential cost safeguards rather than a scaling mistake.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 23' }],
        },
        {
          id: 'ai-c23-q4',
          category: 'conceptual',
          prompt:
            'Why is a Generator-Critic (Reflection) loop always paired with a strict maximum revision cap in production?',
          options: [
            {
              id: 'a',
              label: 'Because Critics cannot read structured JSON rubrics beyond the first two turns of a conversation.',
              explanation:
                'Incorrect. Critics can read rubrics across turns; the risk is cost, latency, and oscillation rather than JSON parsing limits.',
            },
            {
              id: 'b',
              label: 'Because unbounded critique loops can oscillate endlessly, multiplying latency and token bills without gain.',
              explanation:
                'Correct. Without a hard cap (such as two or three cycles), a strict Critic can bounce minor stylistic edits back and forth indefinitely.',
            },
            {
              id: 'c',
              label: 'Because small routing models forbid invoking more than one external tool per customer support session.',
              explanation:
                'Incorrect. Model providers do not enforce a one-tool limit; loop caps are an explicit orchestrator guardrail.',
            },
            {
              id: 'd',
              label: 'Because revision caps automatically replace the need for HTTP timeouts on external API calls.',
              explanation:
                'Incorrect. Revision caps bound LLM iterations, whereas HTTP timeouts protect against hung network calls.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 23' }],
        },
        {
          id: 'ai-c23-q5',
          category: 'scenario',
          prompt:
            'Your Data Fetcher agent hangs the entire multi-agent workflow whenever a partner billing API takes over 10 seconds or returns 503 errors. What is the operationally sound fix?',
          options: [
            {
              id: 'a',
              label: 'Add a sentence to the Data Fetcher system prompt asking the LLM to wait 10 seconds and retry twice.',
              explanation:
                'Incorrect. LLMs cannot reliably time network sockets or enforce deterministic backoff; prompt wording fails on hung HTTP requests.',
            },
            {
              id: 'b',
              label: 'Upgrade the Data Fetcher to a larger frontier reasoning model without modifying the API wrapper code.',
              explanation:
                'Incorrect. A larger model costs more and still hangs when the underlying HTTP client lacks timeouts and retry logic.',
            },
            {
              id: 'c',
              label: 'Add two extra Presenter agents downstream to reformat unhandled stack traces into polite apologies.',
              explanation:
                'Incorrect. Reformatting crashes downstream neither stops the 10-second hang nor recovers from transient 503 failures.',
            },
            {
              id: 'd',
              label: 'Enforce HTTP timeouts, exponential backoff retries, idempotency, and a circuit breaker in wrapper code.',
              explanation:
                'Correct. Deterministic transport failures belong in tool wrapper code using timeouts, capped backoff, idempotency keys, and circuit breakers that return clean error states.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 23' }],
        },
      ],
    },
  },

  // ─── COURSE 24: Hierarchical AI Agents & Separation of Concerns ───
  {
    ...AI_COURSE_MAP[24],
    productBuilderWhy:
      'Monolithic agents perform well on short tasks yet reliably degrade on long-horizon work due to Context Dilution, Tool Saturation, and Lost-in-the-Middle attention decay. Applying Separation of Concerns (SoC) through a three-tier hierarchy unlocks parallelism and lower model costs, provided teams lock down structured handoff contracts.',
    diagram: {
      kind: 'layered-stack',
      connectors: false,
      title: 'Three-Tier Hierarchical Agent Org Chart & Handoff Boundary',
      caption:
        'Separating strategic planning, workflow coordination, and narrow execution across three tiers isolates context and tools while relying on strict handoff schemas between layers.',
      formula: 'Tier 1 Executive (Global Plan) → Tier 2 Coordinator (Workflow) → Tier 3 Specialists (Scoped Execution)',
      nodes: [
        {
          id: 'c24-tier1',
          label: 'Tier 1: Executive Planner',
          sublabel: 'Global state · Goal decomposition · Frontier model',
          detail:
            'Holds the top-level mission, breaks complex objectives into sequenced milestones, and approves strategic pivots when downstream checks fail.',
          tone: 'violet',
          badge: 'Tier 1',
        },
        {
          id: 'c24-tier2',
          label: 'Tier 2: Domain Coordinators',
          sublabel: 'Workflow routing · Contextual Packets · QA gates',
          detail:
            'Manages domain-specific sub-workflows, prunes global state into focused Contextual Packets, and validates specialist outputs before rolling status up.',
          tone: 'sky',
          badge: 'Tier 2',
        },
        {
          id: 'c24-tier3',
          label: 'Tier 3: Specialist Workers (Doers)',
          sublabel: 'Narrow toolsets · Parallel runs · Lightweight models',
          detail:
            'Executes scoped directives concurrently using only the exact tools required for its slice, keeping latency and token cost low.',
          tone: 'emerald',
          badge: 'Tier 3',
        },
        {
          id: 'c24-contract',
          label: 'Tier Boundary: Validated Handoff Contract',
          sublabel: 'Schema checks · Acceptance criteria · Escalation rules',
          detail:
            'Enforces structured JSON handoff packets at every layer boundary to prevent nuance loss from the Telephone Game Effect.',
          tone: 'amber',
          badge: 'Contract',
        },
      ],
    },
    sections: [
      {
        id: 'c24-s1',
        heading: 'Why Monolithic Agents Break on Long-Horizon Work',
        badge: 'Monolithic Limits',
        body: 'Assigning one flat agent to plan, research, query dozens of APIs, and synthesize a multi-part deliverable produces three predictable failure modes as step counts climb. Recognizing these signals tells a Product Manager when a single agent has outgrown its architecture.',
        bullets: [
          'Context Dilution: As intermediate scrape logs and tool outputs accumulate, the original user goal gets buried in conversational noise.',
          'Tool Saturation: Attaching 40 or more tools to one prompt causes decision paralysis, wrong API selection, and malformed parameter schemas.',
          'Lost in the Middle: Large Language Models (LLMs) systematically under-weigh instructions buried in the middle of long context windows, silently skipping constraints.',
          'Product Manager Decision: Monitor tool-selection error rates and late-turn goal drift; split into tiers only after compaction and tool pruning stop helping.',
        ],
      },
      {
        id: 'c24-s2',
        heading: 'Three-Tier Hierarchy and Five Separation of Concerns Benefits',
        badge: 'Scaling Architecture',
        body: 'Mirroring an organizational chart applies Separation of Concerns (SoC) across three layers: Tier 1 Executive Planners own global strategy, Tier 2 Domain Coordinators manage multi-step workflows, and Tier 3 Specialist Workers execute narrow tasks. This separation delivers five distinct operational advantages.',
        bullets: [
          'Contextual Packets: Higher tiers retain global state yet pass only a pruned, high-signal packet downstream, eliminating Context Dilution.',
          'Tool Specialization: Each Tier 3 specialist sees only the two to five tools needed for its slice, eliminating Tool Saturation.',
          'Model Flexibility: Teams assign frontier reasoning models to Tier 1 planning and faster, lower-cost models to narrow Tier 3 execution.',
          'Parallel Execution: Independent Tier 3 specialists run sub-tasks simultaneously, cutting end-to-end latency on multi-part missions.',
          'Recursive Quality Gates: Higher tiers inspect specialist outputs against acceptance criteria and trigger targeted retries or pivots before shipping.',
        ],
      },
      {
        id: 'c24-s3',
        heading: 'Three Engineering Trade-Offs to Actively Manage',
        badge: 'Distributed Costs',
        body: 'Hierarchy replaces single-agent cognitive overload with distributed systems complexity. Product and engineering teams must budget for and guard against three structural risks before deploying three-tier org charts.',
        bullets: [
          'Task Decomposition Dependency: Everything depends on the Tier 1 plan; a flawed or mis-sequenced breakdown cascades downstream into wasted parallel execution.',
          'Orchestration Overhead: Teams must build and maintain state persistence, schema validation, tracing, and retry infrastructure across layers.',
          'Telephone Game Effect: Subtle compliance rules or edge-case constraints erode when layers rephrase directives in free-form prose.',
          'Product Manager Decision: Require human or automated plan validation at Tier 1 for irreversible workflows, and mandate typed handoff schemas between every tier.',
        ],
        callout: {
          label: 'Stopping the Telephone Game',
          text: 'Never pass vague free-form paragraphs across agent tiers. Validate structured handoff packets (objective, immutable constraints, allowed tools, output schema) at every tier boundary.',
          tone: 'violet',
        },
      },
      {
        id: 'c24-s4',
        heading: 'Worked Example: Structured Handoff Packet for a Quarterly Audit',
        badge: 'Handoff Contract',
        body: 'A Tier 2 Compliance Coordinator delegates vendor invoice verification to a Tier 3 Specialist Worker. Instead of sending a chatty paragraph, the orchestrator validates six required fields before invoking the worker.',
        bullets: [
          'task_id and objective: audit-q3-inv-09 with objective set to verify Q3 EU vendor invoices against approved PO amounts and VAT rates.',
          'immutable_constraints: Flag any variance above $25.00; preserve original currency codes; never auto-approve missing VAT IDs.',
          'context_packet: Contains only the 14 Q3 EU vendor records and matching PO totals, omitting unrelated North America ledgers.',
          'allowed_tools: Scoped strictly to read_invoice_pdf and lookup_eu_vat_rate (zero write or payment tools exposed).',
          'output_schema and escalation_rule: Must return JSON array of invoice_id, variance_usd, and pass_bool; escalate to Tier 2 immediately if OCR confidence falls below 0.90.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Prune Context Packets and Enforce Typed Handoff Schemas',
      rule: 'Adopt a three-tier hierarchy when one agent hits Tool Saturation or middle-context drift, pairing scoped specialist tools with validated JSON handoff contracts.',
      watchOut:
        'Adding hierarchy without validating the Tier 1 decomposition plan merely accelerates flawed directives across parallel workers while multiplying orchestration overhead.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c24-q1',
          category: 'conceptual',
          prompt:
            'Which monolithic agent failure mode occurs when an LLM silently skips a compliance rule buried halfway through a long prompt?',
          options: [
            {
              id: 'a',
              label: 'Tool Saturation, where exposing dozens of APIs causes invalid JSON arguments on the first turn.',
              explanation:
                'Incorrect. Tool Saturation describes decision paralysis from an oversized tool catalog rather than positional attention decay.',
            },
            {
              id: 'b',
              label: 'Lost in the Middle, where LLMs systematically under-weigh details buried in mid-context windows.',
              explanation:
                'Correct. Lost in the Middle captures how attention drops in the middle of long context windows, causing models to skip embedded instructions.',
            },
            {
              id: 'c',
              label: 'The Telephone Game Effect, where multi-tier prose rewrites distort constraints across sub-agents.',
              explanation:
                'Incorrect. The Telephone Game Effect is a multi-tier handoff risk rather than a single monolithic prompt attention failure.',
            },
            {
              id: 'd',
              label: 'Orchestration Overhead, where engineers maintain complex state stores and retry infrastructure.',
              explanation:
                'Incorrect. Orchestration Overhead is the distributed-systems engineering cost introduced by multi-agent hierarchies.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 24' }],
        },
        {
          id: 'ai-c24-q2',
          category: 'scenario',
          prompt:
            'A single research agent holds 65 tools and routinely picks the wrong API or forgets the user objective after 15 steps. Which two Separation of Concerns mechanisms fix these directly?',
          contextBox: {
            label: 'Monolithic Failure Audit',
            content:
              'Early turns reason accurately, but parameter errors and goal drift spike once raw scrape logs fill 80% of the context window.',
          },
          options: [
            {
              id: 'a',
              label: 'Contextual Packets to prune downstream state and Tool Specialization to scope each worker toolset.',
              explanation:
                'Correct. Contextual Packets eliminate Context Dilution by sending only relevant slices, while Tool Specialization eliminates Tool Saturation by narrowing each specialist.',
            },
            {
              id: 'b',
              label: 'Expanding the single prompt window and attaching twenty extra fallback APIs to the same flat agent.',
              explanation:
                'Incorrect. Adding more tools and longer unpruned context worsens both Tool Saturation and Lost-in-the-Middle decay.',
            },
            {
              id: 'c',
              label: 'Moving the Tier 1 Planner onto a tiny model while keeping all 65 tools attached to one worker bot.',
              explanation:
                'Incorrect. Model Flexibility puts strong reasoning at Tier 1 and lightweight models on narrow Tier 3 workers, not the reverse.',
            },
            {
              id: 'd',
              label: 'Removing recursive quality gates so Tier 3 specialist outputs ship directly without coordinator review.',
              explanation:
                'Incorrect. Recursive quality gates catch specialist errors; removing them hurts accuracy without fixing tool saturation.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 24' }],
        },
        {
          id: 'ai-c24-q3',
          category: 'conceptual',
          prompt:
            'How do responsibilities divide across Tier 1, Tier 2, and Tier 3 in a hierarchical agent org chart?',
          options: [
            {
              id: 'a',
              label: 'Tier 1 runs narrow scripts, Tier 2 stores raw weights, and Tier 3 sets global mission strategy.',
              explanation:
                'Incorrect. That inverts the hierarchy; Tier 1 owns global strategy and decomposition, while Tier 3 executes narrow tasks.',
            },
            {
              id: 'b',
              label: 'All three tiers share identical full context and full tool catalogs to avoid schema handoffs.',
              explanation:
                'Incorrect. Sharing full context and all tools recreates monolithic Context Dilution and Tool Saturation across every layer.',
            },
            {
              id: 'c',
              label: 'Tier 1 owns global plans, Tier 2 coordinates workflows and packets, and Tier 3 executes scoped tasks.',
              explanation:
                'Correct. Executive Planners decompose global goals, Coordinators manage workflows and handoff packets, and Specialists execute narrow tasks.',
            },
            {
              id: 'd',
              label: 'Tier 3 specialists audit executive plans and rewrite company objectives after every single tool retry.',
              explanation:
                'Incorrect. Higher tiers act as recursive quality gates reviewing specialist outputs rather than specialists rewriting strategy.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 24' }],
        },
        {
          id: 'ai-c24-q4',
          category: 'anti-pattern',
          prompt:
            'After splitting an audit workflow into three tiers, outputs miss subtle VAT compliance rules because each tier rewrites instructions in free-form prose. Which hierarchical trade-off occurred?',
          options: [
            {
              id: 'a',
              label: 'Model Flexibility, because lightweight specialist models cannot parse structured JSON fields.',
              explanation:
                'Incorrect. Lightweight models excel at narrow structured tasks when given clear packets; the issue is multi-hop prose distortion.',
            },
            {
              id: 'b',
              label: 'Parallel Execution, because running two specialist workers concurrently erases compliance rules.',
              explanation:
                'Incorrect. Parallelism speeds up independent sub-tasks and does not inherently corrupt compliance constraints.',
            },
            {
              id: 'c',
              label: 'Tool Specialization, because granting fewer tools blocks workers from reading user constraints.',
              explanation:
                'Incorrect. Scoping tools improves execution accuracy rather than eroding instructions across tiers.',
            },
            {
              id: 'd',
              label: 'The Telephone Game Effect, where constraints degrade across unvalidated multi-tier prose handoffs.',
              explanation:
                'Correct. Rephrasing directives in free-form prose across layers causes nuance erosion, which typed JSON handoff schemas prevent.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 24' }],
        },
        {
          id: 'ai-c24-q5',
          category: 'scenario',
          prompt:
            'Your Tier 1 Planner schedules a database migration before the schema backup step, causing four parallel Tier 3 Workers to execute flawed directives accurately. Which hierarchical risk hit the system?',
          options: [
            {
              id: 'a',
              label: 'Task Decomposition Dependency, where a mis-sequenced Tier 1 plan cascades down to every worker.',
              explanation:
                'Correct. Hierarchical systems rely on sound Tier 1 decomposition; a flawed initial sequence cascades down to every downstream specialist.',
            },
            {
              id: 'b',
              label: 'Lost in the Middle inside a single monolithic prompt with zero sub-agent delegation layers.',
              explanation:
                'Incorrect. The system is already hierarchical with four parallel workers; the failure originated in top-tier sequencing.',
            },
            {
              id: 'c',
              label: 'Tool Saturation, because each Tier 3 Worker was handed every repository and database script.',
              explanation:
                'Incorrect. The workers followed their scoped directives accurately; the mistake was the order planned at Tier 1.',
            },
            {
              id: 'd',
              label: 'Context Dilution caused by removing Tier 2 Domain Coordinators from the three-tier org chart.',
              explanation:
                'Incorrect. The root failure is a flawed executive decomposition sequence rather than accumulated conversational noise.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Course 24' }],
        },
      ],
    },
  },
];
