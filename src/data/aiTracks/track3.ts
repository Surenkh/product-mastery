import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_3_COURSES: AiCourseContent[] = [
  // ─── COURSE 13 (Panel 20) ───
  {
    ...AI_COURSE_MAP[13],
    productBuilderWhy:
      'Every external SaaS tool, database, or internal service your AI agent touches multiplies custom integration debt. Understanding how Model Context Protocol (MCP) wraps traditional APIs lets product builders scope integrations once instead of rebuilding bespoke glue code for every new model or tool.',
    diagram: {
      kind: 'layered-stack',
      title: 'MCP "USB-C" Architecture & the API Wrapper Pattern',
      caption:
        'Click any layer to inspect how an MCP Host speaks JSON-RPC to an MCP Server that wraps traditional RESTful APIs behind three uniform primitives.',
      formula: 'MCP Host (AI Agent) → JSON-RPC Protocol → MCP Server (Tools / Resources / Prompts) → Traditional APIs',
      nodes: [
        {
          id: 'c13-host',
          label: 'MCP Host (Client)',
          sublabel: 'AI application or agent requesting context & actions',
          badge: 'Layer 1',
          tone: 'sky',
          detail:
            'The AI application or autonomous agent that needs external data or capabilities. Because every MCP Server speaks the same protocol, once a Host knows how to talk to one MCP Server, it can talk to any MCP Server without bespoke adapters.',
        },
        {
          id: 'c13-protocol',
          label: 'MCP Protocol (JSON-RPC)',
          sublabel: 'Open "USB-C port" communication standard by Anthropic',
          badge: 'Layer 2',
          tone: 'violet',
          detail:
            'Introduced by Anthropic as an open standard, MCP uses JSON-RPC as a uniform transport contract. Its defining feature is Dynamic Self-Discovery: an agent queries a server at runtime to learn which tools and resources exist instead of relying on hardcoded endpoints.',
        },
        {
          id: 'c13-primitives',
          label: '3 Core MCP Primitives',
          sublabel: 'Tools, Resources, and Prompt Templates',
          badge: 'Layer 3',
          tone: 'emerald',
          detail:
            'Every MCP Server exposes capabilities through three uniform building blocks: Tools (executable functions like running a web search or executing code), Resources (read-only context like text files or database schemas), and Prompt Templates (pre-defined interaction structures).',
        },
        {
          id: 'c13-server',
          label: 'MCP Server (Wrapper Pattern)',
          sublabel: 'Translates standardized MCP calls into service-specific logic',
          badge: 'Layer 4',
          tone: 'amber',
          detail:
            'Most production MCP Servers act as wrappers around existing APIs. When an agent sends a standardized MCP request, the server translates it into the exact proprietary call required by GitHub, Salesforce, a database, or a file system, then returns a uniform MCP response.',
        },
        {
          id: 'c13-api',
          label: 'Traditional APIs & Services',
          sublabel: 'General-purpose HTTP REST endpoints (GET, POST, PUT, DELETE)',
          badge: 'Layer 5',
          tone: 'rose',
          detail:
            'Traditional RESTful APIs (such as GET /books/123 or POST /loans) remain the foundation of software-to-software communication. Every API has unique schemas and auth rules, requiring custom adapters when wired directly to an LLM—MCP layers on top rather than replacing them.',
        },
      ],
    },
    sections: [
      {
        id: 'c13-s1',
        heading: 'The Integration Bottleneck & the "USB-C" Solution',
        badge: 'Core Concept',
        body: 'Large Language Models become genuinely useful when connected to external data sources, internal databases, and SaaS platforms. Historically, engineering teams had to wire up custom Application Programming Interface (API) adapters for every single service an agent touched—an approach that collapses once an agent needs dozens of systems.',
        bullets: [
          'The Scaling Problem: Every traditional API exposes unique endpoints, payload shapes, and auth flows, so connecting five APIs requires building and maintaining five custom adapters.',
          'The Open Standard: Introduced by Anthropic, the Model Context Protocol (MCP) standardizes how AI models connect to external tools and data.',
          'The "USB-C" Analogy: Just as USB-C replaced a tangled drawer of proprietary device cables with one universal port, MCP gives AI applications one uniform connector for databases, file systems, and SaaS services.',
        ],
      },
      {
        id: 'c13-s2',
        heading: 'Client-Server Architecture & the 3 Core Primitives',
        badge: 'Architecture',
        body: 'MCP follows a clean client-server model: the MCP Host (the AI application or agent) exchanges standardized JSON-RPC messages with an MCP Server (the connector fronting an external system). Behind that connector, every server organizes its capabilities into three uniform primitives:',
        bullets: [
          'Tools: Executable functions the agent can actively invoke—such as running a web search, executing code, or triggering a workflow.',
          'Resources: Read-only data the agent can ingest for grounding context—such as text files, logs, or database schemas.',
          'Prompt Templates: Pre-defined prompt structures exposed by the server to guide reliable, repeatable model interactions.',
        ],
      },
      {
        id: 'c13-s3',
        heading: 'MCP vs. Traditional APIs: Three Fundamental Differences',
        badge: 'Comparison',
        body: 'Both MCP and RESTful HTTP APIs (using verbs like GET, POST, PUT, and DELETE—for example, GET /books/123 or POST /loans) rely on client-server abstraction. Yet they are engineered for fundamentally different consumers:',
        bullets: [
          'Purpose-Built vs. General Purpose: MCP is engineered specifically for AI context injection and agentic workflows, whereas traditional APIs serve general software-to-software communication.',
          'Dynamic Self-Discovery: MCP’s defining feature lets an agent query a server at runtime to discover available tools and resources automatically. Traditional APIs require engineers to read docs and hardcode endpoints and payloads in advance.',
          'Standardized Interface: Every MCP server speaks the exact same JSON-RPC protocol—an agent that speaks to one MCP server can speak to any MCP server, eliminating one-off adapter code.',
        ],
      },
      {
        id: 'c13-s4',
        heading: 'Architectural Synergy: Layers, Not Adversaries',
        badge: 'Wrapper Pattern',
        body: 'A common misconception among product teams is that adopting MCP means rewriting or retiring existing REST APIs. In reality, MCP builds directly on top of APIs as a complementary layer in the AI stack.',
        callout: {
          label: 'The Wrapper Pattern in Production',
          text: 'An AI agent sends a standardized MCP request to an MCP Server. The server translates that request into the specific proprietary API call required by GitHub, Salesforce, or an internal service, executes it, and hands back a uniform MCP-formatted result.',
          tone: 'sky',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Build Wrappers Once, Reuse Across Every Agent',
      rule: 'Expose internal systems to AI agents by wrapping your existing REST APIs inside MCP Servers so every current and future agent can self-discover Tools, Resources, and Prompt Templates dynamically.',
      watchOut:
        'Do not pitch MCP as a replacement for backend APIs—without well-designed underlying APIs, an MCP Server has nothing reliable to wrap.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c13-q1',
          category: 'conceptual',
          prompt: 'What is the defining technical feature that separates MCP from traditional RESTful APIs at runtime?',
          options: [
            {
              id: 'a',
              label: 'MCP replaces HTTP entirely with raw binary sockets for every external cloud service.',
              explanation:
                'Incorrect. MCP standardizes on JSON-RPC rather than replacing HTTP everywhere with proprietary binary sockets.',
            },
            {
              id: 'b',
              label: 'MCP enables Dynamic Self-Discovery so agents query available tools and resources live.',
              explanation:
                'Correct. Dynamic Self-Discovery lets an agent inspect an MCP Server at runtime instead of relying on hardcoded endpoints.',
            },
            {
              id: 'c',
              label: 'MCP embeds fine-tuned model weights directly inside each backend microservice API.',
              explanation:
                'Incorrect. MCP is a communication protocol and abstraction layer; it never embeds or modifies neural model weights.',
            },
            {
              id: 'd',
              label: 'MCP eliminates authentication by granting every connected agent open read-write access.',
              explanation:
                'Incorrect. MCP servers actively encapsulate and enforce authentication rather than bypassing access controls.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 20 · Course 13' }],
        },
        {
          id: 'ai-c13-q2',
          category: 'conceptual',
          prompt: 'Which set accurately lists the three core primitives an MCP Server exposes to an AI agent?',
          options: [
            {
              id: 'a',
              label: 'Tools for executable actions, Resources for read-only data, and Prompt Templates.',
              explanation:
                'Correct. MCP Servers expose executable Tools, read-only Resources for context, and pre-defined Prompt Templates.',
            },
            {
              id: 'b',
              label: 'Embeddings for search, Vectors for indexing, and Fine-Tuning jobs for model weights.',
              explanation:
                'Incorrect. Embeddings, vectors, and fine-tuning belong to retrieval and model training stacks, not MCP server primitives.',
            },
            {
              id: 'c',
              label: 'GET endpoints for reads, POST routes for mutations, and DELETE hooks for cleanup.',
              explanation:
                'Incorrect. Those HTTP verbs describe traditional RESTful APIs rather than the three uniform MCP capability primitives.',
            },
            {
              id: 'd',
              label: 'YAML headers for triggers, Markdown files for playbooks, and Bash scripts for jobs.',
              explanation:
                'Incorrect. YAML front matter, Markdown bodies, and script folders describe Agent Skills (skill.md), not MCP primitives.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 20 · Course 13' }],
        },
        {
          id: 'ai-c13-q3',
          category: 'scenario',
          prompt:
            'Your team wants an agent to interact with GitHub, Salesforce, and three internal billing services that already expose mature REST APIs. What is the cleanest MCP architecture?',
          contextBox: {
            label: 'Integration Scope',
            content: '5 external/internal services with stable REST APIs (GET/POST/PUT/DELETE) need to be accessed by multiple AI agents.',
          },
          options: [
            {
              id: 'a',
              label: 'Decommission all five REST APIs and rebuild each backend microservice purely in JSON-RPC.',
              explanation:
                'Incorrect. MCP is a complementary layer over existing APIs, not a reason to tear down working backend services.',
            },
            {
              id: 'b',
              label: 'Paste the full OpenAPI documentation for all five services into every user prompt at runtime.',
              explanation:
                'Incorrect. Stuffing raw API documentation into prompts wastes tokens and still forces fragile custom execution glue.',
            },
            {
              id: 'c',
              label: 'Hardcode five bespoke HTTP adapters inside each separate AI agent repository your team owns.',
              explanation:
                'Incorrect. Repeating custom adapters per agent reintroduces the exact N-by-M scaling problem MCP was created to solve.',
            },
            {
              id: 'd',
              label: 'Apply the Wrapper Pattern by placing MCP Servers in front of the five existing REST APIs.',
              explanation:
                'Correct. Wrapping existing REST APIs in MCP Servers lets any MCP Host send uniform requests while servers handle service-specific calls.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 20 · Course 13' }],
        },
        {
          id: 'ai-c13-q4',
          category: 'anti-pattern',
          prompt:
            'During an architecture review, a stakeholder says: "If we adopt MCP, we will no longer need traditional REST APIs anywhere in our product." Why is this thinking flawed?',
          options: [
            {
              id: 'a',
              label: 'Because MCP only works for static PDF files and cannot connect to live SaaS services.',
              explanation:
                'Incorrect. MCP routinely connects to live SaaS platforms, databases, and execution environments.',
            },
            {
              id: 'b',
              label: 'Because REST APIs are dynamically self-discoverable while MCP requires manual hardcoding.',
              explanation:
                'Incorrect. This reverses reality: MCP provides Dynamic Self-Discovery while traditional REST APIs require hardcoded endpoints.',
            },
            {
              id: 'c',
              label: 'Because MCP and APIs are complementary layers—most MCP Servers wrap traditional APIs.',
              explanation:
                'Correct. APIs remain the general-purpose software-to-software backbone, while MCP wraps them in an AI-standardized interface.',
            },
            {
              id: 'd',
              label: 'Because MCP is a closed proprietary vendor lock-in format that forbids standard HTTP calls.',
              explanation:
                'Incorrect. MCP is an open standard introduced by Anthropic, and MCP Servers routinely issue HTTP calls to backend APIs.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 20 · Course 13' }],
        },
        {
          id: 'ai-c13-q5',
          category: 'scenario',
          prompt:
            'An agent needs read-only access to a production database schema before deciding which query to run. Which MCP primitive should the MCP Server expose for that schema?',
          options: [
            {
              id: 'a',
              label: 'Expose the schema as an executable Tool so the agent mutates tables during inspection.',
              explanation:
                'Incorrect. Tools are for executable functions and actions; read-only context like database schemas belongs in Resources.',
            },
            {
              id: 'b',
              label: 'Expose the schema as a Resource so the agent can ingest read-only structural context.',
              explanation:
                'Correct. Resources are specifically designed for read-only data—such as text files and database schemas—ingested for context.',
            },
            {
              id: 'c',
              label: 'Expose the schema as a Prompt Template so the model overwrites its system instructions.',
              explanation:
                'Incorrect. Prompt Templates provide pre-defined interaction structures rather than serving as raw read-only data sources.',
            },
            {
              id: 'd',
              label: 'Expose the schema as an MCP Host so the database initiates JSON-RPC calls to the LLM.',
              explanation:
                'Incorrect. The MCP Host is the AI application making requests, whereas the database sits behind an MCP Server.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 20 · Course 13' }],
        },
      ],
    },
  },

  // ─── COURSE 14 (Panel 14) ───
  {
    ...AI_COURSE_MAP[14],
    productBuilderWhy:
      'Models know textbook facts, not your company’s 47-step compliance or deployment workflow. Packaging procedural know-how into open, Git-auditable skill.md folders with Progressive Disclosure lets product builders scale agent capabilities across hundreds of workflows without blowing up context budgets or security boundaries.',
    diagram: {
      kind: 'layered-stack',
      title: 'Anatomy of an AI Agent Skill (skill.md) & 3-Tier Progressive Disclosure',
      caption:
        'Click each tier to see how an agent loads lightweight metadata first, pulls full Markdown procedures only when triggered, and audits skills like code.',
      formula: 'Tier 1 Metadata (Always Loaded) → Tier 2 Markdown Body (On Trigger) → Tier 3 Scripts & Assets (On Demand)',
      nodes: [
        {
          id: 'c14-tier1',
          label: 'Tier 1: YAML Front Matter (Metadata)',
          sublabel: 'Lightweight Name & Description loaded at startup',
          badge: 'Tier 1',
          tone: 'sky',
          detail:
            'At startup, the agent loads only the YAML Front Matter (e.g., Name: "PDF Builder", Description: "Use when the user asks to extract a PDF") for every installed skill. This acts as a low-token table of contents, with the Description serving as the explicit trigger condition.',
        },
        {
          id: 'c14-tier2',
          label: 'Tier 2: Markdown Body (Procedural Logic)',
          sublabel: 'Step-by-step workflows, rules, constraints & examples',
          badge: 'Tier 2',
          tone: 'violet',
          detail:
            'Only when a user prompt matches a skill’s trigger description does the agent dynamically pull the full skill.md Markdown body into its context window. Written in plain text, it encodes rigid multi-step workflows (such as a 47-step compliant financial report) so the model stops guessing.',
        },
        {
          id: 'c14-tier3',
          label: 'Tier 3: Optional Directories (Assets)',
          sublabel: 'scripts/ (Python/JS/Bash), references/, and assets/',
          badge: 'Tier 3',
          tone: 'emerald',
          detail:
            'The skill folder can bundle executable scripts/, extra references/ documentation, and static assets/ templates. Under Tier 3 Progressive Disclosure, the agent retrieves these files only at the exact moment the active step requires them.',
        },
        {
          id: 'c14-mapping',
          label: 'Knowledge & Memory Mapping',
          sublabel: 'Skills = Procedural Knowledge / Procedural Memory',
          badge: 'Taxonomy',
          tone: 'amber',
          detail:
            'In the broader AI stack: MCP provides Tool Access, RAG provides Factual Knowledge (Semantic Memory), Fine-Tuning alters Model Weights, Logs capture Episodic Memory, and Skill Files supply Procedural Knowledge (Procedural Memory).',
        },
        {
          id: 'c14-security',
          label: 'Git Auditing & Open Standard (Apache 2.0)',
          sublabel: 'Defending against Prompt Injection, Tool Poisoning & Malware',
          badge: 'Governance',
          tone: 'rose',
          detail:
            'Because autonomous skills can run scripts, third-party skills risk prompt injection, tool poisoning, and hidden malware. Treating Markdown skills and scripts like standard code dependencies lets teams version them in Git, peer-review changes, and scan for vulnerabilities—backed by the open Apache 2.0 standard at agentskills.io.',
        },
      ],
    },
    sections: [
      {
        id: 'c14-s1',
        heading: 'Closing the Procedural Knowledge Gap',
        badge: 'Core Problem',
        body: 'Frontier LLMs carry vast factual knowledge and strong reasoning ability, yet they inherently lack procedural knowledge—the exact, step-by-step sequence required to execute a specific organization’s business process (for example, a rigid 47-step workflow to produce a compliant financial report).',
        bullets: [
          'Without procedural instructions, teams either micromanage agents prompt-by-prompt at every step or let the model guess the workflow, inviting errors and hallucinations.',
          'AI Agent Skills solve this by injecting precise, reusable procedural knowledge directly into the agent’s workflow without vendor lock-in.',
          'Across the AI knowledge map: MCP handles Tool Access, RAG handles Factual Knowledge (Semantic Memory), Fine-Tuning updates Model Weights, Logs store Episodic Memory, and Skills encode Procedural Knowledge (Procedural Memory).',
        ],
      },
      {
        id: 'c14-s2',
        heading: 'The Anatomy of a Skill Folder (skill.md)',
        badge: 'File Structure',
        body: 'Rather than a complex proprietary integration, a Skill is a portable directory anchored by a standardized Markdown file (skill.md) made up of three components:',
        bullets: [
          'Front Matter (YAML): Metadata defining the Name (e.g., PDF Builder) and Description (e.g., "Use when the user asks to extract a PDF"). The description acts as the trigger condition telling the agent when to activate the skill.',
          'The Body (Markdown): Plain-text procedural logic detailing step-by-step instructions, rules, constraints, and input/output examples.',
          'Optional Directories: scripts/ for executable Python, JavaScript, or Bash code; references/ for supporting docs; and assets/ for static templates or data.',
        ],
      },
      {
        id: 'c14-s3',
        heading: '3-Tier Progressive Disclosure Saves Context Windows',
        badge: 'Token Efficiency',
        body: 'If an enterprise agent maintains hundreds of skills, loading every instruction file at startup would instantly exhaust the context window. Progressive Disclosure solves this with three staged loading tiers:',
        bullets: [
          'Tier 1 (Metadata Only): At startup, the agent loads only the Name and Description of every available skill—a tiny table of contents costing minimal tokens.',
          'Tier 2 (The Body): Once a user request matches a skill’s trigger description, the agent dynamically pulls that specific skill.md body into context.',
          'Tier 3 (Assets): Executable scripts, reference docs, and template assets are fetched only at the exact moment the running task needs them.',
        ],
      },
      {
        id: 'c14-s4',
        heading: 'Security, Git Auditing & the Apache 2.0 Standard',
        badge: 'Trust & Standards',
        body: 'Because agents equipped with skills can execute code, unvetted third-party or open-source skills open three major trust threats: prompt injection, tool poisoning, and hidden malware.',
        callout: {
          label: 'Why Plain Files Are a Security Win',
          text: 'Because skills are plain Markdown files and standard scripts governed by the open Apache 2.0 specification at agentskills.io, teams can manage them like normal software dependencies: store them in Git, enforce peer code reviews, run vulnerability scanners before execution, and port them across agent frameworks.',
          tone: 'violet',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Encode Repeatable Playbooks as Audited skill.md Folders',
      rule: 'Capture multi-step company procedures in portable skill.md directories with crisp YAML trigger descriptions so agents load rules on demand via Progressive Disclosure and every edit passes Git review.',
      watchOut:
        'Never install unreviewed third-party skill repositories straight into production agents—inspect Markdown prompts and scripts/ for prompt injection, tool poisoning, and hidden malware first.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c14-q1',
          category: 'conceptual',
          prompt: 'Which specific component inside a skill.md file acts as the trigger condition telling an agent when to activate that skill?',
          options: [
            {
              id: 'a',
              label: 'The executable Python or Bash files placed inside the optional scripts/ folder.',
              explanation:
                'Incorrect. Scripts inside scripts/ are Tier 3 execution assets loaded only after the skill has already been triggered.',
            },
            {
              id: 'b',
              label: 'The static templates and supporting lookup tables stored inside the assets/ folder.',
              explanation:
                'Incorrect. Assets provide templates or static data on demand, not the startup trigger condition.',
            },
            {
              id: 'c',
              label: 'The Description field declared inside the skill.md YAML Front Matter metadata.',
              explanation:
                'Correct. YAML Front Matter holds Name and Description, and Description explicitly defines when the agent should invoke the skill.',
            },
            {
              id: 'd',
              label: 'The bottom-most troubleshooting examples written inside the Markdown Body text.',
              explanation:
                'Incorrect. The Markdown Body is only loaded in Tier 2 after the YAML trigger condition has already matched.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 14 · Course 14' }],
        },
        {
          id: 'ai-c14-q2',
          category: 'scenario',
          prompt:
            'Your enterprise platform hosts 250 specialized skills. How does Progressive Disclosure prevent those 250 skills from exhausting the model’s context window at session startup?',
          contextBox: {
            label: 'Enterprise Scale Constraint',
            content: '250 multi-step workflow skills (with reference docs and helper scripts) must remain available to one agent.',
          },
          options: [
            {
              id: 'a',
              label: 'Tier 1 loads only Names and Descriptions first, pulling Body and Assets on demand.',
              explanation:
                'Correct. Tier 1 acts as a lightweight table of contents, Tier 2 loads the matched body, and Tier 3 pulls scripts/assets only when needed.',
            },
            {
              id: 'b',
              label: 'Fine-tuning merges all 250 Markdown procedures into frozen model weights each night.',
              explanation:
                'Incorrect. Skills deliberately avoid fine-tuning weights; they inject procedural instructions dynamically through tiered context loading.',
            },
            {
              id: 'c',
              label: 'The agent truncates every skill.md file to three lines and deletes optional scripts.',
              explanation:
                'Incorrect. Progressive Disclosure preserves complete procedures and scripts—it simply defers loading them until triggered.',
            },
            {
              id: 'd',
              label: 'Users must manually memorize and paste the full 47-step workflow into every chat turn.',
              explanation:
                'Incorrect. Avoiding manual human micromanagement is the exact problem AI Agent Skills and Progressive Disclosure solve.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 14 · Course 14' }],
        },
        {
          id: 'ai-c14-q3',
          category: 'conceptual',
          prompt: 'According to the AI knowledge and memory taxonomy, what distinct role do Skills fill compared to RAG and MCP?',
          options: [
            {
              id: 'a',
              label: 'Skills replace MCP servers as the primary network transport for live database queries.',
              explanation:
                'Incorrect. MCP handles Tool Access to live external systems; Skills do not replace the MCP transport protocol.',
            },
            {
              id: 'b',
              label: 'Skills supply Procedural Knowledge and Memory, while RAG holds facts and MCP runs tools.',
              explanation:
                'Correct. Skills map to Procedural Knowledge (Procedural Memory), RAG maps to Factual/Semantic knowledge, and MCP maps to Tool Access.',
            },
            {
              id: 'c',
              label: 'Skills store raw historical session logs to serve as the agent’s primary Episodic Memory.',
              explanation:
                'Incorrect. Session logs map to Episodic Memory, whereas Skill Files represent Procedural Memory.',
            },
            {
              id: 'd',
              label: 'Skills directly overwrite neural network weights the same way supervised Fine-Tuning does.',
              explanation:
                'Incorrect. Fine-Tuning modifies Model Weights, while Skills inject portable Markdown procedures at runtime.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 14 · Course 14' }],
        },
        {
          id: 'ai-c14-q4',
          category: 'anti-pattern',
          prompt:
            'An engineer proposes downloading 30 community-authored skill folders from public repos straight into a production financial agent without review. What critical risks does this ignore?',
          options: [
            {
              id: 'a',
              label: 'Apache 2.0 forbids enterprises from storing Markdown files inside private Git repos.',
              explanation:
                'Incorrect. Apache 2.0 (at agentskills.io) is a permissive open-source license that freely supports private enterprise Git workflows.',
            },
            {
              id: 'b',
              label: 'YAML Front Matter automatically disables all sandboxed Python and Bash script execution.',
              explanation:
                'Incorrect. YAML Front Matter is purely metadata for triggering; it provides zero automatic security isolation for scripts.',
            },
            {
              id: 'c',
              label: 'Markdown files cannot be version-controlled or scanned by standard software security tools.',
              explanation:
                'Incorrect. The opposite is true—being plain Markdown and standard scripts is precisely what makes skills easy to review and scan in Git.',
            },
            {
              id: 'd',
              label: 'Unvetted skills expose agents to prompt injection, tool poisoning, and hidden malware.',
              explanation:
                'Correct. Because skills execute instructions and code, third-party folders must undergo Git review and vulnerability scanning before deployment.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 14 · Course 14' }],
        },
        {
          id: 'ai-c14-q5',
          category: 'scenario',
          prompt:
            'Your product team wants to avoid vendor lock-in while sharing a 47-step compliance report workflow across two different agent frameworks. Why does agentskills.io fit this need?',
          options: [
            {
              id: 'a',
              label: 'Its Apache 2.0 skill.md directory format is modular, plain-text, and framework-portable.',
              explanation:
                'Correct. Standardized Markdown files, YAML front matter, and optional folders under Apache 2.0 work cleanly across major agent frameworks.',
            },
            {
              id: 'b',
              label: 'It compiles workflows into closed binary plugins tied to a single foundation model vendor.',
              explanation:
                'Incorrect. Closed vendor binaries cause lock-in; skill.md exists specifically to keep procedural workflows open and readable.',
            },
            {
              id: 'c',
              label: 'It requires provisioning a dedicated vector database cluster for each individual workflow.',
              explanation:
                'Incorrect. Skills live as lightweight local Markdown folders and do not require spinning up dedicated vector databases.',
            },
            {
              id: 'd',
              label: 'It eliminates the need for version control by auto-rewriting business policies on every run.',
              explanation:
                'Incorrect. A core benefit of skill files is deterministic Git version control and peer review, not unreviewed self-rewriting.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 14 · Course 14' }],
        },
      ],
    },
  },

  // ─── COURSE 15 (Panel 11) ───
  {
    ...AI_COURSE_MAP[15],
    productBuilderWhy:
      'Teams constantly debate whether to build an MCP server or write a Skill—often picking the wrong one and over-engineering simple workflows or exposing raw APIs without guardrails. Knowing how Context Engineering pairs permissioned MCP data bridges with lightweight auto-loaded Skills saves weeks of wasted architecture work.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Context Engineering: MCP Servers vs. Agent Skills (Skill.md)',
      caption:
        'Compare how MCP Servers handle secure, permissioned external data access while Skills deliver lightweight, reusable task workflows—and how both run side-by-side.',
      formula: 'Context Engineering = Prompt + Formatting + Configuration + Tool Response (MCP Data + Skills Logic)',
      leftColumnTitle: 'MCP Servers',
      rightColumnTitle: 'Agent Skills (Skill.md)',
      nodes: [
        {
          id: 'c15-context',
          label: 'Context Engineering',
          sublabel: 'Beyond prompt wording alone',
          badge: 'Foundation',
          tone: 'violet',
          detail:
            'Prompt Engineering focuses only on the question (e.g., "How to Inspect DB"). Context Engineering wraps the prompt with Formatting, Configuration, and live Tool Responses so a general-purpose LLM can solve proprietary, real-time problems accurately.',
        },
        {
          id: 'c15-mcp',
          label: 'Method 1: MCP Servers',
          sublabel: 'Server-managed, permissioned data bridge',
          badge: 'Data Access',
          tone: 'sky',
          detail:
            'Best for real-time, external data in a controlled, highly-permissioned way. The LLM outputs a structured JSON request, and the MCP Server translates it into actual POST/GET API calls while managing authentication securely.',
        },
        {
          id: 'c15-skills',
          label: 'Method 2: Skills (Skill.md)',
          sublabel: 'Lightweight, auto-loaded Markdown workflows',
          badge: 'Execution Logic',
          tone: 'emerald',
          detail:
            'Best for lightweight, reusable, custom workflows across coding, AI agents, and office tasks. Packaged as a Markdown file (Title, Description, Prompt Instructions, plus optional scripts or resources), a skill is dynamically auto-loaded only when needed.',
        },
        {
          id: 'c15-synergy',
          label: 'Complementary & Open-Source',
          sublabel: 'Local-ready, widely adopted, strongest together',
          badge: 'Combined',
          tone: 'amber',
          detail:
            'Both MCP Servers and Skills are open-source, commonly adopted, and able to run locally on your machine. Production agents pair them: MCP supplies secure external data access while Skills guide step-by-step execution logic.',
        },
      ],
      rows: [
        {
          dimension: 'Primary Strength',
          left: 'Controlled, permissioned access to live external systems and real-time data',
          right: 'Lightweight, reusable procedural instructions for repeatable custom tasks',
          tone: 'sky',
        },
        {
          dimension: 'Execution Model',
          left: 'Server-managed: LLM emits JSON request; MCP server runs actual POST/GET API calls',
          right: 'Context-loaded: Markdown instructions (+ optional scripts) guide the LLM directly',
          tone: 'violet',
        },
        {
          dimension: 'Context Efficiency',
          left: 'Exposes structured server tools and live tool responses into the context window',
          right: 'Dynamically auto-loaded only when the specific capability is requested, saving tokens',
          tone: 'emerald',
        },
        {
          dimension: 'Canonical Examples',
          left: 'Checking live VM status, inspecting cluster health, querying a CRM database',
          right: 'Cleaning up Excel documents, standardizing code debugging, routine compliance checks',
          tone: 'amber',
        },
        {
          dimension: 'Shared Ecosystem',
          left: 'Open-source, widely adopted, runs locally—provides the secure data layer',
          right: 'Open-source, widely adopted, runs locally—provides the reusable capability layer',
          tone: 'lime',
        },
      ],
    },
    sections: [
      {
        id: 'c15-s1',
        heading: 'From Prompt Engineering to Context Engineering',
        badge: 'Core Shift',
        body: 'LLMs are general-purpose prediction machines. Relying on clever prompt wording alone falls short when an agent must solve proprietary, regulated, or real-time business problems.',
        bullets: [
          'Prompt Engineering focuses narrowly on the instruction itself (for example, asking an LLM "How to Inspect DB").',
          'Context Engineering surrounds that prompt with four essentials: the core task instruction, exact Formatting, environment Configuration, and live Tool Responses.',
          'Both MCP Servers and Skills exist to deliver the right context at the right moment—each targeting a different half of the problem.',
        ],
      },
      {
        id: 'c15-s2',
        heading: 'Method 1: MCP Servers for Controlled, Live Data',
        badge: 'Secure Bridge',
        body: 'Choose an MCP Server whenever your agent needs real-time external data under strict authentication and permission boundaries.',
        bullets: [
          'Standardized Abstraction: Abstracts complex external APIs into an LLM-ready format while managing credentials and access permissions safely on the server.',
          'Server-Managed Execution: The LLM emits a structured JSON request; the MCP Server translates that payload into actual network calls (such as POST or GET requests) and returns the response.',
          'Best-Fit Examples: Checking live virtual machine (VM) status, inspecting cluster health, or querying a live CRM database.',
        ],
      },
      {
        id: 'c15-s3',
        heading: 'Method 2: Skills for Lightweight, Reusable Workflows',
        badge: 'Procedural Craft',
        body: 'Choose a Skill whenever you want to teach an agent how to perform a repeatable workflow consistently across coding, agentic automation, and everyday operational tasks.',
        bullets: [
          'Simple Folder Packaging: Structured as a Markdown file (Skill.md) containing a Title, Description, Prompt Instructions, and optional additional scripts or resources.',
          'Dynamic Auto-Loading: Loaded into the LLM’s context window only when that specific capability is requested, preserving precious context budget.',
          'Best-Fit Examples: Cleaning up Excel documents, standardizing code debugging routines, or running repeatable compliance checks.',
        ],
      },
      {
        id: 'c15-s4',
        heading: 'Shared Traits & Complementary Architecture',
        badge: 'Use Both',
        body: 'MCP Servers and Skills are not mutually exclusive rivals. Both are open-source, commonly adopted across modern agent ecosystems, and capable of running locally on your machine.',
        callout: {
          label: 'The Side-by-Side Pattern',
          text: 'Production agents routinely pair both mechanisms: an MCP Server fetches live, permissioned records from a CRM or production cluster, while an auto-loaded Skill guides the exact formatting, debugging, or compliance workflow applied to that data.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Pair Permissioned MCP Bridges with Auto-Loaded Skills',
      rule: 'Use MCP Servers when the hard problem is secure, live external data access; use Skill.md files when the hard problem is teaching repeatable task execution; combine both for end-to-end enterprise agents.',
      watchOut:
        'Do not build and host an entire MCP server just to standardize a formatting or debugging checklist—a lightweight Skill.md solves it in minutes with zero server upkeep.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c15-q1',
          category: 'conceptual',
          prompt: 'How does Context Engineering expand beyond traditional Prompt Engineering for proprietary or real-time tasks?',
          options: [
            {
              id: 'a',
              label: 'It replaces user prompts with unsupervised clustering models that require no text input.',
              explanation:
                'Incorrect. Context Engineering still uses LLMs and prompts; it enriches the prompt rather than replacing it with clustering.',
            },
            {
              id: 'b',
              label: 'It focuses solely on rephrasing a single instruction until the model guesses the database.',
              explanation:
                'Incorrect. Relying purely on prompt wording tweaks is classic Prompt Engineering, not full Context Engineering.',
            },
            {
              id: 'c',
              label: 'It permanently retrains the base LLM every hour whenever any CRM record changes.',
              explanation:
                'Incorrect. Context Engineering supplies live data and configuration at inference time instead of retraining weights.',
            },
            {
              id: 'd',
              label: 'It wraps the core prompt with exact Formatting, Configuration, and live Tool Responses.',
              explanation:
                'Correct. Context Engineering combines the core prompt with formatting rules, configuration, and real-time tool responses.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 11 · Course 15' }],
        },
        {
          id: 'ai-c15-q2',
          category: 'scenario',
          prompt:
            'An operations team wants an agent to inspect live VM status and query customer records inside a strictly permissioned CRM database. Which tool fits best?',
          contextBox: {
            label: 'Operational Requirement',
            content: 'Real-time reads against live infrastructure and a permission-gated CRM with managed auth.',
          },
          options: [
            {
              id: 'a',
              label: 'A standalone Skill.md file containing pasted CRM passwords and static VM snapshots.',
              explanation:
                'Incorrect. Skills do not manage live authentication or real-time API connections, and embedding passwords in Markdown is unsafe.',
            },
            {
              id: 'b',
              label: 'An MCP Server that abstracts APIs, manages authentication, and runs POST/GET calls.',
              explanation:
                'Correct. MCP Servers provide server-managed, highly permissioned bridges for live VM health checks and CRM database queries.',
            },
            {
              id: 'c',
              label: 'Pure Prompt Engineering asking the frozen base LLM to estimate current cluster uptime.',
              explanation:
                'Incorrect. A frozen LLM cannot observe live VM health or private CRM data without an external tool bridge.',
            },
            {
              id: 'd',
              label: 'An offline Markdown template that formats spreadsheet columns without calling any API.',
              explanation:
                'Incorrect. Spreadsheet cleanup is a classic Skill use case, not a solution for querying live permissioned databases.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 11 · Course 15' }],
        },
        {
          id: 'ai-c15-q3',
          category: 'scenario',
          prompt:
            'Your analysts repeatedly ask an AI assistant to clean messy Excel spreadsheets and run a standard weekly compliance checklist. What is the leanest, most context-efficient approach?',
          options: [
            {
              id: 'a',
              label: 'Deploy a remote cloud microservice cluster exclusively to store static checklist prose.',
              explanation:
                'Incorrect. Hosting dedicated remote servers for repeatable local task instructions creates unnecessary infrastructure bloat.',
            },
            {
              id: 'b',
              label: 'Paste every company checklist into the system prompt for every unrelated user query.',
              explanation:
                'Incorrect. Always-on system prompt stuffing wastes context space whenever users are doing unrelated tasks.',
            },
            {
              id: 'c',
              label: 'Package a Skill.md folder with instructions and scripts that auto-loads only on request.',
              explanation:
                'Correct. Skills shine for lightweight, reusable workflows like cleaning Excel files or running compliance checks while conserving context.',
            },
            {
              id: 'd',
              label: 'Fine-tune a dedicated 70-billion-parameter model for each individual spreadsheet template.',
              explanation:
                'Incorrect. Fine-tuning is slow, expensive, and rigid compared to a portable Markdown Skill file.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 11 · Course 15' }],
        },
        {
          id: 'ai-c15-q4',
          category: 'conceptual',
          prompt: 'How does execution flow when an agent uses an MCP Server to query an external service?',
          options: [
            {
              id: 'a',
              label: 'The LLM outputs a structured JSON request and the MCP Server runs the actual API call.',
              explanation:
                'Correct. Execution is server-managed: the LLM emits a JSON request, and the MCP Server translates it into real POST/GET calls.',
            },
            {
              id: 'b',
              label: 'The LLM directly opens raw TCP connections to the CRM database without middleware.',
              explanation:
                'Incorrect. LLMs cannot directly manage authenticated network calls; the MCP Server handles translation and auth.',
            },
            {
              id: 'c',
              label: 'The MCP Server rewrites the Skill.md description so the LLM guesses the CRM response.',
              explanation:
                'Incorrect. MCP Servers execute live API calls to return factual tool responses rather than asking the LLM to guess.',
            },
            {
              id: 'd',
              label: 'The user manually copies POST requests from chat into curl and pastes back the output.',
              explanation:
                'Incorrect. Automating that server-managed bridge is the entire purpose of running an MCP Server.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 11 · Course 15' }],
        },
        {
          id: 'ai-c15-q5',
          category: 'anti-pattern',
          prompt:
            'An architecture committee insists on standardizing exclusively on either MCP Servers or Skills and banning the other across the company. Why is this a counterproductive mandate?',
          options: [
            {
              id: 'a',
              label: 'Because MCP Servers cannot run locally while Skills are strictly closed-source tools.',
              explanation:
                'Incorrect. Both MCP Servers and Skills are open-source, widely adopted, and capable of running locally on a developer’s machine.',
            },
            {
              id: 'b',
              label: 'Because Skills automatically authenticate OAuth tokens while MCP only edits Excel files.',
              explanation:
                'Incorrect. This reverses their roles: MCP manages permissioned API auth, while Skills excel at reusable workflows like Excel cleanup.',
            },
            {
              id: 'c',
              label: 'Because neither standard is open-source, forcing teams to license both from one vendor.',
              explanation:
                'Incorrect. Both standards are open-source and widely adopted across the AI ecosystem.',
            },
            {
              id: 'd',
              label: 'Because they are complementary—agents pair MCP for secure data with Skills for workflow logic.',
              explanation:
                'Correct. Robust production agents combine MCP Servers for controlled external data access and Skills for reusable execution logic.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 11 · Course 15' }],
        },
      ],
    },
  },

  // ─── COURSE 16 (Panel 28) ───
  {
    ...AI_COURSE_MAP[16],
    productBuilderWhy:
      'Connecting every MCP server you can find sounds clean on paper—until a single 80-tool GitHub server burns 55,000 tokens before your agent even says hello. Knowing the real token-tax math and benchmark trade-offs between native CLI commands and MCP servers lets product builders cut latency and inference spend without sacrificing security or capability.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'CLI vs. MCP: Token Tax, Real-World Benchmarks & Governance',
      caption:
        'Inspect where zero-token CLI commands crush MCP on speed and cost, and where MCP’s headless abstractions, OAuth handling, and audit trails decisively win.',
      formula: 'Best Agent Stack = Native CLI (0 Schema Tokens for Files & Git) + Selective MCP (Headless Web, OAuth & Governance)',
      leftColumnTitle: 'Native CLI (Terminal Commands)',
      rightColumnTitle: 'MCP (Structured Tool Servers)',
      nodes: [
        {
          id: 'c16-cli',
          label: 'CLI: Zero Schema Tax',
          sublabel: 'ls, cat, grep, git baked into pre-training',
          badge: '0 Tokens',
          tone: 'emerald',
          detail:
            'Because LLMs are trained on massive volumes of StackOverflow posts and documentation, they already know Unix tools and Git flags natively. Running `cat notes.md`, `grep -n "agent" *.md`, `git log`, and `git status` costs zero upfront schema tokens and pipes together cleanly.',
        },
        {
          id: 'c16-tax',
          label: 'MCP: The Schema Token Tax',
          sublabel: '~2K tokens (File System) to ~55K tokens (GitHub)',
          badge: 'Upfront Cost',
          tone: 'rose',
          detail:
            'Every MCP tool requires a JSON Name, Description, and Schema loaded into context before execution begins. A File System MCP server (~13 tools: read-file, search-file, +11) adds ~2,000 tokens; a GitHub MCP server with 80 tools injects ~55,000 tokens before the agent does any work.',
        },
        {
          id: 'c16-web',
          label: 'Benchmark Flip: JS-Heavy Web Fetching',
          sublabel: 'curl panic (minutes) vs. fetch-url (2 seconds)',
          badge: 'MCP Win',
          tone: 'sky',
          detail:
            'Asked to read a modern JS-heavy page (modelcontextprotocol.io), the CLI agent ran `curl -s [url] | head 200`, got a raw JS bundle, panicked, and wasted minutes writing Python scripts to strip HTML and locate JSON. The MCP agent called a headless-browser `fetch-url` tool and solved it in 2 seconds.',
        },
        {
          id: 'c16-gov',
          label: 'OAuth & Enterprise Governance',
          sublabel: 'Automatic token refresh, RBAC & audit trails',
          badge: 'Enterprise',
          tone: 'violet',
          detail:
            'MCP servers automatically manage complex OAuth tokens, refresh lifecycles, and channel IDs—workflows that break easily when scripted manually via CLI. Equally important, MCP lets enterprises enforce per-user access controls and audit trails cleanly at the server layer.',
        },
      ],
      rows: [
        {
          dimension: 'Upfront Token Tax',
          left: 'Zero schema tokens—command syntax and flags are already baked into LLM training',
          right: 'High schema overhead: ~2K tokens (File System) up to ~55K tokens (80-tool GitHub MCP)',
          tone: 'rose',
        },
        {
          dimension: 'File & Text Tasks',
          left: 'Wins easily: instantly pipes `cat notes.md` and `grep -n "agent" *.md` cheaply and fast',
          right: 'Requires loading 13+ tool schemas (`read-file`, `search-file`, +11) for basic file reads',
          tone: 'emerald',
        },
        {
          dimension: 'Git Operations',
          left: 'Wins easily: runs `git log` and `git status` natively with zero schema overhead',
          right: 'GitHub MCP forces loading 80 tool definitions (~55K tokens) just for simple version checks',
          tone: 'amber',
        },
        {
          dimension: 'JS-Heavy Web Pages',
          left: 'Struggles: `curl` fetches raw JS bundles, triggering minutes of fragile Python workarounds',
          right: 'Wins decisively: dedicated headless-browser `fetch-url` tool renders cleanly in 2 seconds',
          tone: 'sky',
        },
        {
          dimension: 'Auth & Governance',
          left: 'Manual credential handling in scripts is brittle; harder to enforce centralized audit logs',
          right: 'Automates OAuth token refreshes, channel IDs, per-user access controls, and server audit trails',
          tone: 'violet',
        },
      ],
    },
    sections: [
      {
        id: 'c16-s1',
        heading: 'Two Ways Agents Touch the Outside World',
        badge: 'Core Contrast',
        body: 'Modern agents primarily interact with external tools through two mechanisms: native Command Line Interface (CLI) commands or structured Model Context Protocol (MCP) servers.',
        bullets: [
          'CLI (Command Line Interface): Runs standard terminal binaries like ls, cat, grep, and git. Because LLMs were trained on vast quantities of StackOverflow answers and manuals, they already know the exact flags without extra instructions.',
          'MCP (Model Context Protocol): Connects to dedicated servers exposing structured tools (like read-file or search-file). Every tool’s Name, Description, and JSON input/output schema must be injected into the context window before the model can invoke it.',
        ],
      },
      {
        id: 'c16-s2',
        heading: 'The Token Tax & Benchmarks Where CLI Wins',
        badge: 'CLI Advantage',
        body: 'Developers rightly question whether MCP introduces unnecessary bloat when standard terminal utilities already exist—and the token math makes the trade-off unmistakable.',
        bullets: [
          'The Schema Token Tax: Connecting a File System MCP server injects roughly 2,000 tokens of schema data (read-file, search-file, plus 11 more tools). Connecting a full GitHub MCP server with 80 tools burns roughly 55,000 tokens before the agent executes a single task.',
          'File & Text Processing Test: Asked to inspect notes.md and search for "agent" across Markdown files, the CLI agent instantly piped cat and grep—fast, cheap, and zero schema tokens.',
          'Git Operations Test: Checking commits and repository status with git log and git status worked flawlessly via CLI, avoiding the 80-tool / 55K-token GitHub MCP overhead.',
        ],
      },
      {
        id: 'c16-s3',
        heading: 'Benchmarks & Governance Where MCP Wins Decisively',
        badge: 'MCP Advantage',
        body: 'Despite the token tax, raw CLI tools hit sharp walls whenever tasks require rich runtime abstractions, managed credentials, or enterprise compliance.',
        bullets: [
          'Dynamic Web Browsing Test: Asked to fetch a modern, JavaScript-heavy page (modelcontextprotocol.io), the CLI agent ran curl, received an unrendered JS bundle, panicked, and spent minutes writing custom Python scripts to strip HTML and hunt for JSON. The MCP agent called a headless-browser fetch-url tool and succeeded in 2 seconds.',
          'Managed Authentication: MCP servers handle OAuth flows, token refreshes, and channel IDs automatically instead of leaving error-prone credential scripts to the agent.',
          'Enterprise Governance: Organizations can enforce per-user access controls and centralized audit trails cleanly at the MCP server layer.',
        ],
      },
      {
        id: 'c16-s4',
        heading: 'The Big Takeaway: Hybrid Tool Routing',
        badge: 'Decision Rule',
        body: 'High-performing agent products do not pick CLI or MCP dogmatically—they combine both side-by-side based on task complexity and governance requirements.',
        callout: {
          label: 'Practical Routing Split',
          text: 'Default to CLI for established developer tasks (file manipulation, text search, scripting, and Git) to keep token cost at zero and execution snappy. Reach for MCP when you need complex abstractions (like headless browsing), automated OAuth management, or enterprise-grade access control and audit logs.',
          tone: 'gold',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Pay the MCP Token Tax Only Where Abstraction or Governance Pays Back',
      rule: 'Use zero-token CLI commands for local file, text, and Git work, and reserve MCP servers for complex headless abstractions, OAuth-protected SaaS APIs, and server-enforced enterprise audit trails.',
      watchOut:
        'Blindly attaching massive 80-tool MCP servers (~55K tokens upfront) to every session silently inflates inference bills and crowds out working context before the user’s first turn finishes.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c16-q1',
          category: 'conceptual',
          prompt: 'Why does invoking native CLI commands like cat, grep, and git incur zero upfront schema token tax compared to MCP servers?',
          options: [
            {
              id: 'a',
              label: 'LLMs already learned standard CLI syntax and flags during pre-training on web docs.',
              explanation:
                'Correct. Pre-training on StackOverflow and technical docs bakes CLI syntax into model weights, requiring zero JSON schema injection.',
            },
            {
              id: 'b',
              label: 'CLI binaries automatically compress every JSON tool schema into a single input token.',
              explanation:
                'Incorrect. CLI tools do not send compressed JSON schemas; the model simply generates terminal commands from existing training knowledge.',
            },
            {
              id: 'c',
              label: 'Terminal commands run outside the LLM completely and never consume output tokens either.',
              explanation:
                'Incorrect. The model still generates command strings and reads command outputs; the zero-token savings refers specifically to upfront schema definitions.',
            },
            {
              id: 'd',
              label: 'Operating systems ban JSON-RPC messages from passing through local terminal shells.',
              explanation:
                'Incorrect. Local MCP servers commonly run over stdio in the OS; CLI saves tokens because no tool schema catalog must be preloaded.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 28 · Course 16' }],
        },
        {
          id: 'ai-c16-q2',
          category: 'scenario',
          prompt:
            'A coding agent only needs to run git status, inspect recent commits, and search local Markdown files. What happens if you wire up a full 80-tool GitHub MCP server instead of native CLI?',
          contextBox: {
            label: 'Token Budget Audit',
            content: 'File System MCP ≈ 2,000 tokens; GitHub MCP (80 tools) ≈ 55,000 tokens loaded upfront.',
          },
          options: [
            {
              id: 'a',
              label: 'The GitHub MCP server eliminates all token usage by running git commands inside OAuth.',
              explanation:
                'Incorrect. Connecting the GitHub MCP server injects massive schema overhead rather than eliminating token consumption.',
            },
            {
              id: 'b',
              label: 'CLI fails on local Markdown searches because grep cannot inspect plain text files.',
              explanation:
                'Incorrect. In real-world benchmarks, `cat` and `grep` handled Markdown inspection instantly and far more cheaply than MCP.',
            },
            {
              id: 'c',
              label: 'You pay roughly 55,000 tokens of schema overhead before executing basic Git checks.',
              explanation:
                'Correct. Loading 80 GitHub MCP tool definitions burns ~55K tokens upfront, whereas `git log` and `git status` cost zero schema tokens.',
            },
            {
              id: 'd',
              label: 'MCP compresses all 80 GitHub endpoints to under 200 tokens for every single prompt.',
              explanation:
                'Incorrect. The real benchmark cited in the panel shows 80 GitHub MCP tools consuming ~55,000 tokens of context window.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 28 · Course 16' }],
        },
        {
          id: 'ai-c16-q3',
          category: 'scenario',
          prompt:
            'In the real-world benchmark fetching a modern JavaScript-heavy website (modelcontextprotocol.io), why did the MCP agent finish in 2 seconds while the CLI agent struggled for minutes?',
          options: [
            {
              id: 'a',
              label: 'Because curl is legally blocked from downloading any HTML files on local developer laptops.',
              explanation:
                'Incorrect. curl downloaded the initial payload fine—the problem was that the site rendered via client-side JavaScript.',
            },
            {
              id: 'b',
              label: 'Because the MCP agent skipped the network completely and recited the page from training.',
              explanation:
                'Incorrect. The MCP agent actively fetched the live webpage using a dedicated server-side headless browser tool.',
            },
            {
              id: 'c',
              label: 'Because Python scripts cannot parse JSON payloads when invoked from a Unix terminal.',
              explanation:
                'Incorrect. Python can parse JSON, but reverse-engineering raw JS bundles manually took minutes of brittle trial and error.',
            },
            {
              id: 'd',
              label: 'Because curl returned a raw JS bundle while MCP called a headless-browser fetch-url tool.',
              explanation:
                'Correct. CLI panicked on the raw JS bundle and wrote custom scripts, while MCP’s dedicated headless fetch-url solved it cleanly in 2 seconds.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 28 · Course 16' }],
        },
        {
          id: 'ai-c16-q4',
          category: 'conceptual',
          prompt: 'Beyond complex abstractions like headless browsing, which two enterprise requirements strongly favor MCP over raw CLI scripts?',
          options: [
            {
              id: 'a',
              label: 'Zero upfront schema tokens and faster piping of Unix commands like cat and grep.',
              explanation:
                'Incorrect. Zero schema tokens and native Unix piping are the signature strengths of CLI, not MCP.',
            },
            {
              id: 'b',
              label: 'Automated OAuth token refreshes plus server-level per-user access controls and audit trails.',
              explanation:
                'Correct. MCP handles complex OAuth lifecycles automatically and enforces per-user permissions and audit trails at the server layer.',
            },
            {
              id: 'c',
              label: 'Direct hardware GPU overclocking and removing the need for HTTPS encryption entirely.',
              explanation:
                'Incorrect. MCP is a tool integration protocol and has nothing to do with GPU overclocking or disabling HTTPS.',
            },
            {
              id: 'd',
              label: 'Eliminating all backend APIs and replacing enterprise identity providers with shell scripts.',
              explanation:
                'Incorrect. MCP wraps APIs and integrates with enterprise auth rather than replacing identity providers with brittle shell scripts.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 28 · Course 16' }],
        },
        {
          id: 'ai-c16-q5',
          category: 'anti-pattern',
          prompt:
            'After seeing the 55K-token GitHub MCP figure, an engineering lead proposes banning MCP entirely and forcing every agent to use raw CLI commands for all integrations. What breaks first?',
          options: [
            {
              id: 'a',
              label: 'Local file reads and git status checks slow down dramatically without JSON tool schemas.',
              explanation:
                'Incorrect. Local file operations and basic Git commands are actually where CLI excels over MCP.',
            },
            {
              id: 'b',
              label: 'LLMs immediately forget how to invoke ls, cat, and grep without an active MCP server.',
              explanation:
                'Incorrect. Standard Unix commands are already embedded in LLM pre-training weights and need no MCP server.',
            },
            {
              id: 'c',
              label: 'Dynamic web tasks, OAuth token lifecycles, and centralized audit controls become brittle.',
              explanation:
                'Correct. Pure CLI breaks down on complex JS abstractions, manual OAuth refreshes, and server-enforced enterprise governance.',
            },
            {
              id: 'd',
              label: 'Agents can no longer execute shell pipelines because bash requires an MCP Host wrapper.',
              explanation:
                'Incorrect. Shell pipelines run natively through CLI without requiring an MCP server wrapper.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 28 · Course 16' }],
        },
      ],
    },
  },

  // ─── COURSE 17 (Panel 07) ───
  {
    ...AI_COURSE_MAP[17],
    productBuilderWhy:
      'RAG lets agents read your knowledge base, but autonomous agents also need to save the scripts, playbooks, and reports they create—without accidentally wiping production directories when they hallucinate or suffer a prompt injection. Agentic Storage over MCP gives product builders persistent write capabilities protected by three non-negotiable safety layers.',
    diagram: {
      kind: 'layered-stack',
      title: 'Agentic Storage Stack: From Volatile RAM to Governed MCP Persistence',
      caption:
        'Click each layer to trace why LLMs forget across sessions, why RAG is read-only, how MCP standardizes file operations, and which three safety layers protect writes.',
      formula: 'Stateless LLM (Volatile RAM) → MCP Host & JSON-RPC → MCP Storage Server (list/read/write) → 3 Safety Layers',
      nodes: [
        {
          id: 'c17-ram',
          label: 'Stateless LLM & Volatile Context Window',
          sublabel: 'Acts like computer RAM—wipes clean on reset',
          badge: 'Bottleneck',
          tone: 'rose',
          detail:
            'Large Language Models are fundamentally stateless. Their active context window behaves like volatile RAM: once a session ends or the window fills up, the agent loses all memory of prior actions and generated artifacts (the Reset Problem).',
        },
        {
          id: 'c17-rag',
          label: 'Read-Only RAG Boundary',
          sublabel: 'Vector DB retrieval solves reading, not writing',
          badge: 'Read Only',
          tone: 'amber',
          detail:
            'Retrieval-Augmented Generation (RAG) links LLMs to vector databases to ingest reference knowledge. However, RAG is strictly read-only—it cannot persist the code, generated scripts, or operational playbooks an autonomous agent produces.',
        },
        {
          id: 'c17-mcp-host',
          label: 'MCP Host & JSON-RPC Protocol',
          sublabel: 'Uniform Resources & Tools contract for storage',
          badge: 'Protocol',
          tone: 'sky',
          detail:
            'Agentic Storage bridges the gap via the Model Context Protocol. The AI application (MCP Host) communicates with storage connectors over standardized JSON-RPC messages rather than custom vendor storage SDKs.',
        },
        {
          id: 'c17-mcp-server',
          label: 'MCP Storage Server & Multi-Backend Layer',
          sublabel: 'list_directory, read_file, write_file over Object / Block / NAS',
          badge: 'Storage API',
          tone: 'emerald',
          detail:
            'The MCP Server hides whether files live in Object Storage (such as an S3 bucket), Block Storage, or Network-Attached Storage (NAS / local filesystem), exposing simple primitive Tools: list_directory, read_file, and write_file.',
        },
        {
          id: 'c17-safety',
          label: '3 Mandatory Safety & Security Layers',
          sublabel: 'Immutable Versioning, Sandboxing & Intent Validation',
          badge: 'Defense',
          tone: 'violet',
          detail:
            'Granting write access invites hallucinated deletions and the "confused deputy" attack. Agentic Storage requires: (1) Immutable Versioning (no permanent deletes; every change creates a rollback version), (2) Sandboxing (strict directory/operation boundaries), and (3) Intent Validation (policy check on an explicit reasoning chain before high-impact operations).',
        },
      ],
    },
    sections: [
      {
        id: 'c17-s1',
        heading: 'The AI Memory Bottleneck & Why RAG Is Not Enough',
        badge: 'Core Problem',
        body: 'Out of the box, LLMs are stateless prediction engines whose entire working state lives inside a finite context window that behaves like volatile RAM.',
        bullets: [
          'The Reset Problem: The moment a session terminates or the context window overflows, the agent forgets its previous steps and loses unsaved work.',
          'The Read-Only Limit of RAG: RAG connects models to vector databases for search, but RAG is strictly read-only. It solves how agents ingest knowledge, not how autonomous agents save generated scripts, code, or playbooks.',
        ],
      },
      {
        id: 'c17-s2',
        heading: 'Standardizing Persistent Storage Access via MCP',
        badge: 'Architecture',
        body: 'Agentic Storage uses the Model Context Protocol (MCP) to give agents a uniform, storage-agnostic interface for reading and persisting files.',
        bullets: [
          'JSON-RPC Bridge: The AI application (MCP Host) sends standardized JSON-RPC requests to a storage MCP Server.',
          'Backend Abstraction: The MCP Server conceals underlying storage differences—whether data sits in Object Storage (like an S3 bucket), Block Storage, or NAS / local file systems.',
          'Actionable Primitives: Instead of learning cloud-specific SDKs, the agent calls uniform server-exposed tools like list_directory, read_file, and write_file.',
        ],
      },
      {
        id: 'c17-s3',
        heading: 'Three Mandatory Safety Layers Against Write Risks',
        badge: 'Security',
        body: 'Giving an autonomous agent write access to enterprise storage introduces severe failure modes—including accidental hallucinations and the "confused deputy" problem, where an attacker tricks a privileged agent into running destructive commands. Three safety layers are mandatory:',
        bullets: [
          'Immutable Versioning: Agents cannot permanently delete data. Every write or delete simply creates a new version or archives the file, preserving a complete, rollback-capable audit trail.',
          'Sandboxing: Agents are strictly confined to designated directories and allowed operations, blocking access to critical system binaries or unauthorized enterprise data.',
          'Intent Validation: Before high-impact operations (such as deleting a file), the storage layer forces the agent to emit a "reasoning chain" explaining why the action is necessary and validates that intent against established policy first.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Pair Write-Capable MCP Storage with Zero-Permanent-Delete Guardrails',
      rule: 'Expose persistent storage through an MCP Server (list_directory, read_file, write_file) backed by Immutable Versioning, directory Sandboxing, and policy-checked Intent Validation.',
      watchOut:
        'Never grant an agent raw permanent-delete permissions or unrestricted filesystem paths—one hallucination or confused-deputy prompt injection can wipe irreplaceable production state.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c17-q1',
          category: 'conceptual',
          prompt: 'Why can standard Retrieval-Augmented Generation (RAG) alone not solve the Reset Problem for autonomous agents producing work artifacts?',
          options: [
            {
              id: 'a',
              label: 'Because RAG vector databases automatically wipe every indexed record every ten minutes.',
              explanation:
                'Incorrect. Vector databases persist indexed documents long-term; the bottleneck is that RAG only supports reading.',
            },
            {
              id: 'b',
              label: 'Because RAG is strictly read-only and cannot save scripts, code, or playbooks agents create.',
              explanation:
                'Correct. RAG solves ingesting external data, but autonomous agents need write-capable storage to persist their own outputs.',
            },
            {
              id: 'c',
              label: 'Because RAG disables the LLM’s context window so it cannot read previous prompt history.',
              explanation:
                'Incorrect. RAG injects retrieved chunks into the context window rather than disabling working memory.',
            },
            {
              id: 'd',
              label: 'Because RAG requires Object Storage buckets that forbid semantic vector similarity search.',
              explanation:
                'Incorrect. RAG runs semantic search over vector databases; its architectural limit here is read-only access.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 07 · Course 17' }],
        },
        {
          id: 'ai-c17-q2',
          category: 'conceptual',
          prompt: 'How does an MCP Storage Server simplify agent access across Object Storage (S3), Block Storage, and NAS backends?',
          options: [
            {
              id: 'a',
              label: 'It converts every S3 bucket and NAS mount into an in-memory volatile RAM prompt cache.',
              explanation:
                'Incorrect. The entire goal of Agentic Storage is durable persistence beyond volatile RAM context windows.',
            },
            {
              id: 'b',
              label: 'It forces the LLM to memorize separate vendor cloud SDKs for each storage tier manually.',
              explanation:
                'Incorrect. MCP eliminates the need for agents to know backend-specific storage SDKs.',
            },
            {
              id: 'c',
              label: 'It disables all file writes so every storage backend behaves identically to read-only RAG.',
              explanation:
                'Incorrect. MCP Storage specifically adds controlled write capabilities such as write_file.',
            },
            {
              id: 'd',
              label: 'It hides backend complexity behind uniform JSON-RPC tools like read_file and write_file.',
              explanation:
                'Correct. The MCP Server abstracts Object, Block, and NAS storage behind standard primitives like list_directory, read_file, and write_file.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 07 · Course 17' }],
        },
        {
          id: 'ai-c17-q3',
          category: 'scenario',
          prompt:
            'A malicious instruction hidden in an external support ticket tricks your privileged agent into issuing a delete command against a customer billing archive. Which attack pattern occurred, and which layer prevents irreversible data loss?',
          contextBox: {
            label: 'Security Incident',
            content: 'An untrusted input hijacks a legitimate agent that holds write permissions to shared storage.',
          },
          options: [
            {
              id: 'a',
              label: 'The confused deputy problem—mitigated by Immutable Versioning that archives instead of wiping.',
              explanation:
                'Correct. Tricking a privileged agent is the confused deputy problem, and Immutable Versioning removes permanent deletion so every change is rollback-capable.',
            },
            {
              id: 'b',
              label: 'The Reset Problem—mitigated by expanding the LLM context window to two million tokens.',
              explanation:
                'Incorrect. Larger volatile context windows do not prevent hijacked write commands or protect stored files from deletion.',
            },
            {
              id: 'c',
              label: 'The schema token tax—mitigated by switching from JSON-RPC to raw unauthenticated SSH.',
              explanation:
                'Incorrect. Raw unauthenticated SSH would dramatically worsen security rather than mitigating confused-deputy attacks.',
            },
            {
              id: 'd',
              label: 'The vector drift issue—mitigated by re-embedding all billing files inside a read-only DB.',
              explanation:
                'Incorrect. Re-embedding documents does not address a write-capable agent being tricked into deleting storage.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 07 · Course 17' }],
        },
        {
          id: 'ai-c17-q4',
          category: 'conceptual',
          prompt: 'How does the Intent Validation safety layer guard high-impact storage operations such as deleting a file?',
          options: [
            {
              id: 'a',
              label: 'It silently grants root filesystem access whenever the agent specifies a short file path.',
              explanation:
                'Incorrect. Restricting directory access is handled by Sandboxing, and silent root access violates every safety rule.',
            },
            {
              id: 'b',
              label: 'It automatically overwrites previous file versions without keeping any historical audit log.',
              explanation:
                'Incorrect. Overwriting without history contradicts Immutable Versioning and weakens auditability.',
            },
            {
              id: 'c',
              label: 'It requires a reasoning chain explaining why the action is needed, checked against policy.',
              explanation:
                'Correct. Intent Validation forces the agent to justify high-impact operations via a reasoning chain validated against rules before execution.',
            },
            {
              id: 'd',
              label: 'It replaces JSON-RPC tool calls with natural-language chat messages sent straight to NAS.',
              explanation:
                'Incorrect. Storage hardware does not parse raw chat; Intent Validation adds a policy gate inside the storage layer.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 07 · Course 17' }],
        },
        {
          id: 'ai-c17-q5',
          category: 'anti-pattern',
          prompt:
            'A team mounts the entire host root filesystem into an MCP Storage Server so their agent can "flexibly find whatever files it needs." Which mandatory safety layer did they violate?',
          options: [
            {
              id: 'a',
              label: 'Dynamic Self-Discovery, because agents cannot list directories unless root is mounted.',
              explanation:
                'Incorrect. Dynamic Self-Discovery queries MCP tool schemas and works cleanly inside tightly scoped directories.',
            },
            {
              id: 'b',
              label: 'Read-Only RAG Indexing, because vector databases require full host binary write access.',
              explanation:
                'Incorrect. Vector databases never require exposing host system binaries to an agent’s write tools.',
            },
            {
              id: 'c',
              label: 'Volatile RAM Compaction, because root mounts overflow the context window immediately.',
              explanation:
                'Incorrect. Mounting root is primarily a security isolation breach, not a context-compaction mechanism.',
            },
            {
              id: 'd',
              label: 'Sandboxing, which restricts agents to specific directories away from critical system binaries.',
              explanation:
                'Correct. Sandboxing confines agents to approved directories and operations so they cannot reach system binaries or unauthorized enterprise data.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 07 · Course 17' }],
        },
      ],
    },
  },

  // ─── COURSE 18 (Panel 26) ───
  {
    ...AI_COURSE_MAP[18],
    productBuilderWhy:
      'No single company will build every specialist agent your users need—booking flights, reserving hotels, and coordinating excursions requires agents built by different organizations to collaborate safely. The A2A (Agent2Agent) protocol gives product builders a web-standard blueprint for cross-agent discovery, authentication, streaming handoffs, and opaque intellectual property protection.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'A2A Protocol (Agent2Agent): 3-Stage Collaboration Lifecycle',
      caption:
        'Click each stage to trace how a Client Agent (such as a Travel Agent) discovers, authenticates with, and delegates tasks to a Remote Agent over open web standards.',
      formula: 'User → Client Agent (A2A Client) → [1. Agent Card Discovery → 2. Auth → 3. JSON-RPC / SSE / Artifacts] → Remote Agent',
      nodes: [
        {
          id: 'c18-discovery',
          label: 'Stage 1: Discovery (Agent Card)',
          sublabel: 'Remote Agent publishes JSON metadata card',
          badge: 'Stage 1',
          tone: 'sky',
          detail:
            'How does a Travel Client Agent learn what a Flight, Hotel, or Excursion Remote Agent can do? Each Remote Agent (A2A Server) publishes a standardized JSON Agent Card advertising its identity, capabilities, skills, service endpoint URL, and authentication requirements.',
        },
        {
          id: 'c18-auth',
          label: 'Stage 2: Authentication',
          sublabel: 'Handshake per Agent Card security scheme',
          badge: 'Stage 2',
          tone: 'emerald',
          detail:
            'Before any task is delegated, the Client Agent authenticates with the Remote Agent using the exact security scheme specified in the Agent Card. Upon successful verification, the Remote Agent grants authorization.',
        },
        {
          id: 'c18-handoff',
          label: 'Stage 3a: JSON-RPC 2.0 Task Handoff',
          sublabel: 'Structured task assignment over HTTPS',
          badge: 'Stage 3a',
          tone: 'violet',
          detail:
            'The Client Agent sends a structured task request to the Remote Agent using JSON-RPC 2.0 over standard HTTPS. While processing, the Remote Agent can send back follow-up requests if it needs additional details from the Client Agent.',
        },
        {
          id: 'c18-streaming',
          label: 'Stage 3b: SSE Streaming Updates',
          sublabel: 'Real-time progress for long-running tasks',
          badge: 'Stage 3b',
          tone: 'amber',
          detail:
            'Many specialist agent tasks—like searching complex multi-leg flights or booking excursions—take noticeable time. A2A supports Server-Sent Events (SSE) so the Remote Agent streams continuous status updates back to the Client Agent.',
        },
        {
          id: 'c18-artifacts',
          label: 'Stage 3c: Artifacts & Opaque IP Protection',
          sublabel: 'Returns tangible outputs without exposing internals',
          badge: 'Stage 3c',
          tone: 'rose',
          detail:
            'Upon completion, the Remote Agent returns the final response along with generated Artifacts (documents, images, or structured data). Critically, A2A treats agents as "opaque"—collaborators never reveal internal memory, proprietary logic, or how their private tools work.',
        },
      ],
    },
    sections: [
      {
        id: 'c18-s1',
        heading: 'Why Multi-Vendor Agent Collaboration Needs A2A',
        badge: 'Core Problem',
        body: 'AI agents autonomously perceive, make decisions, and take actions to achieve a goal. Yet complex real-world goals—like planning an entire vacation—span multiple specialist domains such as a Flight Agent, a Hotel Agent, and an Excursion Agent orchestrated by a Travel Agent.',
        bullets: [
          'Without a common communication standard, agents built by different developers or organizations cannot easily discover, authenticate with, or delegate work to one another.',
          'A2A defines three clear participants: the User (sets the goal), the Client Agent / A2A Client (orchestrates on the user’s behalf), and the Remote Agent / A2A Server (specialist agent receiving delegated tasks).',
        ],
      },
      {
        id: 'c18-s2',
        heading: 'The 3-Stage A2A Protocol Lifecycle',
        badge: 'Protocol Flow',
        body: 'Every cross-agent collaboration in A2A follows a clean three-stage sequence built on familiar web primitives:',
        bullets: [
          'Stage 1 — Discovery: The Remote Agent publishes a JSON Agent Card containing its identity, capabilities, skills, service endpoint URL, and authentication requirements.',
          'Stage 2 — Authentication: The Client Agent authenticates against the security scheme declared in the Agent Card, and the Remote Agent grants authorization.',
          'Stage 3 — Communication: The Client Agent submits tasks using JSON-RPC 2.0 over HTTPS. The Remote Agent can ask for more details mid-task, stream live progress over SSE (Server-Sent Events) for long-running work, and deliver the final response plus generated Artifacts (documents, images, or structured data).',
        ],
      },
      {
        id: 'c18-s3',
        heading: 'Web Standardization, Opaque IP Protection & Maturity',
        badge: 'Enterprise Value',
        body: 'A2A is designed specifically to make inter-company agent ecosystems practical for enterprise adoption while acknowledging its early maturity stage.',
        bullets: [
          'Built on Proven Web Standards: Relying on HTTP/HTTPS, JSON-RPC 2.0, and SSE allows enterprises to reuse existing routing, security, and observability infrastructure.',
          'Privacy & IP Protection ("Opaque" Agents): Agents collaborate purely through task inputs, status streams, and Artifacts—never exposing their internal memory, proprietary prompts/logic, or private tool implementations.',
        ],
        callout: {
          label: 'Current State & Roadmap Reality',
          text: 'While A2A establishes a crucial common language for cross-vendor agent ecosystems, it remains in its early stages—teams adopting it should expect ongoing evolution in security standards, governance policies, and performance tuning.',
          tone: 'gold',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Expose Specialist Agents Through Opaque A2A Agent Cards',
      rule: 'Publish clear JSON Agent Cards with explicit security schemes and return structured Artifacts over JSON-RPC 2.0 and SSE so partner agents can collaborate with your system without ever seeing your proprietary internals.',
      watchOut:
        'Do not treat A2A as a finished turn-key governance framework yet—budget extra engineering rigor for security reviews, enterprise governance, and latency tuning as the standard matures.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c18-q1',
          category: 'conceptual',
          prompt: 'During Stage 1 (Discovery) of the A2A Protocol, how does a Client Agent learn what a Remote Agent can do and how to connect to it?',
          options: [
            {
              id: 'a',
              label: 'The Client Agent downloads and decompiles the Remote Agent’s proprietary source code.',
              explanation:
                'Incorrect. A2A preserves agent opacity and never shares proprietary source code or internal memory.',
            },
            {
              id: 'b',
              label: 'A human operator manually emails API keys and plain-text prompts before every request.',
              explanation:
                'Incorrect. A2A automates dynamic capability discovery rather than relying on manual human coordination per request.',
            },
            {
              id: 'c',
              label: 'The Remote Agent publishes a JSON Agent Card listing skills, endpoint URL, and auth rules.',
              explanation:
                'Correct. The JSON Agent Card advertises identity, capabilities, skills, endpoint URL, and authentication requirements.',
            },
            {
              id: 'd',
              label: 'The Client Agent broadcasts random SQL queries over raw TCP until a server responds.',
              explanation:
                'Incorrect. A2A uses structured web discovery via JSON Agent Cards over HTTPS, not raw SQL broadcasting.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 26 · Course 18' }],
        },
        {
          id: 'ai-c18-q2',
          category: 'conceptual',
          prompt: 'Which combination of web standards powers Stage 3 task assignment and long-running status updates in A2A?',
          options: [
            {
              id: 'a',
              label: 'Raw FTP file drops for task submission and periodic SMTP emails for status updates.',
              explanation:
                'Incorrect. A2A relies on modern synchronous and streaming web protocols rather than FTP and email polling.',
            },
            {
              id: 'b',
              label: 'JSON-RPC 2.0 over HTTPS for task handoffs and Server-Sent Events (SSE) for streaming.',
              explanation:
                'Correct. Client Agents assign tasks via JSON-RPC 2.0 over HTTPS and receive continuous progress via SSE streaming.',
            },
            {
              id: 'c',
              label: 'Proprietary binary UDP packets for task handoffs and local Markdown files for streaming.',
              explanation:
                'Incorrect. A core benefit of A2A is using established, widely adopted web standards—HTTP, JSON-RPC 2.0, and SSE.',
            },
            {
              id: 'd',
              label: 'Shared RAM context windows for task handoffs and direct vector DB writes for streaming.',
              explanation:
                'Incorrect. A2A agents stay opaque and communicate over HTTPS rather than sharing internal memory or vector stores.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 26 · Course 18' }],
        },
        {
          id: 'ai-c18-q3',
          category: 'scenario',
          prompt:
            'A Travel Client Agent delegates a complex itinerary booking to an external airline’s Remote Flight Agent. The airline refuses to expose its internal pricing logic or tool stack. Why does A2A still work?',
          contextBox: {
            label: 'Cross-Company Collaboration',
            content: 'Partner enterprise wants to participate in multi-agent bookings without leaking proprietary prompts or internal tools.',
          },
          options: [
            {
              id: 'a',
              label: 'A2A treats agents as opaque, exchanging tasks and Artifacts without exposing internal logic.',
              explanation:
                'Correct. Opaque collaboration is a core A2A benefit: agents solve problems jointly without revealing memory, proprietary logic, or tool code.',
            },
            {
              id: 'b',
              label: 'A2A automatically encrypts the airline’s entire SQL database and sends it to the user.',
              explanation:
                'Incorrect. A2A exchanges structured task messages and final Artifacts, never raw backend database dumps.',
            },
            {
              id: 'c',
              label: 'A2A requires both companies to merge into a single shared LLM prompt before booking.',
              explanation:
                'Incorrect. Merging prompts would destroy IP privacy; A2A keeps each organization’s agent completely independent.',
            },
            {
              id: 'd',
              label: 'A2A bypasses authentication completely so external airlines never track who requested data.',
              explanation:
                'Incorrect. Stage 2 enforces explicit authentication based on the security scheme declared in the Agent Card.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 26 · Course 18' }],
        },
        {
          id: 'ai-c18-q4',
          category: 'scenario',
          prompt:
            'Midway through booking an excursion, a Remote Agent realizes the Client Agent omitted traveler dietary restrictions and passport nationality. How does Stage 3 of A2A handle this?',
          options: [
            {
              id: 'a',
              label: 'The Remote Agent must crash immediately and delete its published JSON Agent Card.',
              explanation:
                'Incorrect. Missing details are a normal interactive step in Stage 3, not a fatal error that invalidates discovery.',
            },
            {
              id: 'b',
              label: 'The Remote Agent fabricates plausible traveler details so it can finish in one shot.',
              explanation:
                'Incorrect. Guessing missing user facts causes serious booking errors; A2A explicitly supports interactive follow-up.',
            },
            {
              id: 'c',
              label: 'The Remote Agent reaches into the Client Agent’s private memory to extract user logs.',
              explanation:
                'Incorrect. Agents are opaque in A2A and cannot inspect another agent’s private internal memory.',
            },
            {
              id: 'd',
              label: 'The Remote Agent requests additional information from the Client Agent before completing.',
              explanation:
                'Correct. During Stage 3 processing, the Remote Agent can request more details, receive the Client’s reply, and then return final Artifacts.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 26 · Course 18' }],
        },
        {
          id: 'ai-c18-q5',
          category: 'anti-pattern',
          prompt:
            'A product leadership team assumes A2A is already a battle-tested, turnkey enterprise standard that requires zero additional security, governance, or performance engineering. Why is that risky?',
          options: [
            {
              id: 'a',
              label: 'Because A2A refuses to support standard HTTPS transport or JSON-RPC message payloads.',
              explanation:
                'Incorrect. A2A is explicitly built on established HTTP/HTTPS, JSON-RPC 2.0, and SSE web standards.',
            },
            {
              id: 'b',
              label: 'Because A2A is still in early stages and needs ongoing security, governance, and tuning.',
              explanation:
                'Correct. While A2A provides a crucial common language, it is still early—security, governance, and performance tuning remain active challenges.',
            },
            {
              id: 'c',
              label: 'Because A2A cannot return tangible outputs like documents, images, or structured Artifacts.',
              explanation:
                'Incorrect. Returning final responses alongside generated Artifacts (documents, images, structured data) is built into Stage 3.',
            },
            {
              id: 'd',
              label: 'Because A2A forbids more than one Remote Agent from joining a multi-step travel workflow.',
              explanation:
                'Incorrect. Coordinating multiple specialists (Flight, Hotel, Excursion agents) is the flagship use case of A2A.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 26 · Course 18' }],
        },
      ],
    },
  },
];
