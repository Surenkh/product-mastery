import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_4_COURSES: AiCourseContent[] = [
  // ─── COURSE 19 · Panel 15: AI Model vs. Agentic Harness ───
  {
    ...AI_COURSE_MAP[19],
    productBuilderWhy:
      'Frontier foundation models now score within a few percentage points of one another on standard benchmarks, yet products powered by the exact same model deliver radically different reliability. Understanding the separation between the raw AI model and its surrounding agentic harness lets product builders diagnose where failures actually live—and invest engineering budget in tools, memory compaction, and verification loops rather than endlessly swapping models.',
    diagram: {
      kind: 'nested-hierarchy',
      title: 'AI Agent ⊃ Agentic Harness ⊃ AI Model',
      caption:
        'An autonomous AI Agent is never just a neural network; it is a foundation model wrapped in a three-pillar harness that supplies tools, managed memory, and continuous verification.',
      formula: 'AI Agent = AI Model ("Brain in a Jar") + Agentic Harness (Tools + Memory + Verification Loop)',
      nodes: [
        {
          id: 'c19-agent',
          label: 'AI Agent (Outer System)',
          sublabel: 'Autonomous end-to-end product',
          detail:
            'The complete user-facing system capable of working autonomously for hours on complex software engineering, research, or operational tasks—combining reasoning with real-world execution.',
          tone: 'violet',
          badge: 'Outer Layer',
        },
        {
          id: 'c19-harness',
          label: 'Agentic Harness (Middleware)',
          sublabel: 'True performance differentiator',
          detail:
            'The orchestration framework wrapping the model. It governs how the agent plans steps, invokes tools, manages limited context memory, and validates outputs before finishing.',
          tone: 'amber',
          badge: 'Control Layer',
        },
        {
          id: 'c19-model',
          label: 'AI Model ("Brain in a Jar")',
          sublabel: 'Foundation neural network',
          detail:
            'The raw foundation model (e.g., Claude or GPT). Highly intelligent at reasoning and language prediction, yet completely isolated—unable on its own to open files, run scripts, browse the web, or call external systems.',
          tone: 'sky',
          badge: 'Core Engine',
        },
        {
          id: 'c19-pillar-tools',
          label: 'Pillar 1: Tools (Enabling Action)',
          sublabel: 'Sandboxes, CLI & MCP',
          detail:
            'Equips the model to act through built-in capabilities (file read/write, sandboxed code execution, web browsing, Computer Use), native OS Command Line (CLI) binaries, and Model Context Protocol (MCP) connections to enterprise APIs.',
          tone: 'amber',
          badge: 'Pillar 1',
        },
        {
          id: 'c19-pillar-memory',
          label: 'Pillar 2: Memory & Context',
          sublabel: 'AGENTS.md, compaction & retrieval',
          detail:
            'Overcomes volatile session working memory via persistent instruction files (AGENTS.md), periodic context compaction that summarizes prior turns and prunes noisy tool output, and targeted text/semantic code retrieval.',
          tone: 'rose',
          badge: 'Pillar 2',
        },
        {
          id: 'c19-pillar-loop',
          label: 'Pillar 3: Loop & Verification',
          sublabel: 'Plan → Act → Observe + Checks',
          detail:
            'Drives autonomous Plan → Action → Observe cycles anchored by continuous verification: running automated tests mid-flight, capturing UI screenshots to inspect visual output, and invoking secondary reviewer models.',
          tone: 'emerald',
          badge: 'Pillar 3',
        },
      ],
    },
    sections: [
      {
        id: 'c19-sec-1',
        heading: 'Beyond the "Brain in a Jar"',
        badge: 'Core Architecture',
        body: 'Two AI products running the exact same underlying model (such as Claude or GPT) can feel worlds apart—one behaves like a simple Q&A chatbot while the other completes multi-hour engineering assignments autonomously. Because an AI model alone cannot natively open files, execute scripts, browse the web, or touch external APIs, it functions as an isolated "brain in a jar."',
        bullets: [
          'Foundation model benchmark gaps have narrowed to within a few percentage points across top providers.',
          'An AI Agent equals an AI Model wrapped inside an Agentic Harness that turns reasoning into action.',
          'When one product dramatically outperforms another on identical weights, the harness—not the model—creates the advantage.',
        ],
      },
      {
        id: 'c19-sec-2',
        heading: 'Pillar 1 & Pillar 2: Action Tools and Managed Memory',
        badge: 'Capabilities',
        body: 'A strong harness first bridges the model to its environment and then protects the model’s finite working memory so long sessions stay coherent instead of overflowing or resetting.',
        bullets: [
          'Built-in Tools: File system read/write, secure sandboxed code execution, web browsing, and "Computer Use" (direct screen, mouse, and keyboard control).',
          'CLI & MCP Access: Native operating system command-line binaries alongside standardized Model Context Protocol (MCP) bridges to enterprise databases and cloud APIs.',
          'Persistent Instructions: Automatically injects project conventions and architectural rules from files such as AGENTS.md at the start of every session.',
          'Context Compaction & Targeted Retrieval: Summarizes older turns, prunes redundant tool logs, and fetches only exact lines via text search, semantic retrieval, and code indexing.',
        ],
      },
      {
        id: 'c19-sec-3',
        heading: 'Pillar 3: The Agentic Loop & Continuous Verification',
        badge: 'Reliability',
        body: 'Execution without feedback causes autonomous agents to drift off course. Mature harnesses wrap every action in a self-correcting Plan → Action → Observe cycle supported by automated verification gates.',
        bullets: [
          'Plan: The model inspects current state and selects the next concrete step.',
          'Action: The harness executes the chosen tool, command, or API call safely.',
          'Observe: The model evaluates the returned output and decides whether to iterate or conclude.',
          'Continuous Verification: Runs test suites during execution, captures UI screenshots to verify visual state, and spins up secondary reviewer models before finalizing work.',
        ],
        callout: {
          label: 'The Two Critical Evaluation Questions',
          text: 'Before judging whether "AI is good" at software engineering or support, ask two separate questions: (1) Which AI model provides the raw reasoning? (2) Which agentic harness supplies its tools, memory architecture, and verification guardrails?',
          tone: 'violet',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Build the Harness Before Blaming the Model',
      rule: 'Audit tool ergonomics, AGENTS.md conventions, context compaction, and automated test or visual verification before upgrading to a more expensive frontier model.',
      watchOut:
        'A top-tier reasoning model trapped inside a weak harness—without sandboxes, pruning, or verification loops—will still fail on long-horizon tasks.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c19-q1',
          category: 'conceptual',
          prompt:
            'Why does the "brain in a jar" analogy accurately describe a standalone foundation AI model?',
          options: [
            {
              id: 'a',
              label: 'It reasons well yet cannot natively read files, run code, or access external systems.',
              explanation:
                'Correct. Without an agentic harness supplying tools, sandboxes, and protocols, a neural network is isolated and unable to take real-world actions.',
            },
            {
              id: 'b',
              label: 'It stores infinite persistent session history across restarts without external files.',
              explanation:
                'Incorrect. Native context windows are limited and wipe clean when a session ends; persistence requires harness-managed memory.',
            },
            {
              id: 'c',
              label: 'It guarantees zero benchmark overlap with rival frontier models across standard tests.',
              explanation:
                'Incorrect. Frontier models have actually converged to within a few percentage points on standard benchmarks.',
            },
            {
              id: 'd',
              label: 'It automatically runs test suites and inspects UI screenshots after every text output.',
              explanation:
                'Incorrect. Running tests and inspecting visual screenshots are verification capabilities provided by the surrounding agentic harness.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 15 · Course 19' }],
        },
        {
          id: 'ai-c19-q2',
          category: 'scenario',
          prompt:
            'Two coding assistants use the exact same frontier model, yet Product B solves multi-hour refactors while Product A loses track after ten turns. What most likely explains the gap?',
          contextBox: {
            label: 'Product Benchmark Audit',
            content:
              'Both apps call the identical model endpoint and temperature settings. Product A dumps full files into chat history; Product B injects AGENTS.md, compacts old tool logs, and runs tests mid-loop.',
          },
          options: [
            {
              id: 'a',
              label: 'Product B ships a stronger harness with memory compaction and verification loops.',
              explanation:
                'Correct. When the underlying model is identical, superior long-horizon performance comes from harness design—persistent instructions, compaction, retrieval, and verification.',
            },
            {
              id: 'b',
              label: 'Product A uses a model whose benchmark scores lag frontier models by forty points.',
              explanation:
                'Incorrect. Both products run the exact same model endpoint, ruling out raw model weights as the cause.',
            },
            {
              id: 'c',
              label: 'Product B bypasses Plan-Act-Observe loops so the model answers in a single turn.',
              explanation:
                'Incorrect. Multi-hour autonomous work relies on iterating through Plan → Action → Observe cycles, not single-turn answers.',
            },
            {
              id: 'd',
              label: 'Product A restricts the model from seeing raw files by using targeted code indexing.',
              explanation:
                'Incorrect. Targeted retrieval and code indexing improve focus; Product A is dumping full files and filling its context window.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 15 · Course 19' }],
        },
        {
          id: 'ai-c19-q3',
          category: 'conceptual',
          prompt:
            'Which three mechanisms belong to Harness Pillar 2 (Memory & Context Management)?',
          options: [
            {
              id: 'a',
              label: 'Computer Use mouse control, sandboxed shell runners, and enterprise MCP servers.',
              explanation:
                'Incorrect. Those are Action capabilities belonging to Harness Pillar 1 (Tools).',
            },
            {
              id: 'b',
              label: 'AGENTS.md rules, periodic context compaction, and targeted code or semantic retrieval.',
              explanation:
                'Correct. Pillar 2 preserves working memory through persistent session instructions, summarizing/pruning older turns, and pulling only exact relevant lines.',
            },
            {
              id: 'c',
              label: 'Secondary code-review models, live UI screenshot checks, and automated unit testing.',
              explanation:
                'Incorrect. Those mechanisms are continuous verification guardrails inside Harness Pillar 3.',
            },
            {
              id: 'd',
              label: 'Model weight fine-tuning, raw token sampling, and multi-provider benchmark scoring.',
              explanation:
                'Incorrect. Those relate to model training and evaluation rather than runtime harness context management.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 15 · Course 19' }],
        },
        {
          id: 'ai-c19-q4',
          category: 'anti-pattern',
          prompt:
            'A leadership team concludes "AI cannot handle production customer workflows" after testing one chatbot demo. Which evaluation anti-pattern did they fall into?',
          options: [
            {
              id: 'a',
              label: 'Over-investing in sandboxed code execution before testing simple natural language chat.',
              explanation:
                'Incorrect. Their mistake was the opposite: testing a bare chatbot without inspecting its harness.',
            },
            {
              id: 'b',
              label: 'Using standardized MCP integrations instead of writing brittle custom per-API scripts.',
              explanation:
                'Incorrect. Standardized MCP bridges are a Pillar 1 best practice, not an evaluation flaw.',
            },
            {
              id: 'c',
              label: 'Judging raw AI capability without separating the model from its agentic harness.',
              explanation:
                'Correct. Evaluating AI requires asking both which AI model is used and which agentic harness wraps it; a strong model in a bare harness predicts harness failure, not AI limits.',
            },
            {
              id: 'd',
              label: 'Enabling secondary reviewer models that slow down simple single-sentence greetings.',
              explanation:
                'Incorrect. Secondary reviewers belong to high-rigor verification loops and were not the flaw in a bare chatbot demo.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 15 · Course 19' }],
        },
        {
          id: 'ai-c19-q5',
          category: 'scenario',
          prompt:
            'Your autonomous front-end agent edits CSS files cleanly but repeatedly ships overlapping buttons on mobile viewports. Which Pillar 3 addition fixes this root cause directly?',
          options: [
            {
              id: 'a',
              label: 'Replace the CLI binary access with a larger static prompt pasted on every single turn.',
              explanation:
                'Incorrect. Pasting static prompts bloats context without giving the agent visual feedback on rendered layouts.',
            },
            {
              id: 'b',
              label: 'Remove AGENTS.md conventions so the foundation model invents fresh spacing each run.',
              explanation:
                'Incorrect. Removing persistent project conventions increases drift rather than verifying rendered UI.',
            },
            {
              id: 'c',
              label: 'Switch from a Plan-Act-Observe loop to one-shot text generation with no tool calls.',
              explanation:
                'Incorrect. Eliminating the observation loop removes the agent’s ability to inspect and correct its own output.',
            },
            {
              id: 'd',
              label: 'Add continuous verification capturing UI screenshots and running automated checks.',
              explanation:
                'Correct. Pillar 3 continuous verification prevents agents from going off the rails by capturing UI screenshots, running tests, and invoking secondary reviewers during execution.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 15 · Course 19' }],
        },
      ],
    },
  },

  // ─── COURSE 20 · Panel 05: ADK — Building Autonomous AI Agents Beyond LLMs ───
  {
    ...AI_COURSE_MAP[20],
    productBuilderWhy:
      'Shipping an autonomous agent into physical or enterprise operations—from factory floors to hospital monitors and smart buildings—is fundamentally different from launching a text chatbot. The Agent Development Kit (ADK) workflow gives teams a disciplined six-step blueprint that pairs real-time Observe-Decide-Act automation with mandatory kill switches and the Fairness-Safety-Trust ethics triangle.',
    diagram: {
      kind: 'loop-decision',
      title: 'ADK Autonomous Loop & Six-Step Engineering Pipeline',
      caption:
        'An ADK transforms a reactive text-in/text-out LLM into a continuous Observe → Decide → Act operator wired to live sensors, APIs, edge-case simulations, and safety overrides.',
      formula: 'LLM ("Voice") + ADK ("Hands & Brain") → Observe → Decide → Act [Guarded by Ethics Triangle]',
      nodes: [
        {
          id: 'c20-goal-observe',
          label: '1–2. Goal & Live Observe',
          sublabel: 'IoT sensors + software APIs',
          detail:
            'Defines the core objective (e.g., monitor office temperature and lighting, alert technicians of anomalies) and connects live hardware IoT sensors (motion, temperature) plus external APIs (weather, meeting schedules).',
          tone: 'sky',
          badge: 'Observe',
        },
        {
          id: 'c20-decide',
          label: '3. Decide & Action Mapping',
          sublabel: 'Goal-driven policy + outputs',
          detail:
            'Moves beyond reactive prompts: evaluates live signals against goals and maps decisions to concrete output pathways such as HVAC control APIs or Slack technician notifications.',
          tone: 'violet',
          badge: 'Decide',
        },
        {
          id: 'c20-assemble',
          label: '4. Assemble ADK Components',
          sublabel: 'Python + IoT Hub + REST APIs',
          detail:
            'Wires the integration stack together using Python for the logic layer, an IoT Hub to route telemetry to the cloud, and REST APIs to trigger external control systems and messaging platforms.',
          tone: 'emerald',
          badge: 'Act / Build',
        },
        {
          id: 'c20-test',
          label: '5. Test & Refine Edge Cases',
          sublabel: 'Simulations before deployment',
          detail:
            'Stress-tests the agent in simulations against sudden temperature spikes or late-night occupancy to tune decision logic, threshold stability, and response times.',
          tone: 'amber',
          badge: 'Validate',
        },
        {
          id: 'c20-safety',
          label: '6. Ethics, Safety & Kill Switch',
          sublabel: 'Fairness · Safety · Trust',
          detail:
            'Enforces manual override "kill switches," undo capabilities, human approval for critical actions, comprehensive plain-language audit logs, user consent protocols, and bias checks.',
          tone: 'rose',
          badge: 'Guardrail',
        },
        {
          id: 'c20-enterprise',
          label: 'Enterprise Multi-Agent Impact',
          sublabel: 'Manufacturing · Health · Grids',
          detail:
            'Scales real-time autonomous operators across predictive factory maintenance, early-warning patient vitals monitoring, and dynamic smart-building HVAC/energy optimization—evolving into collaborative multi-agent ecosystems.',
          tone: 'lime',
          badge: 'Scale',
        },
      ],
    },
    sections: [
      {
        id: 'c20-sec-1',
        heading: 'From Reactive LLMs to ADK Autonomous Operation',
        badge: 'Paradigm Shift',
        body: 'Standalone Large Language Models are reactive and isolated—trapped in a "text-in, text-out" loop (`LLM → Text Output`) that cannot read live sensor streams or trigger operational commands. An Agent Development Kit (ADK) bridges that divide: if the LLM is the "voice" of the AI, the ADK supplies the "hands and brain."',
        bullets: [
          'Observe: Continuously ingests real-time telemetry from hardware sensors and external software APIs without waiting for a human prompt.',
          'Decide: Evaluates incoming state against an explicit operational goal to select the best next intervention.',
          'Act: Executes commands across control systems, enterprise APIs, and team messaging channels.',
        ],
      },
      {
        id: 'c20-sec-2',
        heading: 'The 6-Step ADK Agent Architecture Workflow',
        badge: 'Engineering Pipeline',
        body: 'Turning a static model into a reliable production operator follows a strict six-stage pipeline from goal framing to safety governance.',
        bullets: [
          '1. Define the Goal: Specify the measurable mission (e.g., monitor office temperature and lighting, alerting technicians on anomalies).',
          '2. Establish Inputs: Connect hardware IoT sensors (motion, temperature) and software APIs (weather forecasts, meeting schedules).',
          '3. Define Actions: Grant scoped output capabilities such as adjusting HVAC systems or posting alerts to Slack.',
          '4. Assemble Components: Integrate Python (logic layer), an IoT Hub (cloud sensor routing), and REST APIs (command execution).',
          '5. Test and Refine: Simulate edge cases—like sudden temperature spikes or late-night occupancy—to tune logic and latency.',
          '6. Implement Ethics and Safety: Install manual override "kill switches," comprehensive action logging, and clear user consent protocols.',
        ],
      },
      {
        id: 'c20-sec-3',
        heading: 'Enterprise Impact & the AI Ethics Triangle',
        badge: 'Governance & Scale',
        body: 'ADK-built agents already operate continuously across Manufacturing (predictive maintenance before breakdowns), Healthcare (continuous patient vitals monitoring for early warning signs), and Smart Infrastructure (dynamic lighting, HVAC, and energy grid optimization). Responsible deployment rests on three equal pillars—and points toward collaborative multi-agent ecosystems.',
        bullets: [
          'Fairness: Prevent bias in data and decision-making by running fairness checks, validating data sources, and keeping logic objective.',
          'Safety: Maintain a concrete backup plan when things fail—supporting action rollbacks/undo, automated alerts, human approval for critical changes, and kill switches.',
          'Trust: Keep a complete audit record of every action, explain what happened in plain language, and show how decisions were made.',
        ],
        callout: {
          label: 'Future Direction: Multi-Agent Ecosystems',
          text: 'Single isolated agents are only step one. Enterprise AI is evolving toward Multi-Agent Systems where autonomous agents collaborate in real time with human workers, peer specialist agents, and connected physical infrastructure.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Treat Kill Switches and Audit Logs as Day-One Scope',
      rule: 'Never ship an Observe-Decide-Act agent into live physical or operational APIs without simulated edge-case testing, a manual override kill switch, and plain-language decision logs.',
      watchOut:
        'Shipping even a "simple" HVAC or alerting automation without undo paths and consent rules turns minor sensor anomalies into costly real-world incidents.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c20-q1',
          category: 'conceptual',
          prompt:
            'In the ADK architecture analogy, what role does the Agent Development Kit play relative to the LLM?',
          options: [
            {
              id: 'a',
              label: 'The LLM provides the voice while the ADK supplies the hands and brain for live execution.',
              explanation:
                'Correct. ADKs connect the AI to live data streams (sensors, APIs) and execution pathways (control systems, messaging platforms), acting as the hands and brain.',
            },
            {
              id: 'b',
              label: 'The ADK replaces all Python logic and REST APIs with a single static text-in prompt.',
              explanation:
                'Incorrect. Step 4 of the ADK workflow explicitly integrates Python logic, an IoT Hub, and REST APIs rather than replacing them with static prompts.',
            },
            {
              id: 'c',
              label: 'The LLM handles hardware IoT routing while the ADK only formats plain-text summaries.',
              explanation:
                'Incorrect. That reverses their roles; standalone LLMs cannot process live sensor streams or execute external commands on their own.',
            },
            {
              id: 'd',
              label: 'The ADK removes the need for kill switches because autonomous loops never trigger errors.',
              explanation:
                'Incorrect. Step 6 mandates kill switches, action logging, and consent protocols even for simple automations.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 05 · Course 20' }],
        },
        {
          id: 'ai-c20-q2',
          category: 'conceptual',
          prompt:
            'In Step 4 (Assemble Components) of the 6-Step ADK Workflow, which technical stack typically bridges sensor data to automated commands?',
          options: [
            {
              id: 'a',
              label: 'Static PDF manuals, manual email forwarding, and offline batch spreadsheets.',
              explanation:
                'Incorrect. Those are manual, non-real-time artifacts that cannot support continuous Observe-Decide-Act operation.',
            },
            {
              id: 'b',
              label: 'Python for logic, an IoT Hub for cloud telemetry routing, and REST APIs for actions.',
              explanation:
                'Correct. Panel 05 specifies assembling Python as the logic layer, an IoT Hub to route sensor data to the cloud, and REST APIs to execute commands.',
            },
            {
              id: 'c',
              label: 'Browser bookmarks, local text editors, and manual human chat transcripts only.',
              explanation:
                'Incorrect. That setup keeps the system trapped in a reactive text loop instead of live autonomous operation.',
            },
            {
              id: 'd',
              label: 'Unvalidated synthetic data generators wired straight into hospital life-support valves.',
              explanation:
                'Incorrect. Direct unvalidated actuation violates both Step 4 integration architecture and Step 6 safety guardrails.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 05 · Course 20' }],
        },
        {
          id: 'ai-c20-q3',
          category: 'scenario',
          prompt:
            'A smart-building agent keeps shutting off lights while security staff work late shifts and triggers false HVAC alarms during heatwaves. Which ADK step was under-executed?',
          contextBox: {
            label: 'Smart Infrastructure Rollout',
            content:
              'The engineering team connected motion sensors, weather APIs, and HVAC controls, then pushed straight to production without edge-case runs.',
          },
          options: [
            {
              id: 'a',
              label: 'Step 1 (Define the Goal), because buildings do not require temperature monitoring.',
              explanation:
                'Incorrect. Monitoring office temperature and lighting is the exact canonical goal; the failure is unhandled edge-case behavior.',
            },
            {
              id: 'b',
              label: 'Step 2 (Establish Inputs), because weather APIs and motion sensors were omitted.',
              explanation:
                'Incorrect. The context explicitly states motion sensors and weather APIs were already connected.',
            },
            {
              id: 'c',
              label: 'Step 5 (Test and Refine), simulating sudden temperature spikes and late-night occupancy.',
              explanation:
                'Correct. Step 5 exists specifically to run edge-case simulations (such as sudden temperature spikes and late-night occupancy) to tune logic and response times before rollout.',
            },
            {
              id: 'd',
              label: 'Step 3 (Define Actions), because the agent lacked API access to adjust HVAC or lights.',
              explanation:
                'Incorrect. The agent clearly has output actuation since it is actively toggling lights and triggering HVAC alarms.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 05 · Course 20' }],
        },
        {
          id: 'ai-c20-q4',
          category: 'conceptual',
          prompt:
            'How does the AI Ethics Triangle distinguish Safety from Trust in an autonomous ADK agent?',
          options: [
            {
              id: 'a',
              label: 'Safety validates unbiased training datasets while Trust shuts down faulty hardware.',
              explanation:
                'Incorrect. Preventing bias and validating data sources belong to Fairness, while emergency overrides belong to Safety.',
            },
            {
              id: 'b',
              label: 'Safety removes human approvals while Trust hides internal logs to reduce noise.',
              explanation:
                'Incorrect. Safety explicitly supports human approvals and backup plans, while Trust requires transparent action records.',
            },
            {
              id: 'c',
              label: 'Safety accelerates REST API latency while Trust compresses incoming IoT telemetry.',
              explanation:
                'Incorrect. Latency and compression are infrastructure concerns, not the definitions of Safety and Trust.',
            },
            {
              id: 'd',
              label: 'Safety provides undo paths, alerts, and approvals; Trust logs and explains decisions.',
              explanation:
                'Correct. Safety ensures a backup plan when something goes wrong (undo, alerts, human approval, kill switches), while Trust keeps clear records and plain-language explanations of how decisions are made.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 05 · Course 20' }],
        },
        {
          id: 'ai-c20-q5',
          category: 'anti-pattern',
          prompt:
            'A factory team deploys a predictive-maintenance agent without a manual kill switch because "it only schedules work orders." Why is this an anti-pattern?',
          options: [
            {
              id: 'a',
              label: 'Even simple automations require kill switches, audit logging, and consent protocols.',
              explanation:
                'Correct. Step 6 explicitly emphasizes that even simple automations need manual override kill switches, action logging, and clear consent protocols to contain failure modes.',
            },
            {
              id: 'b',
              label: 'Manufacturing agents cannot legally read equipment sensors without an external chatbot.',
              explanation:
                'Incorrect. Predictive maintenance via sensor monitoring is a flagship enterprise ADK use case and does not require a chatbot.',
            },
            {
              id: 'c',
              label: 'Work-order APIs only accept plain-text summaries instead of structured REST commands.',
              explanation:
                'Incorrect. REST APIs are standard execution pathways in ADK systems; the issue here is missing safety overrides.',
            },
            {
              id: 'd',
              label: 'Fairness checks forbid predictive agents from scheduling maintenance before breakdowns.',
              explanation:
                'Incorrect. Predicting breakdowns and scheduling proactive maintenance is the exact value proposition of manufacturing ADK agents.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 05 · Course 20' }],
        },
      ],
    },
  },

  // ─── COURSE 21 · Panel 25: Inside OpenClaw — Hub-and-Spoke Agents & the ReAct Loop ───
  {
    ...AI_COURSE_MAP[21],
    productBuilderWhy:
      'OpenClaw offers a concrete blueprint for how modern local AI agents bridge the gap between knowing and doing across chat apps, terminals, and third-party tools. Studying its Hub-and-Spoke Node.js Gateway, Markdown behavior files, ReAct decision loop, and Docker sandboxing equips product builders to design multi-channel agents without exposing host machines to prompt injection backdoors.',
    diagram: {
      kind: 'hub-spoke',
      title: 'OpenClaw Hub-and-Spoke Architecture & ReAct Execution Loop',
      caption:
        'A local Node.js WebSocket Gateway sits at the center—normalizing messages from chat adapters, driving the ReAct tool loop, loading Markdown behavior/skill files on demand, and isolating execution in Docker.',
      centerLabel: 'OpenClaw Gateway',
      centerDetail:
        'The central Node.js control plane (WebSocket server) that manages sessions, normalizes message routing, spawns agents, orchestrates the ReAct loop, and connects LLMs, memory, tools, and smart-context skills.',
      nodes: [
        {
          id: 'c21-adapters',
          label: 'Channel Adapters',
          sublabel: 'Slack · Teams · Discord · iMessage · UI · CLI',
          detail:
            'Translates incoming requests from Slack, Microsoft Teams, Discord, iMessage, web UI, and CLI into a single uniform message format for the Gateway.',
          tone: 'rose',
          badge: 'Ingress',
        },
        {
          id: 'c21-react',
          label: 'ReAct Decision Loop',
          sublabel: 'Assemble Context → Tool Needed?',
          detail:
            'Gathers chat history, system instructions, and available tools; asks the LLM "Do I need a tool to answer this?" Yes executes the tool and feeds results back into context; No returns the final answer to the user.',
          tone: 'amber',
          badge: 'Control Loop',
        },
        {
          id: 'c21-markdown',
          label: 'Markdown Config & LLM',
          sublabel: 'Agents.md · Soul.md · Skills.md',
          detail:
            'Connects to hosted or local LLMs whose identity, operating rules, and workflows are declaratively configured via human-readable Markdown files (Agents.md, Soul.md, Skills.md).',
          tone: 'violet',
          badge: 'Behavior',
        },
        {
          id: 'c21-memory',
          label: 'Long-Term Memory',
          sublabel: 'Persistent database store',
          detail:
            'External database attached to the Gateway so the agent retains user preferences, historical facts, and task continuity across sessions beyond ephemeral chat history.',
          tone: 'sky',
          badge: 'Memory',
        },
        {
          id: 'c21-tools-skills',
          label: 'Tools & Smart-Context Skills',
          sublabel: 'Browser · Terminal · Trello · Docker · Calendar · GitHub',
          detail:
            'Combines built-in tools (Web browser, Terminal) with Markdown workflow Skills (Trello, Docker, Google Calendar, GitHub). Smart Context injects only prompt-relevant skills to save context memory.',
          tone: 'emerald',
          badge: 'Execution',
        },
        {
          id: 'c21-security',
          label: 'Sandbox & Security Mitigations',
          sublabel: 'Docker · Code Review · Encrypted Creds',
          detail:
            'Defends against unsecure host environments, indirect prompt injections from emails/webpages, and malicious skills by running inside Docker sandboxes, auditing custom code, encrypting credentials, and enforcing strict permission limits.',
          tone: 'lime',
          badge: 'Defense',
        },
      ],
    },
    sections: [
      {
        id: 'c21-sec-1',
        heading: 'Closing the Gap Between Knowing and Doing',
        badge: 'ReAct Pattern',
        body: 'Traditional chatbots only deliver information, forcing humans to copy-paste, switch tabs, and schedule actions manually. AI Agents pair an LLM with Tools inside a continuous ReAct (Reason + Act) loop so the system executes multi-step work on the user’s behalf.',
        bullets: [
          'Task Input → Assemble Context: Captures the request (from Slack, iMessage, etc.) and packs chat history, system instructions, and available tool definitions.',
          'LLM Reasoning & Decision Node: Evaluates context to decide "Do I need a tool to answer this?"',
          'Yes Branch (Action): Runs the tool (web search, terminal command, API call), appends the result back into the context window, and loops back to Assemble Context.',
          'No Branch (Response): Once no further tools are needed, sends the finished answer directly to the user.',
        ],
      },
      {
        id: 'c21-sec-2',
        heading: 'OpenClaw’s Local Hub-and-Spoke Architecture',
        badge: 'System Design',
        body: 'OpenClaw is an open-source AI agent running locally on Node.js via a Hub-and-Spoke topology centered on a WebSocket Gateway control plane that decouples messaging channels from reasoning and execution.',
        bullets: [
          'The Gateway: Central WebSocket server managing active sessions, message routing, and agent creation.',
          'Adapters: Normalize incoming messages from Slack, Teams, Discord, iMessage, UI, and CLI into one Gateway protocol.',
          'Memory, LLM & Markdown Specs: Connects to long-term databases and hosted or local LLMs configured by Agents.md, Soul.md, and Skills.md.',
          'Tools & Smart Context Skills: Pairs built-in Web browser and Terminal tools with Markdown workflow skills (Google Calendar, Trello, Docker, GitHub), dynamically injecting only prompt-relevant skills to conserve memory.',
        ],
      },
      {
        id: 'c21-sec-3',
        heading: 'Autonomous Risks, Docker Sandboxing & the Era Shift',
        badge: 'Security & Strategy',
        body: 'Granting an agent local terminal and file system access turns misconfiguration into a live security boundary. Safe local deployments treat every untrusted input and third-party skill as hostile.',
        bullets: [
          'Core Threats: Unsecure host environments acting as machine backdoors, prompt injections hidden in untrusted emails or webpages, and malicious third-party skills.',
          'Mandatory Mitigations: Always isolate agents inside Sandboxes or Docker Containers, audit all custom skills and code, encrypt credentials, and strictly restrict permissions.',
        ],
        callout: {
          label: 'From Chatbots to Autonomous Orchestrators',
          text: 'AI is shifting from Conversational Chatbots (back-and-forth human dialogue) to Autonomous Orchestrators that plan, execute, and observe tasks to completion across apps and services.',
          tone: 'sky',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Decouple Channels Through a Gateway and Sandbox Every Tool',
      rule: 'Route all chat/UI adapters through one central control plane with on-demand Smart Context skills, and enforce Docker container isolation before granting terminal or filesystem rights.',
      watchOut:
        'Letting an unsandboxed local agent read external emails or webpages while holding unencrypted credentials invites instant prompt-injection hijacking.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c21-q1',
          category: 'conceptual',
          prompt:
            'In the ReAct agentic loop, what happens immediately after the LLM answers "Yes" to "Do I need a tool to answer this?"',
          options: [
            {
              id: 'a',
              label: 'The agent halts execution and prompts the user to copy-paste the manual command.',
              explanation:
                'Incorrect. Making the user perform manual work is the limitation of traditional chatbots, not a ReAct agent.',
            },
            {
              id: 'b',
              label: 'The agent executes the tool, adds the result to context, and loops back to re-evaluate.',
              explanation:
                'Correct. Choosing Yes triggers Action (Execute Tool), appends the returned result back into Assemble Context, and repeats reasoning until no more tools are needed.',
            },
            {
              id: 'c',
              label: 'The Gateway wipes long-term database memory and restarts the Node.js WebSocket server.',
              explanation:
                'Incorrect. Tool execution appends observations to working context without wiping long-term memory or restarting the Gateway.',
            },
            {
              id: 'd',
              label: 'The agent skips observation and streams the raw unparsed API response straight to Slack.',
              explanation:
                'Incorrect. The ReAct loop feeds the tool output back into the LLM for reasoning before producing a final user response.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 25 · Course 21' }],
        },
        {
          id: 'ai-c21-q2',
          category: 'conceptual',
          prompt:
            'What is the architectural role of Adapters inside OpenClaw’s Hub-and-Spoke design?',
          options: [
            {
              id: 'a',
              label: 'They encrypt local terminal binaries inside Docker containers before executing shell code.',
              explanation:
                'Incorrect. Sandboxing and credential encryption are security mitigations, not the function of channel adapters.',
            },
            {
              id: 'b',
              label: 'They store historical user facts in relational tables for cross-session agent retrieval.',
              explanation:
                'Incorrect. Long-term memory databases handle persistent storage across sessions.',
            },
            {
              id: 'c',
              label: 'They translate messages from Slack, Teams, Discord, iMessage, UI, or CLI for the Gateway.',
              explanation:
                'Correct. Adapters normalize platform-specific payloads into one standardized message format consumed by the central Node.js WebSocket Gateway.',
            },
            {
              id: 'd',
              label: 'They replace Agents.md and Soul.md so model persona rules are hard-coded in binary.',
              explanation:
                'Incorrect. OpenClaw defines agent behavior declaratively in Markdown files (Agents.md, Soul.md, Skills.md).',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 25 · Course 21' }],
        },
        {
          id: 'ai-c21-q3',
          category: 'scenario',
          prompt:
            'Your OpenClaw instance supports 40 Markdown skills across Trello, Docker, GitHub, and Calendar, and token costs are climbing fast. How does OpenClaw solve this natively?',
          options: [
            {
              id: 'a',
              label: 'Smart Context dynamically injects only the prompt-relevant skills into the context window.',
              explanation:
                'Correct. To save memory and context tokens, OpenClaw uses Smart Context to inject only the skills relevant to the active prompt.',
            },
            {
              id: 'b',
              label: 'It strips out the Gateway WebSocket server and forces each skill to run as its own LLM.',
              explanation:
                'Incorrect. The central Gateway remains the hub; skills are lightweight Markdown workflows loaded selectively.',
            },
            {
              id: 'c',
              label: 'It deletes built-in Browser and Terminal tools so only one Markdown file runs per week.',
              explanation:
                'Incorrect. Built-in tools remain available alongside selective skill loading.',
            },
            {
              id: 'd',
              label: 'It disables the ReAct decision node so the agent answers strictly from pre-trained weights.',
              explanation:
                'Incorrect. Disabling the ReAct loop turns the agent back into a passive chatbot rather than optimizing skill context.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 25 · Course 21' }],
        },
        {
          id: 'ai-c21-q4',
          category: 'anti-pattern',
          prompt:
            'An engineer runs an OpenClaw agent directly on their host laptop with root terminal privileges and installs community skills without review. Which two risks combine here?',
          contextBox: {
            label: 'Local Agent Incident Review',
            content:
              'The agent summarized an inbound vendor email containing hidden shell instructions and executed a script from an unverified third-party skill folder.',
          },
          options: [
            {
              id: 'a',
              label: 'Adapter format mismatch and excessive WebSocket latency on local Node.js sockets.',
              explanation:
                'Incorrect. The failure is a security compromise, not a messaging adapter or socket latency issue.',
            },
            {
              id: 'b',
              label: 'Long-term database overflow and missing Trello Markdown workflow formatting tags.',
              explanation:
                'Incorrect. Neither database sizing nor Trello syntax caused arbitrary command execution on the host.',
            },
            {
              id: 'c',
              label: 'Chatbot back-and-forth fatigue and inability to connect hosted foundation LLMs.',
              explanation:
                'Incorrect. The agent acted autonomously—the exact risk that requires sandboxing and skill review.',
            },
            {
              id: 'd',
              label: 'Prompt injection plus malicious skills exploiting an unsandboxed host backdoor.',
              explanation:
                'Correct. Running without Docker/sandbox isolation turns terminal access into a host backdoor that untrusted email prompt injections and unreviewed malicious skills can immediately exploit.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 25 · Course 21' }],
        },
        {
          id: 'ai-c21-q5',
          category: 'scenario',
          prompt:
            'A team wants one open-source agent personality across Discord and CLI while storing credentials safely. Which OpenClaw configuration matches best practice?',
          options: [
            {
              id: 'a',
              label: 'Paste plaintext API keys inside Soul.md and disable channel adapters for CLI traffic.',
              explanation:
                'Incorrect. Plaintext keys violate credential encryption requirements, and adapters are meant to unify Discord and CLI.',
            },
            {
              id: 'b',
              label: 'Define persona in Agents.md/Soul.md, connect Discord and CLI adapters, and encrypt credentials in Docker.',
              explanation:
                'Correct. This combines OpenClaw’s Markdown config files, unified Gateway adapters, encrypted credentials, and Docker container sandboxing.',
            },
            {
              id: 'c',
              label: 'Run two separate chatbots with manual copy-paste handoffs so no tools are ever invoked.',
              explanation:
                'Incorrect. Reverting to manual chatbots abandons autonomous orchestration instead of securing it.',
            },
            {
              id: 'd',
              label: 'Store all third-party scripts directly in host root directories for faster terminal startup.',
              explanation:
                'Incorrect. Running scripts directly on the host with root privileges removes sandbox containment.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 25 · Course 21' }],
        },
      ],
    },
  },

  // ─── COURSE 22 · Panel 03: A2A vs. MCP — Combining Agent-to-Agent & Agent-to-Tool Protocols ───
  {
    ...AI_COURSE_MAP[22],
    productBuilderWhy:
      'Teams often debate A2A versus MCP as if they must pick a single winner, creating fragmented integrations or bloated custom glue code. Recognizing that MCP handles vertical agent-to-tool connectivity while A2A governs horizontal peer agent collaboration lets product builders architect interoperable enterprise workflows—such as automated retail restocking across internal and external organizations.',
    diagram: {
      kind: 'hub-spoke',
      title: 'A2A + MCP Complementary Architecture (Retail Supply Chain)',
      caption:
        'True enterprise interoperability pairs both standards: an Inventory Agent uses MCP vertically to query live Product Stock, then uses A2A horizontally to coordinate Order and external Supplier Agents.',
      centerLabel: 'Inventory Agent (A2A + MCP)',
      centerDetail:
        'Acts as both an MCP Host (querying internal SQL inventory databases without backend-specific glue code) and an A2A peer (discovering, notifying, and coordinating downstream ordering agents across vendors).',
      nodes: [
        {
          id: 'c22-mcp-server',
          label: 'MCP Server → Product Stock',
          sublabel: 'Vertical Agent-to-Data bridge',
          detail:
            'Hides backend database, code, or file specifics behind a uniform JSON-RPC layer. The Inventory Agent queries local SQL Product Stock securely through an MCP Server.',
          tone: 'emerald',
          badge: 'MCP Vertical',
        },
        {
          id: 'c22-mcp-primitives',
          label: 'MCP 3 Core Primitives',
          sublabel: 'Tools · Resources · Prompts',
          detail:
            'Every MCP Server exposes three standard primitives: Tools (executable functions like query DB or commit code), Resources (readable files or live state), and Prompts (pre-built interaction templates).',
          tone: 'sky',
          badge: 'MCP Spec',
        },
        {
          id: 'c22-mcp-transport',
          label: 'MCP Transport Layers',
          sublabel: 'Local stdio · Remote HTTP-SSE',
          detail:
            'Runs locally via standard input/output (stdio)—ideal for IDE plugins and local developer tooling—or remotely over HTTP with Server-Sent Events (SSE) for distributed services.',
          tone: 'lime',
          badge: 'MCP Transport',
        },
        {
          id: 'c22-a2a-card',
          label: 'A2A Agent Card & Agnosticity',
          sublabel: 'Dynamic discovery · Multimodal',
          detail:
            'Agents advertise skills via a standardized Agent Card ("Digital Name") for dynamic discovery. Strict agnosticity lets agents across vendors swap Text, Images, Files, and Structured Data.',
          tone: 'violet',
          badge: 'A2A Discovery',
        },
        {
          id: 'c22-a2a-wire',
          label: 'A2A JSON-RPC 2.0 & SSE',
          sublabel: 'HTTP web infra + live streaming',
          detail:
            'Exchanges language-agnostic JSON-RPC 2.0 payloads over standard HTTP (inheriting routing, load balancing, and security) plus Server-Sent Events (SSE) to stream near real-time progress on long-running tasks.',
          tone: 'amber',
          badge: 'A2A Wire',
        },
        {
          id: 'c22-order-suppliers',
          label: 'Order & Supplier Agents',
          sublabel: 'Horizontal A2A negotiation',
          detail:
            'When stock drops low, the Inventory Agent alerts an internal Order Agent over A2A, which then negotiates via A2A with multiple external Supplier Agents to restock automatically.',
          tone: 'rose',
          badge: 'A2A Horizontal',
        },
      ],
    },
    sections: [
      {
        id: 'c22-sec-1',
        heading: 'Complementary Standards, Not Competitors',
        badge: 'Division of Labor',
        body: 'A2A and MCP solve two distinct interoperability layers, and enterprise multi-agent ecosystems require both working side by side.',
        bullets: [
          'Use MCP (Model Context Protocol) for vertical Agent-to-Data and Agent-to-Tool communication.',
          'Use A2A (Agent-to-Agent Protocol) for horizontal Agent-to-Agent delegation, coordination, and negotiation.',
          'Separating tool access from peer collaboration lets each specialist agent evolve independently without breaking partners.',
        ],
      },
      {
        id: 'c22-sec-2',
        heading: 'Inside A2A: Agent Cards, Strict Agnosticity & Streaming',
        badge: 'Horizontal Protocol',
        body: 'A2A enables autonomous agents built on different frameworks or by different vendors to discover capabilities and exchange multi-step task requests reliably over standard web infrastructure.',
        bullets: [
          'Agent Card ("Digital Name"): A standardized descriptor advertising an agent’s skills and services so peers can dynamically discover and cooperate with it.',
          'Strict Agnosticity: Framework-, vendor-, and modality-agnostic—agents can swap Text, Images, Files, and Structured Data seamlessly.',
          'Language Agnostic (JSON-RPC 2.0 over HTTP): Inherits proven enterprise HTTP routing, load balancing, and security layers.',
          'Streaming Support (SSE): Agnostic to completion times, streaming partial progress updates via Server-Sent Events for long-running jobs.',
        ],
      },
      {
        id: 'c22-sec-3',
        heading: 'Inside MCP & the Live Retail Supply Chain Flow',
        badge: 'Vertical + End-to-End',
        body: 'MCP inserts an abstraction layer between an MCP Host (the AI agent) and an MCP Server (the resource connector) over JSON-RPC so the agent never needs backend-specific integration code.',
        bullets: [
          'MCP’s Three Primitives: Tools (executable functions like database queries or code commits), Resources (readable file contents or live state), and Prompts (pre-built guidance templates).',
          'MCP Transports: Local standard input/output (stdio) for IDE plugins, or remote HTTP with SSE for network servers.',
          'Step A (MCP): Retail Inventory Agent queries a local SQL database via MCP to inspect current Product Stock.',
          'Steps B & C (A2A): On low stock, the Inventory Agent notifies an internal Order Agent via A2A, which negotiates over A2A with multiple external Supplier Agents to restock automatically.',
        ],
        callout: {
          label: 'Architecture Rule of Thumb',
          text: 'Connecting an agent to a database, codebase, or file system? Reach for MCP. Letting an agent discover, delegate to, or negotiate with another autonomous agent? Reach for A2A.',
          tone: 'gold',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Pair Vertical MCP Connectors with Horizontal A2A Collaboration',
      rule: 'Expose internal databases, code, and files to an agent through MCP Tools/Resources/Prompts, and expose cross-agent delegation across teams or vendors through A2A Agent Cards and JSON-RPC 2.0.',
      watchOut:
        'Forcing peer negotiation through low-level tool wrappers—or exposing raw SQL credentials across vendor boundaries—breaks strict agnosticity and security isolation.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c22-q1',
          category: 'conceptual',
          prompt:
            'How do A2A and MCP cleanly divide responsibilities inside an enterprise AI architecture?',
          options: [
            {
              id: 'a',
              label: 'MCP connects agents to data and tools; A2A connects autonomous agents to peer agents.',
              explanation:
                'Correct. The two protocols are complementary: MCP handles vertical Agent-to-Data/Tool communication while A2A handles horizontal Agent-to-Agent coordination and negotiation.',
            },
            {
              id: 'b',
              label: 'A2A replaces local databases while MCP replaces HTTP load balancers and web firewalls.',
              explanation:
                'Incorrect. Neither protocol replaces databases or web infrastructure; both build atop standard JSON-RPC and HTTP/stdio transports.',
            },
            {
              id: 'c',
              label: 'MCP is limited strictly to text prompts while A2A only handles local IDE file plugins.',
              explanation:
                'Incorrect. MCP exposes Tools, Resources, and Prompts (locally or remotely), while A2A is strictly agnostic across text, images, files, and structured data.',
            },
            {
              id: 'd',
              label: 'A2A competes directly with MCP so teams must standardize exclusively on one protocol.',
              explanation:
                'Incorrect. Panel 03 emphasizes that A2A and MCP are not competing standards—true enterprise interoperability requires both.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 03 · Course 22' }],
        },
        {
          id: 'ai-c22-q2',
          category: 'conceptual',
          prompt:
            'What are the three core primitives exposed by an MCP Server to hide backend complexity?',
          options: [
            {
              id: 'a',
              label: 'Agent Cards, Load Balancers, and External Supplier Negotiation Contracts.',
              explanation:
                'Incorrect. Agent Cards and supplier negotiation belong to A2A peer collaboration, not MCP primitives.',
            },
            {
              id: 'b',
              label: 'Tools (executable functions), Resources (readable data), and Prompts (templates).',
              explanation:
                'Correct. MCP Servers standardize backend access through Tools, Resources, and Prompts communicated via JSON-RPC.',
            },
            {
              id: 'c',
              label: 'Local stdio pipes, Docker sandboxes, and plain-text human approval gateways.',
              explanation:
                'Incorrect. Stdio is a transport layer rather than one of MCP’s three core interface primitives.',
            },
            {
              id: 'd',
              label: 'SQL tables, raw HTTP headers, and vendor-locked proprietary SDK callbacks.',
              explanation:
                'Incorrect. MCP exists specifically to abstract away raw backend SQL and proprietary SDK details.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 03 · Course 22' }],
        },
        {
          id: 'ai-c22-q3',
          category: 'scenario',
          prompt:
            'In the retail supply chain flow, which exact protocol pairing executes stock inspection and external vendor restocking?',
          contextBox: {
            label: 'Automated Retail Inventory Pipeline',
            content:
              'Step A checks a local SQL Product Stock table. Step B notifies an internal Order Agent. Step C negotiates pricing and delivery across external Supplier Agents.',
          },
          options: [
            {
              id: 'a',
              label: 'A2A queries the local SQL database while MCP negotiates with external Supplier Agents.',
              explanation:
                'Incorrect. That inverts the division of labor between agent-to-tool access and agent-to-agent negotiation.',
            },
            {
              id: 'b',
              label: 'MCP executes all three steps by exposing each external supplier’s private SQL schema.',
              explanation:
                'Incorrect. External vendors expose autonomous A2A agents rather than raw internal database schemas.',
            },
            {
              id: 'c',
              label: 'MCP queries the local SQL stock database; A2A notifies Order and negotiates Suppliers.',
              explanation:
                'Correct. The Inventory Agent uses MCP vertically to query Product Stock, then uses A2A horizontally to notify the Order Agent and negotiate with Supplier Agents.',
            },
            {
              id: 'd',
              label: 'A2A handles every step over local stdio pipes so no HTTP network calls are required.',
              explanation:
                'Incorrect. A2A runs over HTTP (JSON-RPC 2.0 + SSE), and local stdio is an MCP transport layer.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 03 · Course 22' }],
        },
        {
          id: 'ai-c22-q4',
          category: 'conceptual',
          prompt:
            'Why does A2A pair JSON-RPC 2.0 over HTTP with Server-Sent Events (SSE) and Agent Cards?',
          options: [
            {
              id: 'a',
              label: 'To lock every participating agent into a single vendor SDK and text-only chat messages.',
              explanation:
                'Incorrect. A2A enforces strict agnosticity across vendors, frameworks, and data modalities (text, images, files, structured data).',
            },
            {
              id: 'b',
              label: 'To restrict agent communication exclusively to synchronous one-second local scripts.',
              explanation:
                'Incorrect. SSE specifically makes A2A agnostic to completion times so long-running tasks can stream progress updates.',
            },
            {
              id: 'c',
              label: 'To eliminate the need for MCP when reading local IDE files over standard input/output.',
              explanation:
                'Incorrect. Local IDE file access is a classic MCP stdio use case, not what A2A HTTP/SSE replaces.',
            },
            {
              id: 'd',
              label: 'To enable dynamic discovery, inherit web infrastructure, and stream long task updates.',
              explanation:
                'Correct. Agent Cards power dynamic discovery, JSON-RPC 2.0 over HTTP inherits standard routing/load balancing/security, and SSE streams near real-time progress for long tasks.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 03 · Course 22' }],
        },
        {
          id: 'ai-c22-q5',
          category: 'anti-pattern',
          prompt:
            'A developer team builds an IDE plugin using remote polling webhooks instead of MCP stdio, and hard-codes peer agent endpoints instead of Agent Cards. What does this violate?',
          options: [
            {
              id: 'a',
              label: 'MCP’s local stdio efficiency for IDE plugins and A2A’s dynamic Agent Card discovery.',
              explanation:
                'Correct. MCP supports local stdio specifically for IDE plugins, and A2A uses Agent Cards ("Digital Names") so agents discover capabilities dynamically instead of brittle hard-coding.',
            },
            {
              id: 'b',
              label: 'A2A’s ban on transferring structured JSON data or images between autonomous agents.',
              explanation:
                'Incorrect. A2A explicitly supports swapping images, files, and structured data under strict agnosticity.',
            },
            {
              id: 'c',
              label: 'MCP’s rule that an MCP Host may never communicate with an MCP Server via JSON-RPC.',
              explanation:
                'Incorrect. JSON-RPC is the exact messaging link between an MCP Host and an MCP Server.',
            },
            {
              id: 'd',
              label: 'The requirement that remote MCP servers must run exclusively without HTTP or SSE.',
              explanation:
                'Incorrect. Remote MCP servers specifically use HTTP with SSE as their remote transport layer.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 03 · Course 22' }],
        },
      ],
    },
  },

  // ─── COURSE 23 · Panel 24: Building a Team of AI Agents ───
  {
    ...AI_COURSE_MAP[23],
    productBuilderWhy:
      'Asking one generalist prompt to research, plan, execute code, call APIs, review quality, and format final answers quickly collapses on complex real-world work. Mirroring human organizational design with seven specialized agent roles, a shared ReAct feedback loop, and four targeted optimization levers lets product builders ship multi-agent teams that scale cleanly without blowing up token budgets.',
    diagram: {
      kind: 'hub-spoke',
      title: 'Seven-Role AI Agent Team & ReAct Collaboration Loop',
      caption:
        'A Supervisor orchestrates the end-to-end pipeline while six specialized roles divide planning, research, execution, tool integration, quality critique, and final synthesis.',
      centerLabel: 'Supervisor (Orchestrator)',
      centerDetail:
        'Monitors the multi-agent workflow at the project level—preventing individual agents from getting stuck, identifying pipeline failures, and coordinating the Reason (Planner) → Act (Tool Operator) → Observe (Critic) → Answer (Presenter) cycle.',
      nodes: [
        {
          id: 'c23-planner',
          label: 'The Planner',
          sublabel: 'Reason · Problem decomposition',
          detail:
            'Takes the initial user input and breaks complex goals into a structured, step-by-step execution plan. Drives the "Reason" step in the ReAct loop.',
          tone: 'violet',
          badge: 'Reason',
        },
        {
          id: 'c23-doer',
          label: 'The Doer',
          sublabel: 'Core task execution engine',
          detail:
            'Executes foundational build tasks—such as generating code or drafting structured content—following the Planner’s instructions and incorporating Learner research and Critic feedback.',
          tone: 'sky',
          badge: 'Execute',
        },
        {
          id: 'c23-tool-op',
          label: 'The Tool Operator',
          sublabel: 'Act · External integrations',
          detail:
            'Serves as the external integration layer: executes API calls, runs Python scripts, and queries databases. Drives the "Act" step in the ReAct loop.',
          tone: 'amber',
          badge: 'Act',
        },
        {
          id: 'c23-critic',
          label: 'The Critic (Feedback)',
          sublabel: 'Observe · Quality assurance',
          detail:
            'Acts as the QA layer—reviewing outputs for hallucinations, writing and executing tests, and triggering retry loops whenever errors are caught. Drives the "Observe" step.',
          tone: 'rose',
          badge: 'Observe',
        },
        {
          id: 'c23-learner',
          label: 'The Learner',
          sublabel: 'Live external research arm',
          detail:
            'Gathers fresh outside context—such as scraping competitor websites or reading technical documentation—and feeds insights directly into the Planner and Doer.',
          tone: 'lime',
          badge: 'Research',
        },
        {
          id: 'c23-presenter',
          label: 'The Presenter',
          sublabel: 'Answer · Final synthesis layer',
          detail:
            'Compiles disparate intermediate outputs from the team into one cohesive, user-friendly final deliverable once the Critic confirms the goal is met.',
          tone: 'emerald',
          badge: 'Answer',
        },
      ],
    },
    sections: [
      {
        id: 'c23-sec-1',
        heading: 'From Single Prompts to Seven Specialized Agent Roles',
        badge: 'Team Topology',
        body: 'Standalone LLMs struggle with complex, multi-step workflows because they are bound by pre-trained knowledge and single-shot execution. Multi-Agent Systems mirror human organizational design by splitting work across seven focused sub-agents.',
        bullets: [
          'Supervisor: Project-level orchestrator that keeps agents unstuck and catches pipeline failures.',
          'Planner & Doer: The Planner decomposes user input into a structured plan; the Doer generates code or drafts text from that plan.',
          'Tool Operator & Learner: The Tool Operator runs APIs, Python scripts, and DB queries; the Learner gathers live external context (competitor sites, docs).',
          'Critic (Feedback) & Presenter: The Critic catches hallucinations, runs tests, and triggers retries; the Presenter synthesizes final user-facing output.',
        ],
      },
      {
        id: 'c23-sec-2',
        heading: 'The ReAct Pattern Mapped Across Roles',
        badge: 'Execution Loop',
        body: 'Individual agent roles combine cleanly into the standardized ReAct (Reason + Act) cycle, looping until quality criteria are satisfied before exiting to the user.',
        bullets: [
          'Reason (Planner): Analyzes the objective and selects the next concrete step.',
          'Act (Tool Operator): Executes the required external call, script, or database query.',
          'Observe (Critic / Feedback): Inspects the action result for accuracy, errors, or hallucinations.',
          'Answer (Presenter): Formats the final output when the goal is met—otherwise the loop restarts at Planner.',
        ],
      },
      {
        id: 'c23-sec-3',
        heading: 'Four Optimization Levers & Start-Small Scaling',
        badge: 'Performance & ROI',
        body: 'Once roles are defined, architects tune each sub-agent individually using four levers—and avoid over-engineering day one by scaling the roster progressively.',
        bullets: [
          'Prompting (System Instructions): Explicit role constraints, such as exact retry behavior when a Tool Operator hits API timeouts.',
          'Model Selection (Right-Sizing): Assign massive, high-compute reasoning models to the Planner and Critic, while running smaller, faster, cost-effective models on narrow roles like Tool Operator.',
          'Model Tuning: Fine-tune weights on "ground truth" good/bad examples—highly effective yet computationally expensive and resource-intensive.',
          'Context Management: Supply only the exact files, APIs, and data each role needs; irrelevant context distracts and degrades output.',
        ],
        callout: {
          label: 'Start-Small Scaling Strategy',
          text: 'Begin with a minimal viable team—such as a Planner, a Doer, and a Critic. Add more specialized roles (Learner, Tool Operator, Supervisor) and extra feedback loops only as real edge cases emerge at scale.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Start With Three Core Roles and Right-Size Every Model',
      rule: 'Launch multi-agent workflows with a Planner, Doer, and Critic, give each role surgical context, and reserve expensive high-compute models for planning and QA critique.',
      watchOut:
        'Deploying all seven roles on your largest frontier model from day one—or jumping straight into costly fine-tuning before tightening prompts and context—burns compute without improving reliability.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c23-q1',
          category: 'conceptual',
          prompt:
            'In the team-based ReAct architecture pattern, which agent role owns the Observe step before the Presenter outputs the final answer?',
          options: [
            {
              id: 'a',
              label: 'The Learner, which scrapes competitor websites and summarizes reference documentation.',
              explanation:
                'Incorrect. The Learner acts as the research arm gathering external context rather than owning the ReAct Observe quality gate.',
            },
            {
              id: 'b',
              label: 'The Critic (Feedback), which reviews action results and triggers retries on errors.',
              explanation:
                'Correct. In the team ReAct loop, Planner handles Reason, Tool Operator handles Act, Critic handles Observe, and Presenter handles Answer.',
            },
            {
              id: 'c',
              label: 'The Doer, which drafts initial text snippets before any external tool runs.',
              explanation:
                'Incorrect. The Doer executes build tasks from the plan rather than serving as the QA observation layer.',
            },
            {
              id: 'd',
              label: 'The Supervisor, which directly rewrites database SQL queries inside the Presenter.',
              explanation:
                'Incorrect. The Supervisor monitors project-level health and pipeline stalls rather than owning the Observe QA step.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 24 · Course 23' }],
        },
        {
          id: 'ai-c23-q2',
          category: 'scenario',
          prompt:
            'Your multi-agent workflow is accurate but 5x over budget because every sub-agent calls your largest reasoning model. Which optimization lever fixes this cleanly?',
          contextBox: {
            label: 'Inference Cost Breakdown',
            content:
              '70% of calls come from the Tool Operator running routine JSON API fetches and database lookups, while Planner and Critic account for 30%.',
          },
          options: [
            {
              id: 'a',
              label: 'Model Selection (Right-Sizing): keep high-compute models on Planner/Critic and downsize Tool Operator.',
              explanation:
                'Correct. Right-sizing matches model capacity to role complexity—using massive models for Planner/Critic and smaller, faster, cheaper models for narrow roles like Tool Operator.',
            },
            {
              id: 'b',
              label: 'Model Tuning: immediately fine-tune seven separate frontier models from scratch on raw logs.',
              explanation:
                'Incorrect. Fine-tuning is computationally expensive and resource-intensive, worsening costs when right-sizing solves the mismatch immediately.',
            },
            {
              id: 'c',
              label: 'Remove the Critic role entirely so hallucinated outputs skip validation and save extra tokens.',
              explanation:
                'Incorrect. Dropping QA destroys reliability and violates the core minimal viable team design.',
            },
            {
              id: 'd',
              label: 'Paste every project document into the Tool Operator prompt so it never makes another API call.',
              explanation:
                'Incorrect. Dumping irrelevant context violates Context Management, increases token burn, and distracts the agent.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 24 · Course 23' }],
        },
        {
          id: 'ai-c23-q3',
          category: 'conceptual',
          prompt:
            'How do the Supervisor and the Learner contribute differently inside a seven-role agent team?',
          options: [
            {
              id: 'a',
              label: 'Supervisor scrapes competitor web pages while Learner compiles final user slide decks.',
              explanation:
                'Incorrect. Scraping live external context belongs to the Learner, and compiling final output belongs to the Presenter.',
            },
            {
              id: 'b',
              label: 'Supervisor executes Python database queries while Learner fine-tunes neural network weights.',
              explanation:
                'Incorrect. Executing scripts and DB queries is the Tool Operator’s job, and model tuning is an offline optimization lever.',
            },
            {
              id: 'c',
              label: 'Supervisor orchestrates project health and stalls; Learner gathers live external context.',
              explanation:
                'Correct. The Supervisor monitors the workflow at the project level to prevent stalls and spot pipeline failures, while the Learner researches live docs and competitor sites.',
            },
            {
              id: 'd',
              label: 'Supervisor writes unit tests for hallucinations while Learner approves all API timeouts.',
              explanation:
                'Incorrect. Hallucination review and test execution belong to the Critic, and timeout handling is configured via Tool Operator prompting.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 24 · Course 23' }],
        },
        {
          id: 'ai-c23-q4',
          category: 'anti-pattern',
          prompt:
            'For a v1 customer-onboarding agent, a team spends two months building all seven roles and custom fine-tuned weights before shipping. What scaling mistake did they make?',
          options: [
            {
              id: 'a',
              label: 'They skipped starting simple with a minimal viable team like Planner, Doer, and Critic.',
              explanation:
                'Correct. Panel 24 advises launching with a minimal viable team (Planner, Doer, Critic) and progressively introducing specialized roles and feedback loops as real edge cases emerge.',
            },
            {
              id: 'b',
              label: 'They included a Critic role, which should only be added after ten million user requests.',
              explanation:
                'Incorrect. The Critic is explicitly part of the recommended minimal viable starter team alongside Planner and Doer.',
            },
            {
              id: 'c',
              label: 'They separated system instructions by role instead of writing one shared generic prompt.',
              explanation:
                'Incorrect. Role-specific prompting is a core optimization lever, not an anti-pattern.',
            },
            {
              id: 'd',
              label: 'They limited each sub-agent to only the exact files and APIs needed for its specific task.',
              explanation:
                'Incorrect. Focused Context Management prevents distraction and is a key best practice.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 24 · Course 23' }],
        },
        {
          id: 'ai-c23-q5',
          category: 'scenario',
          prompt:
            'Your Tool Operator keeps crashing the pipeline whenever a partner billing API takes over 10 seconds to respond. Which optimization lever addresses this fastest?',
          options: [
            {
              id: 'a',
              label: 'Add three extra Presenter agents to reformat the stack trace into friendlier markdown.',
              explanation:
                'Incorrect. Reformatting crashes at the Presenter layer does not teach the Tool Operator how to handle timeouts.',
            },
            {
              id: 'b',
              label: 'Swap the Tool Operator onto a massive frontier reasoning model without changing instructions.',
              explanation:
                'Incorrect. Bigger models cost more without specifying deterministic timeout and retry rules.',
            },
            {
              id: 'c',
              label: 'Feed the entire corporate wiki into the Tool Operator context window on every API request.',
              explanation:
                'Incorrect. Irrelevant context degrades agent performance and wastes tokens.',
            },
            {
              id: 'd',
              label: 'Update Prompting (System Instructions) with explicit rules for handling API timeouts.',
              explanation:
                'Correct. Panel 24 explicitly cites instructing a Tool Operator on how to handle API timeouts as the textbook use of Prompting (System Instructions).',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 24 · Course 23' }],
        },
      ],
    },
  },

  // ─── COURSE 24 · Panel 21: Hierarchical AI Agents ───
  {
    ...AI_COURSE_MAP[24],
    productBuilderWhy:
      'Flat, monolithic agents work well on short tasks but reliably break down on long-horizon workflows due to Context Dilution, Tool Saturation, and Lost-in-the-Middle attention decay. Applying software engineering’s Separation of Concerns (SoC) through a three-tier agent hierarchy unlocks parallelism and cheaper execution—provided product teams actively defend against flawed plans and the Telephone Game.',
    diagram: {
      kind: 'nested-hierarchy',
      title: 'Three-Tier Hierarchical AI Agent Architecture (Separation of Concerns)',
      caption:
        'Decoupling long-horizon work into Executive, Coordinator, and Specialist tiers eliminates monolithic context bloat and tool paralysis while introducing structured handoff and orchestration trade-offs.',
      formula: 'High-Level (Strategy) → Mid-Level (Coordination) → Low-Level (Narrow Execution + Specialized Tools)',
      nodes: [
        {
          id: 'c24-high',
          label: 'High-Level Agents (Executives)',
          sublabel: 'Global state & goal decomposition',
          detail:
            'Maintain the global state, design strategic plans, and decompose large goals into manageable sub-tasks—typically powered by high-reasoning frontier models.',
          tone: 'violet',
          badge: 'Tier 1',
        },
        {
          id: 'c24-mid',
          label: 'Mid-Level Agents (Project Managers)',
          sublabel: 'Workflow & team coordination',
          detail:
            'Coordinate specific multi-step workflows, manage teams of lower-level specialists, enforce handoff contracts, and roll intermediate status back up to executives.',
          tone: 'sky',
          badge: 'Tier 2',
        },
        {
          id: 'c24-low',
          label: 'Low-Level Agents ("Doers")',
          sublabel: 'Narrow directives & execution',
          detail:
            'Receive pruned directives and narrow toolsets to execute concrete tasks rapidly—often running cheaper, faster, lighter-weight models in parallel.',
          tone: 'emerald',
          badge: 'Tier 3',
        },
        {
          id: 'c24-soc-packets',
          label: 'SoC: Contextual Packets & Tool Scope',
          sublabel: 'Fixes Context Dilution & Tool Saturation',
          detail:
            'High-Level agents hold global context yet pass only a pruned, high-signal "packet" downstream, while Low-Level agents see only the exact tools their narrow task requires.',
          tone: 'lime',
          badge: 'SoC Benefit',
        },
        {
          id: 'c24-soc-parallel',
          label: 'SoC: Parallelism, Flexibility & QA Loops',
          sublabel: 'Model mixing + Recursive quality gates',
          detail:
            'Multiple low-level agents run sub-tasks concurrently on cost-efficient models, while higher tiers act as recursive quality gates triggering retries or pivots on errors.',
          tone: 'amber',
          badge: 'SoC Benefit',
        },
        {
          id: 'c24-tradeoffs',
          label: '3 Trade-Offs & Telephone Game',
          sublabel: 'Plan dependency · Infra · Nuance loss',
          detail:
            'Introduces Task Decomposition Dependency ("Garbage In, Garbage Out"), Orchestration Overhead (state, handoffs, retries), and the "Telephone Game" Effect where nuance degrades across layers.',
          tone: 'rose',
          badge: 'Trade-Offs',
        },
      ],
    },
    sections: [
      {
        id: 'c24-sec-1',
        heading: 'Why Monolithic Agents Break on Long-Horizon Workflows',
        badge: 'Failure Modes',
        body: 'Assigning a single monolithic agent to execute a complex, multi-stage mission produces three predictable failure modes as history grows and tool counts expand.',
        bullets: [
          'Context Dilution (Context Delusion): As intermediate steps and outputs pile up, the original objective gets drowned out in conversational noise.',
          'Tool Saturation: Handing one agent a massive toolbox induces decision paralysis—causing wrong tool selections or invalid arguments.',
          'Lost in the Middle: LLMs inherently under-weigh details buried in the middle of long context windows, silently skipping critical instructions.',
        ],
      },
      {
        id: 'c24-sec-2',
        heading: 'Three-Tier Hierarchy & Five Separation of Concerns (SoC) Benefits',
        badge: 'Scaling Architecture',
        body: 'Mirroring human organizational charts decouples strategy from narrow execution across High-Level (executives), Mid-Level (project managers coordinating workflows), and Low-Level ("doers") tiers—unlocking five SoC scaling advantages.',
        bullets: [
          'Contextual Packets: High-Level agents hold global state but pass only a pruned, task-specific packet downstream—eliminating context dilution.',
          'Tool Specialization: Low-Level specialists receive only the exact tools needed for their slice—eliminating tool saturation and raising accuracy.',
          'Model Flexibility: Run expensive frontier reasoning models at the High-Level Planner tier and faster, cheaper models at Low-Level execution tiers.',
          'Parallelism & Recursive Feedback Loops: Multiple Low-Level agents execute sub-tasks simultaneously while higher tiers act as quality gates triggering retries or pivots.',
        ],
      },
      {
        id: 'c24-sec-3',
        heading: 'Three Engineering Trade-Offs to Actively Manage',
        badge: 'Hidden Costs',
        body: 'Hierarchy trades single-agent cognitive overload for distributed systems complexity. Product and engineering teams must design explicit defenses against three failure patterns.',
        bullets: [
          'Task Decomposition Dependency: Everything hinges on the High-Level agent’s initial plan; a flawed or mis-sequenced breakdown cascades downstream ("Garbage In, Garbage Out").',
          'Orchestration Overhead: Teams must build and maintain state management, inter-agent handoff schemas, and retry infrastructure.',
          'The "Telephone Game" Effect: Nuance and constraints can erode or distort as instructions travel down multiple tiers, demanding strictly validated handoff protocols.',
        ],
        callout: {
          label: 'Defending Against the Telephone Game',
          text: 'Never pass vague free-form prose between agent tiers. Define strict structured handoff packets (goal, constraints, acceptance criteria, output schema) and validate them at every tier boundary.',
          tone: 'violet',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Prune Context Packets and Lock Down Handoff Schemas',
      rule: 'Move to a three-tier hierarchy when one agent suffers from tool paralysis or middle-context drift—giving specialists pruned Contextual Packets, scoped tools, and validated handoff contracts.',
      watchOut:
        'Adding hierarchy without validating the High-Level decomposition plan simply accelerates "Garbage In, Garbage Out" across parallel workers while multiplying orchestration overhead.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c24-q1',
          category: 'conceptual',
          prompt:
            'Which monolithic agent failure mode occurs when an LLM silently misses instructions buried halfway through a massive prompt?',
          options: [
            {
              id: 'a',
              label: 'Tool Saturation, where excess APIs force invalid JSON arguments on the first turn.',
              explanation:
                'Incorrect. Tool Saturation is decision paralysis caused by exposing too many tools at once, not positional attention decay.',
            },
            {
              id: 'b',
              label: 'The Telephone Game Effect, where multiple sub-agent layers distort downstream memos.',
              explanation:
                'Incorrect. The Telephone Game is a multi-tier hierarchical trade-off rather than a single monolithic prompt failure.',
            },
            {
              id: 'c',
              label: 'Lost in the Middle, where LLMs inherently under-weigh details in mid-context windows.',
              explanation:
                'Correct. Lost in the Middle describes how LLMs under-weigh information buried in the middle of long context windows, leading to missed instructions.',
            },
            {
              id: 'd',
              label: 'Orchestration Overhead, where developers maintain complex state and retry servers.',
              explanation:
                'Incorrect. Orchestration Overhead is an engineering cost introduced by multi-agent hierarchies.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 21 · Course 24' }],
        },
        {
          id: 'ai-c24-q2',
          category: 'scenario',
          prompt:
            'A single research-and-reporting agent has 65 tools attached and frequently picks the wrong API or forgets the user’s original objective after 15 steps. Which two SoC mechanisms directly solve these issues?',
          contextBox: {
            label: 'Monolithic Agent Failure Audit',
            content:
              'Logs show valid initial reasoning on steps 1–3, followed by wrong tool parameter schemas and drifted goals once intermediate scrape outputs fill 80% of context.',
          },
          options: [
            {
              id: 'a',
              label: 'Contextual Packets to prune downstream state and Tool Specialization to scope each specialist.',
              explanation:
                'Correct. Contextual Packets eliminate context dilution by sending only relevant slices downstream, and Tool Specialization eliminates tool saturation by restricting each doer to its narrow toolset.',
            },
            {
              id: 'b',
              label: 'Expanding the single context window and adding twenty extra fallback APIs to the same agent.',
              explanation:
                'Incorrect. Adding more tools and longer unpruned context worsens both Tool Saturation and Lost-in-the-Middle decay.',
            },
            {
              id: 'c',
              label: 'Replacing the High-Level Planner with a lighter model while keeping all 65 tools on one bot.',
              explanation:
                'Incorrect. Model Flexibility puts strong reasoning at the top tier and lightweight models at narrow execution tiers—not the reverse.',
            },
            {
              id: 'd',
              label: 'Eliminating recursive feedback loops so lower-level outputs ship straight without quality review.',
              explanation:
                'Incorrect. Recursive feedback loops are a key SoC quality gate, not a cause of tool saturation.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 21 · Course 24' }],
        },
        {
          id: 'ai-c24-q3',
          category: 'conceptual',
          prompt:
            'How do responsibilities divide cleanly across High-Level, Mid-Level, and Low-Level tiers in a hierarchical agent system?',
          options: [
            {
              id: 'a',
              label: 'High-Level runs narrow scripts, Mid-Level stores raw weights, Low-Level sets global goals.',
              explanation:
                'Incorrect. That inverts the org chart; High-Level sets strategy and Low-Level executes narrow tasks.',
            },
            {
              id: 'b',
              label: 'High-Level manages global plans, Mid-Level coordinates workflows, Low-Level executes tasks.',
              explanation:
                'Correct. High-Level acts as executives managing global state/decomposition, Mid-Level acts as project managers coordinating teams, and Low-Level acts as doers executing narrow directives.',
            },
            {
              id: 'c',
              label: 'All three tiers share identical full context and full tool access to avoid passing packets.',
              explanation:
                'Incorrect. Sharing full context and tools recreates monolithic Context Dilution and Tool Saturation.',
            },
            {
              id: 'd',
              label: 'Low-Level agents review executive strategy and rewrite global objectives after every retry.',
              explanation:
                'Incorrect. Higher-level agents serve as the recursive quality gates reviewing lower-level outputs.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 21 · Course 24' }],
        },
        {
          id: 'ai-c24-q4',
          category: 'anti-pattern',
          prompt:
            'After splitting a workflow into three tiers, outputs miss subtle compliance rules from the user brief because each tier rephrases instructions in free-form text. Which trade-off hit the team?',
          options: [
            {
              id: 'a',
              label: 'Model Flexibility, because lightweight execution models cannot read structured JSON fields.',
              explanation:
                'Incorrect. Lightweight models excel on narrow tasks when given clear, validated packets; the root issue is multi-hop nuance distortion.',
            },
            {
              id: 'b',
              label: 'Parallelism, because running two low-level agents simultaneously deletes compliance rules.',
              explanation:
                'Incorrect. Parallelism speeds up independent sub-tasks and does not inherently corrupt instructions.',
            },
            {
              id: 'c',
              label: 'Tool Specialization, because granting fewer tools prevents agents from reading brief text.',
              explanation:
                'Incorrect. Scoping tools improves accuracy rather than distorting multi-layer instructions.',
            },
            {
              id: 'd',
              label: 'The "Telephone Game" Effect, where nuance degrades across unvalidated multi-tier handoffs.',
              explanation:
                'Correct. Panel 21 warns that instructions lose nuance or get misinterpreted across multiple agent layers unless handoff protocols are rigorously designed and validated.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 21 · Course 24' }],
        },
        {
          id: 'ai-c24-q5',
          category: 'scenario',
          prompt:
            'Your High-Level Planner mis-sequences a database migration before schema backup, causing four parallel Low-Level Doers to fail cleanly on bad directives. Which hierarchical risk occurred?',
          options: [
            {
              id: 'a',
              label: 'Lost in the Middle inside a single monolithic prompt with no sub-agent delegation.',
              explanation:
                'Incorrect. The system is already hierarchical with four parallel Low-Level Doers; the error originated in the top-tier plan.',
            },
            {
              id: 'b',
              label: 'Task Decomposition Dependency, where a flawed executive plan cascades down the chain.',
              explanation:
                'Correct. Hierarchical systems hinge on High-Level decomposition; if the initial plan is flawed or mis-sequenced, "Garbage In, Garbage Out" cascades to every downstream worker.',
            },
            {
              id: 'c',
              label: 'Tool Saturation, because each Low-Level Doer had access to every company repository.',
              explanation:
                'Incorrect. The workers executed their directives cleanly; the sequence planned at the executive tier was wrong.',
            },
            {
              id: 'd',
              label: 'Context Dilution caused by removing Mid-Level project managers from the tier chart.',
              explanation:
                'Incorrect. The failure stems directly from flawed High-Level task sequencing ("Garbage In, Garbage Out").',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 21 · Course 24' }],
        },
      ],
    },
  },
];
