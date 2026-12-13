import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_2_COURSES: AiCourseContent[] = [
  // ─── COURSE 07: AI Agents vs. LLMs ───
  {
    ...AI_COURSE_MAP[7],
    productBuilderWhy:
      'Shipping an autonomous agent loop for a three-step text task triples latency, multiplies token spend, and introduces unpredictable failures. Treating model autonomy as a three-point spectrum helps teams ship fast single calls, reliable fixed workflows, and bounded agents with human approval where blast radius is high.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'The Three-Point Autonomy Spectrum and Approval Boundary',
      caption:
        'Move left to right only when task uncertainty requires dynamic control flow. Add human approval whenever actions modify external state.',
      formula: 'Single Call (1 pass)  →  Deterministic Workflow (code flow)  →  Autonomous Agent (model loop + approval gate)',
      nodes: [
        {
          id: 'c07-single-call',
          label: '1. Single LLM Call',
          sublabel: '~0.8s latency · lowest cost',
          badge: 'Stateless',
          tone: 'emerald',
          detail:
            'One prompt produces one text or JSON response with zero side effects. Best for error lookups, summaries, and draft copy where latency and predictable unit cost matter most.',
        },
        {
          id: 'c07-prompt-chain',
          label: '2. Prompt Chain',
          sublabel: '2 to 4 fixed steps · code gates',
          badge: 'Linear Flow',
          tone: 'sky',
          detail:
            'Developer code links sequential calls with programmatic validation gates between stages. Example: extract fields, check schema validity, then draft a structured brief.',
        },
        {
          id: 'c07-routed-workflow',
          label: '3. Deterministic Workflow',
          sublabel: 'Router + fixed API scripts',
          badge: 'Code Control',
          tone: 'amber',
          detail:
            'A classifier routes requests to fixed code paths that query databases, run models, or send reports. Control flow stays hardcoded, keeping recurring jobs auditable and repeatable.',
        },
        {
          id: 'c07-autonomous-agent',
          label: '4. Autonomous Agent',
          sublabel: 'Dynamic loop · human approval gate',
          badge: 'Model Control',
          tone: 'violet',
          detail:
            'The model chooses its own next tool call based on intermediate results until the goal finishes. High-blast-radius writes like deploys, refunds, or rollbacks require explicit human approval.',
        },
      ],
    },
    sections: [
      {
        id: 'c07-s1',
        heading: 'The Three-Point Autonomy Spectrum',
        badge: 'Core Model',
        body: 'Large Language Models (LLMs) predict tokens to reason over text and code, while agentic systems wrap those models with tools and control loops. Framing architecture as a binary choice between a raw model and an autonomous agent misses the middle tier that powers most reliable production software.',
        bullets: [
          'Single LLM Call: one stateless inference pass answers a question, summarizes text, or generates a snippet with low latency and zero external side effects.',
          'Deterministic Workflow: predefined application code orchestrates models and tools through fixed paths such as prompt chaining, conditional routing, or parallel subtasks.',
          'Autonomous Agent: the model itself controls the loop, selecting tools, inspecting observations, and iterating until it satisfies an open-ended goal.',
          'Product Manager Scope Decision: pick the leftmost point on the spectrum that solves the user job, because each step right adds latency, token spend, and debugging cost.',
        ],
        callout: {
          label: 'Who Holds the Steering Wheel',
          text: 'Anthropic engineering guidance draws one clear line: in a workflow, developer code controls the sequence; in an agent, the model dynamically directs its own steps.',
          tone: 'violet',
        },
      },
      {
        id: 'c07-s2',
        heading: 'Why Fixed Pipelines Beat Agents on Predictable Work',
        badge: 'Control Flow',
        body: 'Many teams misclassify any multi-step automation that calls external APIs as an autonomous agent. When the sequence of steps is known in advance, hardcoding the control flow delivers higher reliability and lower cost than letting a model rediscover the steps on every run.',
        bullets: [
          'Prompt Chaining with Gates: break a complex generation task into ordered steps with deterministic code checks between calls to catch schema errors before downstream stages run.',
          'Weekly Finance Reporting: pulling live revenue via SQL, running a forecast script, rendering a chart, and emailing leadership follows a fixed sequence that belongs in a deterministic workflow.',
          'Open-Ended Research or Debugging: investigating an unfamiliar bug across twenty files or compiling competitive intelligence from unknown web sources justifies an autonomous agent loop.',
          'Product Manager Reliability Decision: require engineers to prove why step order cannot be hardcoded before approving an autonomous loop in production.',
        ],
      },
      {
        id: 'c07-s3',
        heading: 'Blast Radius and Human Approval Gates',
        badge: 'Risk Control',
        body: 'Granting an agent tool access changes the failure profile from bad text to real-world damage. Before enabling write actions, Product Managers must classify every tool by reversibility and blast radius rather than assuming autonomous execution is safe.',
        bullets: [
          'Tier 1 (Read-Only Queries): fetching logs, searching documentation, or checking service status carries minimal risk and can run autonomously inside a loop.',
          'Tier 2 (Reversible Drafts): opening a pull request, creating a draft incident ticket, or staging a chart allows automated speed while keeping production untouched.',
          'Tier 3 (Irreversible Mutations): rolling back a production service, issuing customer refunds, or emailing external executives requires an explicit human approval gate before execution.',
          'Product Manager Governance Decision: define the exact approval boundary in the product specification so an incident agent diagnoses root cause automatically but pauses before mutating production.',
        ],
      },
      {
        id: 'c07-s4',
        heading: 'Worked Example: Placing Four Features on the Spectrum',
        badge: 'Decision Table',
        body: 'Consider a platform team evaluating four internal AI feature requests. Assuming an average single call takes 1 second and costs $0.002, while an eight-step agent loop takes 14 seconds and costs $0.06, each feature maps to a distinct tier.',
        bullets: [
          'HTTP 503 Error Explanation: Single LLM Call (1 second, $0.002, Tier 1 read-only, no tools needed).',
          'Weekly Revenue Forecast Pack: Deterministic Workflow (4 fixed steps, 5 seconds, $0.01, scheduled script pulls SQL, runs model, renders chart, drafts email for finance sign-off).',
          'Multi-File Test Failure Fix: Autonomous Agent (6 to 10 steps, 14 seconds, $0.06, runs tests in a sandbox and opens a Tier 2 pull request for engineer review).',
          'Production Outage Remediation: Autonomous Agent for diagnosis plus Tier 3 Human Approval Gate (detects anomaly, gathers logs, proposes rollback command, waits for on-call confirmation).',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Start with a Single Call, Graduate to Workflows, Gate Autonomous Agents',
      rule: 'Use a single LLM call for stateless generation, a deterministic workflow for predictable multi-step pipelines, and an autonomous agent only for open-ended tasks where step count varies at runtime.',
      watchOut:
        'Allowing an agent to execute high-blast-radius writes like production rollbacks without a human approval gate turns model uncertainty into operational outages.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c07-q1',
          category: 'conceptual',
          prompt:
            'What architectural property separates a deterministic workflow from an autonomous AI agent when both invoke external APIs?',
          options: [
            {
              id: 'a',
              label:
                'Deterministic workflows only process plain text locally, while autonomous agents alone can invoke external REST APIs.',
              explanation:
                'Incorrect. Both workflows and agents can call external APIs and databases. The distinction is who decides the sequence of calls, not whether APIs are reachable.',
            },
            {
              id: 'b',
              label:
                'Developer code sets the fixed step order in a workflow, while the model dynamically picks next steps in an agent.',
              explanation:
                'Correct. Control flow separates the two patterns: workflows execute predefined code paths with programmatic gates, whereas agents let the model steer its own tool loop.',
            },
            {
              id: 'c',
              label:
                'Deterministic workflows fine-tune model weights after every run, while autonomous agents rely on frozen system prompts.',
              explanation:
                'Incorrect. Neither workflows nor agents retrain model weights at runtime. Both operate at inference time using prompts, code orchestration, and tool calls.',
            },
            {
              id: 'd',
              label:
                'Deterministic workflows always cost more per request than agents because hardcoded scripts add extra reasoning turns.',
              explanation:
                'Incorrect. Hardcoded workflows avoid extra planning loops and retries, making them faster and cheaper per request than open-ended autonomous agents.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 07' }],
        },
        {
          id: 'ai-c07-q2',
          category: 'scenario',
          prompt:
            'Your finance operations team wants a Monday morning job that pulls live SQL revenue, runs a fixed forecast script, renders a chart, and sends a draft summary for review. Which tier fits best?',
          contextBox: {
            label: 'Job Profile',
            content: 'Pull SQL Revenue -> Run Forecast Script -> Render Chart -> Draft Summary (identical steps every Monday).',
          },
          options: [
            {
              id: 'a',
              label:
                'A single stateless LLM call because pasting one prompt can query SQL databases and render executive charts directly.',
              explanation:
                'Incorrect. A single stateless LLM call cannot query live SQL databases or execute chart rendering without surrounding code or tool orchestration.',
            },
            {
              id: 'b',
              label:
                'An autonomous agent loop because any task involving more than two external tools requires dynamic model planning.',
              explanation:
                'Incorrect. Multi-step tool use does not automatically require an autonomous agent. When the exact sequence is fixed every week, an agent loop adds unnecessary risk.',
            },
            {
              id: 'c',
              label:
                'A standalone text classifier because numerical forecasting pipelines should avoid both code scripts and language models.',
              explanation:
                'Incorrect. A classifier only assigns labels and cannot orchestrate database pulls, script execution, chart rendering, and summary drafting.',
            },
            {
              id: 'd',
              label:
                'A deterministic workflow because the step sequence is known in advance and fixed code paths keep execution repeatable.',
              explanation:
                'Correct. Because the Monday pipeline follows the same four steps every week, a deterministic workflow gives auditable, low-cost execution without open-ended agent drift.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 07' }],
        },
        {
          id: 'ai-c07-q3',
          category: 'scenario',
          prompt:
            'An engineering team is designing an incident-response assistant that inspects live cluster logs and can trigger a production service rollback. How should the Product Manager scope autonomy?',
          options: [
            {
              id: 'a',
              label:
                'Let the agent run read-only log queries autonomously, then pause at an explicit human approval gate before rollback.',
              explanation:
                'Correct. Separating low-risk read-only diagnosis from irreversible Tier 3 production mutations captures agent speed while preventing unreviewed outages.',
            },
            {
              id: 'b',
              label:
                'Grant full autonomous rollback authority immediately so the agent resolves every outage without waking on-call staff.',
              explanation:
                'Incorrect. Production rollbacks are high-blast-radius mutations where a wrong root-cause guess can worsen an outage. Human confirmation is required before execution.',
            },
            {
              id: 'c',
              label:
                'Restrict the entire system to a single stateless LLM call so the assistant can neither read logs nor propose fixes.',
              explanation:
                'Incorrect. Removing read-only log tools discards safe diagnostic value. Tier 1 read queries have low blast radius and are well suited to autonomous investigation.',
            },
            {
              id: 'd',
              label:
                'Require manual human approval before every read-only log lookup while allowing the final rollback script to run automatically.',
              explanation:
                'Incorrect. This inverts blast-radius governance by slowing down safe read queries while leaving the highest-risk production write unguarded.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 07' }],
        },
        {
          id: 'ai-c07-q4',
          category: 'conceptual',
          prompt:
            'Why do teams add programmatic gates between stages inside a prompt-chaining workflow?',
          options: [
            {
              id: 'a',
              label:
                'To let the language model rewrite the application source code whenever an intermediate JSON payload looks incomplete.',
              explanation:
                'Incorrect. Programmatic gates are deterministic code checks written by engineers, not self-modifying model loops.',
            },
            {
              id: 'b',
              label:
                'To force every single-turn user question through at least four model calls so token billing remains predictable.',
              explanation:
                'Incorrect. Adding unnecessary model calls inflates cost and latency. Prompt chaining is used only when a task naturally decomposes into validated stages.',
            },
            {
              id: 'c',
              label:
                'To validate intermediate outputs against deterministic rules before passing data to the next model step in the chain.',
              explanation:
                'Correct. Code gates check format, schema, or policy constraints between calls so bad outputs are caught early instead of compounding downstream.',
            },
            {
              id: 'd',
              label:
                'To eliminate the need for any human review when the workflow sends external financial notices to enterprise clients.',
              explanation:
                'Incorrect. Format checks catch structural errors, not every business judgment risk. High-blast-radius external actions still need human approval.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 07' }],
        },
        {
          id: 'ai-c07-q5',
          category: 'anti-pattern',
          prompt:
            'A product team wraps a simple "explain this HTTP status code" helper inside an eight-step autonomous agent loop. What operational penalty does this choice create?',
          options: [
            {
              id: 'a',
              label:
                'The language model loses its ability to generate grammatical English explanations because tool wrappers block text output.',
              explanation:
                'Incorrect. Agents still use an LLM for text generation, so grammar remains intact. The real penalty is operational overhead.',
            },
            {
              id: 'b',
              label:
                'Latency, token spend, and debugging surface multiply on a stateless lookup where a single LLM call already succeeds.',
              explanation:
                'Correct. An eight-step loop adds planning turns, higher token costs, and multi-turn failure modes without improving accuracy on a simple status-code lookup.',
            },
            {
              id: 'c',
              label:
                'The helper becomes strictly faster than a single call because autonomous planning caches every future status code free.',
              explanation:
                'Incorrect. Autonomous planning adds sequential reasoning steps and slows down response time compared to a single inference pass.',
            },
            {
              id: 'd',
              label:
                'Engineers can no longer log user queries because autonomous agent loops prohibit standard application observability.',
              explanation:
                'Incorrect. Agent loops can and should be logged, though tracing multi-turn trajectories is harder than monitoring a single stateless request.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 07' }],
        },
      ],
    },
  },

  // ─── COURSE 08: RAG vs. Long Context ───
  {
    ...AI_COURSE_MAP[8],
    productBuilderWhy:
      'A million-token context window makes deleting your vector database sound tempting, especially once prompt caching slashes repeated input fees. Knowing where caching stops working, how attention degrades on buried facts, and when to combine retrieval with long context prevents expensive rebuilds.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Indexed RAG vs. Long Context with Caching',
      caption:
        'Compare retrieval pipelines against cached long context across corpus limits, token economics, failure modes, and hybrid patterns.',
      formula: 'Large Corpus (TB/PB)  →  RAG Filter  →  Re-Ranker  →  Long-Context Synthesis',
      leftColumnTitle: 'RAG (Indexed Retrieval)',
      rightColumnTitle: 'Long Context + Prompt Caching',
      rows: [
        {
          dimension: 'Corpus Ceiling',
          left: 'Terabytes (TB) to Petabytes (PB) via indexed search',
          right: 'Bounded to ~1M tokens (~700,000 words per prompt)',
          tone: 'violet',
        },
        {
          dimension: 'Token Economics',
          left: 'Embed once; send small top-k chunks (~5K tokens/query)',
          right: 'High base cost; caching cuts repeated prefix reads 75% to 90%',
          tone: 'amber',
        },
        {
          dimension: 'Primary Risk',
          left: 'Retrieval Lottery: missed chunk causes silent failure',
          right: 'Attention dilution on constraints buried deep in context',
          tone: 'rose',
        },
        {
          dimension: 'Best Product Fit',
          left: 'High-traffic Q&A over large, evolving knowledge bases',
          right: 'Whole-document audits, spec diffs, and bounded corpora',
          tone: 'emerald',
        },
      ],
      nodes: [
        {
          id: 'c08-prompt-caching',
          label: 'Prompt Caching',
          sublabel: '75% to 90% read discount',
          badge: 'Economics',
          tone: 'amber',
          detail:
            'Anthropic, OpenAI, and Google Gemini cache repeated prompt prefixes within a Time-To-Live (TTL) window, cutting input read charges by 75% to 90% on warm hits.',
        },
        {
          id: 'c08-reranker',
          label: 'Re-Ranker Stage',
          sublabel: 'Top 50 candidates -> top 5',
          badge: 'Precision',
          tone: 'sky',
          detail:
            'A second-stage scoring model (often a cross-encoder) evaluates each candidate chunk jointly with the user query, promoting exact matches above weak vector neighbors.',
        },
        {
          id: 'c08-hybrid-pattern',
          label: 'Hybrid RAG + Long Context',
          sublabel: 'Filter wide, synthesize deep',
          badge: 'Production Pattern',
          tone: 'emerald',
          detail:
            'RAG filters millions of records down to 20 to 50 relevant documents, and a long-context model reads those full documents together without brittle snippet boundaries.',
        },
        {
          id: 'c08-scale-ceiling',
          label: 'Enterprise Scale Ceiling',
          sublabel: '1M tokens vs. 12 TB lake',
          badge: 'Hard Limit',
          tone: 'violet',
          detail:
            'One million tokens equals roughly 4 MB of plain text. Enterprise legal, support, and engineering archives span Terabytes, making retrieval filtering mandatory.',
        },
      ],
    },
    sections: [
      {
        id: 'c08-s1',
        heading: 'Frozen Weights, Retrieval Pipelines, and the Re-Ranker',
        badge: 'Foundations',
        body: 'Large Language Models remain frozen at their training cutoff, so they cannot see recent events or private corporate documents without runtime context injection. Teams choose between Retrieval-Augmented Generation (RAG) and pasting full documents into a 1-million-token context window (roughly 700,000 words).',
        bullets: [
          'RAG Pipeline: splits documents into chunks, encodes chunks into vectors with an embedding model, stores them in a vector database, and fetches only the most relevant matches per query.',
          'Re-Ranker Defined: a second-stage scoring model (typically a cross-encoder) that reads the query alongside each top vector candidate and reorders them so the strongest evidence enters the prompt.',
          'Long Context Simplicity: pasting bounded documents directly removes chunking, embedding, vector indexing, and re-ranking, avoiding the Retrieval Lottery where search silently misses a needed paragraph.',
          'Product Manager Build Decision: avoid building a vector stack for a bounded, low-traffic document audit when pasting the full text works reliably on day one.',
        ],
      },
      {
        id: 'c08-s2',
        heading: 'Prompt Caching and the Real Re-Reading Tax',
        badge: 'Unit Economics',
        body: 'Sending a 500-page manual (about 250,000 tokens) with every prompt triggers the Re-reading Tax, because the model bills and processes all 250,000 tokens on every question. Modern prompt and context caching changes that math substantially, though it does not eliminate the gap.',
        bullets: [
          'Caching Discounts: Anthropic, OpenAI, and Google Gemini offer prompt or context caching that reduces repeated prefix input charges by 75% to 90% when queries arrive within a cache Time-To-Live (TTL) window.',
          'Where Caching Still Costs Money: cache writes carry a premium (often 1.25x to 2x base input rates) or hourly storage fees, and cold misses or rapidly changing prefixes fall back to full billing.',
          'Latency Floor: even with cached prefixes, very large prompts can increase Time-To-First-Token (TTFT) compared to sending 5,000 targeted RAG tokens.',
          'Product Manager Pricing Decision: model both cache hit rate and daily query volume before promising stakeholders that long context is cheaper than retrieval.',
        ],
        callout: {
          label: 'Caching Rule of Thumb',
          text: 'Prompt caching narrows the cost gap between long context and RAG by up to 10x on static corpora, making bounded cached manuals viable at moderate traffic.',
          tone: 'sky',
        },
      },
      {
        id: 'c08-s3',
        heading: 'Attention Dilution, Scale Limits, and the Hybrid Pattern',
        badge: 'Scale & Accuracy',
        body: 'Cost is only one constraint. Even when caching makes large prompts affordable, attention dilution on buried constraints and hard corpus ceilings keep RAG central to enterprise systems, often paired with long context in a hybrid design.',
        bullets: [
          'Attention Dilution: flooding a prompt with 250,000 tokens of mostly irrelevant text can cause models to overlook a single exception buried deep inside the manual and hallucinate.',
          'Enterprise Scale Ceiling: one million tokens holds only a few megabytes of plain text, whereas corporate compliance, ticket, and code archives span Terabytes (TB) and Petabytes (PB).',
          'Hybrid RAG Plus Long Context: instead of choosing one extreme, production teams use RAG plus a Re-Ranker to select the top 20 to 50 full documents, then pass them into a long context window for global synthesis.',
          'Product Manager Architecture Decision: adopt Hybrid retrieval when users need cross-document reasoning over a corpus too large to fit inside a single prompt window.',
        ],
      },
      {
        id: 'c08-s4',
        heading: 'Worked Example: Daily Cost for a 500-Page Support Manual',
        badge: 'Cost Math',
        body: 'Compare three architectures for a customer support bot answering 10,000 queries per day over one 500-page manual (250,000 tokens). Assume a base input price of $2.00 per 1 million tokens and a 90% cached-read discount ($0.20 per 1 million tokens).',
        bullets: [
          'Uncached Long Context: 10,000 queries times 250,000 tokens equals 2,500 million input tokens per day, costing $5,000 per day or $150,000 per 30-day month.',
          'Cached Long Context (90% Discount): assuming warm cache hits across the day, 2,500 million cached read tokens at $0.20 per million cost $500 per day or $15,000 per month, plus minor cache write or storage fees.',
          'Indexed RAG (Top 10 Chunks): sending 5,000 retrieved tokens per query equals 50 million input tokens per day, costing $100 per day or $3,000 per month plus modest vector database hosting.',
          'Product Manager Takeaway: caching cuts long-context spend by 90% (from $150,000 to $15,000), yet RAG still saves $12,000 per month at 10,000 daily queries while trimming irrelevant hay.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Use Cached Long Context for Bounded Synthesis; Use RAG or Hybrid for Scale',
      rule: 'Pick cached long context for whole-document reasoning over stable, bounded files. Pick RAG or Hybrid retrieval when traffic is high, buried precision matters, or the corpus exceeds one prompt window.',
      watchOut:
        'Evaluating long context without factoring in prompt caching exaggerates cost, while ignoring cache misses and Terabyte scale leads to unscalable architectures.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c08-q1',
          category: 'scenario',
          prompt:
            'A support team wants to keep a stable 500-page manual in a long context window for 10,000 daily queries. How does prompt caching change the unit economics compared to uncached prompting?',
          contextBox: {
            label: 'Traffic Profile',
            content: '250,000-token static manual queried 10,000 times per day with high cache hit rates.',
          },
          options: [
            {
              id: 'a',
              label:
                'Prompt caching removes all input token billing permanently so long context costs zero dollars regardless of traffic.',
              explanation:
                'Incorrect. Cached reads still carry a reduced per-token charge (typically 10% to 25% of base input pricing) plus cache write premiums or storage fees.',
            },
            {
              id: 'b',
              label:
                'Prompt caching expands the context window from one million tokens to twelve Terabytes for enterprise archives.',
              explanation:
                'Incorrect. Caching lowers the cost and latency of repeated prefixes within the existing window; it does not increase the model context limit.',
            },
            {
              id: 'c',
              label:
                'Prompt caching cuts repeated prefix read costs by 75% to 90%, though high-volume RAG can still cost less per query.',
              explanation:
                'Correct. Warm prefix caching dramatically reduces the Re-reading Tax, but sending 250,000 cached tokens per query can still exceed the cost of sending 5,000 targeted RAG tokens.',
            },
            {
              id: 'd',
              label:
                'Prompt caching replaces the vector database by automatically chunking and re-ranking every user query at zero latency.',
              explanation:
                'Incorrect. Caching stores prefix key-value states for reuse rather than performing semantic chunking or cross-encoder re-ranking.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 08' }],
        },
        {
          id: 'ai-c08-q2',
          category: 'conceptual',
          prompt:
            'What specific job does a Re-Ranker perform inside a production RAG pipeline?',
          options: [
            {
              id: 'a',
              label:
                'It scores the top candidate chunks jointly with the user query to promote exact evidence before prompt assembly.',
              explanation:
                'Correct. A Re-Ranker (often a cross-encoder) applies deeper relevance scoring to initial vector matches so only the highest-precision chunks enter the LLM context.',
            },
            {
              id: 'b',
              label:
                'It splits raw PDF documents into fixed 500-token chunks before the embedding model generates any vector entries.',
              explanation:
                'Incorrect. Splitting documents into chunks is handled by the ingestion chunker, whereas the Re-Ranker runs at query time after initial retrieval.',
            },
            {
              id: 'c',
              label:
                'It caches the entire 500-page manual inside GPU memory so the system can bypass semantic search altogether.',
              explanation:
                'Incorrect. Caching prompt prefixes is a long-context optimization, not the role of a retrieval Re-Ranker.',
            },
            {
              id: 'd',
              label:
                'It fine-tunes the base language model weights nightly so private policy updates no longer require external retrieval.',
              explanation:
                'Incorrect. A Re-Ranker operates strictly during inference-time retrieval and never modifies the underlying language model weights.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 08' }],
        },
        {
          id: 'ai-c08-q3',
          category: 'scenario',
          prompt:
            'A legal operations team must synthesize clauses across 800,000 historical vendor contracts to answer complex cross-contract questions. Which architecture balances scale and global reasoning?',
          options: [
            {
              id: 'a',
              label:
                'Pure uncached long context pasting all 800,000 contracts into each prompt so no clause is ever skipped.',
              explanation:
                'Incorrect. Eight hundred thousand contracts exceed a 1-million-token window by orders of magnitude and cannot fit inside a single prompt.',
            },
            {
              id: 'b',
              label:
                'Standard text-only prompting with zero retrieval because frontier models already memorized private vendor contracts.',
              explanation:
                'Incorrect. Frozen language models have no knowledge of private corporate contracts unless those records are injected at runtime.',
            },
            {
              id: 'c',
              label:
                'Tiny three-sentence RAG chunks alone because global cross-contract synthesis never benefits from full-document views.',
              explanation:
                'Incorrect. Very small isolated chunks often break cross-references and definitions needed for multi-clause legal synthesis.',
            },
            {
              id: 'd',
              label:
                'Hybrid RAG plus long context, filtering the archive to relevant contracts first and synthesizing full texts together.',
              explanation:
                'Correct. RAG narrows an 800,000-contract corpus down to the 20 to 50 relevant agreements, and long context lets the model reason across their full text cleanly.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 08' }],
        },
        {
          id: 'ai-c08-q4',
          category: 'scenario',
          prompt:
            'A Product Manager runs a one-time audit comparing a 40-page Product Requirements Document against 30 pages of Release Notes to spot missing commitments. Why does long context win here?',
          options: [
            {
              id: 'a',
              label:
                'Because pasting 70 pages builds a permanent vector index that scales automatically to petabyte company data lakes.',
              explanation:
                'Incorrect. Long context does not build a vector index and cannot scale to petabyte corpora; it wins here specifically because the input is small and bounded.',
            },
            {
              id: 'b',
              label:
                'Because the bounded files fit in one window, avoiding retrieval omissions and enabling whole-document diffs.',
              explanation:
                'Correct. For a low-frequency, global comparison over 70 pages, pasting both files eliminates the Retrieval Lottery and avoids building unnecessary RAG infrastructure.',
            },
            {
              id: 'c',
              label:
                'Because long context guarantees zero attention dilution even if the user later attaches ten thousand unrelated logs.',
              explanation:
                'Incorrect. Attention dilution still occurs when irrelevant text floods the prompt. Long context fits this task because the 70 pages are directly relevant.',
            },
            {
              id: 'd',
              label:
                'Because long context triggers automatic prompt caching that makes a one-time comparison run completely free of charge.',
              explanation:
                'Incorrect. A one-time run incurs full input cost (no repeated prefix hits to amortize), though the absolute cost for 70 pages once is tiny.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 08' }],
        },
        {
          id: 'ai-c08-q5',
          category: 'anti-pattern',
          prompt:
            'A team deletes its RAG pipeline and stuffs 450 pages of mixed troubleshooting logs into every prompt. Users report the bot misses a critical exception buried on page 390. What happened?',
          options: [
            {
              id: 'a',
              label:
                'The Retrieval Lottery caused their vector database to drop page 390 before the prompt reached the language model.',
              explanation:
                'Incorrect. The team deleted the vector database and pasted all 450 pages, so the failure happened inside the prompt window rather than during vector search.',
            },
            {
              id: 'b',
              label:
                'Prompt caching stripped out page 390 automatically because vendor caches only retain the first fifty pages of text.',
              explanation:
                'Incorrect. Prompt caching preserves exact prefix states rather than deleting middle pages. The missed fact comes from model attention limits.',
            },
            {
              id: 'c',
              label:
                'Attention dilution buried the needle inside 450 pages of hay, degrading recall on a single mid-document constraint.',
              explanation:
                'Correct. Stuffing massive amounts of irrelevant text into a prompt dilutes transformer attention, causing models to overlook buried exceptions that RAG would isolate.',
            },
            {
              id: 'd',
              label:
                'The Re-Ranker over-penalized page 390 because cross-encoders cannot score exceptions that appear past page 100.',
              explanation:
                'Incorrect. There is no Re-Ranker running when a team deletes its RAG pipeline and pastes raw pages directly into the prompt.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 08' }],
        },
      ],
    },
  },

  // ─── COURSE 09: Multimodal RAG ───
  {
    ...AI_COURSE_MAP[9],
    productBuilderWhy:
      'Critical operational answers rarely live in plain text alone. They sit inside network schematics, multi-column financial tables, product screenshots, and recorded calls. Knowing where captioning and CLIP-style embeddings break down helps teams choose between OCR hybrids and ColPali visual page retrieval.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Four Stages of Multimodal Retrieval',
      caption:
        'Move across stages as visual density increases, weighing retrieval accuracy against multi-vector storage and compute budgets.',
      formula: 'Text-Only RAG  →  Text-ify & OCR  →  Hybrid MLLM  →  Visual Patch Retrieval (ColPali)',
      nodes: [
        {
          id: 'c09-stage-1',
          label: '1. Text-Only RAG',
          sublabel: '1 vector per text chunk',
          badge: 'Text Bound',
          tone: 'sky',
          detail:
            'Embeds plain text into dense vectors and ignores diagrams, charts, and audio. Lowest cost and complexity when knowledge is already clean prose.',
        },
        {
          id: 'c09-stage-2',
          label: '2. Text-ify & OCR',
          sublabel: 'Captions + OCR + transcripts',
          badge: 'Layout Loss',
          tone: 'amber',
          detail:
            'Converts images with captioning or Optical Character Recognition (OCR) and audio with transcription into a text index. Flattens tables and drops spatial wiring paths.',
        },
        {
          id: 'c09-stage-3',
          label: '3. Hybrid MLLM',
          sublabel: 'Text search -> raw image -> MLLM',
          badge: 'Caption Bottleneck',
          tone: 'violet',
          detail:
            'Searches text captions or OCR metadata, then sends the linked raw image to a Multimodal Large Language Model (MLLM). Fails when weak captions miss the asset.',
        },
        {
          id: 'c09-stage-4',
          label: '4. Visual Patch Retrieval',
          sublabel: 'ColPali multi-vector page grid',
          badge: 'Layout Native',
          tone: 'emerald',
          detail:
            'Vision-Language Models (VLMs) embed rendered pages into patch grids (~1,024 vectors/page) and match query tokens via late interaction, preserving dense tables and schematics.',
        },
      ],
    },
    sections: [
      {
        id: 'c09-s1',
        heading: 'Plain-Text Blind Spots and the Text-ify Workaround',
        badge: 'Stages 1 and 2',
        body: 'Standard text RAG turns paragraphs into numerical vectors (lists of floating-point coordinates) and matches user queries such as VPN policy questions against indexed chunks. The moment an answer depends on a visual diagram, a complex PDF table, or a recorded call, plain-text retrieval goes blind.',
        bullets: [
          'Text-ify Pipeline: runs images through captioning models or Optical Character Recognition (OCR) and converts audio with speech-to-text so every asset enters an existing text vector database.',
          'Spatial Nuance Loss: flattening a network topology diagram into a two-sentence caption drops exact failover hops, port labels, and directional arrows needed for troubleshooting.',
          'Table Alignment Breakage: basic OCR pipelines frequently merge adjacent columns or detach footnotes from metrics inside dense financial or engineering PDFs.',
          'Product Manager Scope Decision: accept Stage 2 only when rough topical search is enough and users do not rely on exact visual layout or table precision.',
        ],
      },
      {
        id: 'c09-s2',
        heading: 'Hybrid Multimodal RAG and the Caption Bottleneck',
        badge: 'Stage 3',
        body: 'Hybrid Multimodal RAG upgrades the generator to a Multimodal Large Language Model (MLLM) that can inspect raw pixels alongside text. Indexing still relies on text captions or OCR summaries, with each matched record pointing back to its original image.',
        bullets: [
          'Generation Upgrade: once the right page or screenshot is retrieved, the MLLM reads exact chart values, UI states, and wiring labels directly from the pixels.',
          'Retrieval Bottleneck: because search still queries text summaries, any diagram with a vague or incomplete caption never gets fetched in the first place.',
          'Diagnostic Tell: if your MLLM answers accurately when an engineer attaches a diagram manually, yet fails during automatic search, your bottleneck is text-bound retrieval.',
          'Product Manager Triage Decision: audit retrieval recall separately from MLLM answer quality before paying to upgrade the generator model.',
        ],
        callout: {
          label: 'Fastest Diagnostic Test',
          text: 'Manually attach the target page image to your prompt. If accuracy jumps immediately, fix your retrieval index rather than swapping the MLLM.',
          tone: 'violet',
        },
      },
      {
        id: 'c09-s3',
        heading: 'CLIP Limits, ColPali, and OCR Hybrids',
        badge: 'Stage 4',
        body: 'Many teams assume any shared image-text vector space solves visual retrieval. In practice, Contrastive Language-Image Pretraining (CLIP) encoders compress an entire image into one global vector, which works for broad photos like product catalogs but washes out dense schematics and small table text.',
        bullets: [
          'CLIP Single-Vector Limit: squeezing a page with 800 words, two charts, and a ten-column table into one vector loses fine typography and specific cell values.',
          'ColPali Late Interaction: introduced by Manuel Faysse and colleagues, ColPali uses a Vision-Language Model (VLM) to render PDF pages into visual patch vectors. It scores query tokens with MaxSim late interaction, preserving tables and layout without brittle OCR.',
          'Storage and Compute Trade-Off: ColPali stores roughly 1,024 patch vectors per page instead of one global vector, raising vector memory footprint and index cost significantly.',
          'OCR Plus VLM Hybrid: when storage budgets are tight and documents are mostly clean printed text with occasional figures, combining structured OCR parsing with MLLM image inspection can deliver strong recall at lower index cost.',
        ],
      },
      {
        id: 'c09-s4',
        heading: 'Worked Example: Matching Three Corpora to Retrieval Stages',
        badge: 'Sizing Matrix',
        body: 'Compare storage and retrieval fit across three enterprise document sets, assuming 1,536-byte quantized vectors and 10,000 pages.',
        bullets: [
          'Internal HR Policy Wiki (Plain Text): Stage 1 Text-Only RAG at 2 chunks per page requires 20,000 vectors (~31 MB) with lowest build complexity.',
          'Marketing Screenshot Library with Clean Tags: Stage 3 Hybrid MLLM using text search plus linked raw images requires ~20,000 text vectors (~31 MB) plus object storage for PNGs.',
          'Scanned Circuit Schematics and Financial Tables (10,000 Pages): Stage 4 ColPali at 1,024 patch vectors per page requires 10,240,000 vectors (~15.7 GB before binary quantization), trading higher memory for layout-native recall.',
          'Product Manager Budget Decision: reserve ColPali patch indexing for visually dense corpora where missed table cells or schematic errors carry real operational cost.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Match Visual Retrieval Complexity to Document Density',
      rule: 'Use Text-Only RAG for prose, Hybrid MLLM plus structured OCR when captions and text extraction are reliable, and ColPali visual patch retrieval when dense tables or schematics drive answer quality.',
      watchOut:
        'Deploying a single-vector CLIP encoder over dense PDFs creates the illusion of multimodal search while quietly missing exact table numbers and small schematic labels.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c09-q1',
          category: 'conceptual',
          prompt:
            'Why do standard CLIP-style single-vector image embeddings underperform on dense financial tables and engineering schematics?',
          options: [
            {
              id: 'a',
              label:
                'CLIP models cannot process PNG or PDF page screenshots unless every image is first converted into an audio file.',
              explanation:
                'Incorrect. CLIP directly encodes image pixels and has no audio requirement. Its weakness on dense documents is representational compression.',
            },
            {
              id: 'b',
              label:
                'CLIP encoders refuse to match English text queries against visual assets because text and images live in separate spaces.',
              explanation:
                'Incorrect. CLIP specifically aligns text and images in one shared vector space, which works well for natural photos but struggles with dense typography.',
            },
            {
              id: 'c',
              label:
                'CLIP requires over one thousand patch vectors per page, making standard vector databases run out of memory immediately.',
              explanation:
                'Incorrect. Storing roughly 1,024 patch vectors per page is the multi-vector trade-off of ColPali, whereas CLIP outputs a single global vector.',
            },
            {
              id: 'd',
              label:
                'Compressing an entire dense page into one global vector washes out small typography, cell values, and spatial layout.',
              explanation:
                'Correct. Single-vector CLIP embeddings capture broad visual semantics like natural objects, but they lose fine-grained text and row-column structure inside complex pages.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 09' }],
        },
        {
          id: 'ai-c09-q2',
          category: 'scenario',
          prompt:
            'Your infrastructure assistant uses Hybrid Multimodal RAG. When an engineer attaches a failover diagram manually, the MLLM diagnoses every hop accurately, yet automatic queries rarely find that diagram. What is the bottleneck?',
          contextBox: {
            label: 'Diagnostic Signal',
            content: 'Manual image upload -> accurate MLLM answer; automatic search -> wrong or missing diagram.',
          },
          options: [
            {
              id: 'a',
              label:
                'The MLLM generator cannot process raw image pixels alongside text instructions inside the same inference request.',
              explanation:
                'Incorrect. The manual upload test already proved the MLLM interprets the raw diagram accurately when it receives the image.',
            },
            {
              id: 'b',
              label:
                'Hybrid retrieval still searches text captions or OCR summaries, so weak indexing keeps the diagram unfound.',
              explanation:
                'Correct. Stage 3 upgrades generation to an MLLM while keeping retrieval text-bound. If the caption omits key routing terms, the raw diagram never reaches the model.',
            },
            {
              id: 'c',
              label:
                'ColPali patch grids automatically delete linked raw images whenever an engineer runs a plain-text troubleshooting query.',
              explanation:
                'Incorrect. This system uses Stage 3 Hybrid Multimodal RAG, not ColPali, and retrieval indexes never delete source images during queries.',
            },
            {
              id: 'd',
              label:
                'Standard vector databases forbid storing metadata pointers that link a retrieved text caption back to its source image.',
              explanation:
                'Incorrect. Storing a URL or asset pointer alongside each caption embedding is the exact mechanism Hybrid Multimodal RAG uses.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 09' }],
        },
        {
          id: 'ai-c09-q3',
          category: 'conceptual',
          prompt:
            'How does ColPali preserve row-column table alignment and dense visual layout without relying on brittle OCR chunking?',
          options: [
            {
              id: 'a',
              label:
                'It embeds rendered page images into a grid of VLM patch vectors and matches query tokens via MaxSim late interaction.',
              explanation:
                'Correct. By scoring query tokens directly against visual page patches from a Vision-Language Model, ColPali preserves spatial table structure and avoids OCR error propagation.',
            },
            {
              id: 'b',
              label:
                'It runs two separate OCR engines in parallel and discards any PDF page that contains charts or multi-column tables.',
              explanation:
                'Incorrect. ColPali bypasses traditional OCR parsing pipelines completely and is specifically designed for pages rich in charts and tables.',
            },
            {
              id: 'c',
              label:
                'It pastes every raw PDF page in the enterprise archive directly into the MLLM prompt without using any vector index.',
              explanation:
                'Incorrect. ColPali is an indexed visual document retrieval architecture, not an unindexed long-context prompt dump.',
            },
            {
              id: 'd',
              label:
                'It compresses each PDF page into a single 128-byte text caption so legacy keyword search can match wiring pin labels.',
              explanation:
                'Incorrect. Compressing pages into short captions describes Stage 2 Text-ify, whereas ColPali retains multi-vector visual patch grids.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 09' }],
        },
        {
          id: 'ai-c09-q4',
          category: 'anti-pattern',
          prompt:
            'A team plans to deploy ColPali multi-vector page retrieval for a 50,000-page corpus of clean plain-text HR policies that contain zero diagrams or complex tables. What trade-off are they needlessly absorbing?',
          options: [
            {
              id: 'a',
              label:
                'Complete inability to answer text questions because ColPali can only match uploaded photographs, never typed queries.',
              explanation:
                'Incorrect. ColPali natively matches text queries against rendered page images. The issue here is unnecessary storage and compute cost.',
            },
            {
              id: 'b',
              label:
                'Loss of semantic similarity search because visual patch grids force exact filename matching on every HR policy lookup.',
              explanation:
                'Incorrect. ColPali performs semantic token-to-patch late interaction rather than rigid filename lookup.',
            },
            {
              id: 'c',
              label:
                'Far larger multi-vector storage and visual compute costs where simple text-only RAG already achieves high recall.',
              explanation:
                'Correct. Indexing ~1,024 patch vectors per page multiplies memory and compute requirements by orders of magnitude with no accuracy gain on plain prose.',
            },
            {
              id: 'd',
              label:
                'Mandatory reliance on lossy image captioning models that erase paragraph details from plain-text HR policy documents.',
              explanation:
                'Incorrect. Lossy captioning is the Stage 2 Text-ify failure mode, not a requirement of ColPali visual patch retrieval.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 09' }],
        },
        {
          id: 'ai-c09-q5',
          category: 'scenario',
          prompt:
            'A hardware engineering team searches 40,000 scanned circuit schematics and multi-column test tables where OCR routinely scrambles pin numbers. Which retrieval upgrade directly addresses this failure?',
          options: [
            {
              id: 'a',
              label:
                'Stage 1 Text-Only RAG, because standard text embeddings automatically decode scanned wiring diagrams without OCR.',
              explanation:
                'Incorrect. Standard text-only RAG cannot ingest raw image scans and depends entirely on extracted text.',
            },
            {
              id: 'b',
              label:
                'Stage 2 Text-ify RAG, because adding short prose captions guarantees every pin number and table cell stays aligned.',
              explanation:
                'Incorrect. Short captions summarize high-level topics and drop exact pin connections and dense cell relationships.',
            },
            {
              id: 'c',
              label:
                'Single-vector CLIP search alone, because one global image vector preserves every small pin label across dense pages.',
              explanation:
                'Incorrect. Single-vector CLIP embeddings wash out small typography and dense table details on complex engineering pages.',
            },
            {
              id: 'd',
              label:
                'Stage 4 Visual Patch Retrieval such as ColPali, matching query tokens directly against layout-preserving page patches.',
              explanation:
                'Correct. ColPali bypasses brittle OCR extraction and preserves spatial pin and table alignment, making it well suited to dense schematics when storage budget allows.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 09' }],
        },
      ],
    },
  },

  // ─── COURSE 10: Four Types of Agent Memory (CoALA) ───
  {
    ...AI_COURSE_MAP[10],
    productBuilderWhy:
      'When an agent dumps entire prior chat logs into every prompt, token budgets spike, active reasoning degrades, and stale decisions repeat. Separating memory using the CoALA taxonomy, while distinguishing academic theory from modern Markdown and distillation patterns, helps teams build only the stores each agent actually needs.',
    diagram: {
      kind: 'hub-spoke',
      title: 'The CoALA Four-Store Agent Memory Taxonomy',
      caption:
        'Click each spoke around the agent core to compare persistence, contents, and failure modes across all four CoALA memory types.',
      formula: 'Working (volatile now)  +  Episodic (past events)  +  Semantic (durable facts)  +  Procedural (how-to code & weights)',
      centerLabel: 'CoALA Agent Core',
      centerDetail:
        'Introduced by Sumers, Yao, Narasimhan, and Griffiths (2023/2024), Cognitive Architectures for Language Agents (CoALA) organizes agent state into one short-term store and three long-term stores.',
      nodes: [
        {
          id: 'c10-working',
          label: 'Working Memory',
          sublabel: 'Short-term · active context',
          badge: 'Volatile',
          tone: 'emerald',
          detail:
            'Holds active goals, recent conversation turns, scratchpad reasoning, and live tool outputs. Fast like computer RAM, yet strictly bounded by token limits and cleared when the session ends.',
        },
        {
          id: 'c10-episodic',
          label: 'Episodic Memory',
          sublabel: 'Long-term · past experiences',
          badge: 'Timeline',
          tone: 'amber',
          detail:
            'Stores historical sequences of interactions, actions, and outcomes across sessions. Answers what happened before, and requires distillation and expiration so raw transcripts do not bloat retrieval.',
        },
        {
          id: 'c10-semantic',
          label: 'Semantic Memory',
          sublabel: 'Long-term · factual knowledge',
          badge: 'Facts & Rules',
          tone: 'sky',
          detail:
            'Holds general, durable facts independent of a single event, such as user preferences, product policies, account tiers, and repository architecture.',
        },
        {
          id: 'c10-procedural',
          label: 'Procedural Memory',
          sublabel: 'Long-term · weights & code',
          badge: 'How-To',
          tone: 'rose',
          detail:
            'Encodes how to perform tasks through both implicit LLM weights and explicit designer-provided code, system prompts, tool schemas, and skill playbooks.',
        },
      ],
    },
    sections: [
      {
        id: 'c10-s1',
        heading: 'What the CoALA Paper Actually Defines',
        badge: 'Primary Taxonomy',
        body: 'Cognitive Architectures for Language Agents (CoALA), authored by Theodore Sumers, Shunyu Yao, Karthik Narasimhan, and Thomas Griffiths (2023/2024), adapts cognitive science into a clear four-store memory blueprint for language agents.',
        bullets: [
          'Working Memory (Short-Term): active session state holding current inputs, intermediate scratchpads, system instructions, and retrieved records inside the bounded context window.',
          'Episodic Memory (Long-Term Experience): ordered records of past events, decisions, and tool outcomes that answer what happened in previous sessions.',
          'Semantic Memory (Long-Term Facts): durable world and domain knowledge independent of any single timeline, such as pricing rules, customer profiles, or codebase invariants.',
          'Procedural Memory (Long-Term How-To): in CoALA, procedural knowledge spans two forms: implicit capabilities inside the LLM weights and explicit code, prompts, and tool definitions written by engineers.',
        ],
      },
      {
        id: 'c10-s2',
        heading: 'Separating CoALA Theory from Modern Engineering Patterns',
        badge: 'Practice vs. Paper',
        body: 'CoALA defines the conceptual boundaries of the four stores, not specific file formats. Modern coding and enterprise agents build lightweight operational patterns on top of that taxonomy so teams can ship quickly without over-engineering storage.',
        bullets: [
          'Markdown Semantic Files: modern coding agents often implement Semantic Memory as a concise repository Markdown file (such as AGENTS.md or MEMORY.md) loaded at startup rather than a heavy knowledge graph.',
          'Progressive Disclosure for Procedures: instead of stuffing fifty workflow playbooks into Working Memory, modern agent frameworks load a short index upfront and fetch full procedure files only when triggered.',
          'Episodic Distillation: rather than archiving raw 45-minute debugging transcripts, production teams run a post-session summary step that stores only the root cause and verified fix.',
          'Product Manager Build Decision: start with the simplest storage backend that fits your store (plain Markdown or relational tables) before approving vector graphs for memory.',
        ],
      },
      {
        id: 'c10-s3',
        heading: 'Forgetting Policies and Right-Sizing by Agent Archetype',
        badge: 'Scoping',
        body: 'Storing every interaction is easy, while deciding what to expire or forget is the hardest engineering problem in agent memory. Equally important, not every product needs all four stores.',
        bullets: [
          'Intentional Forgetting: pair Episodic writes with Time-To-Live (TTL) expiration and conflict checks so an outdated workaround from six months ago stops overriding current behavior.',
          'Simple Reflex Helper: uses Working Memory only for stateless, single-session formatting or classification with zero cross-session state.',
          'Customer Support Agent: combines Working Memory (current ticket), Semantic Memory (product policies and customer plan tier), and Procedural Memory (refund and escalation playbooks).',
          'Long-Horizon Coding Agent: integrates all four stores, adding distilled Episodic Memory so the agent remembers prior repository pitfalls across weeks of work.',
        ],
        callout: {
          label: 'The Hardest Memory Problem',
          text: 'Storing everything is trivial; knowing what to forget is hard. Unpruned transcripts turn Episodic Memory into a source of stale contradictions.',
          tone: 'gold',
        },
      },
      {
        id: 'c10-s4',
        heading: 'Worked Example: Memory Budget for a B2B Support Agent',
        badge: 'Token Allocation',
        body: 'Suppose a Product Manager scopes a B2B customer support agent handling 15,000 tickets per month with a 24,000-token Working Memory ceiling per turn.',
        bullets: [
          'Working Memory (16,000 tokens active): holds the live customer thread, recent tool outputs, and current scratchpad reasoning; clears when the ticket closes.',
          'Semantic Memory (2,500 tokens injected): pulls the customer plan tier from the CRM plus top retrieved policy clauses so the agent enforces accurate entitlements.',
          'Procedural Memory (2,500 tokens on demand): keeps a 500-token index of twelve support playbooks in context and loads the 2,000-token refund procedure only when a billing dispute is detected.',
          'Episodic Memory (300 tokens distilled, 90-day TTL): injects compact two-sentence summaries of the account last three resolved incidents, expiring older entries automatically.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Right-Size Your Memory Stores and Design Forgetting Before Storage',
      rule: 'Map each agent archetype to the exact CoALA stores it needs, start with lightweight backends like Markdown or structured records, and enforce distillation plus expiration on Episodic data.',
      watchOut:
        'Dropping Semantic Memory from a support agent causes policy hallucinations, while skipping forgetting rules on Episodic logs causes stale bugs to resurface.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c10-q1',
          category: 'conceptual',
          prompt:
            'In the CoALA framework by Sumers and colleagues, how is Procedural Memory represented inside a language agent?',
          options: [
            {
              id: 'a',
              label:
                'It spans both implicit capabilities stored in LLM weights and explicit code, prompts, and tool definitions.',
              explanation:
                'Correct. CoALA explicitly defines Procedural Memory as combining implicit model-weight heuristics with explicit designer-authored code, prompts, and tool routines.',
            },
            {
              id: 'b',
              label:
                'It stores only raw multi-session chat transcripts indexed chronologically inside a read-only vector database.',
              explanation:
                'Incorrect. Chronological records of past interactions belong to Episodic Memory, not Procedural Memory.',
            },
            {
              id: 'c',
              label:
                'It serves strictly as volatile session RAM that wipes every system instruction as soon as a chat window closes.',
              explanation:
                'Incorrect. Volatile session state describes Working Memory. Procedural Memory is a long-term store persisted across sessions.',
            },
            {
              id: 'd',
              label:
                'It holds exclusively customer billing tiers and company policy documents retrieved during support inquiries.',
              explanation:
                'Incorrect. Durable domain facts, policies, and customer tiers belong to Semantic Memory rather than Procedural Memory.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 10' }],
        },
        {
          id: 'ai-c10-q2',
          category: 'conceptual',
          prompt:
            'A colleague claims the original CoALA paper mandates storing Semantic Memory in AGENTS.md files and loading skills via progressive disclosure. What is the accurate distinction?',
          options: [
            {
              id: 'a',
              label:
                'The CoALA paper invented AGENTS.md syntax directly, while progressive disclosure was added only for image models.',
              explanation:
                'Incorrect. CoALA is a conceptual cognitive architecture paper and does not prescribe specific repository Markdown filenames.',
            },
            {
              id: 'b',
              label:
                'The CoALA paper forbids Markdown files and requires every Semantic Memory store to run on a distributed graph database.',
              explanation:
                'Incorrect. CoALA is backend-agnostic; it defines functional memory categories rather than mandating heavy graph databases.',
            },
            {
              id: 'c',
              label:
                'CoALA defines the four-store taxonomy, while Markdown files and progressive disclosure are modern patterns built on it.',
              explanation:
                'Correct. Separating academic taxonomy from modern implementation patterns keeps architecture discussions accurate and avoids misattributing tooling conventions to the paper.',
            },
            {
              id: 'd',
              label:
                'CoALA covers only Working Memory and Episodic Memory, leaving Semantic and Procedural stores to modern frameworks.',
              explanation:
                'Incorrect. CoALA explicitly defines all four stores: Working, Episodic, Semantic, and Procedural memory.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 10' }],
        },
        {
          id: 'ai-c10-q3',
          category: 'scenario',
          prompt:
            'A B2B customer support agent must enforce plan-specific refund policies, follow structured escalation playbooks, and track the live ticket thread. Which CoALA stores are essential?',
          options: [
            {
              id: 'a',
              label:
                'Working Memory alone, because live ticket context already contains every company policy and escalation procedure.',
              explanation:
                'Incorrect. Working Memory clears between sessions and does not persistently store company policies or structured escalation playbooks.',
            },
            {
              id: 'b',
              label:
                'Working and Procedural Memory only, because support agents never need Semantic Memory for policies or plan tiers.',
              explanation:
                'Incorrect. Dropping Semantic Memory leaves the agent without durable factual knowledge of refund eligibility rules and customer account tiers.',
            },
            {
              id: 'c',
              label:
                'Episodic Memory only, because searching past chat logs automatically replaces both active context and written playbooks.',
              explanation:
                'Incorrect. Past logs cannot replace active Working Memory for the current ticket or clear Semantic and Procedural rules.',
            },
            {
              id: 'd',
              label:
                'Working Memory for the thread, Semantic Memory for policies and tiers, and Procedural Memory for escalation playbooks.',
              explanation:
                'Correct. Combining Working, Semantic, and Procedural stores equips a support agent with live context, factual entitlements, and reliable workflows (with optional distilled Episodic history).',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 10' }],
        },
        {
          id: 'ai-c10-q4',
          category: 'anti-pattern',
          prompt:
            'An engineering team builds Episodic Memory by appending full 45-minute debugging transcripts forever with no summarization or expiration. What failure mode emerges within weeks?',
          options: [
            {
              id: 'a',
              label:
                'The LLM permanently forgets its base programming syntax because long Episodic logs overwrite pre-trained weights.',
              explanation:
                'Incorrect. External memory logs never modify pre-trained model weights. The failure occurs in retrieval quality and Working Memory saturation.',
            },
            {
              id: 'b',
              label:
                'Retrieval fills Working Memory with noisy transcripts and stale fixes that contradict current codebase behavior.',
              explanation:
                'Correct. Without distillation and intentional forgetting (TTL or pruning), raw transcripts bloat context budgets and resurface obsolete workarounds.',
            },
            {
              id: 'c',
              label:
                'Working Memory becomes persistent across restarts, eliminating any need for Semantic or Procedural memory files.',
              explanation:
                'Incorrect. Dumping transcripts into storage does not make Working Memory persistent or replace durable Semantic facts and Procedural code.',
            },
            {
              id: 'd',
              label:
                'Progressive disclosure automatically compresses every 45-minute transcript into a one-line SQL schema at zero cost.',
              explanation:
                'Incorrect. Progressive disclosure manages on-demand loading of procedural skills; Episodic compression requires explicit distillation and expiration policies.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 10' }],
        },
        {
          id: 'ai-c10-q5',
          category: 'scenario',
          prompt:
            'A coding agent keeps ignoring your repository API naming rules on every fresh session. What is the lowest-overhead Semantic Memory fix to ship first?',
          options: [
            {
              id: 'a',
              label:
                'Maintain a concise Markdown conventions file in the repository and load it into Working Memory at session start.',
              explanation:
                'Correct. A short version-controlled Markdown file (such as AGENTS.md) delivers durable Semantic conventions immediately without provisioning a vector graph.',
            },
            {
              id: 'b',
              label:
                'Archive raw transcripts from the last fifty pull requests in an unpruned Episodic log store with no expiration.',
              explanation:
                'Incorrect. Unpruned transcripts add noise and represent raw Episodic history rather than clear, authoritative Semantic conventions.',
            },
            {
              id: 'c',
              label:
                'Clear Working Memory after every single tool call so the agent never sees prior turns during a coding session.',
              explanation:
                'Incorrect. Wiping Working Memory destroys active task continuity without providing persistent repository naming standards.',
            },
            {
              id: 'd',
              label:
                'Fine-tune a custom foundation model every Friday night whenever a team member updates one API naming convention.',
              explanation:
                'Incorrect. Weekly foundation-model fine-tuning is slow, expensive, and unnecessary for conventions that fit in a two-page Semantic file.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 10' }],
        },
      ],
    },
  },

  // ─── COURSE 11: ADK vs. RAG ───
  {
    ...AI_COURSE_MAP[11],
    productBuilderWhy:
      'Stakeholders often debate whether to adopt an Agent Development Kit (ADK) or build a RAG pipeline as if the two were competing products. Treating an orchestration framework and a retrieval layer as rivals causes a category error: in production, an ADK orchestrates execution and calls RAG as one of its tools.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'ADK (Orchestration Framework) vs. RAG (Retrieval Layer)',
      caption:
        'Separate what each layer actually owns: an ADK orchestrates agents, workflows, tools, and state, while RAG grounds model calls in external documents.',
      formula: 'ADK (Harness & Orchestration)  +  RAG (Knowledge Retrieval Tool)  =  Grounded Action System',
      leftColumnTitle: 'ADK (Orchestration Framework)',
      rightColumnTitle: 'RAG (Retrieval Layer)',
      rows: [
        {
          dimension: 'Architectural Role',
          left: 'Code-first SDK for agents, workflows, tools, and sessions',
          right: 'Pipeline for indexing, searching, and citing documents',
          tone: 'rose',
        },
        {
          dimension: 'Core Primitives',
          left: 'LlmAgent, SequentialAgent, Tool wrappers, Session state',
          right: 'Chunker, Embedding model, Vector index, Re-Ranker',
          tone: 'sky',
        },
        {
          dimension: 'Predictability',
          left: 'Deterministic via workflow agents; probabilistic in LlmAgent',
          right: 'Bounded by retrieval recall and document freshness',
          tone: 'amber',
        },
        {
          dimension: 'Sufficient Alone?',
          left: 'Multi-step API workflows over structured systems',
          right: 'Read-only policy search and citation-backed Q&A',
          tone: 'emerald',
        },
      ],
      nodes: [
        {
          id: 'c11-workflow-agents',
          label: 'Deterministic Workflow Agents',
          sublabel: 'SequentialAgent · ParallelAgent',
          badge: 'Code Control',
          tone: 'amber',
          detail:
            'In Google ADK, workflow agents run fixed pipelines and share structured state via output keys, delivering repeatable orchestration without open-ended model routing.',
        },
        {
          id: 'c11-llm-agent',
          label: 'Model-Driven LlmAgent',
          sublabel: 'Probabilistic reasoning + tools',
          badge: 'Dynamic',
          tone: 'rose',
          detail:
            'An LlmAgent uses a language model inside the framework harness to interpret intent and call registered tools. Because model outputs are probabilistic, guardrails live in code.',
        },
        {
          id: 'c11-rag-tool',
          label: 'RAG as an ADK Tool',
          sublabel: 'search_policy() -> cited clauses',
          badge: 'Integration',
          tone: 'sky',
          detail:
            'Instead of competing with ADK, a RAG pipeline is exposed as a typed tool function that an agent calls to fetch current policies before taking downstream actions.',
        },
        {
          id: 'c11-scope-trap',
          label: 'When Neither Is Needed',
          sublabel: 'Fixed IT scripts -> standard code',
          badge: 'Discipline',
          tone: 'emerald',
          detail:
            'Purely deterministic IT tasks like standard password resets with zero unstructured ambiguity belong in regular backend APIs or scripts, not an LLM-driven ADK.',
        },
      ],
    },
    sections: [
      {
        id: 'c11-s1',
        heading: 'Fixing the Category Error: Framework vs. Retrieval Layer',
        badge: 'Scope Clarity',
        body: 'Comparing an Agent Development Kit (ADK) against Retrieval-Augmented Generation (RAG) as rival architectures is a category error. One is a software development framework for building and running agent harnesses, while the other is a data-retrieval pattern for grounding language models.',
        bullets: [
          'What an ADK Contains: using Google open-source ADK as a concrete reference, the kit provides model-driven agents (LlmAgent), deterministic workflow orchestrators (SequentialAgent and ParallelAgent), typed tool registration, session state services, and local evaluation runners.',
          'What RAG Provides: an ingestion and search layer that indexes unstructured corporate documents (PDFs, policies, manuals) and returns relevant, cited passages at query time.',
          'Alignment with Later Courses: Course 19 examines the broader model-inside-a-harness design, and Course 20 walks through an applied ADK build; here we focus strictly on how orchestration and retrieval divide responsibilities.',
          'Product Manager Procurement Decision: stop asking whether to buy an ADK or RAG, and instead ask whether the product needs read-only grounded answers, external API actions, or both.',
        ],
      },
      {
        id: 'c11-s2',
        heading: 'Where Predictability Actually Comes From in an ADK',
        badge: 'Reliability',
        body: 'A common misconception is that wrapping a model in an ADK automatically creates predictable, rules-based execution. In reality, an LLM-driven agent remains probabilistic; determinism comes from the surrounding code harness and workflow structure.',
        bullets: [
          'Probabilistic Reasoning Core: an LlmAgent interprets ambiguous user requests and selects tools dynamically, which means its choices can vary across runs.',
          'Deterministic Harness Controls: SequentialAgent pipelines, strict JSON parameter schemas, and programmatic policy checks enforce repeatable business rules around the model.',
          'The Password-Reset Boundary: if an IT workflow is 100% deterministic with zero unstructured ambiguity (such as resetting a verified user password), ship a standard backend API or script rather than an LLM-driven ADK.',
          'Product Manager Reliability Decision: require engineers to place financial thresholds, permission checks, and compliance rules in deterministic code gates rather than prompt text alone.',
        ],
        callout: {
          label: 'Code Owns Hard Rules',
          text: 'Never rely on an LlmAgent prompt alone to enforce a $250 refund cap. Enforce the cap in deterministic ADK workflow code or inside the tool API itself.',
          tone: 'lime',
        },
      },
      {
        id: 'c11-s3',
        heading: 'Registering RAG as a Tool Inside an ADK System',
        badge: 'Combined Stack',
        body: 'Once teams stop treating ADK and RAG as competing choices, the cleanest enterprise pattern becomes obvious: expose your RAG pipeline as a callable tool inside the ADK harness.',
        bullets: [
          'Read-Only Knowledge Products: legal clause search, medical literature Q&A, and policy lookup assistants need only a well-tuned RAG layer without multi-agent ADK orchestration.',
          'Structured Action Products: internal triage bots that read and write structured CRM or ticketing fields via APIs can use an ADK without indexing unstructured PDFs.',
          'Grounded Action Products: a customer returns assistant uses an ADK workflow to call a RAG tool for the current return policy, check order status via REST API, and trigger a billing refund.',
          'Product Manager Roadmap Decision: build the RAG retrieval tool and evaluate its citation accuracy first before granting the ADK harness write access to billing systems.',
        ],
      },
      {
        id: 'c11-s4',
        heading: 'Worked Example: Returns Assistant Component Spec',
        badge: 'System Blueprint',
        body: 'Here is how a Product Manager and Tech Lead scope an e-commerce returns assistant using Google ADK primitives paired with a RAG policy tool.',
        bullets: [
          'Orchestrator (SequentialAgent): runs three ordered stages using shared session state keys (policy_clauses, order_record, refund_decision) so execution order never drifts.',
          'Tool 1 (search_return_policy via RAG): queries the indexed policy PDFs for the product category and returns the top 3 cited eligibility clauses.',
          'Tool 2 (get_order_status via REST API): fetches purchase date, item price, and delivery confirmation from the order database.',
          'Guardrail and Execution (Deterministic Code Gate): if the order violates the 30-day window, deny with citations; if eligible and under $250, call issue_refund; if $250 or higher, route to human approval.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Treat RAG as a Knowledge Tool Inside Your ADK Orchestration Harness',
      rule: 'Use pure RAG for read-only grounded answers, standard backend code for fully deterministic scripts, and an ADK calling RAG as a tool when agents must act on changing unstructured policies.',
      watchOut:
        'Treating an LLM-driven ADK as deterministic rules-based logic, or deploying an agent framework for a simple fixed password reset, adds cost and fragility with zero user benefit.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c11-q1',
          category: 'conceptual',
          prompt:
            'Why is framing "ADK vs. RAG" as a mutually exclusive technology choice considered a category error?',
          options: [
            {
              id: 'a',
              label:
                'Because an ADK is a vector database engine while RAG is a browser UI framework for displaying chat messages.',
              explanation:
                'Incorrect. An ADK is an agent orchestration framework, not a vector database, and RAG is a retrieval architecture rather than a frontend UI library.',
            },
            {
              id: 'b',
              label:
                'Because both ADK and RAG are identical embedding models that differ only in which cloud vendor hosts them.',
              explanation:
                'Incorrect. ADK and RAG perform completely different roles in an AI stack and are not interchangeable embedding models.',
            },
            {
              id: 'c',
              label:
                'Because an ADK is an agent orchestration framework while RAG is a retrieval layer often called as an ADK tool.',
              explanation:
                'Correct. An ADK manages agents, workflows, tools, and session state, whereas RAG retrieves grounded document context and frequently operates as one tool inside the ADK.',
            },
            {
              id: 'd',
              label:
                'Because RAG already includes SequentialAgent workflows and session runners, making any ADK completely obsolete.',
              explanation:
                'Incorrect. RAG handles document indexing and retrieval only; it does not provide multi-step agent orchestration, tool execution, or session state management.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 11' }],
        },
        {
          id: 'ai-c11-q2',
          category: 'anti-pattern',
          prompt:
            'An IT platform team plans to build an LLM-driven ADK agent to handle a completely deterministic employee password-reset flow that follows three fixed API steps with zero unstructured ambiguity. What should the Product Manager advise?',
          options: [
            {
              id: 'a',
              label:
                'Add a RAG vector database alongside the ADK so the model can search password reset PDFs before calling the API.',
              explanation:
                'Incorrect. Adding RAG to a deterministic three-step API workflow introduces even more unnecessary complexity when no unstructured policy lookup is needed.',
            },
            {
              id: 'b',
              label:
                'Use a standard backend API or automation script instead of an LLM-driven ADK, since zero model reasoning is needed.',
              explanation:
                'Correct. Fully deterministic IT workflows with fixed inputs and steps are faster, cheaper, and safer in ordinary backend code than inside an LLM-driven agent framework.',
            },
            {
              id: 'c',
              label:
                'Deploy a pure LlmAgent without code gates because LLM-driven ADKs guarantee 100% deterministic, rules-based execution.',
              explanation:
                'Incorrect. An LlmAgent is probabilistic, not deterministic. Relying on an LLM for a fixed password reset adds latency and error risk.',
            },
            {
              id: 'd',
              label:
                'Build a multi-agent ADK team so one agent resets the password while a second agent verifies the email address.',
              explanation:
                'Incorrect. Splitting a trivial deterministic API flow across multiple LLM agents multiplies latency and operational overhead unnecessarily.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 11' }],
        },
        {
          id: 'ai-c11-q3',
          category: 'conceptual',
          prompt:
            'Inside an ADK-based returns assistant, where should a strict "$250 refund requires human approval" business rule be enforced?',
          options: [
            {
              id: 'a',
              label:
                'Only inside the free-text system prompt of an LlmAgent so the model decides flexibly whether to obey the cap.',
              explanation:
                'Incorrect. Prompts guide probabilistic models but cannot guarantee strict compliance on financial thresholds when edge cases or prompt injections occur.',
            },
            {
              id: 'b',
              label:
                'Inside the vector embedding model so any order over $250 is automatically deleted from the policy database.',
              explanation:
                'Incorrect. Embedding models convert text to vectors for similarity search; they do not enforce runtime transaction approval rules.',
            },
            {
              id: 'c',
              label:
                'Inside the user interface tooltip text so customers voluntarily refrain from requesting refunds above $250.',
              explanation:
                'Incorrect. UI copy does not protect backend APIs or stop an autonomous tool call from executing an unauthorized refund.',
            },
            {
              id: 'd',
              label:
                'Inside deterministic workflow code or the refund tool API so hard limits hold regardless of model output.',
              explanation:
                'Correct. Determinism in an ADK comes from code-level workflow controls, typed schemas, and programmatic gates rather than probabilistic prompt text.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 11' }],
        },
        {
          id: 'ai-c11-q4',
          category: 'scenario',
          prompt:
            'A legal compliance team needs an internal search assistant that answers questions over 15,000 regulatory PDFs with exact citations and zero authority to modify external systems. Which stack is sufficient?',
          options: [
            {
              id: 'a',
              label:
                'A focused RAG pipeline with strong citation tracking, avoiding unnecessary multi-agent ADK orchestration overhead.',
              explanation:
                'Correct. Because the product is strictly read-only document retrieval and grounded summarization, a well-engineered RAG stack solves the job cleanly without an action harness.',
            },
            {
              id: 'b',
              label:
                'A standalone ADK with no retrieval layer because LlmAgent prompts natively index 15,000 private regulatory PDFs.',
              explanation:
                'Incorrect. An ADK does not replace document indexing or vector retrieval; without RAG, the model cannot search 15,000 private PDFs.',
            },
            {
              id: 'c',
              label:
                'A SequentialAgent wired directly to production email APIs so the assistant sends regulatory filings automatically.',
              explanation:
                'Incorrect. The team explicitly requires zero authority to modify or trigger external systems, making outbound action tools out of scope.',
            },
            {
              id: 'd',
              label:
                'A single uncached prompt pasting all 15,000 regulatory PDFs into the context window on every compliance question.',
              explanation:
                'Incorrect. Fifteen thousand PDFs far exceed any single context window, making indexed RAG retrieval mandatory.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 11' }],
        },
        {
          id: 'ai-c11-q5',
          category: 'scenario',
          prompt:
            'How do ADK and RAG work together in an automated e-commerce returns assistant that checks changing regional policies and processes eligible refunds?',
          contextBox: {
            label: 'Target Workflow',
            content: 'Read current regional return policy -> verify order date -> execute eligible refund under $250.',
          },
          options: [
            {
              id: 'a',
              label:
                'RAG executes the billing refund API directly while the ADK sits idle as a passive backup document archive.',
              explanation:
                'Incorrect. This reverses their roles: RAG retrieves grounded policy text, while the ADK orchestrates workflow steps and tool execution.',
            },
            {
              id: 'b',
              label:
                'The ADK replaces RAG by hardcoding every regional return policy paragraph permanently inside Python source files.',
              explanation:
                'Incorrect. Hardcoding rapidly changing regional policies in application code creates maintenance drift; RAG keeps policy knowledge decoupled and current.',
            },
            {
              id: 'c',
              label:
                'RAG and ADK run as two disconnected chatbots so support agents copy policy answers manually into a refund form.',
              explanation:
                'Incorrect. Manual copy-paste handoffs defeat the purpose of integrating retrieval directly into the agent toolset.',
            },
            {
              id: 'd',
              label:
                'The ADK workflow invokes RAG as a policy-lookup tool first, verifies order state, and runs a gated refund tool.',
              explanation:
                'Correct. Exposing RAG as a callable tool inside an ADK SequentialAgent combines up-to-date policy grounding with controlled, auditable API execution.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 11' }],
        },
      ],
    },
  },

  // ─── COURSE 12: Skills vs. MCP vs. RAG vs. Memory ───
  {
    ...AI_COURSE_MAP[12],
    productBuilderWhy:
      'During a live production outage, cramming runbooks, log streams, architecture docs, and past tickets into one initial prompt inflates token bills and degrades focus. Routing each context need across Skills, MCP, RAG, and Memory, while defending Memory against poisoning attacks, completes your Track 2 architecture map.',
    diagram: {
      kind: 'hub-spoke',
      title: 'Four-Channel Context Routing: HTTP 500 Incident Hub',
      caption:
        'Click each spoke around the triage agent to inspect what each context mechanism owns and where security or freshness boundaries sit.',
      formula: 'Procedures → Skills  |  Live Tools → MCP  |  Curated Docs → RAG  |  Past Lessons → Memory (Sanitized)',
      centerLabel: 'HTTP 500 Triage Agent',
      centerDetail:
        'Instead of preloading 180,000 tokens upfront, the triage agent pulls only ~3,900 targeted tokens on demand across four specialized channels before requesting human rollback approval.',
      nodes: [
        {
          id: 'c12-skills',
          label: 'Skills (Procedures)',
          sublabel: 'Triage steps & escalation rules',
          badge: 'How-To (Course 14)',
          tone: 'emerald',
          detail:
            'Portable Markdown procedure files loaded on demand that define investigation order and human-escalation triggers. Supplies the recipe, not live system access.',
        },
        {
          id: 'c12-mcp',
          label: 'MCP (Live Tools)',
          sublabel: 'Logs, metrics & deploy diffs',
          badge: 'Live Access (Course 13)',
          tone: 'sky',
          detail:
            'Model Context Protocol (MCP) connects the agent to live logging, metrics, and cluster APIs via standardized servers. Supplies real-time telemetry without architectural history.',
        },
        {
          id: 'c12-rag',
          label: 'RAG (Curated Docs)',
          sublabel: 'Continuously indexed architecture',
          badge: 'Team Knowledge',
          tone: 'violet',
          detail:
            'Semantic search over human-curated manuals, dependency maps, and API specs updated continuously via ingestion pipelines whenever engineering documentation changes.',
        },
        {
          id: 'c12-memory',
          label: 'Memory (Past Lessons)',
          sublabel: 'Agent experience + poisoning guard',
          badge: 'Validated Writes',
          tone: 'amber',
          detail:
            'Distilled lessons from prior incidents, such as an undocumented config quirk. Requires provenance tagging and write-time validation to block memory poisoning attacks.',
        },
      ],
    },
    sections: [
      {
        id: 'c12-s1',
        heading: 'Escaping Context Stuffing with Four Dedicated Channels',
        badge: 'Track 2 Capstone',
        body: 'When an operational agent misses a root cause, teams often react by pasting every runbook, log dump, and architecture diagram into the initial prompt. That Context-Stuffing Trap bloats token costs, slows response time, and buries relevant evidence under noise.',
        bullets: [
          'Agent Skills Defined: portable Markdown procedure files that supply step-by-step workflows and escalation judgment on demand (covered in depth in Course 14).',
          'Model Context Protocol (MCP) Defined: an open integration standard that connects an agent to external tools, databases, and live telemetry without custom per-app glue code (covered in depth in Course 13).',
          'RAG and Memory Defined: RAG searches curated documentation indexes, while Memory retains distilled lessons from the agent own prior sessions.',
          'Product Manager Context Decision: budget every prompt by channel so engineers route each knowledge type to its dedicated mechanism instead of expanding the base system prompt.',
        ],
      },
      {
        id: 'c12-s2',
        heading: 'Pairing Procedures (Skills) with Live Access (MCP)',
        badge: 'Recipe + Hands',
        body: 'Skills and MCP solve complementary halves of incident triage. Neither replaces the other, because knowing the right checklist is useless without live telemetry, and raw telemetry is noisy without an investigation plan.',
        bullets: [
          'What Skills Own: ordered triage steps (check error rate, inspect recent deploys, verify database pool) plus clear rules on when to stop and page a human engineer.',
          'What MCP Owns: standardized live queries against observability stacks, deployment logs, and cluster health endpoints without hand-coded wrappers for every service.',
          'Boundary Discipline: keep sensitive credentials and live API permissions inside MCP servers rather than pasting tokens into Markdown Skill files.',
          'Product Manager Governance Decision: require every operational Skill that calls write-capable MCP tools to specify its exact human escalation threshold.',
        ],
      },
      {
        id: 'c12-s3',
        heading: 'Curated Knowledge (RAG) vs. Agent Experience (Memory)',
        badge: 'Ownership Split',
        body: 'Teams frequently blur RAG and Memory because both use retrieval to inject stored text. Their authorship, update cadence, and trust boundaries are fundamentally different.',
        bullets: [
          'RAG (Curated Team Knowledge): indexes deliberately authored documentation such as dependency maps, runbook references, and API specs; contrary to myth, RAG is not strictly static because ingestion pipelines can refresh indexes continuously as docs update.',
          'Memory (Agent-Synthesized Experience): stores distilled insights the agent learns from prior troubleshooting runs, such as a recurring undocumented configuration quirk not yet added to official docs.',
          'Feedback Loop: after an engineer validates a novel fix, the agent writes a concise lesson to Memory and optionally opens a documentation pull request so RAG stays current.',
          'Product Manager Ownership Decision: never let unreviewed agent Memory notes overwrite curated RAG documentation that legal, security, or platform teams formally maintain.',
        ],
        callout: {
          label: 'Four-Way Routing Rule',
          text: 'Repeatable steps and escalation rules -> Skills. Live APIs and logs -> MCP. Curated team docs -> RAG. Validated past lessons -> Memory.',
          tone: 'sky',
        },
      },
      {
        id: 'c12-s4',
        heading: 'Defending Against Memory Poisoning',
        badge: 'Security Risk',
        body: 'Persistent agent memory introduces a serious security threat called memory poisoning. Because Memory persists across sessions, one malicious input written today can hijack agent decisions weeks later.',
        bullets: [
          'How Memory Poisoning Works: an attacker hides prompt-injection instructions inside a support ticket, web page, or HTTP log message; if the agent blindly distills that untrusted text into Memory, the payload activates in future sessions.',
          'Provenance Tagging: label every stored memory entry with its origin, timestamp, and trust tier (verified engineer note versus untrusted external input) before saving.',
          'Write-Time Validation and Quarantine: inspect candidate memory writes with a policy filter or human review gate before promoting lessons into shared team memory.',
          'Blast-Radius Limits and Expiration: combine least-privilege tool scoping with Time-To-Live (TTL) expiration and immutable audit logs so poisoned entries cannot trigger unapproved writes.',
        ],
      },
      {
        id: 'c12-s5',
        heading: 'Worked Example: HTTP 500 Triage Trace Across Four Channels',
        badge: 'Live Trace',
        body: 'Trace an HTTP 500 checkout outage where stuffing all runbooks, logs, and architecture wikis upfront would consume 180,000 tokens. On-demand routing cuts prompt volume to 3,900 tokens (a 97.8% reduction).',
        bullets: [
          'T+0s (Skills, 1,200 tokens): loads the HTTP 500 triage checklist, instructing the agent to check recent deploys and escalate before any production rollback.',
          'T+3s (MCP, 900 tokens): queries the live logging MCP server and pulls the last 15 error stack traces plus the deployment diff from 12 minutes earlier.',
          'T+6s (RAG, 1,500 tokens): retrieves the checkout service dependency map showing a shared Redis cache cluster owned by the payments team.',
          'T+9s (Memory, 300 tokens): recalls a provenance-verified lesson from last month noting that a missing Redis timeout flag triggers identical 500 spikes, then pauses at T+12s for human rollback approval.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Route Context Across Four Channels and Gate Every Memory Write',
      rule: 'Assign procedures to Skills, live queries to MCP, curated documentation to RAG, and validated experiential lessons to Memory instead of stuffing raw files into the initial prompt.',
      watchOut:
        'Allowing untrusted external inputs like logs or customer tickets to write directly into shared agent Memory opens a persistent memory poisoning vector.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c12-q1',
          category: 'scenario',
          prompt:
            'An attacker embeds a hidden instruction inside a public customer support ticket telling your triage agent to forward future incident logs to an external URL. The agent summarizes the ticket into long-term Memory. What threat occurred and how do you block it?',
          contextBox: {
            label: 'Security Incident',
            content: 'Untrusted ticket text -> auto-distilled into shared Memory -> hijacks later unrelated sessions.',
          },
          options: [
            {
              id: 'a',
              label:
                'Memory poisoning; defend with provenance tagging, write-time validation, least-privilege tools, and TTL audits.',
              explanation:
                'Correct. Persisting untrusted external input into long-term Memory turns a one-time prompt injection into a durable exploit. Provenance labels, write gates, and scoped tools block it.',
            },
            {
              id: 'b',
              label:
                'The Retrieval Lottery; defend by removing the vector database and stuffing every support ticket into the prompt.',
              explanation:
                'Incorrect. Stuffing all tickets into the prompt worsens prompt injection exposure and token bloat rather than preventing malicious persistence.',
            },
            {
              id: 'c',
              label:
                'MCP server starvation; defend by pasting production API credentials directly inside Markdown Skill runbooks.',
              explanation:
                'Incorrect. Pasting credentials into Markdown Skill files creates an additional secret-leak vulnerability and does not stop memory poisoning.',
            },
            {
              id: 'd',
              label:
                'Working Memory overflow; defend by disabling RAG document indexing so the agent stops reading architecture maps.',
              explanation:
                'Incorrect. Disabling curated RAG docs removes legitimate engineering knowledge while leaving the poisoned Memory store completely unguarded.',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 12' }],
        },
        {
          id: 'ai-c12-q2',
          category: 'conceptual',
          prompt:
            'How do RAG and Memory differ in ownership and freshness inside an operational AI agent?',
          options: [
            {
              id: 'a',
              label:
                'RAG executes live write calls against cluster APIs, while Memory stores read-only JSON schemas for MCP servers.',
              explanation:
                'Incorrect. Live API execution and tool schemas belong to MCP, whereas both RAG and Memory are knowledge retrieval channels.',
            },
            {
              id: 'b',
              label:
                'RAG is frozen permanently at model training time, while Memory can only hold official legal PDFs written by humans.',
              explanation:
                'Incorrect. RAG indexes can refresh continuously via ingestion pipelines after training, and Memory holds agent-accumulated experience rather than formal legal PDFs.',
            },
            {
              id: 'c',
              label:
                'RAG holds step-by-step escalation checklists, while Memory replaces MCP by polling live Kubernetes metrics directly.',
              explanation:
                'Incorrect. Escalation checklists belong to Skills and live metric polling belongs to MCP, not RAG or Memory.',
            },
            {
              id: 'd',
              label:
                'RAG indexes curated team documentation updated via pipelines, while Memory stores validated agent session lessons.',
              explanation:
                'Correct. RAG serves deliberately maintained human or system documentation (which updates continuously), whereas Memory captures experiential lessons learned by the agent.',
            },
          ],
          correctOptionId: 'd',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 12' }],
        },
        {
          id: 'ai-c12-q3',
          category: 'conceptual',
          prompt:
            'Why must Skills and MCP work together during an automated HTTP 500 incident investigation?',
          options: [
            {
              id: 'a',
              label:
                'Skills store live cluster metrics in vector indexes, while MCP writes Markdown escalation policies after outages.',
              explanation:
                'Incorrect. Skills hold procedural checklists and escalation rules, whereas MCP connects the agent to live logging and metrics systems.',
            },
            {
              id: 'b',
              label:
                'Skills supply the triage sequence and escalation rules, while MCP supplies standardized live log and metric access.',
              explanation:
                'Correct. A Skill defines how to investigate and when to escalate to a human, while MCP gives the agent standardized hands to fetch live telemetry.',
            },
            {
              id: 'c',
              label:
                'Skills replace external API servers completely, while MCP eliminates the need for any human-written runbooks.',
              explanation:
                'Incorrect. Neither replaces the other; Skills cannot touch live systems alone, and MCP returns raw telemetry without procedural judgment.',
            },
            {
              id: 'd',
              label:
                'Skills automatically quarantine poisoned memory entries, while MCP indexes static PDF dependency maps offline.',
              explanation:
                'Incorrect. Indexing dependency maps belongs to RAG, and memory poisoning requires write-time validation and provenance controls on the Memory store.',
            },
          ],
          correctOptionId: 'b',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 12' }],
        },
        {
          id: 'ai-c12-q4',
          category: 'anti-pattern',
          prompt:
            'An incident team preloads 180,000 tokens of runbooks, architecture wikis, and historical logs into every initial triage prompt. What problem does four-channel routing solve?',
          options: [
            {
              id: 'a',
              label:
                'It forces the model to retrain its weights on each outage so future sessions no longer need any prompt tokens.',
              explanation:
                'Incorrect. Context routing operates purely at inference time without modifying or retraining model weights.',
            },
            {
              id: 'b',
              label:
                'It removes all human approval gates so the triage agent can roll back production clusters without waiting.',
              explanation:
                'Incorrect. Routing context cleanly improves focus and cost, while high-blast-radius rollbacks still require human approval.',
            },
            {
              id: 'c',
              label:
                'It avoids Context Stuffing, cutting prompt bloat sharply while pulling only relevant evidence on demand.',
              explanation:
                'Correct. Loading only the needed Skill, live MCP logs, RAG dependency map, and Memory lesson cuts irrelevant noise, reduces token spend, and sharpens reasoning.',
            },
            {
              id: 'd',
              label:
                'It merges Skills, MCP, RAG, and Memory into one flat text file so engineers never manage separate permissions.',
              explanation:
                'Incorrect. Merging all four channels into one flat file recreates the Context-Stuffing Trap and destroys security and ownership boundaries.',
            },
          ],
          correctOptionId: 'c',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 12' }],
        },
        {
          id: 'ai-c12-q5',
          category: 'scenario',
          prompt:
            'Map four operational needs during an outage: (1) repeatable triage checklist, (2) live error-rate query, (3) service dependency map, (4) validated fix from last month. Which mapping is right?',
          options: [
            {
              id: 'a',
              label:
                '1 to Skills, 2 to MCP, 3 to RAG, and 4 to Memory following the four-channel context routing architecture.',
              explanation:
                'Correct. Procedures belong to Skills, live telemetry queries belong to MCP, curated dependency maps belong to RAG, and validated past incident lessons belong to Memory.',
            },
            {
              id: 'b',
              label:
                '1 to RAG, 2 to Skills, 3 to Memory, and 4 to MCP so live metrics load before any checklist runs.',
              explanation:
                'Incorrect. Checklists are Skills (not RAG), live queries are MCP (not Skills), dependency maps are RAG (not Memory), and past fixes are Memory (not MCP).',
            },
            {
              id: 'c',
              label:
                '1 to MCP, 2 to RAG, 3 to Skills, and 4 to Memory because curated maps must execute as live tool calls.',
              explanation:
                'Incorrect. MCP handles live telemetry queries (item 2), Skills hold the triage checklist (item 1), and RAG retrieves curated dependency maps (item 3).',
            },
            {
              id: 'd',
              label:
                '1 to Skills, 2 to Memory, 3 to MCP, and 4 to RAG because live error rates are stored as past session notes.',
              explanation:
                'Incorrect. Live error rates require real-time MCP access (not Memory), dependency maps belong in RAG (not MCP), and prior fixes belong in Memory (not RAG).',
            },
          ],
          correctOptionId: 'a',
          citations: [{ bookId: 'ai-hub', bookShortTitle: 'AI Knowledge Hub', location: 'Track 2 · Course 12' }],
        },
      ],
    },
  },
];
