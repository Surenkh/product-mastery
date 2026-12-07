import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_2_COURSES: AiCourseContent[] = [
  // ─── COURSE 07: AI Agents vs. LLMs (Panel 02) ───
  {
    ...AI_COURSE_MAP[7],
    productBuilderWhy:
      'Teams burn months wrapping simple prompt workflows in brittle agent frameworks—or expect a raw text-predicting model to execute multi-step operations autonomously. Separating the intelligence layer from the execution layer lets product teams ship fast, low-cost features where a single LLM pass wins and reserve agent architectures for true multi-step execution.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Intelligence Layer vs. Autonomous Execution Layer',
      caption:
        'Click any architectural capability or real-world scenario below to compare a stateless LLM call against a goal-driven AI Agent.',
      formula: 'AI Agent = LLM (Brain) + Memory + Goals + Decision Logic + Tool/API Access + Actions',
      leftColumnTitle: 'LLM (Intelligence Layer)',
      rightColumnTitle: 'AI Agent (Execution Layer)',
      rows: [
        {
          dimension: 'Single-Step Tasks',
          left: '✓ Ideal — answers questions and generates text in one fast pass',
          right: '✗ Overkill — loop planning adds unnecessary latency and failure surface',
          tone: 'emerald',
        },
        {
          dimension: 'Multi-Step Workflows',
          left: '✗ Not native — predicts next tokens once and stops without looping',
          right: '✓ Ideal — plans, reasons, and chains multiple steps until goal completion',
          tone: 'violet',
        },
        {
          dimension: 'Tool & API Access',
          left: '✗ Isolated — generates text outputs but cannot call external systems',
          right: '✓ Built-in — searches the web, runs code, queries databases, and sends messages',
          tone: 'sky',
        },
        {
          dimension: 'Execution Speed',
          left: '✓ Fast — single inference pass with predictable latency',
          right: '✗ Slower — multi-turn reasoning, tool execution, and verification cycles',
          tone: 'amber',
        },
        {
          dimension: 'System Complexity',
          left: 'Low — prompt engineering and direct response handling',
          right: 'Medium – High — memory state, decision logic, tool permissions, and error recovery',
          tone: 'rose',
        },
      ],
      nodes: [
        {
          id: 'llm-brain',
          label: 'LLM: Intelligence Layer',
          sublabel: 'Next-token prediction engine',
          badge: 'Stateless',
          tone: 'emerald',
          detail:
            'Models like GPT-5 are trained on massive text corpora to understand and generate human language. They predict the next token based on context. Alone, an LLM never takes actions—it generates text outputs all in one go.',
        },
        {
          id: 'agent-execution',
          label: 'AI Agent: Execution Layer',
          sublabel: 'LLM + 5 operational pillars',
          badge: 'Autonomous',
          tone: 'violet',
          detail:
            'An AI Agent uses an LLM as its brain and layers on five capabilities: memory, goals, decision logic, tool/API access, and the ability to take actions. Instead of only generating text, it plans, decides, and executes tasks autonomously.',
        },
        {
          id: 'scenario-content',
          label: 'Scenario: Content vs. Research',
          sublabel: 'Blog post vs. competitor brief',
          badge: 'Workflow 1',
          tone: 'sky',
          detail:
            'Use a standalone LLM for writing a blog post in a single pass. Upgrade to an AI Agent when the workflow requires researching competitors across the web, compiling structured data, and emailing a finished report.',
        },
        {
          id: 'scenario-engineering',
          label: 'Scenario: Snippets vs. Shipping',
          sublabel: 'Code snippet vs. GitHub deploy',
          badge: 'Workflow 2',
          tone: 'amber',
          detail:
            'A standalone LLM excels at generating isolated code snippets on demand. An AI Agent handles the full delivery loop: debugging failing logic, running automated test suites, and deploying verified code to GitHub.',
        },
        {
          id: 'scenario-finance',
          label: 'Scenario: Financial Forecast',
          sublabel: 'Simple Q&A vs. 4-step pipeline',
          badge: 'Workflow 3',
          tone: 'lime',
          detail:
            'LLM scope: answering a simple question over pasted financial data. Agent scope: Pull live data → Run forecast model → Generate chart → Send executive email without manual copy-pasting.',
        },
        {
          id: 'scenario-incident',
          label: 'Scenario: Incident Response',
          sublabel: 'Error lookup vs. ops resolution',
          badge: 'Workflow 4',
          tone: 'rose',
          detail:
            'LLM scope: answering "What does this error code mean?" Agent scope: Detect error → Identify root cause → Resolve error → Notify the operations team → Generate a post-incident report.',
        },
      ],
    },
    sections: [
      {
        id: 'c07-layers',
        heading: 'Intelligence Layer vs. Autonomous Execution Layer',
        badge: 'Core Model',
        body: 'Large Language Models (LLMs) such as GPT-5 are reasoning and text-generation engines trained on massive text datasets to predict the next token given context. By themselves, they sit behind a strict boundary: they produce outputs, never side effects in external systems.',
        bullets: [
          'LLM = Intelligence Layer: answers questions, summarizes information, and drafts text or code in a single inference pass.',
          'AI Agent = Execution Layer: wraps the LLM brain with five additions—memory, goals, decision logic, tool/API access, and the ability to take actions.',
          'Operational shift: an agent does not stop after writing a suggestion; it plans a sequence, invokes tools, observes results, and drives toward a defined goal.',
        ],
        callout: {
          label: 'Product Architecture Rule',
          text: 'Every AI Agent contains an LLM, but most LLM features do not need to be agents. Treat the LLM as the intelligence layer and add the execution layer only when external action is required.',
          tone: 'violet',
        },
      },
      {
        id: 'c07-matrix',
        heading: 'Reading the Five-Axis Capability Matrix',
        badge: 'Trade-Offs',
        body: 'Choosing between a direct LLM call and an agent comes down to five operational axes: single-step fit, multi-step orchestration, tool/API access, response speed, and engineering complexity.',
        bullets: [
          'Where LLMs win decisively: single-step tasks, low latency (speed), and low engineering complexity.',
          'Where AI Agents win decisively: multi-step reasoning loops and live tool/API execution (web search, code runners, external services).',
          'Hidden cost of over-engineering: putting a medium-to-high complexity agent loop on a single-step drafting task slows down responses and introduces multi-turn failure modes.',
        ],
      },
      {
        id: 'c07-scenarios',
        heading: 'Four Side-by-Side Product Scenarios',
        badge: 'Field Patterns',
        body: 'Across writing, software delivery, finance, and operations, the exact boundary between an LLM feature and an Agent feature becomes unmistakable when you map user effort.',
        bullets: [
          'Content & Research: Writing a blog post is an LLM task; researching competitors, compiling data, and emailing a report requires an Agent.',
          'Software Engineering: Generating code snippets is an LLM task; debugging, testing, and deploying code to GitHub requires an Agent.',
          'Financial Forecast: Answering a simple question over pasted numbers is an LLM task; pulling data, running a model, generating a chart, and sending an email requires an Agent.',
          'Incident Response: Explaining an error code is an LLM task; detecting the error, identifying root cause, resolving it, notifying operations, and generating a report requires an Agent.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Default to an LLM; Escalate to an Agent on Action',
      rule: 'Use a direct LLM call for single-step, latency-sensitive text or reasoning tasks. Introduce an AI Agent only when the user outcome requires multi-step planning, memory, and live tool or API execution.',
      watchOut:
        'Wrapping a simple "draft this email" or "explain this error code" feature in an autonomous agent loop multiplies latency, token spend, and reliability risk without improving output quality.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c07-q1',
          category: 'conceptual',
          prompt:
            'In product architecture terms, what is the cleanest distinction between a standalone LLM and an AI Agent?',
          options: [
            {
              id: 'a',
              label:
                'An LLM provides the intelligence layer for language outputs, while an AI Agent adds an autonomous execution layer.',
              explanation:
                'Correct. An LLM predicts tokens to reason and generate text, whereas an AI Agent builds memory, goals, decision logic, and tool execution on top of that intelligence.',
            },
            {
              id: 'b',
              label:
                'An LLM handles structured database tables exclusively, while an AI Agent processes unstructured text documents.',
              explanation:
                'Incorrect. LLMs specialize in unstructured text generation, and agents extend LLMs with tools and workflows rather than splitting by table versus text format.',
            },
            {
              id: 'c',
              label:
                'An LLM executes multi-step API calls in parallel, while an AI Agent restricts itself to single-turn chat replies.',
              explanation:
                'Incorrect. This reverses the two concepts: standalone LLMs generate single-pass outputs without actions, whereas agents execute multi-step tool and API workflows.',
            },
            {
              id: 'd',
              label:
                'An LLM replaces traditional model weights at runtime, while an AI Agent eliminates the need for language models.',
              explanation:
                'Incorrect. AI Agents rely on an LLM as their reasoning brain rather than replacing language models, and LLMs do not rewrite their own weights at runtime.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 02 · Course 07' }],
        },
        {
          id: 'ai-c07-q2',
          category: 'conceptual',
          prompt:
            'Which set of additions transforms a standalone LLM brain into a full autonomous AI Agent?',
          options: [
            {
              id: 'a',
              label:
                'Larger pre-training text corpora, higher temperature sampling, and longer single-turn markdown output limits.',
              explanation:
                'Incorrect. Scaling pre-training data or output length only improves raw text generation; it does not grant goal tracking, tools, or autonomous action.',
            },
            {
              id: 'b',
              label:
                'Memory, goals, decision logic, tool or API access, and the operational ability to execute real-world actions.',
              explanation:
                'Correct. Those five exact components wrap the LLM brain so the system can plan, decide, invoke external tools, and complete multi-step tasks autonomously.',
            },
            {
              id: 'c',
              label:
                'Static prompt templates, manual copy-paste handoffs, and synchronous single-pass response caching layers.',
              explanation:
                'Incorrect. Static prompts and manual handoffs leave execution work on the human user instead of creating an autonomous execution layer.',
            },
            {
              id: 'd',
              label:
                'Custom font rendering, multi-language translation glossaries, and deterministic spell-checking post-processors.',
              explanation:
                'Incorrect. Formatting and text polish improve presentation, not autonomous planning, state retention, or external API execution.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 02 · Course 07' }],
        },
        {
          id: 'ai-c07-q3',
          category: 'scenario',
          prompt:
            'Your finance operations team wants a system that pulls live revenue numbers, runs a forecast model, generates a chart, and emails leadership automatically. Which architecture fits?',
          contextBox: {
            label: 'Workflow Requirement',
            content: 'Pull Data → Run Model → Generate Chart → Send Email (recurring weekly forecast).',
          },
          options: [
            {
              id: 'a',
              label:
                'A standalone LLM prompt because financial forecasting only requires summarizing static historical text paragraphs.',
              explanation:
                'Incorrect. A standalone LLM can answer a simple question on pasted data, but it cannot pull live data, run a model, render charts, or send emails.',
            },
            {
              id: 'b',
              label:
                'A single-step autocomplete model because speed matters more than executing external data pulls or chart exports.',
              explanation:
                'Incorrect. Optimizing for single-pass speed misses the core requirement: multi-step execution across external data, modeling, and email tools.',
            },
            {
              id: 'c',
              label:
                'An AI Agent architecture because the goal spans multi-step planning, live API data pulls, and automated actions.',
              explanation:
                'Correct. Pulling live data, running a model, creating a chart, and sending an email is a classic multi-step, tool-driven agent workflow.',
            },
            {
              id: 'd',
              label:
                'A read-only text classifier because numerical forecasts cannot safely incorporate language-model reasoning steps.',
              explanation:
                'Incorrect. A classifier cannot orchestrate external tools, generate visual charts, or deliver executive emails end to end.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 02 · Course 07' }],
        },
        {
          id: 'ai-c07-q4',
          category: 'anti-pattern',
          prompt:
            'A team builds a multi-step autonomous agent loop just to generate quick marketing blog drafts and short code snippets. What failure mode does the five-axis matrix predict?',
          options: [
            {
              id: 'a',
              label:
                'The system will lose access to next-token prediction and refuse to generate grammatical prose or valid code.',
              explanation:
                'Incorrect. Agents still use an LLM brain under the hood, so basic text and snippet fluency remains intact.',
            },
            {
              id: 'b',
              label:
                'The system will automatically delete production repositories whenever a user asks for a short blog outline.',
              explanation:
                'Incorrect. Destructive side effects require unsafe tool permissions; the universal matrix penalty here is unnecessary latency and complexity.',
            },
            {
              id: 'c',
              label:
                'The system will become strictly faster and simpler because autonomous planning removes all prompt engineering.',
              explanation:
                'Incorrect. The matrix explicitly rates agents as slower on speed and medium-to-high on complexity compared to low-complexity single-pass LLMs.',
            },
            {
              id: 'd',
              label:
                'The team pays medium-to-high complexity and slower latency on single-step work where a direct LLM already wins.',
              explanation:
                'Correct. On single-step tasks like writing a blog post or generating code snippets, a direct LLM offers higher speed and lower complexity.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 02 · Course 07' }],
        },
        {
          id: 'ai-c07-q5',
          category: 'scenario',
          prompt:
            'During an outage, an on-call engineer needs a quick explanation of what HTTP error code 503 means, while the platform team separately wants automated detection, root-cause remediation, and team alerts. How should you split these?',
          options: [
            {
              id: 'a',
              label:
                'Use a fast direct LLM call for error-code lookup, and build an AI Agent for detect-resolve-notify-report loops.',
              explanation:
                'Correct. Asking "What error code?" is a single-step LLM query, whereas Detect → Identify → Resolve → Notify Ops → Generate Report is an AI Agent workflow.',
            },
            {
              id: 'b',
              label:
                'Use an AI Agent for looking up error definitions, and rely on a stateless LLM to detect and resolve live outages.',
              explanation:
                'Incorrect. That assigns the high-overhead agent to a single-step lookup and gives live detection and remediation to a stateless model with no tools.',
            },
            {
              id: 'c',
              label:
                'Route both requests through one stateless LLM call so on-call engineers avoid maintaining external tool connectors.',
              explanation:
                'Incorrect. A stateless LLM without tool/API access cannot detect live errors, execute remediation steps, or notify operations teams.',
            },
            {
              id: 'd',
              label:
                'Route both requests through a complex autonomous agent so error definitions trigger full production rollbacks.',
              explanation:
                'Incorrect. Running an autonomous remediation loop just to explain an error code adds dangerous complexity and unnecessary delay.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 02 · Course 07' }],
        },
      ],
    },
  },

  // ─── COURSE 08: Is RAG Still Needed? Long Context vs. Retrieval (Panel 12) ───
  {
    ...AI_COURSE_MAP[8],
    productBuilderWhy:
      'Now that frontier models accept 1M+ token windows, stakeholders routinely ask whether they can delete their vector database and paste everything into the prompt. Knowing exact unit economics (the Re-reading Tax), attention dilution on page 400, and petabyte data ceilings prevents costly rewrites and silent accuracy collapses.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'RAG Retrieval vs. 1M+ Token Long Context Windows',
      caption:
        'Compare targeted semantic retrieval against pasting full documents directly into a 1M+ token (~700,000-word) context window.',
      formula: 'Frozen LLM (✓ Training, ✗ New, ✗ Private) + Context Injection  →  RAG vs. Long Context',
      leftColumnTitle: 'RAG (Search Engine for LLMs)',
      rightColumnTitle: 'Long Context ("No Stack Stack")',
      rows: [
        {
          dimension: 'Infrastructure Stack',
          left: 'Chunking Strategy → Embedding Model → Vector DB → Re-Ranker',
          right: 'No Stack — paste full documents directly alongside the user prompt',
          tone: 'sky',
        },
        {
          dimension: 'Per-Query Cost & Latency',
          left: 'Embed once at setup; send only tiny relevant chunks per query (cheap & fast)',
          right: 'Re-reading Tax — re-processes & bills 500 pages (250K tokens) on every query',
          tone: 'amber',
        },
        {
          dimension: 'Attention & Precision',
          left: 'Removes the "hay" so the LLM focuses exclusively on retrieved "needles"',
          right: 'Needle in the Haystack — diluted attention misses details buried on page 400',
          tone: 'rose',
        },
        {
          dimension: 'Whole-Document Reasoning',
          left: 'Vulnerable to Retrieval Lottery (silent failure) & "Whole Book" summarization limits',
          right: 'Sees everything at once — excels at global synthesis across full documents',
          tone: 'emerald',
        },
        {
          dimension: 'Data Scale Ceiling',
          left: 'Scales across Terabytes (TB) and Petabytes (PB) of enterprise data lakes',
          right: 'Hard ceiling at ~1M+ tokens (~700,000 words / full Lord of the Rings series)',
          tone: 'violet',
        },
      ],
      nodes: [
        {
          id: 'frozen-llm',
          label: 'Frozen-in-Time LLM',
          sublabel: '✓ Training · ✗ New · ✗ Private',
          badge: 'Premise',
          tone: 'sky',
          detail:
            'After training completes, an LLM is frozen in time. It knows its training data, but lacks recent events and your company’s private records. Accurate answers require injecting relevant external context alongside every prompt.',
        },
        {
          id: 'rag-pipeline',
          label: 'RAG Ingestion & Search',
          sublabel: 'Chunks → Vectors → Vector DB',
          badge: 'Retrieval',
          tone: 'emerald',
          detail:
            'Documents are split into chunks, converted into numerical vectors by an embedding model, and stored in a Vector Database. At query time, semantic search fetches only the most relevant chunks and bundles them with the user prompt.',
        },
        {
          id: 'long-context-window',
          label: '1M+ Token Long Context',
          sublabel: '~700,000 words ("No Stack")',
          badge: 'Simplicity',
          tone: 'violet',
          detail:
            'Modern 1M+ token windows hold roughly 700,000 words—the entire Lord of the Rings series. Pasting documents directly collapses the retrieval stack, avoids the Retrieval Lottery, and excels at "Whole Book" synthesis across Product Requirements and Release Notes.',
        },
        {
          id: 'rereading-tax',
          label: 'The Re-reading Tax',
          sublabel: '500 pages = 250K tokens / query',
          badge: 'Cost Trap',
          tone: 'amber',
          detail:
            'Stuffing a 500-page manual (250K tokens) into the prompt forces the LLM to re-process and bill all 500 pages on every single user question. RAG processes documents once during indexing and ships only a tiny prompt per query.',
        },
        {
          id: 'needle-haystack',
          label: 'Needle in the Haystack',
          sublabel: 'Page-400 attention dilution',
          badge: 'Accuracy Risk',
          tone: 'rose',
          detail:
            'Flooding a prompt with massive text dilutes the transformer attention mechanism. Models frequently overlook a single constraint buried on page 400 and hallucinate. RAG strips away the hay so only the needles enter context.',
        },
        {
          id: 'infinite-dataset',
          label: 'The Infinite Dataset',
          sublabel: 'Terabytes (TB) & Petabytes (PB)',
          badge: 'Enterprise Scale',
          tone: 'lime',
          detail:
            'One million tokens feels huge for a single folder, yet enterprise knowledge lakes span Terabytes (TB) and Petabytes (PB). You mathematically cannot paste an enterprise corpus into a prompt—RAG remains mandatory to filter it down.',
        },
      ],
    },
    sections: [
      {
        id: 'c08-premise',
        heading: 'The Frozen-in-Time Problem & Two Context Paths',
        badge: 'Foundations',
        body: 'LLMs are frozen at their training cutoff: they know training data, but cannot see new events or private corporate files. To get grounded answers, systems inject context through one of two fundamentally different mechanisms.',
        bullets: [
          'RAG (Retrieval-Augmented Generation): chunks documents, converts chunks into mathematical vectors via an embedding model, stores them in a Vector Database, and injects only the top semantically matched chunks per prompt.',
          'Long Context Windows: expands the prompt window from legacy 4K limits to 1 million+ tokens (~700,000 words, roughly the entire Lord of the Rings series) so full documents can be pasted directly without a database.',
        ],
      },
      {
        id: 'c08-simplicity',
        heading: 'Why Long Context Feels Like Simplicity',
        badge: 'Long Context Wins',
        body: 'When a corpus comfortably fits inside the context window and query volume is modest, Long Context solves three notorious pain points of retrieval pipelines in one stroke.',
        bullets: [
          'Collapsing the Infrastructure ("No Stack Stack"): eliminates tuning a Chunking Strategy, Embedding Model, Vector DB, and Re-Ranker.',
          'Eliminating the Retrieval Lottery: vector search can fail silently—if the retriever misses the relevant chunk, the LLM has no way to answer accurately.',
          'Solving the "Whole Book" Problem: global queries like "Summarize these 50 documents" or cross-checking full Product Requirements against Release Notes work far better when the model sees every page together.',
        ],
        callout: {
          label: 'When "No Stack" Wins',
          text: 'For one-off global synthesis over a small, bounded document set—like comparing two full specs or summarizing a contract—long context beats building a retrieval pipeline.',
          tone: 'sky',
        },
      },
      {
        id: 'c08-rag-survives',
        heading: 'Three Reasons Long Context Will Not Kill RAG',
        badge: 'Structural Limits',
        body: 'Even if context windows keep growing, three economic, cognitive, and mathematical constraints keep RAG indispensable in production systems.',
        bullets: [
          '1. The Re-reading Tax: sending a 500-page manual (250K tokens) inside every prompt forces the LLM to re-read and bill those 250K tokens on every query. RAG embeds once during setup and sends tiny focused chunks.',
          '2. The Needle in the Haystack: massive prompt stuffing dilutes attention, causing the model to miss a critical detail buried on page 400 and hallucinate. RAG removes the hay and hands over only the needles.',
          '3. The Infinite Dataset: enterprise data lakes are measured in Terabytes (TB) and Petabytes (PB)—orders of magnitude beyond any prompt window—requiring RAG to filter down to LLM-sized context.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Use Long Context for Global Synthesis; Use RAG for Scale & Economics',
      rule: 'Choose Long Context when a bounded document set needs whole-document reasoning and low query frequency. Choose RAG whenever users repeatedly query large manuals, demand high needle precision, or search TB/PB enterprise corpora.',
      watchOut:
        'Deleting RAG for a high-traffic support bot over a 500-page manual triggers the Re-reading Tax—multiplying per-query token costs and latency while raising page-400 hallucination risk.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c08-q1',
          category: 'conceptual',
          prompt:
            'Approximately how much text fits into a modern 1-million-token long context window, and what infrastructure does it bypass?',
          options: [
            {
              id: 'a',
              label:
                'Roughly 700,000 words (like the Lord of the Rings series), bypassing chunkers, embeddings, vector DBs, and re-rankers.',
              explanation:
                'Correct. A 1M+ token window holds ~700,000 words and creates the "No Stack Stack" by removing chunking, embedding, vector storage, and re-ranking layers.',
            },
            {
              id: 'b',
              label:
                'Roughly 70 million words (like an enterprise data lake), bypassing fine-tuning, GPUs, and all inference token costs.',
              explanation:
                'Incorrect. One million tokens equates to ~700,000 words, far smaller than TB/PB enterprise lakes, and pasting text increases rather than removes inference token spend.',
            },
            {
              id: 'c',
              label:
                'Roughly 7,000 words (like a single release note), bypassing only the final summarization prompt sent to the model.',
              explanation:
                'Incorrect. 1M+ tokens holds roughly 700,000 words—far larger than a single release note—and it bypasses the entire retrieval stack.',
            },
            {
              id: 'd',
              label:
                'Roughly 700,000 database tables (measured in petabytes), bypassing authentication, API gateways, and access rules.',
              explanation:
                'Incorrect. Enterprise TB/PB lakes exceed 1M tokens by orders of magnitude, and context windows never replace security or authentication layers.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 12 · Course 08' }],
        },
        {
          id: 'ai-c08-q2',
          category: 'anti-pattern',
          prompt:
            'A product team removes its vector database and pastes a 500-page technical manual (250K tokens) into every customer support prompt. Which failure mode hits their budget immediately?',
          contextBox: {
            label: 'Deployment Profile',
            content: '500-page manual (~250K tokens) attached to 20,000 customer queries per day.',
          },
          options: [
            {
              id: 'a',
              label:
                'The Retrieval Lottery, because embedding vectors are silently dropping the most relevant manual chunks on each run.',
              explanation:
                'Incorrect. The Retrieval Lottery is a RAG failure mode when vector search misses a chunk; here they bypassed retrieval altogether.',
            },
            {
              id: 'b',
              label:
                'The Re-reading Tax, because the LLM must re-process and bill all 250K tokens on every single customer question.',
              explanation:
                'Correct. Unlike RAG—which processes documents once at setup and sends tiny chunks—pasting 500 pages into every prompt charges and slows down every query.',
            },
            {
              id: 'c',
              label:
                'The Whole Book Problem, because long context models are structurally unable to read more than one document at once.',
              explanation:
                'Incorrect. The Whole Book Problem is a weakness of chunked RAG, whereas seeing full documents at once is actually Long Context’s strength.',
            },
            {
              id: 'd',
              label:
                'Frozen Weight Drift, because pasting private documents into a prompt permanently overwrites the model’s base weights.',
              explanation:
                'Incorrect. Prompt injection provides temporary context for that request only; it never modifies the LLM’s frozen pre-trained weights.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 12 · Course 08' }],
        },
        {
          id: 'ai-c08-q3',
          category: 'conceptual',
          prompt:
            'How does RAG defend against the "Needle in the Haystack" failure mode observed in massive prompts?',
          options: [
            {
              id: 'a',
              label:
                'It expands the transformer attention matrix so the model memorizes every paragraph buried on page 400 verbatim.',
              explanation:
                'Incorrect. RAG does not alter the transformer architecture; it changes what text enters the prompt.',
            },
            {
              id: 'b',
              label:
                'It replaces semantic search with random chunk sampling so the model sees different pages on repeated user attempts.',
              explanation:
                'Incorrect. Random sampling would worsen reliability; RAG specifically uses vector similarity to select high-relevance chunks.',
            },
            {
              id: 'c',
              label:
                'It strips away the irrelevant hay beforehand and sends the LLM only the specific chunks needed to answer accurately.',
              explanation:
                'Correct. By retrieving only the "needles" from the vector database, RAG prevents attention dilution and reduces hallucinations over buried details.',
            },
            {
              id: 'd',
              label:
                'It forces the model to retrain its weights on page 400 before generating each response to eliminate context drift.',
              explanation:
                'Incorrect. RAG operates purely at inference time via external retrieval without retraining model weights.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 12 · Course 08' }],
        },
        {
          id: 'ai-c08-q4',
          category: 'scenario',
          prompt:
            'A release lead wants to compare an entire Product Requirements document against full Release Notes and summarize cross-cutting discrepancies across all 50 pages in one run. Why is Long Context well suited here?',
          options: [
            {
              id: 'a',
              label:
                'Because Long Context automatically scales to petabyte enterprise data lakes without ever hitting token limits.',
              explanation:
                'Incorrect. Long Context is capped around ~1M tokens and cannot ingest terabyte or petabyte enterprise data lakes.',
            },
            {
              id: 'b',
              label:
                'Because Long Context eliminates all per-token inference charges whenever documents exceed 250,000 words.',
              explanation:
                'Incorrect. Long Context charges for every input token processed; it does not make large inputs free.',
            },
            {
              id: 'c',
              label:
                'Because Long Context converts messy documents into vector embeddings faster than specialized re-ranker pipelines.',
              explanation:
                'Incorrect. Long Context bypasses vector embeddings and re-rankers completely rather than running them faster.',
            },
            {
              id: 'd',
              label:
                'Because seeing both full documents at once avoids the Retrieval Lottery and handles "Whole Book" global synthesis.',
              explanation:
                'Correct. For a bounded, low-frequency global comparison across full Product Requirements and Release Notes, Long Context excels without retrieval omissions.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 12 · Course 08' }],
        },
        {
          id: 'ai-c08-q5',
          category: 'scenario',
          prompt:
            'An enterprise compliance assistant must answer employee questions grounded across 12 Terabytes (TB) of evolving legal filings, policy PDFs, and audit logs. Which conclusion holds?',
          options: [
            {
              id: 'a',
              label:
                'RAG is strictly required to filter TB-scale corpora down to relevant chunks that fit inside the LLM context window.',
              explanation:
                'Correct. This is "The Infinite Dataset" constraint: TB and PB enterprise lakes mathematically cannot fit inside a 1M-token prompt window.',
            },
            {
              id: 'b',
              label:
                'Long Context alone is sufficient because 1 million tokens easily absorbs 12 Terabytes of corporate PDF documents.',
              explanation:
                'Incorrect. One million tokens is roughly 700,000 words (a few megabytes of plain text)—millions of times smaller than 12 Terabytes.',
            },
            {
              id: 'c',
              label:
                'Neither RAG nor Long Context is needed because frontier LLMs already know private company audits from training.',
              explanation:
                'Incorrect. LLMs are frozen in time and have no access to private company data or recent internal records unless injected.',
            },
            {
              id: 'd',
              label:
                'Removing the vector database and pasting random 500-page excerpts will satisfy legal compliance with zero omissions.',
              explanation:
                'Incorrect. Random excerpts guarantee silent omissions and still incur the Re-reading Tax and Needle-in-the-Haystack dilution.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 12 · Course 08' }],
        },
      ],
    },
  },

  // ─── COURSE 09: Multimodal RAG (Panel 09) ───
  {
    ...AI_COURSE_MAP[9],
    productBuilderWhy:
      'Real enterprise knowledge rarely lives in neat plain-text docs—it sits inside network topology diagrams, architecture whiteboards, product screenshots, and recorded walkthroughs. Understanding the four evolutionary stages of Multimodal RAG lets teams pick the right balance between implementation speed, visual nuance, and compute cost.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'The Four-Stage Evolution of Multimodal RAG',
      caption:
        'Step from left to right across the four retrieval architectures—tracing how text, images, and audio move from lossy captions into a unified shared vector space.',
      formula: 'Text-Only RAG → "Text-ify Everything" → Hybrid Multimodal (MLLM) → Full Multimodal Shared Vector Space',
      nodes: [
        {
          id: 'stage-1-standard',
          label: '1. Standard RAG (Text-Only)',
          sublabel: 'Doc → Embedding → Vector DB → LLM',
          badge: 'Text Bound',
          tone: 'sky',
          detail:
            'Text documents are embedded into numerical vectors like [0.3, -2.4, 1.1, ...] and stored in a vector database. A query ("What’s our latest VPN Policy?") is vectorized to retrieve matching text chunks for the LLM. Limitation: completely blind to diagrams, images, audio, and video.',
        },
        {
          id: 'stage-2-textify',
          label: '2. "Text-ify Everything" RAG',
          sublabel: 'Captioning + Speech-to-Text → Text DB',
          badge: 'Nuance Loss',
          tone: 'amber',
          detail:
            'Images and diagrams run through captioning models, while audio and video run through speech-to-text transcripts before entering the same text-only vector pipeline. Limitation: translating visual or spatial data into text destroys nuance—a caption may summarize a network diagram while missing exact routing paths or failover links.',
        },
        {
          id: 'stage-3-hybrid',
          label: '3. Hybrid Multimodal RAG',
          sublabel: 'Text Search → Raw Image → MLLM',
          badge: 'Search Bottleneck',
          tone: 'violet',
          detail:
            'Upgrades the generator to a Multimodal LLM (MLLM). Ingestion still indexes text captions, but when a caption matches, the retriever fetches the original raw image alongside text context and passes both to the MLLM. Bottleneck: retrieval stays text-bound—if the initial caption is weak, the system never finds the image.',
        },
        {
          id: 'stage-4-full',
          label: '4. Full Multimodal RAG',
          sublabel: 'Multimodal Stack → Shared Vector Space',
          badge: 'Native Cross-Modal',
          tone: 'emerald',
          detail:
            'Specialized text, image, and audio encoders map every modality directly into one shared vector space—eliminating text as a proxy. Users can query with text, an image, or both and retrieve visually matching assets directly. Trade-off: highest accuracy and nuance, but highest build complexity, compute cost, and context-summarization overhead.',
        },
      ],
    },
    sections: [
      {
        id: 'c09-text-only',
        heading: 'Stage 1 & Stage 2: Text-Only Blind Spots and the "Text-ify" Trap',
        badge: 'Stages 1–2',
        body: 'Standard RAG excels when all institutional knowledge lives in plain text: documents are vectorized (for example, `[0.3, -2.4, 1.1, ...]`), indexed in a vector database, and matched against vectorized queries such as `"What’s our latest VPN Policy?"`. The moment key information sits inside diagrams, screenshots, or recordings, standard RAG goes blind.',
        bullets: [
          'The "Text-ify Everything" workaround converts images with captioning models and converts audio/video with speech-to-text models so everything fits the existing text pipeline.',
          'Why nuance collapses: visual and spatial structures cannot survive lossy prose summaries. A caption describing a "corporate network diagram" misses exact routing paths and failover connections—rendering retrieved context useless for complex troubleshooting.',
        ],
      },
      {
        id: 'c09-hybrid',
        heading: 'Stage 3: Hybrid Multimodal RAG (Upgraded Generator, Legacy Retrieval)',
        badge: 'Stage 3',
        body: 'Hybrid Multimodal RAG fixes half the problem by upgrading the final generator from a text LLM to a Multimodal Large Language Model (MLLM) capable of inspecting raw pixels and text together.',
        bullets: [
          'How it works: the database still embeds and searches text captions, but every matched caption points back to its original image, which is injected directly into the MLLM prompt.',
          'The remaining bottleneck: retrieval is still text-bound. Because you rely on a text search to discover visual assets, a vague or incomplete caption means the right diagram is never retrieved in the first place.',
        ],
        callout: {
          label: 'Diagnostic Tell',
          text: 'If your MLLM gives brilliant answers whenever you manually attach a diagram—but fails when retrieving it automatically—you have hit the Hybrid Multimodal text-caption bottleneck.',
          tone: 'violet',
        },
      },
      {
        id: 'c09-full',
        heading: 'Stage 4: Full Multimodal RAG & Shared Vector Spaces',
        badge: 'Stage 4',
        body: 'Full Multimodal RAG eliminates text as an intermediary during both retrieval and generation by deploying a Multimodal Embedding Stack.',
        bullets: [
          'Shared Vector Space: specialized encoders for text, images, and audio project all three modalities into the same mathematical vector space inside the vector database.',
          'Native Cross-Modal Querying: a user can search with text, an uploaded image, or both, matching a text query directly to an image by visual-semantic similarity without relying on captions.',
          'Engineering Trade-Offs: delivers the highest grounding accuracy, but demands specialized multimodal encoders, significantly more compute power, and careful summarization so rich media payloads do not overwhelm the MLLM context window.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Upgrade Retrieval Only When Visual Nuance Drives User Outcomes',
      rule: 'Start with Hybrid Multimodal RAG when good captions already exist and you mainly need MLLM visual reasoning. Invest in Full Multimodal RAG with a shared vector space when users query dense schematics, UI states, or audio-visual assets where captioning drops mission-critical detail.',
      watchOut:
        'Expecting an MLLM in a Hybrid stack to magically overcome poor image captions fails—generation cannot reason over a diagram that text-bound retrieval never fetched.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c09-q1',
          category: 'conceptual',
          prompt:
            'What is the core technical limitation of the "Text-ify Everything" Multimodal RAG architecture?',
          options: [
            {
              id: 'a',
              label:
                'Captioning and transcription destroy visual and spatial nuance such as exact network routing or failover paths.',
              explanation:
                'Correct. Flattening diagrams and media into text descriptions loses spatial relationships and fine technical details needed for complex queries.',
            },
            {
              id: 'b',
              label:
                'Vector databases refuse to store text vectors generated from speech-to-text audio transcripts or image captions.',
              explanation:
                'Incorrect. Once converted to text, captions and transcripts embed and store identically to standard text documents.',
            },
            {
              id: 'c',
              label:
                'Standard text LLMs cannot answer questions about VPN policies unless every document also includes raw audio clips.',
              explanation:
                'Incorrect. Standard text RAG handles plain-text policy queries well; it only fails when critical context is locked in non-text formats.',
            },
            {
              id: 'd',
              label:
                'Converting media to text requires specialized cross-modal encoders that double compute compared to Full Multimodal.',
              explanation:
                'Incorrect. "Text-ify Everything" is the simplest multimodal workaround; Full Multimodal RAG carries the highest encoder and compute complexity.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 09 · Course 09' }],
        },
        {
          id: 'ai-c09-q2',
          category: 'scenario',
          prompt:
            'Your infrastructure assistant uses Hybrid Multimodal RAG. When an engineer manually uploads a failover diagram, the MLLM analyzes every hop accurately, yet normal text queries rarely surface that diagram. Why?',
          contextBox: {
            label: 'Observed Behavior',
            content: 'MLLM reasoning = strong when image is attached; automatic retrieval = misses relevant diagrams.',
          },
          options: [
            {
              id: 'a',
              label:
                'The MLLM generator cannot accept both text context and raw pixel images inside the same inference request.',
              explanation:
                'Incorrect. Hybrid Multimodal RAG specifically passes both text context and the original image to an MLLM, which already performs well here.',
            },
            {
              id: 'b',
              label:
                'Hybrid retrieval still searches text captions, so poorly written captions prevent the raw image from being found.',
              explanation:
                'Correct. Hybrid Multimodal upgrades generation to an MLLM, but leaves retrieval text-bound—if the caption misses the right terms, the image is never retrieved.',
            },
            {
              id: 'c',
              label:
                'Shared vector spaces forbid text queries from retrieving visual assets unless users also attach an audio clip.',
              explanation:
                'Incorrect. Shared vector spaces (Stage 4) enable native cross-modal querying from text, image, or both—they solve this exact bottleneck.',
            },
            {
              id: 'd',
              label:
                'Standard vector databases automatically delete raw images once a text caption is linked to an embedding entry.',
              explanation:
                'Incorrect. Hybrid architectures explicitly retain the original image so it can be injected whenever its linked caption is retrieved.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 09 · Course 09' }],
        },
        {
          id: 'ai-c09-q3',
          category: 'conceptual',
          prompt:
            'How does Full Multimodal RAG eliminate text captions as a proxy during search and retrieval?',
          options: [
            {
              id: 'a',
              label:
                'It trains one human annotator per diagram to write ten-page text descriptions before indexing into a SQL database.',
              explanation:
                'Incorrect. Writing longer captions still relies on text as a proxy rather than native multimodal embeddings.',
            },
            {
              id: 'b',
              label:
                'It bypasses vector databases completely and pastes every raw video and diagram into the model system prompt.',
              explanation:
                'Incorrect. Full Multimodal RAG still relies on a vector database to retrieve relevant cross-modal items rather than stuffing everything into context.',
            },
            {
              id: 'c',
              label:
                'It uses a Multimodal Embedding Stack of specialized encoders to map text, images, and audio into one shared space.',
              explanation:
                'Correct. Mapping text, image, and audio vectors into a shared vector space enables direct mathematical similarity search across modalities.',
            },
            {
              id: 'd',
              label:
                'It restricts user queries to exact filename matches so the retriever never needs to interpret visual semantics.',
              explanation:
                'Incorrect. Full Multimodal RAG supports semantic cross-modal querying via text, images, or both—not rigid filename lookups.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 09 · Course 09' }],
        },
        {
          id: 'ai-c09-q4',
          category: 'anti-pattern',
          prompt:
            'A team jumps straight to Full Multimodal RAG for a simple plain-text HR policy wiki. Which trade-off are they needlessly absorbing?',
          options: [
            {
              id: 'a',
              label:
                'Complete inability to answer plain-text questions like VPN policy lookups once multimodal encoders are installed.',
              explanation:
                'Incorrect. A multimodal embedding stack still encodes text cleanly; the issue is unnecessary cost and engineering overhead.',
            },
            {
              id: 'b',
              label:
                'Mandatory reliance on lossy captioning models that erase nuance from plain-text HR paragraphs during ingestion.',
              explanation:
                'Incorrect. Captioning workarounds belong to Stage 2 ("Text-ify Everything"), not Full Multimodal RAG.',
            },
            {
              id: 'c',
              label:
                'Loss of vector similarity search, forcing the system to scan every policy document sequentially without indexing.',
              explanation:
                'Incorrect. Full Multimodal RAG still uses vector similarity search inside a vector database.',
            },
            {
              id: 'd',
              label:
                'High build complexity, specialized multimodal encoders, heavy compute cost, and MLLM context summarization overhead.',
              explanation:
                'Correct. Full Multimodal RAG brings the steepest complexity, compute demand, and context-window management burden—overkill for plain-text corpora.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 09 · Course 09' }],
        },
        {
          id: 'ai-c09-q5',
          category: 'scenario',
          prompt:
            'A field-service app lets technicians photograph a broken circuit board and type "Why is this relay overheating?" to retrieve matching wiring schematics without relying on captions. Which stage delivers this?',
          options: [
            {
              id: 'a',
              label:
                'Stage 4 (Full Multimodal RAG), because native cross-modal querying matches combined image-plus-text queries directly.',
              explanation:
                'Correct. Full Multimodal RAG maps text and images into a shared vector space so image + text queries retrieve schematics directly without captions.',
            },
            {
              id: 'b',
              label:
                'Stage 1 (Standard Text-Only RAG), because embedding models automatically parse raw photographs alongside policy PDFs.',
              explanation:
                'Incorrect. Standard Text-Only RAG cannot ingest or query images, diagrams, audio, or video.',
            },
            {
              id: 'c',
              label:
                'Stage 2 ("Text-ify Everything" RAG), because speech-to-text transcripts preserve every circuit pin without captions.',
              explanation:
                'Incorrect. Stage 2 relies entirely on text captions for images, which violates the requirement and drops spatial wiring precision.',
            },
            {
              id: 'd',
              label:
                'Stage 3 (Hybrid Multimodal RAG), because it removes all text captions from the vector database during search.',
              explanation:
                'Incorrect. Stage 3 still uses text captions as the retrieval index; only Stage 4 removes text as a retrieval proxy.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 09 · Course 09' }],
        },
      ],
    },
  },

  // ─── COURSE 10: Four Types of AI Agent Memory — CoALA (Panel 30) ───
  {
    ...AI_COURSE_MAP[10],
    productBuilderWhy:
      'Treating agent memory as one giant transcript dump breaks context budgets, repeats yesterday’s mistakes, and turns simple agents into bloated infrastructure projects. The CoALA cognitive architecture gives product and engineering teams a clean four-part blueprint—and tells you exactly which memory layers to skip for simpler agents.',
    diagram: {
      kind: 'hub-spoke',
      title: 'The CoALA Framework: Four Types of Agent Memory',
      caption:
        'Click each spoke around the CoALA Agent Core to inspect Working RAM, Semantic facts, Procedural skills with Progressive Disclosure, Episodic distillation, and agent complexity scaling.',
      formula: 'Simple Reflex = Working  |  Support = Working + Procedural  |  Complex Coding = All 4 Types',
      centerLabel: 'CoALA Agent Core',
      centerDetail:
        'CoALA (Cognitive Architectures for Language Agents) mirrors human memory across four distinct stores—Short-Term Working RAM, Factual Semantic Knowledge, Learned Procedural Skills, and Personal Episodic Experience—scaled to match agent complexity.',
      nodes: [
        {
          id: 'mem-working',
          label: 'Type 1: Working Memory',
          sublabel: 'Short-term context RAM',
          badge: 'Volatile',
          tone: 'emerald',
          detail:
            'The agent’s active context window holding current conversation history and system instructions. Acts like computer RAM: fast and immediately accessible, yet volatile (wipes when the session ends) and strictly size-limited. Overstuffing degrades performance and hides middle-of-context details.',
        },
        {
          id: 'mem-semantic',
          label: 'Type 2: Semantic Memory',
          sublabel: 'Persistent factual knowledge',
          badge: 'Facts & Rules',
          tone: 'sky',
          detail:
            'The agent’s persistent knowledge base storing facts, rules, project architecture, coding conventions, and documentation. Can use vector databases or knowledge graphs—or be as simple as a Markdown (.md) file loaded at session start so the agent stops repeating basic errors.',
        },
        {
          id: 'mem-procedural',
          label: 'Type 3: Procedural Memory',
          sublabel: 'Learned skills & steps',
          badge: 'Progressive Disclosure',
          tone: 'rose',
          detail:
            'Step-by-step instructions on how to execute tasks (such as code reviews or database updates), often stored as Agent Skills. Uses Progressive Disclosure: load only a lightweight index (names and descriptions) upfront, pulling full instructions into working memory only when needed.',
        },
        {
          id: 'mem-episodic',
          label: 'Type 4: Episodic Memory',
          sublabel: 'Cross-session experience',
          badge: 'Distillation',
          tone: 'amber',
          detail:
            'Records past interactions, decisions, and lessons learned across sessions. Raw transcript dumps fail; the hardest engineering problem is "forgetting" obsolete data. Solved via Distillation—compressing a 45-minute debugging transcript into the exact fix takeaway.',
        },
        {
          id: 'mem-routing',
          label: 'Complexity Scaling Map',
          sublabel: 'Reflex · Support · Coding',
          badge: 'Right-Sizing',
          tone: 'violet',
          detail:
            'Not every agent needs all four stores. Simple Reflex Agents need Working memory only. Customer Support Agents pair Working + Procedural memory. Complex Coding Agents integrate all four: Working + Semantic + Procedural + Episodic.',
        },
      ],
    },
    sections: [
      {
        id: 'c10-coala',
        heading: 'The CoALA Cognitive Architecture',
        badge: 'Framework',
        body: 'Traditional chatbots only react inside a single ephemeral conversation. True autonomous agents rely on persistent knowledge and accumulated experience. The CoALA (Cognitive Architectures for Language Agents) framework organizes agent memory into four human-inspired categories: Short-Term Memory, Factual Knowledge, Learned Skills, and Personal Experience.',
        bullets: [
          'Type 1 — Working Memory (Short-Term): the active context window holding conversation history and system instructions. Like computer RAM, it is fast but volatile and finite; overstuffing causes the model to lose track of details buried in the middle.',
          'Type 2 — Semantic Memory (Factual Knowledge): persistent facts, rules, project architecture, coding conventions, and docs. Implementation spans heavy vector databases and knowledge graphs down to a simple Markdown (.md) file loaded at session start.',
        ],
      },
      {
        id: 'c10-procedural-episodic',
        heading: 'Procedural Progressive Disclosure & Episodic Distillation',
        badge: 'Optimization',
        body: 'Loading every procedure and every historical log directly into RAM collapses working memory. CoALA pairs Procedural and Episodic memory with two targeted compression strategies.',
        bullets: [
          'Type 3 — Procedural Memory (Learned Skills): encodes step-by-step workflows (like running a code review or updating a database) inside Agent Skill files. Progressive Disclosure loads only a lightweight index of names and descriptions upfront and fetches full instructions strictly when triggered.',
          'Type 4 — Episodic Memory (Personal Experience): captures cross-session decisions and lessons learned. Because saving full transcripts is inefficient, the hardest engineering challenge is "forgetting"—deciding what to delete and when knowledge goes stale.',
          'Distillation in action: instead of archiving a 45-minute debugging transcript, the agent distills and stores only the exact root-cause fix takeaway, simulating genuine learning across sessions.',
        ],
        callout: {
          label: 'The Hardest Memory Problem',
          text: 'Storing everything is trivial; knowing what to forget is hard. Distillation turns noisy 45-minute transcripts into compact, reusable lessons without poisoning future context.',
          tone: 'gold',
        },
      },
      {
        id: 'c10-scaling',
        heading: 'Matching Memory Architecture to Agent Complexity',
        badge: 'Right-Sizing',
        body: 'Over-building memory infrastructure slows shipping and creates stale-state bugs. Scale the number of CoALA memory types strictly with task complexity:',
        bullets: [
          'Simple Reflex Agent → Working Memory only (stateless turn-by-turn response within the active window).',
          'Customer Support Agent → Working + Procedural Memory (follows structured resolution playbooks and escalation procedures while handling live tickets).',
          'Complex Coding Agent → Working + Semantic + Procedural + Episodic Memory (combines active session state, repository conventions, workflow skills, and distilled past bug fixes).',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Start with Minimal Memory; Add Distillation & Progressive Disclosure at Scale',
      rule: 'Map your agent archetype first—Simple Reflex (Working), Customer Support (Working + Procedural), or Complex Coding (all four)—and protect Working Memory RAM using Progressive Disclosure for skills and Distillation for episodes.',
      watchOut:
        'Dumping raw multi-session chat transcripts into context pretending it is Episodic Memory guarantees token bloat, middle-of-context blindness, and stale contradictions.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c10-q1',
          category: 'conceptual',
          prompt:
            'In the CoALA framework, why is Working Memory compared to computer RAM rather than long-term disk storage?',
          options: [
            {
              id: 'a',
              label:
                'It stores permanent coding conventions in Markdown files that survive restarts without any size constraints.',
              explanation:
                'Incorrect. Persistent Markdown files holding coding conventions describe Semantic Memory, not volatile Working Memory.',
            },
            {
              id: 'b',
              label:
                'It is fast and immediately accessible in the active window, yet limited in size and clears when sessions end.',
              explanation:
                'Correct. Working Memory is the active context window—fast and immediate like RAM, but volatile across sessions and vulnerable to overstuffing.',
            },
            {
              id: 'c',
              label:
                'It automatically compresses 45-minute debugging logs into permanent cross-session lessons after every task.',
              explanation:
                'Incorrect. Compressing cross-session lessons is Episodic Memory Distillation, not Working Memory.',
            },
            {
              id: 'd',
              label:
                'It exposes only a lightweight index of skill names while keeping step-by-step instructions stored externally.',
              explanation:
                'Incorrect. Indexing skill names and loading bodies on demand is Progressive Disclosure inside Procedural Memory.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 30 · Course 10' }],
        },
        {
          id: 'ai-c10-q2',
          category: 'conceptual',
          prompt:
            'How does Progressive Disclosure protect Working Memory when an agent has dozens of Procedural Memory skills?',
          options: [
            {
              id: 'a',
              label:
                'It deletes every skill file after one execution so the agent re-learns procedures fresh on each request.',
              explanation:
                'Incorrect. Progressive Disclosure preserves skills persistently while controlling when their instructions enter active context.',
            },
            {
              id: 'b',
              label:
                'It merges all step-by-step playbooks into one compressed system prompt loaded permanently at startup.',
              explanation:
                'Incorrect. Loading all skill instructions at startup is the exact context-stuffing problem Progressive Disclosure prevents.',
            },
            {
              id: 'c',
              label:
                'It loads only a lightweight index of names and descriptions upfront, pulling full steps only when required.',
              explanation:
                'Correct. Keeping only names and descriptions in context until a matching task arrives preserves Working Memory bandwidth.',
            },
            {
              id: 'd',
              label:
                'It moves step-by-step workflows into a relational database and forbids the LLM from reading Markdown files.',
              explanation:
                'Incorrect. Procedural skills are commonly stored as Markdown files and loaded dynamically on demand.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 30 · Course 10' }],
        },
        {
          id: 'ai-c10-q3',
          category: 'anti-pattern',
          prompt:
            'An engineering team builds Episodic Memory by appending complete 45-minute debugging transcripts from every past session into storage. What core CoALA principle did they ignore?',
          options: [
            {
              id: 'a',
              label:
                'Working Memory isolation, because debugging transcripts should never contain any system instructions at all.',
              explanation:
                'Incorrect. The flaw here is failing to distill and prune cross-session episodic records rather than stripping system prompts.',
            },
            {
              id: 'b',
              label:
                'Semantic strictness, because factual coding conventions cannot be stored inside simple Markdown files.',
              explanation:
                'Incorrect. CoALA explicitly notes Semantic Memory can be as simple as a Markdown (.md) file loaded at session start.',
            },
            {
              id: 'c',
              label:
                'Simple Reflex design, because coding agents should run on Working Memory alone without past experience.',
              explanation:
                'Incorrect. Complex Coding Agents explicitly require all four memory types, including Episodic Memory.',
            },
            {
              id: 'd',
              label:
                'Distillation and forgetting—saving compact fix takeaways and pruning obsolete noise instead of raw logs.',
              explanation:
                'Correct. Full transcripts bloat retrieval and carry stale noise; CoALA solves this via Distillation (saving the exact bug fix) and intentional forgetting.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 30 · Course 10' }],
        },
        {
          id: 'ai-c10-q4',
          category: 'scenario',
          prompt:
            'Which CoALA memory combination matches the three agent archetypes from simplest to most complex?',
          contextBox: {
            label: 'Archetype Lineup',
            content: '1) Simple Reflex Agent  |  2) Customer Support Agent  |  3) Complex Coding Agent',
          },
          options: [
            {
              id: 'a',
              label:
                'Reflex uses Working; Customer Support uses Working + Procedural; Complex Coding uses all four memory types.',
              explanation:
                'Correct. Memory scales with task complexity: Simple Reflex (Working), Customer Support (Working + Procedural), and Complex Coding (Working + Semantic + Procedural + Episodic).',
            },
            {
              id: 'b',
              label:
                'Reflex uses Episodic; Customer Support uses Semantic + Episodic; Complex Coding uses Working memory alone.',
              explanation:
                'Incorrect. Simple reflex agents do not keep cross-session episodic history, and complex coding agents need all four stores.',
            },
            {
              id: 'c',
              label:
                'Reflex uses Procedural; Customer Support uses Working + Semantic; Complex Coding omits Procedural memory.',
              explanation:
                'Incorrect. Reflex agents rely on Working memory alone, support agents pair Working + Procedural, and coding agents require Procedural skills too.',
            },
            {
              id: 'd',
              label:
                'Every archetype requires all four CoALA memory stores equally regardless of workflow depth or session length.',
              explanation:
                'Incorrect. Panel 30 emphasizes that not every agent needs all four memory types—requirements scale directly with complexity.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 30 · Course 10' }],
        },
        {
          id: 'ai-c10-q5',
          category: 'scenario',
          prompt:
            'A coding agent keeps violating your team’s API naming conventions and repository architecture on every new session. What is the lightest CoALA Semantic Memory fix?',
          options: [
            {
              id: 'a',
              label:
                'Store raw transcripts from the last fifty pull requests inside an unpruned Episodic log archive.',
              explanation:
                'Incorrect. Raw transcripts create noise and represent un-distilled Episodic logs rather than persistent factual conventions.',
            },
            {
              id: 'b',
              label:
                'Create a concise Markdown (.md) architecture and conventions file loaded into Working Memory at session start.',
              explanation:
                'Correct. CoALA highlights that Semantic Memory does not require a heavy graph or vector DB—it can be as simple as a Markdown file injected at startup.',
            },
            {
              id: 'c',
              label:
                'Remove all Working Memory history so the agent starts every turn without seeing prior user messages.',
              explanation:
                'Incorrect. Wiping Working Memory breaks active conversation continuity without supplying persistent project conventions.',
            },
            {
              id: 'd',
              label:
                'Downgrade the coding agent into a Simple Reflex Agent that refuses to read repository guidelines.',
              explanation:
                'Incorrect. Stripping memory away from a complex coding agent worsens repeated convention errors.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 30 · Course 10' }],
        },
      ],
    },
  },

  // ─── COURSE 11: ADK vs. RAG (Panel 22) ───
  {
    ...AI_COURSE_MAP[11],
    productBuilderWhy:
      'Countless enterprise AI pilots stall because teams build a knowledge retrieval pipeline for an automation problem—or wire up an autonomous workflow toolkit when users simply need accurate policy answers. One foundational hardware-store question aligns product scope and architecture from day one.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'ADK ("Action") vs. RAG ("Knowledge") vs. Hybrid Stack',
      caption:
        'Use the matrix and clickable architecture cards to match user intent—"Do something for me", "Tell me something about my data", or both—to the exact AI stack.',
      formula: 'Does it Act? → ADK   |   Does it Know? → RAG   |   Does it do Both? → Hybrid (RAG + ADK)',
      leftColumnTitle: 'ADK ("Action" Architecture)',
      rightColumnTitle: 'RAG ("Knowledge" Architecture)',
      rows: [
        {
          dimension: 'Core User Intent',
          left: '"Do something for me."',
          right: '"Tell me something about my data."',
          tone: 'rose',
        },
        {
          dimension: 'Hardware Store Analogy',
          left: 'A tool to build or modify something (action)',
          right: 'A reference manual to look up and learn facts (knowledge)',
          tone: 'amber',
        },
        {
          dimension: 'Operating Mechanism',
          left: 'Autonomous operator executing predictable logic and sequenced steps',
          right: 'Researcher querying external sources of truth (PDFs, policies, DBs) to ground answers',
          tone: 'sky',
        },
        {
          dimension: 'Defining Characteristics',
          left: 'Multi-step workflows, external API/tool calls, rules, and constraints',
          right: 'High data volume, high detail, adapts to changing info; retrieves & summarizes only',
          tone: 'emerald',
        },
        {
          dimension: 'Primary Use Cases',
          left: 'IT/HR workflow automation, operational triage, content transformation',
          right: 'Enterprise knowledge search, legal/medical document analysis, research assistants',
          tone: 'violet',
        },
      ],
      nodes: [
        {
          id: 'hardware-analogy',
          label: 'The Hardware Store Choice',
          sublabel: 'Tool vs. Reference Manual',
          badge: 'First Principle',
          tone: 'amber',
          detail:
            'Designing an AI system is like walking into a hardware store: do you need a tool to build something (Action → ADK) or a reference manual to learn something (Knowledge → RAG)? Clarifying primary intent prevents over-engineered stacks.',
        },
        {
          id: 'adk-action',
          label: 'ADK: Action Architecture',
          sublabel: 'Steps · Tools · Rules · Constraints',
          badge: 'Do Something',
          tone: 'rose',
          detail:
            'Agent Development Kits (ADKs) power autonomous operators focused on decision-making, rules-based logic, external API calls, and predictable multi-step execution—ideal for IT/HR automation, operational triage, and content transformation.',
        },
        {
          id: 'rag-knowledge',
          label: 'RAG: Knowledge Architecture',
          sublabel: 'External Source of Truth',
          badge: 'Tell Me About Data',
          tone: 'sky',
          detail:
            'RAG connects an LLM to external PDFs, corporate policies, and databases to ground answers and curb hallucinations. It excels at high-volume, rapidly changing information—retrieving and summarizing accurately without taking independent action.',
        },
        {
          id: 'hybrid-stack',
          label: 'Hybrid: Intelligent + Informed',
          sublabel: 'Return Policy → Billing Refund',
          badge: 'Enterprise Gold',
          tone: 'emerald',
          detail:
            'Merges RAG knowledge retrieval with ADK action execution. Canonical example: an enterprise agent uses RAG to look up the company’s return policy and then uses an ADK workflow to execute the actual refund inside a separate billing system.',
        },
        {
          id: 'decision-matrix',
          label: 'One-Question Decision Matrix',
          sublabel: 'Act · Know · Both',
          badge: 'Rule',
          tone: 'violet',
          detail:
            'Ask one foundational question to cut unnecessary engineering overhead: Does the system need to Act? Build with ADK. Does it need to Know? Build with RAG. Does it need to do Both? Build a Hybrid system.',
        },
      ],
    },
    sections: [
      {
        id: 'c11-hardware-store',
        heading: 'The Core Architectural Decision: Tool vs. Manual',
        badge: 'Decision Frame',
        body: 'Choosing an AI stack starts with defining primary system function—just like walking into a hardware store and deciding whether you need a tool to build something (action) or a reference manual to learn something (knowledge).',
        bullets: [
          'ADK (Agent Development Kit) — The "Action" Architecture: built for the user intent "Do something for me." The AI acts as an autonomous operator executing predictable multi-step workflows, external API calls, and consistent rules-based constraints.',
          'RAG (Retrieval-Augmented Generation) — The "Knowledge" Architecture: built for the user intent "Tell me something about my data." The AI acts as a researcher grounding answers in external PDFs, policies, and databases to prevent hallucinations.',
        ],
      },
      {
        id: 'c11-pure-stacks',
        heading: 'When Pure ADK or Pure RAG Wins Cleanly',
        badge: 'Scope Discipline',
        body: 'Not every product needs a combined stack. Matching architecture strictly to user intent removes unnecessary infrastructure, latency, and maintenance.',
        bullets: [
          'Pure ADK sweet spots: IT and HR workflow automation, operational triage, and repeatable content transformation where rules and external API execution—not massive document lookup—define success.',
          'Pure RAG sweet spots: enterprise knowledge search, legal and medical document analysis, and research assistants where high data volume, fine detail, and fast-changing policies matter, and no independent action is taken.',
        ],
      },
      {
        id: 'c11-hybrid',
        heading: 'The Hybrid Stack: Intelligent & Well-Informed',
        badge: 'Convergence',
        body: 'The most capable enterprise systems must be both intelligent (reasoning and acting via ADK) and well-informed (grounded in live domain knowledge via RAG).',
        bullets: [
          'How Hybrid works: RAG retrieves accurate, domain-specific facts first; the ADK reasons over those facts and executes downstream API actions safely.',
          'Canonical enterprise workflow: a support agent uses RAG to read the company’s latest return policy, verifies eligibility, and then uses an ADK workflow to process the refund inside a separate billing system.',
          'Other high-value Hybrid applications: engineering copilots, clinical medical assistants, and complex multi-system enterprise task agents.',
        ],
        callout: {
          label: 'The Single-Question Matrix',
          text: 'Act only → ADK. Know only → RAG. Know and Act → Hybrid. Answer this one question before writing a single line of integration code.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Align Stack Choice Directly to User Intent',
      rule: 'Map the core user prompt to "Do something for me" (ADK), "Tell me something about my data" (RAG), or a verified combination of both (Hybrid) before provisioning databases or agent toolkits.',
      watchOut:
        'Trying to make a pure RAG chatbot execute refunds—or deploying an ADK without RAG over changing company policies—either stalls at read-only summaries or triggers hallucinated policy actions.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c11-q1',
          category: 'conceptual',
          prompt:
            'How does the hardware store analogy distinguish an ADK stack from a RAG stack?',
          options: [
            {
              id: 'a',
              label:
                'ADK is a static reference manual for passive reading, while RAG is a power tool for executing API writes.',
              explanation:
                'Incorrect. This reverses the analogy: ADK is the action tool, while RAG is the knowledge reference manual.',
            },
            {
              id: 'b',
              label:
                'ADK is a tool to build and execute actions, while RAG is a reference manual to look up grounded knowledge.',
              explanation:
                'Correct. ADK powers action ("Do something for me"), whereas RAG powers grounded knowledge retrieval ("Tell me something about my data").',
            },
            {
              id: 'c',
              label:
                'ADK replaces the checkout counter database, while RAG manufactures custom hardware GPUs for inference.',
              explanation:
                'Incorrect. Neither stack is about manufacturing hardware; the analogy separates action-taking tools from reference manuals.',
            },
            {
              id: 'd',
              label:
                'ADK and RAG are identical reference manuals that differ only in whether documents are stored as PDFs or CSVs.',
              explanation:
                'Incorrect. ADK and RAG solve fundamentally different architectural functions: autonomous execution versus grounded retrieval.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 22 · Course 11' }],
        },
        {
          id: 'ai-c11-q2',
          category: 'scenario',
          prompt:
            'A legal team wants an internal assistant to search thousands of constantly updated regulatory PDFs and summarize clause obligations—with zero authority to send emails or edit systems. Which stack fits best?',
          options: [
            {
              id: 'a',
              label:
                'A pure ADK stack, because legal summaries require autonomous multi-step API calls across billing systems.',
              explanation:
                'Incorrect. The user wants accurate retrieval and summarization over changing documents with zero external actions—not an action workflow.',
            },
            {
              id: 'b',
              label:
                'A Hybrid stack, because every enterprise document reader must attach an automated execution toolkit by default.',
              explanation:
                'Incorrect. Adding an ADK when no action is needed introduces unnecessary engineering overhead and risk.',
            },
            {
              id: 'c',
              label:
                'A pure RAG stack, because user intent is grounded retrieval and summarization over high-volume changing data.',
              explanation:
                'Correct. "Tell me something about my data" with high volume, high detail, and no independent action is the textbook pure RAG fit.',
            },
            {
              id: 'd',
              label:
                'A standalone LLM with no external data, because pre-trained weights already track private regulatory updates.',
              explanation:
                'Incorrect. Without connecting to an external source of truth, the LLM will miss private updates and hallucinate clauses.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 22 · Course 11' }],
        },
        {
          id: 'ai-c11-q3',
          category: 'scenario',
          prompt:
            'You are designing a customer service system that must check the latest corporate return policy and then issue the eligible refund inside an external billing API. How should the Hybrid stack split responsibilities?',
          contextBox: {
            label: 'Target Flow',
            content: 'Verify current return policy rules → Issue refund transaction in separate billing system.',
          },
          options: [
            {
              id: 'a',
              label:
                'Use ADK to index corporate policy PDFs into vectors, and use RAG to trigger the POST refund call in billing.',
              explanation:
                'Incorrect. RAG is strictly for knowledge retrieval and does not execute external API writes; ADK handles the billing action.',
            },
            {
              id: 'b',
              label:
                'Use RAG for both steps so the vector database automatically mutates billing ledgers after finding the policy.',
              explanation:
                'Incorrect. RAG only retrieves and summarizes information; it does not take independent actions in external systems.',
            },
            {
              id: 'c',
              label:
                'Use ADK for both steps and hardcode every policy change inside source code instead of querying documents.',
              explanation:
                'Incorrect. Hardcoding rapidly changing policies eliminates RAG’s adaptability and invites stale-rule errors.',
            },
            {
              id: 'd',
              label:
                'Use RAG to retrieve accurate return-policy facts, and use ADK to reason over them and execute the billing refund.',
              explanation:
                'Correct. Combining RAG (well-informed) with ADK (intelligent action) grounds the eligibility decision before executing the billing API refund.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 22 · Course 11' }],
        },
        {
          id: 'ai-c11-q4',
          category: 'conceptual',
          prompt:
            'Which set of use cases aligns directly with a pure ADK ("Action") architecture?',
          options: [
            {
              id: 'a',
              label:
                'IT and HR workflow automation, operational triage, and rules-based multi-step content transformation tasks.',
              explanation:
                'Correct. These tasks center on "Do something for me"—predictable multi-step execution, external API calls, and consistent rules.',
            },
            {
              id: 'b',
              label:
                'Read-only legal document analysis, passive medical literature search, and archival corporate wiki browsing.',
              explanation:
                'Incorrect. Those read-only, high-volume research workflows are primary use cases for RAG rather than pure ADK.',
            },
            {
              id: 'c',
              label:
                'Passive PDF indexing, embedding vector compression, and static policy citation formatting without side effects.',
              explanation:
                'Incorrect. Passive indexing and citation retrieval describe a RAG knowledge stack rather than an action-oriented ADK.',
            },
            {
              id: 'd',
              label:
                'Single-turn creative brainstorming where no external APIs, rules, constraints, or multi-step sequences exist.',
              explanation:
                'Incorrect. Single-turn brainstorming needs neither an ADK workflow engine nor external tool orchestration.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 22 · Course 11' }],
        },
        {
          id: 'ai-c11-q5',
          category: 'anti-pattern',
          prompt:
            'A platform team builds a complex Hybrid RAG + ADK architecture for a deterministic IT password-reset workflow that never consults unstructured policies. What unnecessary cost did they incur?',
          options: [
            {
              id: 'a',
              label:
                'Their ADK lost the ability to call external IT APIs because RAG blocks outbound tool execution automatically.',
              explanation:
                'Incorrect. RAG does not disable ADK tools; the flaw is architectural bloat from building unneeded retrieval infrastructure.',
            },
            {
              id: 'b',
              label:
                'Unnecessary engineering overhead—the single-question matrix shows an Act-only workflow belongs on pure ADK.',
              explanation:
                'Correct. Choosing the right stack simplifies architecture and reduces engineering overhead: Act only → ADK, without maintaining an unneeded RAG stack.',
            },
            {
              id: 'c',
              label:
                'Severe hallucination on password rules because deterministic ADK logic cannot enforce consistent constraints.',
              explanation:
                'Incorrect. Consistent, rules-based behavior and constraints are core strengths of an ADK.',
            },
            {
              id: 'd',
              label:
                'Complete inability to automate HR or IT tickets unless every employee record is converted into a PDF manual.',
              explanation:
                'Incorrect. ADK workflows execute API calls directly against HR and IT systems without needing PDF retrieval.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 22 · Course 11' }],
        },
      ],
    },
  },

  // ─── COURSE 12: Skills vs. MCP vs. RAG vs. Memory (Panel 19) ───
  {
    ...AI_COURSE_MAP[12],
    productBuilderWhy:
      'Track 2’s capstone pulls every context mechanism into one operational map. When an agent fails in production, teams often dump runbooks, logs, diagrams, and past tickets straight into the prompt—triggering the Context-Stuffing Trap. Routing each knowledge type to Skills, MCP, RAG, or Memory delivers surgical, reliable execution.',
    diagram: {
      kind: 'hub-spoke',
      title: 'Surgical Context Delivery: 500-Error Incident Debugging Hub',
      caption:
        'Click the central 500-Error Triage Agent and its four context spokes to see how Skills, MCP, RAG, and Memory collaborate without context stuffing.',
      formula: 'Procedure → Skills  |  Live Tools → MCP  |  Human Docs → RAG  |  Past Lessons → Memory',
      centerLabel: '500 Error Triage Agent',
      centerDetail:
        'Triggered when a web page throws an HTTP 500 error, the central AI Agent avoids the Context-Stuffing Trap by pulling only what it needs on demand: triage steps from Skills, live logs/metrics from MCP, system architecture from RAG, and past undocumented fixes from Memory.',
      nodes: [
        {
          id: 'spoke-skills',
          label: 'Skills (Procedures)',
          sublabel: 'Triage steps & escalation judgment',
          badge: 'How To Do It',
          tone: 'emerald',
          detail:
            'Standardized Markdown runbooks and scripts loaded dynamically via progressive disclosure. Supplies both step order (1. Check error rate → 2. Check recent deployments) and judgment on when to stop and escalate to a human. Limitation: defines the recipe, but cannot touch outside systems directly.',
        },
        {
          id: 'spoke-mcp',
          label: 'MCP (Live Tools)',
          sublabel: 'MCP Host → MCP Server → Logs/Metrics',
          badge: 'The Hands',
          tone: 'sky',
          detail:
            'Open standardized protocol connecting the agent (MCP Host) to external systems and APIs (MCP Servers). Bridges Skills’ limitation by giving the agent hands to query live logging stacks, fetch real-time metrics, and inspect cluster status. Limitation: returns raw live data without architectural "why" context.',
        },
        {
          id: 'spoke-rag',
          label: 'RAG (Human Docs)',
          sublabel: 'Architecture & dependency maps',
          badge: 'Human-Curated',
          tone: 'violet',
          detail:
            'On-demand semantic search over static, human-authored reference documentation stored in vector databases—such as architecture diagrams, dependency maps, and API manuals—answering how systems are designed and configured at baseline.',
        },
        {
          id: 'spoke-memory',
          label: 'Memory (Past Lessons)',
          sublabel: 'Agent-generated experience loop',
          badge: 'Self-Accumulated',
          tone: 'amber',
          detail:
            'Knowledge the agent synthesizes and stores autonomously from its own prior debugging sessions. Example: recalling a past 500 error caused by an undocumented config issue rather than the official runbook—and writing newly solved fixes back to Memory for future incidents.',
        },
        {
          id: 'spoke-trap',
          label: 'The Context-Stuffing Trap',
          sublabel: 'Anti-pattern to avoid',
          badge: 'Failure Mode',
          tone: 'rose',
          detail:
            'Dumping every runbook, log stream, and architecture document into the context window upfront creates context bloat, wastes tokens, and induces hallucinated or unfocused debugging. Surgical delivery across all four spokes keeps reasoning sharp.',
        },
      ],
    },
    sections: [
      {
        id: 'c12-trap',
        heading: 'Escaping the "Context-Stuffing" Trap',
        badge: 'Core Problem',
        body: 'When an agent struggles with complex operational work, the instinctive reaction is to shove every runbook, log file, and system diagram into the prompt upfront. That Context-Stuffing Trap causes severe context bloat, burns tokens on irrelevant material, and triggers unfocused or hallucinated debugging.',
        bullets: [
          'Surgical knowledge delivery replaces upfront dumping with four specialized mechanisms—Skills, MCP, RAG, and Memory—each answering a distinct need on demand.',
          'Think of an HTTP 500 web-page outage: the triage agent only pulls the exact runbook, live metrics, dependency map, and prior incident fix required for that specific failure.',
        ],
      },
      {
        id: 'c12-skills-mcp',
        heading: 'Skills & MCP: Pairing the Recipe with the Hands',
        badge: 'Procedure + Action',
        body: 'Skills and MCP solve complementary halves of task execution—one governs procedural judgment while the other provides live external connectivity.',
        bullets: [
          'Skills (Procedural Knowledge & Judgment): Markdown runbooks or scripts loaded dynamically via progressive disclosure. They encode both sequence ("1. Check error rate → 2. Check recent deployments") and judgment on when to stop and escalate to a human—but cannot directly touch outside systems.',
          'MCP (Tool Execution & Live Access): standardized protocol linking the MCP Host (agent) to MCP Servers (logging stacks, metrics APIs, cluster status). Gives the agent "hands" without custom glue code—but provides raw live data without background architectural explanation.',
        ],
      },
      {
        id: 'c12-rag-memory',
        heading: 'RAG vs. Memory: Human Documentation vs. Agent Experience',
        badge: 'Knowledge Split',
        body: 'Teams frequently conflate RAG and Memory because both retrieve stored information. Their origins and update loops are fundamentally different.',
        bullets: [
          'RAG (Human-Curated Knowledge): retrieves static, deliberately authored human documentation—architecture diagrams, dependency maps, and API manuals—via semantic vector search.',
          'Memory (Experiential & Agent-Generated Knowledge): stores insights the agent accumulates and synthesizes autonomously from its own prior sessions.',
          'Continuous Feedback Loop: during a 500-error incident, Memory lets the agent recall that a previous outage came from an undocumented configuration bug not listed in the official runbook—and write newly discovered solutions back to Memory to accelerate future debugging.',
        ],
        callout: {
          label: 'Four-Way Selection Rule of Thumb',
          text: 'Repeatable steps/judgment? → Skills. Live APIs/tools? → MCP. Static human docs/manuals? → RAG. Past experiences/lessons learned? → Memory.',
          tone: 'sky',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Route Every Context Need to Its Dedicated Mechanism',
      rule: 'Apply the four-way rule of thumb—Skills for procedures and escalation rules, MCP for live system access, RAG for human-authored reference docs, and Memory for agent-discovered lessons—instead of stuffing everything into one prompt.',
      watchOut:
        'Treating RAG and Memory as interchangeable causes teams either to pollute curated human docs with noisy agent notes or to expect static manuals to capture undocumented production quirks.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c12-q1',
          category: 'anti-pattern',
          prompt:
            'An incident-response team preloads every runbook, architecture diagram, and recent log dump into their agent’s initial prompt. What failure mode are they triggering?',
          options: [
            {
              id: 'a',
              label:
                'Progressive Disclosure lock-in, which prevents the agent from reading more than one tool schema per session.',
              explanation:
                'Incorrect. Progressive Disclosure avoids upfront loading by pulling instructions only when needed—the exact opposite of preloading everything.',
            },
            {
              id: 'b',
              label:
                'The Context-Stuffing Trap, causing context bloat, wasted tokens, and unfocused or hallucinated debugging.',
              explanation:
                'Correct. Dumping all possible data upfront bloats context and degrades debugging focus; surgical delivery across Skills, MCP, RAG, and Memory fixes it.',
            },
            {
              id: 'c',
              label:
                'MCP Host isolation, which disconnects the model from all external APIs whenever Markdown files are present.',
              explanation:
                'Incorrect. MCP works alongside Markdown Skills; preloading raw context causes bloat and attention drift rather than protocol disconnection.',
            },
            {
              id: 'd',
              label:
                'Experiential feedback saturation, which forces human engineers to rewrite official API manuals after every log.',
              explanation:
                'Incorrect. Writing lessons back to Memory is a helpful feedback loop, not the upfront context-bloat trap described here.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 19 · Course 12' }],
        },
        {
          id: 'ai-c12-q2',
          category: 'conceptual',
          prompt:
            'What is the cleanest boundary between RAG and Memory in an operational AI agent?',
          options: [
            {
              id: 'a',
              label:
                'RAG executes live API writes against logging stacks, while Memory stores read-only JSON tool schemas.',
              explanation:
                'Incorrect. Live API tool execution belongs to MCP, not RAG, and JSON tool schemas belong to MCP servers.',
            },
            {
              id: 'b',
              label:
                'RAG encodes step-by-step escalation runbooks, while Memory stores static PDF manuals written by architects.',
              explanation:
                'Incorrect. Step-by-step escalation runbooks belong to Skills, and static architect manuals belong to RAG, not Memory.',
            },
            {
              id: 'c',
              label:
                'RAG retrieves static human-curated documentation, while Memory stores experiential lessons the agent learned.',
              explanation:
                'Correct. RAG comes from human documentation (architecture diagrams, dependency maps, manuals), while Memory comes from the agent’s direct experience.',
            },
            {
              id: 'd',
              label:
                'RAG operates exclusively inside volatile RAM, while Memory cannot be updated after initial model deployment.',
              explanation:
                'Incorrect. RAG queries persistent vector databases, and Memory continuously updates as the agent writes back newly resolved solutions.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 19 · Course 12' }],
        },
        {
          id: 'ai-c12-q3',
          category: 'conceptual',
          prompt:
            'Why must Skills and MCP be paired together during an automated incident investigation?',
          options: [
            {
              id: 'a',
              label:
                'Skills store raw cluster telemetry inside vector databases, while MCP writes Markdown escalation judgments.',
              explanation:
                'Incorrect. Skills hold procedural instructions and escalation judgment, while MCP executes live queries against external systems.',
            },
            {
              id: 'b',
              label:
                'Skills replace the need for any external server protocols, while MCP replaces every human-authored runbook.',
              explanation:
                'Incorrect. Neither replaces the other; each has a clear limitation that the other directly resolves.',
            },
            {
              id: 'c',
              label:
                'Skills restrict the agent to static reference manuals, while MCP compresses past debugging logs into lessons.',
              explanation:
                'Incorrect. Reference manuals belong to RAG and experiential lesson compression belongs to Memory.',
            },
            {
              id: 'd',
              label:
                'Skills supply the triage recipe and escalation rules, while MCP supplies the hands to query live logs and metrics.',
              explanation:
                'Correct. A Skill defines the procedure (e.g., check error rate → check recent deployments → escalate) but cannot touch external systems; MCP bridges that gap.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 19 · Course 12' }],
        },
        {
          id: 'ai-c12-q4',
          category: 'scenario',
          prompt:
            'While triaging an HTTP 500 outage, the agent checks the official runbook but suspects a recurring undocumented configuration quirk that broke the same service last month. Which mechanism surfaces that insight and preserves today’s fix?',
          contextBox: {
            label: 'Incident Context',
            content: 'Official docs do not mention the config quirk; the agent previously resolved a similar 500 error.',
          },
          options: [
            {
              id: 'a',
              label:
                'Memory—recalling the past undocumented 500-error cause and writing newly discovered fixes back for future runs.',
              explanation:
                'Correct. Memory captures agent-generated experiential knowledge beyond official docs and writes back novel resolutions in a continuous feedback loop.',
            },
            {
              id: 'b',
              label:
                'RAG—because vector search over static architecture manuals automatically invents undocumented config fixes.',
              explanation:
                'Incorrect. RAG retrieves static human-authored documentation; if the quirk was never documented by humans, RAG will not contain it.',
            },
            {
              id: 'c',
              label:
                'Skills—because static Markdown runbooks automatically overwrite themselves whenever a web page returns 500.',
              explanation:
                'Incorrect. Skills encode standardized procedures and escalation judgment; autonomous cross-session experiential recall belongs to Memory.',
            },
            {
              id: 'd',
              label:
                'MCP—because connecting to live cluster metrics automatically explains why last month’s incident was resolved.',
              explanation:
                'Incorrect. MCP grants live tool connectivity and raw current telemetry, not experiential history from prior resolved sessions.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 19 · Course 12' }],
        },
        {
          id: 'ai-c12-q5',
          category: 'scenario',
          prompt:
            'Apply the four-way rule of thumb to four requests: (1) follow a repeatable deploy checklist, (2) query live cluster health, (3) check an API dependency map, (4) recall a prior bug workaround. What is the exact mapping?',
          options: [
            {
              id: 'a',
              label:
                '1 → RAG, 2 → Skills, 3 → Memory, 4 → MCP across all four operational debugging workflows.',
              explanation:
                'Incorrect. Every item is mismatched—deploy checklists are Skills, live cluster queries are MCP, dependency maps are RAG, and prior workarounds are Memory.',
            },
            {
              id: 'b',
              label:
                '1 → Skills, 2 → MCP, 3 → RAG, 4 → Memory following the four-way surgical context rule of thumb.',
              explanation:
                'Correct. Repeatable procedure → Skills; live APIs/tools → MCP; static human docs/maps → RAG; past lessons learned → Memory.',
            },
            {
              id: 'c',
              label:
                '1 → MCP, 2 → RAG, 3 → Skills, 4 → Memory because live systems should query static vector manuals first.',
              explanation:
                'Incorrect. Procedures belong to Skills, live cluster queries belong to MCP, and static dependency maps belong to RAG.',
            },
            {
              id: 'd',
              label:
                '1 → Skills, 2 → Memory, 3 → MCP, 4 → RAG because past workarounds live inside static human API manuals.',
              explanation:
                'Incorrect. Live cluster health requires MCP (not Memory), dependency maps use RAG (not MCP), and prior bug lessons use Memory (not RAG).',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Panel 19 · Course 12' }],
        },
      ],
    },
  },
];
