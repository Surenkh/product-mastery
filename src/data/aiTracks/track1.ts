import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_1_COURSES: AiCourseContent[] = [
  // ─── COURSE 01: Machine Learning: A Guide to ML, AI, & Deep Learning (Panel 18) ───
  {
    ...AI_COURSE_MAP[1],
    productBuilderWhy:
      'Product Managers and Product Builders lose credibility—and budget—when they treat "AI" as a single monolith. Knowing where classic Machine Learning ends, where Deep Learning begins, and how Transformers plus RLHF sit on top lets you scope the simplest model that actually solves the user problem instead of defaulting to an expensive LLM for every feature.',
    diagram: {
      kind: 'nested-hierarchy',
      title: 'The AI ⊃ ML ⊃ DL Hierarchy & Modern GenAI Extension',
      caption:
        'Click each concentric layer to see how broad AI encompasses data-learned ML, multi-layered Deep Learning, and modern Transformer LLMs aligned with RLHF.',
      formula: 'AI ⊃ Machine Learning ⊃ Deep Learning → Transformers + RLHF',
      nodes: [
        {
          id: 'c01-ai',
          label: 'Artificial Intelligence (AI)',
          sublabel: 'Broadest Umbrella',
          badge: 'Layer 1',
          tone: 'violet',
          detail:
            'The broadest category, encompassing any system capable of mimicking human intelligence—from explicit rule-based logic and search algorithms to modern neural networks.',
        },
        {
          id: 'c01-ml',
          label: 'Machine Learning (ML)',
          sublabel: 'Patterns From Data',
          badge: 'Layer 2',
          tone: 'sky',
          detail:
            'A subset of AI where algorithms learn patterns from training data instead of relying on explicit, hard-coded rules, then run AI Inference to make predictions on unseen production data.',
        },
        {
          id: 'c01-dl',
          label: 'Deep Learning (DL)',
          sublabel: 'Multi-Layered Neural Nets',
          badge: 'Layer 3',
          tone: 'emerald',
          detail:
            'A specialized subset of Machine Learning that stacks multi-layered neural networks to learn highly complex, hierarchical representations of raw text, audio, and visual data.',
        },
        {
          id: 'c01-transformers',
          label: 'Transformers → LLMs',
          sublabel: 'Modern GenAI Architecture',
          badge: 'GenAI Core',
          tone: 'amber',
          detail:
            'Modern Large Language Models are not separate from classic ML—they are built directly on advanced Deep Learning Transformer neural networks trained over massive datasets.',
        },
        {
          id: 'c01-rlhf',
          label: 'RLHF Alignment',
          sublabel: 'Reinforcement Learning + Human Ranks',
          badge: 'Safety & Tone',
          tone: 'rose',
          detail:
            'Reinforcement Learning from Human Feedback ranks candidate model outputs to train a separate Reward Model, automatically aligning the LLM with human helpfulness and safety preferences.',
        },
      ],
    },
    sections: [
      {
        id: 'c01-s1',
        heading: 'AI ⊃ ML ⊃ DL and the Two-Step ML Lifecycle',
        badge: 'Foundations',
        body: 'Machine Learning is not synonymous with Artificial Intelligence—it is a nested subset inside it. While AI covers any system mimicking human intelligence, ML replaces hand-coded rules with statistical patterns learned from examples, and Deep Learning specializes further with multi-layered neural networks.',
        bullets: [
          'Model Training: The computational phase where an algorithm processes a training dataset to discover underlying patterns, effectively writing its own internal rules.',
          'AI Inference: The execution phase where the trained model is deployed into production to make predictions or decisions on new, unseen data.',
          'Product scoping impact: Training costs scale with data size and experimentation cycles, whereas Inference costs and latency hit every single live user request.',
        ],
        callout: {
          label: 'Core Distinction',
          text: 'Never conflate training a model with serving it—most user-facing reliability, latency, and margin issues live in AI Inference, while accuracy gaps trace back to Model Training.',
          tone: 'violet',
        },
      },
      {
        id: 'c01-s2',
        heading: 'Supervised & Semi-Supervised Learning',
        badge: 'Labeled Ground Truth',
        body: 'Supervised learning relies on human intervention to supply "ground truth"—explicitly labeled examples such as emails tagged "spam" or "not spam." It solves two dominant product problem shapes: continuous numerical forecasting and discrete categorization.',
        bullets: [
          'Regression (continuous values): Predicts numeric quantities like housing prices or temperature forecasts using Linear (best-fit straight line) or Polynomial (curved non-linear) methods.',
          'Classification (discrete classes): Solves Binary (fraud vs. legitimate), Multi-class (routing an IT ticket to one of many themes), and Multi-label (applying multiple tags to one item) problems.',
          'Semi-Supervised Learning: Bridges cost and scale by pairing a small pool of expensive human-labeled examples with a massive pool of cheap unlabeled data.',
        ],
      },
      {
        id: 'c01-s3',
        heading: 'Unsupervised & Reinforcement Learning',
        badge: 'Discovery & Control',
        body: 'When labeled ground truth does not exist—or when the problem is sequential decision-making rather than static tagging—teams reach for Unsupervised Learning or Reinforcement Learning (RL).',
        bullets: [
          'Clustering (Unsupervised): Autonomously groups similar unlabeled records by shared behavior, such as K-Means for customer segmentation or Hierarchical trees of related items.',
          'Dimensionality Reduction (Unsupervised): Compresses high-variable datasets while preserving core meaning using Principal Component Analysis (PCA) or Autoencoders for compression and visualization.',
          'Reinforcement Learning (State → Action → Reward/Penalty): Trains an autonomous agent through trial and error inside a constrained environment—such as a self-driving car rewarded for lane-keeping and penalized for collisions.',
          'Policy Balance (Exploration vs. Exploitation): The RL agent continuously updates its policy to maximize long-term rewards by balancing exploration (trying new actions) against exploitation (relying on known successful actions).',
        ],
      },
      {
        id: 'c01-s4',
        heading: 'How Classic ML Powers Modern Generative AI',
        badge: 'GenAI Bridge',
        body: 'Industry hype often paints Generative AI as a clean break from traditional Machine Learning, yet every frontier Large Language Model rests directly on classic ML building blocks.',
        bullets: [
          'Transformers are Deep Learning: The Transformer backbone powering modern LLMs is an advanced multi-layered neural network trained to capture deep hierarchical structure in language.',
          'RLHF is Reinforcement Learning: Raw pre-trained models predict plausible text rather than helpful answers; humans rank model responses to train a Reward Model that guides the LLM toward safe, aligned outputs.',
        ],
        callout: {
          label: 'Product Builder Takeaway',
          text: 'Before pitching an LLM, ask whether your problem is actually Regression, Classification, Clustering, or RL—classic ML often wins on cost, speed, and determinism.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Match the Learning Paradigm to the Data & Output Shape',
      rule: 'Use Supervised ML when you have labeled outcomes (Regression for numbers, Classification for categories), Semi-Supervised when labels are scarce, Unsupervised to discover structure or compress features, RL for sequential reward loops, and Deep Learning / Transformer LLMs only when complex unstructured representation is required.',
      watchOut:
        'Treating "AI" as synonymous with LLMs leads teams to use expensive generative models for basic spam filtering, customer clustering, or ticket classification that classic ML solves faster and cheaper.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c01-q1',
          category: 'conceptual',
          prompt:
            'How do Artificial Intelligence, Machine Learning, and Deep Learning relate to one another in modern system design?',
          options: [
            {
              id: 'a',
              label:
                'AI is the broadest category, ML learns patterns from data inside AI, and Deep Learning uses layered neural nets inside ML.',
              explanation:
                'Correct. The hierarchy is strictly nested (AI ⊃ ML ⊃ DL): AI covers any system mimicking intelligence, ML learns from data instead of hard-coded rules, and DL uses multi-layered neural networks.',
            },
            {
              id: 'b',
              label:
                'ML is the broadest category, AI handles only generative chat models, and Deep Learning replaces both in modern production.',
              explanation:
                'Incorrect. This inverts the taxonomy—AI is the widest umbrella, not a narrow generative subset inside Machine Learning.',
            },
            {
              id: 'c',
              label:
                'AI and ML are identical terms for rule engines, while Deep Learning refers exclusively to databases storing labeled tables.',
              explanation:
                'Incorrect. ML explicitly moves away from hard-coded rules to learn patterns from data, and Deep Learning refers to neural architectures rather than databases.',
            },
            {
              id: 'd',
              label:
                'Deep Learning is the parent umbrella over all algorithms, while ML and AI only describe post-deployment monitoring tools.',
              explanation:
                'Incorrect. Deep Learning is the innermost specialized subset inside ML and AI, not the parent category.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 18 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q2',
          category: 'scenario',
          prompt:
            'Your SaaS platform has 2 million unlabeled support chats and budget to manually label only 5,000 examples. Which learning approach fits best?',
          contextBox: {
            label: 'Product Constraint',
            content:
              'Full manual labeling of 2M rows is cost-prohibitive, yet the product needs accurate issue categories rather than raw clusters.',
          },
          options: [
            {
              id: 'a',
              label:
                'Pure Reinforcement Learning that penalizes support agents whenever a customer closes the chat window early.',
              explanation:
                'Incorrect. RL optimizes sequential actions via trial-and-error rewards in an environment, not static text categorization with partial labels.',
            },
            {
              id: 'b',
              label:
                'Semi-Supervised Learning that combines the 5,000 labeled examples with the massive pool of unlabeled support chats.',
              explanation:
                'Correct. Semi-Supervised Learning specifically bridges expensive labeled ground truth and abundant unlabeled data to train efficiently.',
            },
            {
              id: 'c',
              label:
                'Linear Regression that fits a single straight trendline across customer ticket timestamps to predict category names.',
              explanation:
                'Incorrect. Linear Regression predicts continuous numerical values, not discrete support categories.',
            },
            {
              id: 'd',
              label:
                'Dimensionality Reduction with PCA alone so every support ticket automatically receives an exact human-defined label.',
              explanation:
                'Incorrect. PCA compresses features and aids visualization, but as an unsupervised method it does not assign ground-truth class labels.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 18 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q3',
          category: 'conceptual',
          prompt:
            'Which pairing accurately matches a Machine Learning task family to its real-world product use case?',
          options: [
            {
              id: 'a',
              label:
                'Multi-label classification predicts continuous home prices, while K-Means clustering forecasts exact daily temperatures.',
              explanation:
                'Incorrect. Continuous values like home prices and temperatures are Regression tasks, whereas K-Means is unsupervised clustering.',
            },
            {
              id: 'b',
              label:
                'Polynomial regression assigns binary fraud flags, while Autoencoders enforce strict trial-and-error driving penalties.',
              explanation:
                'Incorrect. Binary fraud detection is Classification, and trial-and-error penalties belong to Reinforcement Learning, not Autoencoders.',
            },
            {
              id: 'c',
              label:
                'Supervised classification routes IT tickets into discrete themes, while K-Means clustering segments unlabeled customers.',
              explanation:
                'Correct. Multi-class classification predicts discrete themes from labeled data, while K-Means is an unsupervised clustering algorithm for grouping unlabeled customers.',
            },
            {
              id: 'd',
              label:
                'AI Inference discovers internal model rules from scratch, while Model Training runs live single-user production lookups.',
              explanation:
                'Incorrect. This reverses the two-step ML lifecycle: Model Training discovers patterns, and AI Inference executes predictions on unseen production data.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 18 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q4',
          category: 'scenario',
          prompt:
            'A robotics team trains an autonomous delivery bot that only repeats its very first successful route and never discovers faster paths. Which RL balance is broken?',
          options: [
            {
              id: 'a',
              label:
                'It over-weights Polynomial Regression instead of applying Linear Regression to its sensor coordinates.',
              explanation:
                'Incorrect. Route discovery in a reward-driven environment is governed by RL policy design, not linear vs. polynomial regression.',
            },
            {
              id: 'b',
              label:
                'It skipped Dimensionality Reduction, preventing the bot from storing its initial route in a vector database.',
              explanation:
                'Incorrect. Feature compression is unrelated to whether an RL agent tries new actions versus repeating known ones.',
            },
            {
              id: 'c',
              label:
                'It failed to separate Model Training from AI Inference, causing the bot to erase its reward table every turn.',
              explanation:
                'Incorrect. Repeating a known successful route shows the bot retained a working policy—it just stopped testing alternatives.',
            },
            {
              id: 'd',
              label:
                'It leans entirely into exploitation of known rewards and lacks exploration to test potentially better actions.',
              explanation:
                'Correct. An RL policy must balance exploitation (relying on known successful actions) with exploration (trying new actions to maximize long-term reward).',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 18 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q5',
          category: 'anti-pattern',
          prompt:
            'A stakeholder claims RLHF means LLMs no longer depend on classic Machine Learning paradigms. What is the key flaw in that claim?',
          options: [
            {
              id: 'a',
              label:
                'LLMs are built on Deep Learning Transformers and use Reinforcement Learning with a human-trained Reward Model for alignment.',
              explanation:
                'Correct. Modern Generative AI rests directly on classic ML foundations: Transformers are Deep Learning networks, and RLHF applies Reinforcement Learning via a Reward Model trained on human rankings.',
            },
            {
              id: 'b',
              label:
                'LLMs actually abandon neural networks altogether and rely strictly on K-Means clustering to write safe human replies.',
              explanation:
                'Incorrect. LLMs are deep Transformer neural networks, not K-Means clustering systems.',
            },
            {
              id: 'c',
              label:
                'RLHF eliminates the need for any human ranking by replacing feedback loops with static hard-coded if-else rule trees.',
              explanation:
                'Incorrect. RLHF explicitly begins with humans ranking candidate AI responses to build a Reward Model.',
            },
            {
              id: 'd',
              label:
                'Modern LLMs skip Model Training completely and generate accurate answers purely through unsupervised PCA compression.',
              explanation:
                'Incorrect. LLMs require massive Deep Learning training runs followed by alignment—not unsupervised PCA compression.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 18 · Course 01',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 02: Predictive vs. Generative AI (Panel 29) ───
  {
    ...AI_COURSE_MAP[2],
    productBuilderWhy:
      'One of the costliest mistakes in AI product strategy is asking a probabilistic text generator to do deterministic forecasting—or ignoring how the two multiply each other. Distinguishing Predictive AI from Generative AI lets Product Builders architect hybrid flows where forecasts trigger tailored creation.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Predictive AI vs. Generative AI Operating Matrix',
      caption:
        'Compare how Predictive AI forecasts structured outcomes deterministically against how Generative AI creates novel content probabilistically—and click any node to inspect details.',
      leftColumnTitle: 'Predictive AI ("What will happen?")',
      rightColumnTitle: 'Generative AI ("What could this look like?")',
      rows: [
        {
          dimension: 'Core Question',
          left: '"What will happen?" — Analyzes historical data to forecast future outcomes.',
          right: '"What could this look like?" — Creates entirely new content resembling training data.',
          tone: 'sky',
        },
        {
          dimension: 'Primary Data Format',
          left: 'Structured data: rows, columns, relational databases, and clean labels.',
          right: 'Messy unstructured data: raw web text, image pixels, and source code.',
          tone: 'violet',
        },
        {
          dimension: 'Output Determinism',
          left: 'Generally deterministic — the same input reliably yields the same output.',
          right: 'Probabilistic — randomness is baked in, so the same prompt can yield varied outputs.',
          tone: 'amber',
        },
        {
          dimension: 'Core Models & Tasks',
          left: 'Regression, Classification, Time Series via Decision Trees, Random Forests, Gradient Boosting, ARIMA, LSTMs.',
          right: 'Transformers (attention over text/code) and Diffusion Models (adding & removing visual noise for images).',
          tone: 'emerald',
        },
        {
          dimension: 'Signature Use Cases',
          left: 'Fraud Detection, Demand Forecasting, Predictive Maintenance, Credit Scoring.',
          right: 'Content Creation, Code Assistance, Conversational AI, Document Summarization.',
          tone: 'rose',
        },
      ],
      nodes: [
        {
          id: 'c02-pred-core',
          label: 'Predictive Forecasting',
          sublabel: 'Structured & Deterministic',
          badge: 'Predictive',
          tone: 'amber',
          detail:
            'Answers "What will happen?" using clean rows, columns, and historical labels. Same input produces the same forecast—ideal for auditable risk, demand, and anomaly decisions.',
        },
        {
          id: 'c02-pred-algos',
          label: 'Trees, Boosting & Time Series',
          sublabel: 'Numbers · Categories · Over Time',
          badge: 'Algorithms',
          tone: 'sky',
          detail:
            'Maps Numbers → Regression, Categories → Classification, and Over Time → Time Series using Decision Trees, Random Forests, Gradient Boosting, ARIMA, and LSTMs.',
        },
        {
          id: 'c02-gen-core',
          label: 'Generative Creation',
          sublabel: 'Unstructured & Probabilistic',
          badge: 'Generative',
          tone: 'emerald',
          detail:
            'Answers "What could this look like?" from raw text, pixels, and code. Although LLMs technically perform next-token prediction, their product role is probabilistic content generation.',
        },
        {
          id: 'c02-gen-arch',
          label: 'Transformers & Diffusion',
          sublabel: 'Attention & Denoising',
          badge: 'Architectures',
          tone: 'violet',
          detail:
            'Transformers power text and code via an attention mechanism that weighs input importance; Diffusion Models generate images by learning to add and then reverse visual noise.',
        },
        {
          id: 'c02-paired',
          label: 'Complementary Paired Stack',
          sublabel: 'Forecast → Create & Synthetic Fuel',
          badge: 'Best Practice',
          tone: 'lime',
          detail:
            'Pair them hand-in-hand: a Predictive model flags high-churn customers and a Generative model writes personalized retention emails—or Generative AI synthesizes training data when real records are scarce.',
        },
      ],
    },
    sections: [
      {
        id: 'c02-s1',
        heading: 'Two Fundamentally Different Questions',
        badge: 'Core Divide',
        body: 'Although business decks often lump them together, Predictive AI and Generative AI answer opposite product questions on opposite kinds of data.',
        bullets: [
          'Predictive AI asks "What will happen?" It ingests structured data (rows, columns, databases, clean labels) and behaves deterministically—the same input yields the same output.',
          'Generative AI asks "What could this look like?" It thrives on messy, unstructured data (web text, image pixels, raw code) and behaves probabilistically—baked-in randomness means identical prompts can yield varied outputs.',
          'Why LLMs sit in Generative AI: Even though an LLM is technically a "next-token prediction" engine under the hood, its primary product output is creating new text, code, or summaries.',
        ],
      },
      {
        id: 'c02-s2',
        heading: 'Predictive AI in Operation',
        badge: 'Deterministic Engine',
        body: 'Predictive models excel whenever your team must estimate a number, assign a label, or forecast a timeline with repeatable accuracy across tabular records.',
        bullets: [
          'Three core mappings: Numbers → Regression, Categories → Classification, Over Time → Time Series.',
          'Workhorse model families: Decision Trees, Random Forests, Gradient Boosting, and Time Series models (ARIMA, LSTMs).',
          'High-ROI use cases: Fraud Detection (normal vs. suspicious transactions), Demand Forecasting (future inventory needs), Predictive Maintenance (flagging machine parts before failure), and Credit Scoring (loan default probability).',
        ],
      },
      {
        id: 'c02-s3',
        heading: 'Generative AI in Operation',
        badge: 'Probabilistic Engine',
        body: 'Generative models shine when the deliverable is rich, novel human-facing media—text, code, dialogue, or imagery—rather than a fixed tabular score.',
        bullets: [
          'Transformers (Text & Code): Rely on an "attention" mechanism to weigh which parts of the input matter most when generating the next sequence.',
          'Diffusion Models (Images): Learn visual structure by iteratively adding visual noise during training and then learning to remove that noise to synthesize new images.',
          'High-ROI use cases: Content Creation (marketing copy, emails, synthetic imagery), Code Assistance (writing, explaining, debugging), Conversational AI (support chatbots), and Summarization (condensing long documents into key bullets).',
        ],
      },
      {
        id: 'c02-s4',
        heading: 'Pairing Predictive and Generative AI Together',
        badge: 'Force Multiplier',
        body: 'The highest-leverage AI products do not pick a side—they chain Predictive precision with Generative expression in closed loops.',
        bullets: [
          'Churn-to-Retention Loop: A Predictive model analyzes structured usage tables to identify which customers are most likely to churn; a Generative model then crafts highly personalized retention emails tailored to each flagged user.',
          'Synthetic Data Fuel: When real-world labeled records are scarce, Generative AI can produce realistic synthetic training examples to sharpen a Predictive model.',
        ],
        callout: {
          label: 'Architecture Rule',
          text: 'Use Predictive AI to decide WHO, WHEN, or HOW MUCH; hand that signal to Generative AI to decide WHAT TO SAY or SHOW.',
          tone: 'sky',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Forecast Deterministically, Create Probabilistically, Chain Both',
      rule: 'Reach for Predictive AI (Gradient Boosting, Random Forests, ARIMA/LSTMs) when forecasting structured outcomes that require deterministic repeatability; reach for Generative AI (Transformers, Diffusion) when creating unstructured text, code, or imagery; combine both to turn forecasts into personalized actions.',
      watchOut:
        'Prompting a probabilistic LLM to compute credit default scores or warehouse demand forecasts directly from raw tables introduces non-deterministic drift and higher latency than a dedicated Predictive model.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c02-q1',
          category: 'conceptual',
          prompt:
            'Why are Large Language Models categorized under Generative AI even though they perform next-token prediction internally?',
          options: [
            {
              id: 'a',
              label:
                'Because LLMs only accept clean relational SQL tables and guarantee identical outputs on every single invocation.',
              explanation:
                'Incorrect. Clean relational tables and deterministic outputs characterize Predictive AI, not probabilistic LLMs.',
            },
            {
              id: 'b',
              label:
                'Because their primary purpose is creating new unstructured content probabilistically rather than forecasting tabular outcomes.',
              explanation:
                'Correct. While technically next-token predictors, LLMs operate probabilistically on unstructured data to generate new text, code, or summaries.',
            },
            {
              id: 'c',
              label:
                'Because LLMs rely on Diffusion noise-removal loops rather than Transformer attention mechanisms to assemble sentences.',
              explanation:
                'Incorrect. Diffusion Models generate images by adding and removing visual noise, whereas LLMs use Transformer attention mechanisms.',
            },
            {
              id: 'd',
              label:
                'Because LLMs are built exclusively from Decision Trees and ARIMA forecasting blocks stacked inside a chat interface.',
              explanation:
                'Incorrect. Decision Trees and ARIMA are classic Predictive AI models, not the architecture behind LLMs.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 29 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q2',
          category: 'scenario',
          prompt:
            'A bank needs an auditable loan default probability from structured applicant rows where identical inputs must always yield the same score. Which stack fits?',
          options: [
            {
              id: 'a',
              label:
                'A Diffusion Model trained on scanned application forms to visually render a high-contrast risk gauge image.',
              explanation:
                'Incorrect. Diffusion Models generate unstructured images probabilistically and cannot provide deterministic tabular credit scoring.',
            },
            {
              id: 'b',
              label:
                'A conversational Transformer chatbot prompted to guess default likelihood from raw JSON dumps at runtime.',
              explanation:
                'Incorrect. Probabilistic text generation introduces randomness and lacks the repeatability required for auditable credit scoring.',
            },
            {
              id: 'c',
              label:
                'A Predictive AI model such as Gradient Boosting or Random Forests trained on structured historical credit features.',
              explanation:
                'Correct. Credit Scoring is a canonical Predictive AI task over structured tabular data that requires deterministic, repeatable scoring.',
            },
            {
              id: 'd',
              label:
                'A summarization LLM that condenses macroeconomic news articles into five bullet points for each loan officer.',
              explanation:
                'Incorrect. Summarizing news is a Generative AI task and does not compute deterministic applicant-level default probabilities.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 29 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q3',
          category: 'conceptual',
          prompt:
            'Which option accurately contrasts the core mechanism of Transformers versus Diffusion Models inside Generative AI?',
          options: [
            {
              id: 'a',
              label:
                'Transformers use ARIMA lags to predict sales, while Diffusion Models run Gradient Boosting over clean spreadsheet rows.',
              explanation:
                'Incorrect. ARIMA and Gradient Boosting belong to Predictive AI, not Transformer or Diffusion generative architectures.',
            },
            {
              id: 'b',
              label:
                'Transformers require strictly labeled binary classes, while Diffusion Models only summarize long corporate PDF files.',
              explanation:
                'Incorrect. Transformers handle unstructured text/code via attention, and Diffusion Models synthesize images rather than summarizing PDFs.',
            },
            {
              id: 'c',
              label:
                'Transformers remove visual noise from pixel grids, while Diffusion Models apply text attention to debug source code.',
              explanation:
                'Incorrect. This swaps the two architectures—Diffusion Models handle image denoising, while Transformers handle text/code attention.',
            },
            {
              id: 'd',
              label:
                'Transformers weigh text importance via attention, while Diffusion Models learn imagery by adding and removing visual noise.',
              explanation:
                'Correct. Transformers use attention mechanisms for text and code, while Diffusion Models synthesize images by learning to reverse added visual noise.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 29 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q4',
          category: 'scenario',
          prompt:
            'Your growth team wants to cut B2B subscription churn with individualized outreach at scale. How should Predictive and Generative AI work together?',
          contextBox: {
            label: 'Growth Workflow',
            content:
              'You have 50,000 accounts with clean billing/usage tables and want tailored retention emails only for high-risk customers.',
          },
          options: [
            {
              id: 'a',
              label:
                'Use Predictive AI to score churn risk from usage tables, then pass high-risk accounts to Generative AI to draft tailored emails.',
              explanation:
                'Correct. This is the textbook complementary pairing: Predictive AI identifies who is likely to churn, and Generative AI crafts personalized retention copy.',
            },
            {
              id: 'b',
              label:
                'Use Generative AI to estimate churn odds directly from raw logs, then use ARIMA time series to write custom email paragraphs.',
              explanation:
                'Incorrect. This assigns each tool the wrong job—ARIMA forecasts numerical series and cannot author personalized emails.',
            },
            {
              id: 'c',
              label:
                'Replace both models with a single Diffusion pipeline that converts quarterly billing rows into marketing banners for all 50,000 users.',
              explanation:
                'Incorrect. Diffusion Models do not score churn risk, and blasting all 50,000 accounts wastes outreach without targeting high-risk users.',
            },
            {
              id: 'd',
              label:
                'Keep both systems isolated so Generative AI never sees churn flags and Predictive AI never benefits from synthetic edge data.',
              explanation:
                'Incorrect. Isolating the two throws away their biggest synergy: actioning forecasts and augmenting scarce predictive datasets.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 29 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q5',
          category: 'anti-pattern',
          prompt:
            'A manufacturing lead replaces an LSTM predictive maintenance model with a zero-shot LLM prompt to forecast bearing failures. What risk did they introduce?',
          options: [
            {
              id: 'a',
              label:
                'The LLM will become too deterministic, refusing to vary its output even when sensor readings change dramatically.',
              explanation:
                'Incorrect. LLMs are probabilistic rather than overly deterministic; the risk is inconsistent non-deterministic forecasts.',
            },
            {
              id: 'b',
              label:
                'They swapped a deterministic time-series forecaster for a probabilistic text generator poorly suited to structured sensor trends.',
              explanation:
                'Correct. Predictive Maintenance over sequential sensor data belongs to deterministic Time Series models (like ARIMA or LSTMs), not probabilistic LLMs.',
            },
            {
              id: 'c',
              label:
                'The LLM cannot accept unstructured text logs, forcing engineers to delete all maintenance notes before deploying.',
              explanation:
                'Incorrect. LLMs actually thrive on unstructured text—the flaw is using them to replace structured time-series forecasting.',
            },
            {
              id: 'd',
              label:
                'Zero-shot prompts automatically convert LSTMs into Diffusion Models, corrupting the factory equipment images.',
              explanation:
                'Incorrect. Prompting an LLM does not convert an LSTM into a Diffusion Model; the real flaw is paradigm mismatch.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 29 · Course 02',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 03: Inside a Neuron (Panel 13) ───
  {
    ...AI_COURSE_MAP[3],
    productBuilderWhy:
      'Neural networks feel like magic black boxes until you trace a single neuron by hand. Understanding normalization, weights, bias, non-linear activations, and MLflow training runs empowers Product Builders to diagnose why features skew predictions, why data prep matters, and what "training a model" actually changes.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Inside a Single Artificial Neuron: From Raw House Features to Trained Signal',
      caption:
        'Follow how raw property attributes become a normalized vector, pass through importance weights and bias, get squished by a non-linear activation, and scale across trained layers.',
      formula: 'z = .9(.65) + .3(.43) + .2(.40) + 1.1(.77) + b ≈ 1.64 + b',
      nodes: [
        {
          id: 'c03-norm',
          label: '1. Input Normalization',
          sublabel: 'X = { .65, .43, .40, .77 }',
          badge: 'Step 1',
          tone: 'violet',
          detail:
            'Neurons only process mathematical vectors. Raw house values (2200 Sq. Ft., 3 Bedrooms, 2 Bathrooms, Zip 19104) are scaled into 0–1 so large numbers like zip codes do not skew the math.',
        },
        {
          id: 'c03-weights',
          label: '2. Weights & Weighted Sum',
          sublabel: 'Dials of Importance',
          badge: 'Step 2',
          tone: 'sky',
          detail:
            'Each normalized input is multiplied by its weight: z = .9(.65) + .3(.43) + .2(.40) + 1.1(.77) + b ≈ 1.64 + b. High weights (like 1.1 on Zip Code) signal features this neuron relies on most.',
        },
        {
          id: 'c03-activation',
          label: '3. Bias & Activation',
          sublabel: 'b + Sigmoid / ReLU',
          badge: 'Step 3',
          tone: 'amber',
          detail:
            'Bias (b) shifts the firing threshold so small inputs can still trigger a signal. An Activation Function (Sigmoid or ReLU) squishes z into a standardized output range (such as 0 to 1).',
        },
        {
          id: 'c03-layers',
          label: '4. Stacked Non-Linearity',
          sublabel: 'Multi-Layer Networks',
          badge: 'Step 4',
          tone: 'emerald',
          detail:
            'Each neuron output feeds every connected neuron in the next layer. Non-linear activations are essential—without them, stacking millions of neurons collapses into one basic linear equation.',
        },
        {
          id: 'c03-training',
          label: '5. Training & MLflow',
          sublabel: 'Iterative Parameter Tuning',
          badge: 'Step 5',
          tone: 'rose',
          detail:
            'Untrained networks start with random weights and biases (guesses). Training systematically tweaks those parameters across millions of neurons to cut error, tracked across runs with MLOps tools like MLflow.',
        },
      ],
    },
    sections: [
      {
        id: 'c03-s1',
        heading: 'Step 1: Input Normalization & Feature Vectors',
        badge: 'Data Prep',
        body: 'Artificial neurons never read raw text, photos, or real-estate listings directly—they consume ordered numerical arrays called vectors. Before entering the neuron, every raw feature is normalized into a uniform range (typically 0 to 1) so huge raw numbers like a 5-digit zip code cannot drown out smaller numbers like bedroom count.',
        bullets: [
          'Sq. Ft. → Raw Value: 2200 → Normalized Value: .65',
          'Bedrooms → Raw Value: 3 → Normalized Value: .43',
          'Bathrooms → Raw Value: 2 → Normalized Value: .40',
          'Zip Code → Raw Value: 19104 → Normalized Value: .77',
          'Resulting Input Vector: X = { .65, .43, .40, .77 } fed uniformly into the layer.',
        ],
      },
      {
        id: 'c03-s2',
        heading: 'Step 2 & 3: Weights, Bias, and Activation Functions',
        badge: 'Neuron Math',
        body: 'Inside the neuron, weights act as "dials of importance" that let each neuron specialize in different features. Adding a constant bias (b) shifts the firing threshold, and an activation function converts the arbitrary total into a predictable output signal.',
        bullets: [
          'General Formula: z = (w1·x1) + (w2·x2) + (w3·x3) + (w4·x4) + b.',
          'Worked House Example: z = .9(.65) + .3(.43) + .2(.40) + 1.1(.77) + b ≈ 1.64 + b (notice Zip Code carries the highest dial at 1.1, followed by Sq. Ft. at .9).',
          'Bias (b): Shifts the activation threshold so the neuron can still fire even when initial input feature values are very small.',
          'Activation Function (Sigmoid or ReLU): "Squishes" the raw sum (Weighted Sum + Bias) into a standardized range (such as 0 to 1), deciding how strongly the neuron fires to the next layer.',
        ],
        callout: {
          label: 'Worked Check',
          text: '0.9(0.65) = 0.585 + 0.3(0.43) = 0.129 + 0.2(0.40) = 0.080 + 1.1(0.77) = 0.847 → 1.641 ≈ 1.64 + b.',
          tone: 'gold',
        },
      },
      {
        id: 'c03-s3',
        heading: 'Step 4: Why Non-Linearity Unlocks Deep Layers',
        badge: 'Expressive Power',
        body: 'A single neuron can only detect one simple weighted relationship. Real-world intelligence emerges when neurons are stacked into interconnected layers where each neuron output becomes an input to every connected neuron downstream.',
        bullets: [
          'The mathematical collapse without non-linearity: If you remove non-linear activation functions (like ReLU or Sigmoid), stacking millions of linear weighted sums collapses mathematically into a single basic linear equation.',
          'Learning messy reality: Non-linear activations bend the decision surface so stacked layers can learn intricate visual, linguistic, and behavioral patterns.',
        ],
      },
      {
        id: 'c03-s4',
        heading: 'Step 5: Training Parameters & Tracking Runs with MLflow',
        badge: 'Optimization',
        body: 'An untrained neural network begins with randomized weights and biases, meaning its earliest predictions are pure guesses. "Training" an AI model is simply the iterative mathematical adjustment of those parameters to shrink prediction error.',
        bullets: [
          'What training updates: Systematic tweaks to weights and biases across millions of neurons until the final output error rate drops to target levels.',
          'MLOps visibility: Engineering teams use open-source tools like MLflow to log, track, and visualize how hyperparameters, weights, and error metrics evolve across training runs.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Clean Normalized Inputs and Tracked Training Runs Beat Black-Box Guessing',
      rule: 'Verify that every input feature is properly normalized into a consistent scale, ensure non-linear activations power multi-layer representations, and insist on experiment tracking (such as MLflow) to compare parameter runs objectively before shipping.',
      watchOut:
        'Feeding unnormalized features with wildly different magnitudes (like raw 5-digit zip codes alongside 1-digit room counts) skews gradient updates and makes models slow or unstable to train.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c03-q1',
          category: 'conceptual',
          prompt:
            'Why must raw house features like 2200 Sq. Ft., 3 Bedrooms, and Zip Code 19104 be normalized into a 0–1 range before entering a neuron?',
          options: [
            {
              id: 'a',
              label:
                'So large raw numbers do not skew the math and every feature is processed uniformly inside the input vector.',
              explanation:
                'Correct. Normalizing values (e.g., .65, .43, .40, .77) prevents high-magnitude numbers like 19104 from dominating smaller features like bedroom count.',
            },
            {
              id: 'b',
              label:
                'Because neural networks can only multiply integer values above 100 and reject any decimal feature weights.',
              explanation:
                'Incorrect. Neural networks multiply floating-point decimals (like .9 × .65), not integers above 100.',
            },
            {
              id: 'c',
              label:
                'To erase feature differences completely so every house in the dataset produces the exact same output price.',
              explanation:
                'Incorrect. Normalization preserves relative feature differences while putting all inputs on a comparable numerical scale.',
            },
            {
              id: 'd',
              label:
                'Because MLflow cannot log training runs unless all raw database columns are deleted prior to model inference.',
              explanation:
                'Incorrect. MLflow tracks training metrics and parameters regardless of raw storage; normalization is a mathematical requirement for the neuron itself.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 13 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q2',
          category: 'scenario',
          prompt:
            'In the worked house neuron z = .9(.65) + .3(.43) + .2(.40) + 1.1(.77) + b ≈ 1.64 + b, which feature does this specific neuron weigh most heavily?',
          contextBox: {
            label: 'Feature Vector Order',
            content:
              'x1 = Sq. Ft. (.65), x2 = Bedrooms (.43), x3 = Bathrooms (.40), x4 = Zip Code (.77).',
          },
          options: [
            {
              id: 'a',
              label:
                'Bathrooms, because its weight of 0.2 is the smallest dial and therefore keeps the output closest to zero.',
              explanation:
                'Incorrect. A low weight (0.2) means this neuron places the least importance on Bathrooms, not the most.',
            },
            {
              id: 'b',
              label:
                'Bedrooms, because every neuron in a network must assign equal mathematical weight across all four inputs.',
              explanation:
                'Incorrect. Neurons specialize specifically by assigning different weights to different inputs.',
            },
            {
              id: 'c',
              label:
                'Zip Code, because its weight dial is set highest at 1.1—contributing 0.847 of the ~1.64 weighted sum.',
              explanation:
                'Correct. Weights act as "dials of importance," and Zip Code carries the largest weight (1.1), driving the biggest share of the weighted sum.',
            },
            {
              id: 'd',
              label:
                'Bias (b), because bias replaces all four feature weights whenever square footage exceeds 2,000 square feet.',
              explanation:
                'Incorrect. Bias is a constant offset added to the weighted sum to shift the firing threshold; it does not replace feature weights.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 13 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q3',
          category: 'conceptual',
          prompt:
            'What happens mathematically if an engineer stacks millions of neurons across deep layers without any non-linear activation functions like ReLU or Sigmoid?',
          options: [
            {
              id: 'a',
              label:
                'The network automatically doubles its pattern-learning accuracy because linear sums run faster on modern GPUs.',
              explanation:
                'Incorrect. Speed aside, dropping non-linearity destroys the network’s ability to model complex non-linear patterns.',
            },
            {
              id: 'b',
              label:
                'The entire multi-layer stack mathematically collapses into a single basic linear equation incapable of messy patterns.',
              explanation:
                'Correct. Without non-linear activation functions, compositions of linear operations reduce to one linear function, eliminating deep learning’s expressive power.',
            },
            {
              id: 'c',
              label:
                'Every neuron stops using its bias parameter and begins executing unsupervised K-Means clustering instead.',
              explanation:
                'Incorrect. Removing activations does not turn a neural network into a K-Means clustering algorithm.',
            },
            {
              id: 'd',
              label:
                'The output vector automatically normalizes itself between 0 and 1 without needing any data preprocessing step.',
              explanation:
                'Incorrect. Without an activation function like Sigmoid, raw weighted sums can grow to arbitrary unbounded values.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 13 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q4',
          category: 'conceptual',
          prompt:
            'What specific role does the Bias term (b) play inside a neuron before the activation function runs?',
          options: [
            {
              id: 'a',
              label:
                'It deletes low-weight features from the input vector so the network skips unnecessary floating-point multiplies.',
              explanation:
                'Incorrect. Bias is an additive constant, not a feature-deletion or pruning mechanism.',
            },
            {
              id: 'b',
              label:
                'It introduces societal fairness checks that automatically audit training datasets for demographic imbalance.',
              explanation:
                'Incorrect. In neuron math, "bias" is a threshold-shifting constant, distinct from social or statistical data bias.',
            },
            {
              id: 'c',
              label:
                'It logs each training epoch into MLflow so engineers can roll back broken production model checkpoints safely.',
              explanation:
                'Incorrect. MLflow handles experiment tracking; bias (b) is a learned numerical parameter inside each neuron.',
            },
            {
              id: 'd',
              label:
                'It adds a constant offset that shifts the activation threshold so the neuron can fire even on very small inputs.',
              explanation:
                'Correct. Adding bias (b) to the weighted sum shifts the firing threshold, allowing activation even when raw input values are small.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 13 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q5',
          category: 'anti-pattern',
          prompt:
            'An engineering team manually tweaks neural network hyperparameters across 30 ad-hoc scripts without logging runs. What core practice from Step 5 are they violating?',
          options: [
            {
              id: 'a',
              label:
                'Hard-coding static weights by hand from day one so the network never needs to run any iterative training process.',
              explanation:
                'Incorrect. Neural networks cannot have millions of weights hand-coded; they rely on iterative training to find optimal values.',
            },
            {
              id: 'b',
              label:
                'Removing all activation functions during early experiments so every neuron outputs raw unnormalized house zip codes.',
              explanation:
                'Incorrect. Stripping activations and normalization breaks the network rather than solving experiment-tracking discipline.',
            },
            {
              id: 'c',
              label:
                'Systematic MLOps tracking with tools like MLflow to log and visualize how weights, biases, and error evolve across runs.',
              explanation:
                'Correct. Because training iteratively adjusts randomized weights and biases to cut error, teams use MLOps tools like MLflow to track and compare runs cleanly.',
            },
            {
              id: 'd',
              label:
                'Deploying the initial randomized weights directly to users so production traffic can manually edit the bias values.',
              explanation:
                'Incorrect. Untrained networks with randomized weights only produce guesses and should never be shipped before training.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 13 · Course 03',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 04: Synthetic Data Generation (SDG) (Panel 04) ───
  {
    ...AI_COURSE_MAP[4],
    productBuilderWhy:
      'Fine-tuning domain models usually stalls on two walls: you do not have enough human-written training pairs, and legal refuses to send PII-filled PDFs to external vendors. Synthetic Data Generation (SDG) turns internal documents into a private, reproducible, quality-gated training factory.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'The 4-Stage Synthetic Data Generation (SDG) Pipeline',
      caption:
        'Trace how messy PDFs pass through Docling OCR, human Q&A seed templates, LLM scaling, and a Judge Model quality gate before powering fine-tuning.',
      formula: 'Quality Data × Synthetic Data = Better Models  (Generate Data → Validate → Deploy)',
      nodes: [
        {
          id: 'c04-parse',
          label: '1. Document Parsing',
          sublabel: 'Docling OCR → JSON',
          badge: 'Stage 1',
          tone: 'violet',
          detail:
            'Models cannot learn directly from messy PDFs, complex tables, and unformatted text. Document parsers like Docling apply OCR to convert raw files into clean structured JSON.',
        },
        {
          id: 'c04-seed',
          label: '2. Manual Seed Data',
          sublabel: 'High-Quality Q&A Template',
          badge: 'Stage 2',
          tone: 'sky',
          detail:
            'Models must learn how to interact with data, not just ingest it. Developers author a small batch of human Q&A pairs that sets the exact tone, format, and response style.',
        },
        {
          id: 'c04-scale',
          label: '3. LLM Synthetic Scaling',
          sublabel: 'Thousands of Q&A Pairs',
          badge: 'Stage 3',
          tone: 'amber',
          detail:
            'Manual writing cannot reach fine-tuning volume. An LLM studies the seed template alongside the structured JSON text and autonomously generates thousands of realistic Q&A pairs.',
        },
        {
          id: 'c04-judge',
          label: '4. "Judge" Model Gate',
          sublabel: 'Faithfulness · Relevance · Diversity',
          badge: 'Stage 4',
          tone: 'rose',
          detail:
            'A secondary Judge LLM critiques every generated Q&A pair to stop model degradation, scoring Faithfulness (source grounding), Relevance (answers the prompt), and Diversity (varied phrasing).',
        },
        {
          id: 'c04-benefits',
          label: '5. Strategic Payoff',
          sublabel: 'Privacy · Edge Cases · Code',
          badge: 'Deploy',
          tone: 'emerald',
          detail:
            'Running SDG locally keeps sensitive source data inside secure walls without real PII, synthesizes rare edge cases missing from logs, and versions dataset creation as testable code.',
        },
      ],
    },
    sections: [
      {
        id: 'c04-s1',
        heading: 'Stage 1 & 2: Clean Structure + Human Seed Templates',
        badge: 'Foundation',
        body: 'Great synthetic datasets start with disciplined ingestion and a human gold standard. Skipping either step simply scales garbage faster.',
        bullets: [
          'Stage 1 — Document Parsing (Unstructured → Structured): Real enterprise knowledge sits trapped in PDFs, complex tables, and raw text. Parsing tools like Docling apply OCR to convert messy files into clean, structured JSON before training begins.',
          'Stage 2 — Manual Seed Data Creation: Developers manually craft a small, high-quality batch of Question and Answer (Q&A) pairs grounded in the parsed text.',
          'Why seed data matters: Models must learn how to interact with knowledge, not merely memorize raw text. Seed data acts as the behavioral template teaching desired tone, format, and style.',
        ],
      },
      {
        id: 'c04-s2',
        heading: 'Stage 3: LLM-Driven Synthetic Scaling',
        badge: 'Volume Engine',
        body: 'Human labeling hits a hard ceiling well below the thousands of examples needed for effective domain fine-tuning. Stage 3 uses an LLM as a disciplined multiplier rather than an unconstrained author.',
        bullets: [
          'The mechanism: The generator LLM ingests both the structured source JSON and the human-written Q&A seed examples.',
          'The output: It autonomously produces thousands of new, realistic Q&A pairs that mirror the structure, tone, and rules established by the manual seed template.',
        ],
        callout: {
          label: 'Headline Formula',
          text: 'Quality Data × Synthetic Data = Better Models — moving cleanly through Generate Data → Validate → Deploy.',
          tone: 'lime',
        },
      },
      {
        id: 'c04-s3',
        heading: 'Stage 4: Rigorous Evaluation with a "Judge" Model',
        badge: 'Quality Gate',
        body: 'Feeding unchecked machine-generated data directly into fine-tuning risks model collapse and hallucination amplification. A dedicated secondary "Judge" LLM scores and filters every synthetic pair before training.',
        bullets: [
          'Faithfulness: Is the generated answer strictly and factually grounded in the original source document?',
          'Relevance: Does the answer directly and completely address the generated question?',
          'Diversity: Does the dataset cover sufficient variety in question phrasing, difficulty, and topic scope?',
        ],
      },
      {
        id: 'c04-s4',
        heading: 'Three Strategic Enterprise Benefits of SDG',
        badge: 'Governance & ROI',
        body: 'Beyond raw dataset volume, embedding SDG into the engineering lifecycle unlocks privacy, coverage, and repeatability advantages that manual labeling cannot match.',
        bullets: [
          'Data Privacy: Entire SDG pipelines can run locally inside secure infrastructure, ensuring sensitive source documents never leave the boundary and real PII is excluded.',
          'Edge Case Augmentation: Teams can deliberately synthesize training examples for rare, high-stakes scenarios missing from historical production logs.',
          'Pipeline Reproducibility: Dataset creation stops being an ad-hoc spreadsheet chore and becomes an automated, testable, version-controlled code pipeline.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Treat Synthetic Data as a Versioned, Judge-Gated Code Pipeline',
      rule: 'Parse raw documents into clean JSON (e.g., Docling OCR), anchor tone and structure with a small human-authored Q&A seed set, scale with an LLM, and filter every generated pair through a Judge Model checking Faithfulness, Relevance, and Diversity.',
      watchOut:
        'Skipping the Judge Model evaluation step—or skipping clean OCR parsing on complex tables—bakes subtle hallucinations directly into fine-tuned model weights.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c04-q1',
          category: 'conceptual',
          prompt:
            'Why does the SDG pipeline begin with a tool like Docling applying OCR before any Q&A generation takes place?',
          options: [
            {
              id: 'a',
              label:
                'Because AI models cannot learn cleanly from messy PDFs and tables until they are parsed into structured formats like JSON.',
              explanation:
                'Correct. Stage 1 removes structural noise by using OCR parsers like Docling to convert unstructured PDFs and tables into clean JSON.',
            },
            {
              id: 'b',
              label:
                'Because Docling automatically replaces the Judge Model and verifies answer diversity without using a secondary LLM.',
              explanation:
                'Incorrect. Docling handles document parsing and OCR in Stage 1; the Judge Model performs Stage 4 quality evaluation.',
            },
            {
              id: 'c',
              label:
                'Because fine-tuning pipelines can only accept raw image pixels and reject any text extracted into JSON objects.',
              explanation:
                'Incorrect. The exact opposite is true—Stage 1 converts messy visual/PDF documents into clean structured JSON.',
            },
            {
              id: 'd',
              label:
                'Because OCR guarantees that every extracted file already contains thousands of human-written Q&A seed templates.',
              explanation:
                'Incorrect. Parsing produces structured source text; developers still create the manual Q&A seed template in Stage 2.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 04 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q2',
          category: 'conceptual',
          prompt:
            'What is the specific purpose of manually authoring a small batch of Q&A "seed data" in Stage 2 of SDG?',
          options: [
            {
              id: 'a',
              label:
                'To produce the entire final dataset by hand so the engineering team never has to invoke a generator LLM at all.',
              explanation:
                'Incorrect. Manual creation cannot reach full fine-tuning volume—Stage 3 scales the seed batch into thousands of pairs.',
            },
            {
              id: 'b',
              label:
                'To act as a behavioral template teaching the desired tone, format, and response style before LLM-driven scaling.',
              explanation:
                'Correct. Seed Q&A pairs teach how the model should interact with the source data, giving the Stage 3 generator LLM a high-quality template to replicate.',
            },
            {
              id: 'c',
              label:
                'To strip every technical term out of the source JSON so the fine-tuned model answers only casual greetings.',
              explanation:
                'Incorrect. Seed data preserves domain accuracy while establishing the desired response format and style.',
            },
            {
              id: 'd',
              label:
                'To encrypt customer PII inside local PDFs so Docling OCR can skip complex multi-column tables entirely.',
              explanation:
                'Incorrect. Seed data sets Q&A behavior; privacy comes from running local pipelines and excluding real PII.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 04 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q3',
          category: 'scenario',
          prompt:
            'Your synthetic generator created 10,000 Q&A pairs, but spot-checks reveal smooth answers that invent policy figures absent from the source docs. Which Judge metric catches this?',
          contextBox: {
            label: 'Evaluation Audit',
            content:
              'Questions vary nicely and answers stay on topic, yet several numerical policy thresholds were fabricated by the generator LLM.',
          },
          options: [
            {
              id: 'a',
              label:
                'Diversity, because fabricated policy numbers prove the generator repeated identical question wording too frequently.',
              explanation:
                'Incorrect. Diversity measures variety in question phrasing and scope, not factual grounding in source text.',
            },
            {
              id: 'b',
              label:
                'Relevance, because a factually fabricated answer never uses any vocabulary matching the generated question prompt.',
              explanation:
                'Incorrect. Relevance checks whether the answer directly addresses the question; an answer can look relevant while still inventing facts.',
            },
            {
              id: 'c',
              label:
                'Faithfulness, because it specifically checks whether each answer is factually grounded in the original source document.',
              explanation:
                'Correct. Faithfulness validates factual grounding against the original source document, catching hallucinated policy figures before training.',
            },
            {
              id: 'd',
              label:
                'Reproducibility, because version-controlled pipelines automatically delete any numeric value exceeding two digits.',
              explanation:
                'Incorrect. Pipeline reproducibility ensures testable versioned builds, not automatic numerical fact-checking.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 04 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q4',
          category: 'scenario',
          prompt:
            'A healthcare Product Manager needs training data for rare billing edge cases without exposing patient PII to outside APIs. How does SDG solve both constraints?',
          options: [
            {
              id: 'a',
              label:
                'By uploading raw patient charts to a public chat portal and asking volunteers to anonymize rows manually.',
              explanation:
                'Incorrect. Sending patient records to a public portal violates data privacy and defeats local SDG.',
            },
            {
              id: 'b',
              label:
                'By dropping rare billing exceptions from the product scope since historical logs only contain routine claims.',
              explanation:
                'Incorrect. SDG specifically unlocks edge-case augmentation rather than forcing teams to abandon rare scenarios.',
            },
            {
              id: 'c',
              label:
                'By skipping structured JSON parsing so patient identifiers remain hidden inside unindexed scanned PDF pages.',
              explanation:
                'Incorrect. Unparsed PDFs block clean training and still leave sensitive PII inside the pipeline.',
            },
            {
              id: 'd',
              label:
                'By running local SDG pipelines that exclude real PII while artificially generating realistic rare edge-case examples.',
              explanation:
                'Correct. Running SDG locally protects Data Privacy (no external transfer, real PII excluded) while Edge Case Augmentation creates rare training examples.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 04 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q5',
          category: 'anti-pattern',
          prompt:
            'To ship two days faster, a team pipes 50,000 raw LLM-generated Q&A pairs straight into fine-tuning without a Judge Model. What is the primary risk?',
          options: [
            {
              id: 'a',
              label:
                'The fine-tuned model will become incapable of running locally and will legally require public cloud hosting.',
              explanation:
                'Incorrect. Skipping evaluation degrades model quality rather than changing deployment hosting requirements.',
            },
            {
              id: 'b',
              label:
                'Unvalidated errors, repetitive phrasing, and ungrounded answers enter training and cause serious model degradation.',
              explanation:
                'Correct. Stage 4 exists specifically because machine-generated data must be rigorously evaluated for Faithfulness, Relevance, and Diversity to prevent model degradation.',
            },
            {
              id: 'c',
              label:
                'Docling OCR will refuse to parse future PDFs unless a secondary Judge Model approves every previous folder.',
              explanation:
                'Incorrect. Docling operates upstream at Stage 1 and has no dependency on the Stage 4 Judge Model.',
            },
            {
              id: 'd',
              label:
                'The generator LLM will automatically erase the manual Q&A seed data file once 50,000 pairs are generated.',
              explanation:
                'Incorrect. Skipping evaluation does not erase seed files; it lets flawed synthetic data poison fine-tuning.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 04 · Course 04',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 05: NeuroSymbolic AI (Panel 08) ───
  {
    ...AI_COURSE_MAP[5],
    productBuilderWhy:
      'Pure neural models memorize statistical patterns without truly understanding rules—meaning they fail on unusual edge cases and cannot prove why they reached a verdict. NeuroSymbolic AI gives Product Builders a blueprint for high-stakes domains like finance, law, and drug discovery where explainability and instant rule updates are non-negotiable.',
    diagram: {
      kind: 'layered-stack',
      title: 'The NeuroSymbolic Stack: Perception + First-Order Logic = Understanding',
      caption:
        'Explore how NeuroSymbolic AI pairs a Neural perception layer with a Symbolic First-Order Logic layer, Meta-Learning rule updates, and human-AI governance values.',
      formula: 'Neural Networks (Learning) + Symbolic AI (Logic) = Understanding',
      nodes: [
        {
          id: 'c05-neural',
          label: '1. Neural Perception Layer',
          sublabel: 'Learning + Data Intuition',
          badge: 'Perception',
          tone: 'sky',
          detail:
            'Extracts rich features from messy sensory inputs—such as recognizing red color and an octagonal shape on a street—providing statistical intuition that rigid rules alone cannot achieve.',
        },
        {
          id: 'c05-logic',
          label: '2. Symbolic First-Order Logic Layer',
          sublabel: 'Explicit Rules & Validation',
          badge: 'Reasoning',
          tone: 'violet',
          detail:
            'Applies formal frameworks like First-Order Logic to validate extracted neural features, ensuring the system reasons over meaning rather than relying blindly on surface correlations.',
        },
        {
          id: 'c05-decision',
          label: '3. Explainable Decision Output',
          sublabel: 'Resilient to Edge Cases',
          badge: 'Understanding',
          tone: 'emerald',
          detail:
            'Combines perception and logic to make auditable verdicts—correctly identifying a sticker-covered red octagon as a stop sign and explaining why, instead of breaking on visual noise.',
        },
        {
          id: 'c05-meta',
          label: '4. Meta-Learning Rule Updates',
          sublabel: 'Learn Exceptions Without Retraining',
          badge: 'Efficiency',
          tone: 'amber',
          detail:
            'Instead of needing millions of new samples to handle an exception, the system updates its logical parameters—e.g., revising "mammals have fur" to "mammals have lungs and give live birth" after seeing a whale.',
        },
        {
          id: 'c05-domains',
          label: '5. High-Stakes Domains & Human-AI Values',
          sublabel: 'Science · Finance · Law · ML Debugging',
          badge: 'Governance',
          tone: 'rose',
          detail:
            'Powers Drug Discovery, Financial Anomaly Detection, Legal Clause Analysis, and ML Debugging ("What → Why"), pairing AI Governance/Ethics/Trust with Human Creativity/Judgment/Empathy.',
        },
      ],
    },
    sections: [
      {
        id: 'c05-s1',
        heading: 'The Pattern Recognition Bottleneck & Two Historic Paradigms',
        badge: 'Why Both Fail Alone',
        body: 'Modern LLMs and computer vision systems excel at statistical pattern recognition yet lack true comprehension—an image model can tag a cat without explaining why it is a cat, and breaks on upside-down photos or optical illusions.',
        bullets: [
          'Symbolic AI (Logic + Rules): Operates on explicit rules ("if it has leaves and a stem, then it is a plant"). Strength: strict logic. Fatal flaw: logic without intuition—it fails to recognize a cactus as a plant.',
          'Neural Networks (Learning + Data): Learns statistical similarities from massive datasets. Strength: perceptual intuition. Fatal flaw: intuition without logic—it cannot explain its verdict and gets fooled by a plastic toy plant.',
        ],
      },
      {
        id: 'c05-s2',
        heading: 'How the Neuro-Symbolic Architecture Works',
        badge: 'Neural + Logic',
        body: 'Neuro-Symbolic AI fuses both paradigms through the core equation: Neural Networks (Learning) + Symbolic AI (Logic) = Understanding.',
        bullets: [
          'Step 1 — Neural Layer (Perception): Extracts raw features from messy real-world inputs, such as detecting the color red and an octagonal outline.',
          'Step 2 — Logic Layer (Validation): Passes extracted features into a formal framework such as First-Order Logic to verify relationships against domain rules.',
          'Step 3 — Decision: Reasons that a red octagon mounted on a street is a stop sign—even when partially covered in stickers—and exposes an auditable explanation.',
        ],
        callout: {
          label: 'Core Equation',
          text: 'Neural Layer (perceives messy reality) → Logical Layer (First-Order Logic validation) → Explainable Decision.',
          tone: 'violet',
        },
      },
      {
        id: 'c05-s3',
        heading: 'Efficiency Through Meta-Learning (The Whale Example)',
        badge: 'Fast Adaptation',
        body: 'A defining technical edge of Neuro-Symbolic AI is Meta-Learning—the ability to learn how to reason and update rules cleanly when reality presents an exception.',
        bullets: [
          'Pure neural penalty: Traditional neural networks often require millions of new training data points just to absorb an exception to a learned correlation.',
          'Symbolic rule update: If a Neuro-Symbolic system assumes "all mammals have fur" and encounters a whale, it simply updates its logical definition to "mammals have lungs and give live birth"—no massive retraining cycle required.',
        ],
      },
      {
        id: 'c05-s4',
        heading: 'High-Stakes Domain Applications & Human-AI Values',
        badge: 'Enterprise Impact',
        body: 'Neuro-Symbolic systems shine wherever silent statistical errors carry scientific, financial, or legal liability, reinforcing a clear partnership between machine rigor and human judgment.',
        bullets: [
          'Science (Drug Discovery): Analyzes chemical structures and reasons through molecular properties.',
          'Finance (Anomaly Detection): Pairs transaction pattern detection with strict financial rules to flag anomalies.',
          'Law (Clause Analysis): Extracts contract text and logically reasons across interacting legal clauses.',
          'Machine Learning Debugging ("What → Why"): Audits other AI models by checking output consistency and reasoning steps.',
          'Collaboration Values: AI anchors Governance, Ethics, and Trust; Humans bring Creativity, Judgment, and Empathy.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Pair Neural Perception with Symbolic Logic When Exceptions and Audits Matter',
      rule: 'Use a Neural layer to perceive messy real-world features and a Symbolic First-Order Logic layer to validate rules, explain decisions, and absorb rule exceptions cleanly without costly retraining.',
      watchOut:
        'Relying purely on statistical neural pattern matching in regulated products (finance, law, medicine) leaves you vulnerable to edge-case illusions and unexplainable verdicts.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c05-q1',
          category: 'conceptual',
          prompt:
            'How do the core blind spots of classic Symbolic AI and pure Neural Networks mirror each other?',
          options: [
            {
              id: 'a',
              label:
                'Symbolic AI delivers logic without intuition (missing a cactus), while Neural Networks deliver intuition without logic (fooled by a plastic plant).',
              explanation:
                'Correct. Rigid rule templates fail when reality bends (cactus), whereas statistical pattern matchers fail on visual mimics (plastic toy plant) and cannot explain their reasoning.',
            },
            {
              id: 'b',
              label:
                'Symbolic AI requires millions of GPU hours per rule, while Neural Networks can only evaluate hand-written First-Order Logic statements.',
              explanation:
                'Incorrect. This reverses how both paradigms operate: Neural Networks consume massive data and compute, while Symbolic AI evaluates explicit logical rules.',
            },
            {
              id: 'c',
              label:
                'Symbolic AI excels at noisy image perception, while Neural Networks guarantee mathematically explainable legal proofs.',
              explanation:
                'Incorrect. Neural Networks excel at noisy perception, whereas Symbolic AI provides explicit, auditable logical rules.',
            },
            {
              id: 'd',
              label:
                'Both paradigms eliminate every optical illusion automatically, differing only in whether they run on cloud or local hardware.',
              explanation:
                'Incorrect. Pure neural pattern matchers are notoriously vulnerable to optical illusions and upside-down edge cases.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 08 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q2',
          category: 'scenario',
          prompt:
            'An autonomous vision pipeline spots a red octagon covered in graffiti stickers on a residential street. How does a Neuro-Symbolic system handle it?',
          options: [
            {
              id: 'a',
              label:
                'It discards the image immediately because any sticker violates strict pixel-for-pixel Symbolic matching rules.',
              explanation:
                'Incorrect. Pure Symbolic AI might fail on rigid templates, but Neuro-Symbolic AI uses a Neural Layer first to handle noisy visual features.',
            },
            {
              id: 'b',
              label:
                'Its Neural Layer extracts red and octagonal features, then its First-Order Logic layer validates the context to decide it is a stop sign.',
              explanation:
                'Correct. The Neural Layer perceives noisy features and hands them to the Symbolic Logic Layer (First-Order Logic) to validate and reach a resilient decision.',
            },
            {
              id: 'c',
              label:
                'It pauses vehicle braking until engineers collect millions of new sticker-covered sign photos and retrain from scratch.',
              explanation:
                'Incorrect. Combining neural feature extraction with symbolic reasoning handles edge cases without needing millions of new photos.',
            },
            {
              id: 'd',
              label:
                'It replaces the First-Order Logic layer with a Diffusion Model to repaint the sign before classifying it statistically.',
              explanation:
                'Incorrect. Neuro-Symbolic systems validate extracted features through formal logic rather than repainting inputs with Diffusion Models.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 08 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q3',
          category: 'conceptual',
          prompt:
            'What does the "whale" Meta-Learning example demonstrate about Neuro-Symbolic efficiency compared to traditional neural networks?',
          options: [
            {
              id: 'a',
              label:
                'Whales cannot be classified by any AI system unless underwater audio spectrograms are parsed through Docling OCR.',
              explanation:
                'Incorrect. The whale example illustrates logical rule revision in Meta-Learning, not audio OCR parsing.',
            },
            {
              id: 'b',
              label:
                'Neuro-Symbolic systems require twice as many labeled ocean photos as standard neural models before updating one rule.',
              explanation:
                'Incorrect. The exact opposite is true—Neuro-Symbolic systems avoid massive retraining datasets when learning rule exceptions.',
            },
            {
              id: 'c',
              label:
                'The system can update its logical rule ("mammals have lungs and give live birth") directly instead of retraining on millions of new records.',
              explanation:
                'Correct. Meta-Learning lets a Neuro-Symbolic system revise logical parameters cleanly upon encountering an exception like a fur-less whale.',
            },
            {
              id: 'd',
              label:
                'Meta-Learning deletes the Neural Layer permanently once a single biological exception has been added to memory.',
              explanation:
                'Incorrect. The Neural Layer remains essential for perception; Meta-Learning updates the reasoning parameters alongside it.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 08 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q4',
          category: 'scenario',
          prompt:
            'A compliance team wants to audit why a production AI flagged certain financial transfers and contract clauses. Which Neuro-Symbolic capability directly addresses this?',
          contextBox: {
            label: 'Enterprise Requirement',
            content:
              'Regulators require both anomaly detection across live transactions and an auditable "What → Why" explanation for every flag.',
          },
          options: [
            {
              id: 'a',
              label:
                'Turning up temperature randomness inside a pure neural model so every compliance audit reads slightly differently.',
              explanation:
                'Incorrect. Adding randomness weakens auditability and consistency rather than grounding decisions in explicit rules.',
            },
            {
              id: 'b',
              label:
                'Removing human creativity, judgment, and empathy completely so algorithms hold sole legal sign-off over contracts.',
              explanation:
                'Incorrect. Panel 08 explicitly pairs AI Governance/Ethics/Trust with Human Creativity/Judgment/Empathy—not full human removal.',
            },
            {
              id: 'c',
              label:
                'Restricting the model to unsupervised clustering so financial transactions never interact with explicit regulatory rules.',
              explanation:
                'Incorrect. Unsupervised clustering alone cannot enforce strict financial rules or explain regulatory clause violations.',
            },
            {
              id: 'd',
              label:
                'Applying strict logical rules over extracted patterns to detect financial anomalies, analyze clauses, and debug AI reasoning.',
              explanation:
                'Correct. Neuro-Symbolic AI excels in Finance (anomaly detection with strict rules), Law (clause analysis), and ML Debugging ("What → Why" consistency validation).',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 08 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q5',
          category: 'anti-pattern',
          prompt:
            'A product team uses a pure vision neural network for pharmaceutical molecular screening and treats high confidence scores as proof of understanding. What is the core danger?',
          options: [
            {
              id: 'a',
              label:
                'Pure neural networks rely exclusively on First-Order Logic rules, making them completely blind to visual patterns.',
              explanation:
                'Incorrect. Pure neural networks rely on statistical correlations from data rather than First-Order Logic.',
            },
            {
              id: 'b',
              label:
                'Vision models automatically update their own biological rules via Meta-Learning whenever a single molecule fails screening.',
              explanation:
                'Incorrect. Traditional neural networks lack symbolic Meta-Learning updates and normally require large retraining datasets.',
            },
            {
              id: 'c',
              label:
                'Using pure neural networks prevents engineers from collecting training datasets larger than a few hundred examples.',
              explanation:
                'Incorrect. Pure neural networks actually depend on massive datasets; their flaw is intuition without explainable logic.',
            },
            {
              id: 'd',
              label:
                'Statistical pattern matchers memorize correlations without comprehension, leaving them brittle on novel edge cases and unable to explain why.',
              explanation:
                'Correct. High correlation scores are not true understanding; Drug Discovery benefits from Neuro-Symbolic reasoning over chemical structures and molecular properties.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 08 · Course 05',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 06: Calibrated Decision Engines: Jev & RLCD (Panel 23) ───
  {
    ...AI_COURSE_MAP[6],
    productBuilderWhy:
      'Most teams wire a heavyweight conversational LLM into every classification, routing, and screening step—then wonder why workflows crawl for 8+ seconds, burn tokens, and fail confidence checks. Calibrated Decision Engines trained with RLCD show Product Builders how to split the AI stack horizontally: fast sub-second logic gates for decisions, frontier models only where deep generation pays off.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Auto-Regressive LLMs vs. Calibrated Decision Engines (Jev & RLCD)',
      caption:
        'Compare token-by-token conversational models against parallel RLCD decision primitives across speed, calibration, primitives, and horizontal stack architecture.',
      leftColumnTitle: 'Auto-Regressive LLMs (RLHF / RLVR)',
      rightColumnTitle: 'Calibrated Decision Engines (Jev / Laya · RLCD)',
      rows: [
        {
          dimension: 'Training Optimization',
          left: 'RLHF for human chat (2022–2023) & RLVR for coding/complex reasoning (2024–2025).',
          right: 'RLCD (Reinforcement Learning for Calibrated Decisions) — tuned for calibrated probabilities under uncertainty.',
          tone: 'violet',
        },
        {
          dimension: 'Execution Mechanism',
          left: 'Sequential token-by-token auto-regressive generation burning input/output tokens.',
          right: 'Parallel sampling that evaluates state and criteria simultaneously—no sequential prose bottleneck.',
          tone: 'sky',
        },
        {
          dimension: 'End-to-End Latency',
          left: '3 to over 300 seconds for multi-item classification, screening, or routing tasks.',
          right: '70–500 ms end-to-end (40× to 200× faster than frontier models); tens of ms locally on Laya.',
          tone: 'emerald',
        },
        {
          dimension: 'Calibration & Outputs',
          left: 'Free-form text with overconfident, poorly calibrated or hallucinated confidence numbers.',
          right: 'Programming-style logic primitives: Choice (distribution), Score (continuous scale), Boolean (Noul, 0.0–1.0 truth).',
          tone: 'amber',
        },
        {
          dimension: '50-Item Benchmark & Role',
          left: 'Claude Opus 5: 8.7 seconds writing answers. Best reserved for complex, creative, multi-step tasks.',
          right: 'Jev: 0.5 seconds (19× faster) with direct probabilities; Laya 421M ModernBERT runs locally as pipeline logic gates.',
          tone: 'rose',
        },
      ],
      nodes: [
        {
          id: 'c06-bias',
          label: 'Generative Optimization Bias',
          sublabel: '2022–2025 Frontier Drift',
          badge: 'Problem',
          tone: 'rose',
          detail:
            'Frontier labs optimized 2022–2023 models for RLHF chat (ChatGPT) and 2024–2025 models for RLVR coding/reasoning (Claude Code, o1)—leaving high-speed routing, screening, and extraction stuck on slow, pricey chat models.',
        },
        {
          id: 'c06-rlcd',
          label: 'TypeSafe AI Jev & RLCD',
          sublabel: 'Parallel Calibrated Probabilities',
          badge: '70–500 ms',
          tone: 'emerald',
          detail:
            'RLCD optimizes specifically for calibrated probabilities under uncertainty. Parallel evaluation slashes latency to 70–500 ms (40×–200× faster) at far lower cost than even lightweight/nano auto-regressive LLMs.',
        },
        {
          id: 'c06-primitives',
          label: 'Decision Primitives',
          sublabel: 'Choice · Score · Boolean (Noul)',
          badge: 'Logic Gates',
          tone: 'sky',
          detail:
            'Replaces prose replies with typed primitives: Choice (probability distribution across options), Score (ordered continuous scale with uncertainty), and Boolean (Noul: calibrated 0.0–1.0 truth probability).',
        },
        {
          id: 'c06-bench',
          label: 'Benchmark & Laya 421M',
          sublabel: '8.7s vs 0.5s · ModernBERT',
          badge: '19× Faster',
          tone: 'amber',
          detail:
            'Sorting 50 botanical items took Claude Opus 5 8.7 seconds versus 0.5 seconds for Jev (19× faster). Open-source Laya replicated RLCD on a 421M-parameter bidirectional ModernBERT running locally in tens of milliseconds.',
        },
        {
          id: 'c06-horizontal',
          label: 'Horizontal Stack Diversity',
          sublabel: 'Escaping the Monolith Trap',
          badge: 'Architecture',
          tone: 'violet',
          detail:
            'Forcing one general foundation model to write essays and route emails hits diminishing returns. Reserve frontier models for deep/creative tasks and deploy fast bidirectional decision engines as automated logic gates.',
        },
      ],
    },
    sections: [
      {
        id: 'c06-s1',
        heading: 'The Generative AI Optimization Bias',
        badge: 'Root Cause',
        body: 'Since 2022, frontier model investment has followed a narrow track that neglected high-speed operational automation.',
        bullets: [
          '2022–2023 (RLHF era): Models were tuned for fluent human conversation (e.g., ChatGPT).',
          '2024–2025 (RLVR era): Models shifted toward coding agents and complex reasoning with verifiable rewards (e.g., Claude Code, OpenAI o1).',
          'Three auto-regressive bottlenecks for fast automation: (1) Sequential token-by-token generation creates 3 to 300+ second waits; (2) Overconfidence & miscalibration make automated gating brittle; (3) High token burn just to extract a single category.',
        ],
      },
      {
        id: 'c06-s2',
        heading: 'TypeSafe AI’s Jev & RLCD Architecture',
        badge: 'Parallel Engine',
        body: 'Rather than forcing a sequential storyteller to act as a router, TypeSafe AI’s Jev introduces Reinforcement Learning for Calibrated Decisions (RLCD) paired with parallel sampling.',
        bullets: [
          'RLCD objective: Instead of optimizing for human chat preference (RLHF) or math proofs (RLVR), RLCD trains models directly to output trustworthy, calibrated probabilities under uncertainty.',
          'Parallel evaluation: Evaluates state and decision criteria simultaneously instead of generating prose token by token.',
          'Economics & speed: End-to-end latency drops to 70–500 ms (40× to 200× faster than standard frontier models), with dramatically lower per-decision cost even compared to nano/lightweight auto-regressive models.',
        ],
      },
      {
        id: 'c06-s3',
        heading: 'Three Primitive Decision Types (AI Logic Gates)',
        badge: 'Typed Primitives',
        body: 'Instead of accepting text and returning free-form text that downstream code must parse with fragile regexes, Jev exposes three low-level decision primitives analogous to programming logic gates.',
        bullets: [
          'Choice: Evaluates a state against declared categorical options and returns a calibrated probability distribution across every option.',
          'Score: Places a query along a continuous, ordered scale (such as severity or degree) and outputs a numeric score with calibrated uncertainty.',
          'Boolean (Noul): Evaluates a single proposition and returns a direct, calibrated truth probability—a true/false confidence value between 0.0 and 1.0.',
        ],
        callout: {
          label: 'Why Calibration Matters',
          text: 'A calibrated 0.85 truth probability lets engineering set reliable automated routing thresholds without fearing hallucinated "99% confident" guesses.',
          tone: 'sky',
        },
      },
      {
        id: 'c06-s4',
        heading: 'Head-to-Head Benchmark, Laya 421M, & Horizontal Diversity',
        badge: 'Proof & Strategy',
        body: 'Real benchmarks and open-source replications prove that fast, accurate decision engines do not require massive parameter counts—pointing to a horizontally diversified AI stack.',
        bullets: [
          '50-Item Botanical Sorting Benchmark: Auto-regressive Claude Opus 5 took 8.7 seconds writing individual answers, whereas parallel Jev finished in 0.5 seconds (19× faster) with direct probability scores.',
          'Laya (Open-Source Proof of Concept): Community developers replicated RLCD using a compact 421M-parameter bidirectional ModernBERT running locally on consumer hardware in tens of milliseconds.',
          'Escaping the Monolith Trap: Reserve Frontier Reasoning/Generative Models for complex, subjective, creative, multi-step work; deploy specialized Fast Decision Engines (Jev/Laya) as high-speed logic gates across automated pipelines.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Diversify Horizontally: Fast RLCD Logic Gates + Frontier Generators',
      rule: 'Stop routing high-volume classification, extraction, message triage, and confidence gating through sequential conversational LLMs—use calibrated parallel decision primitives (Choice, Score, Boolean/Noul) for sub-second routing and invoke frontier models only for open-ended reasoning or generation.',
      watchOut:
        'Asking a standard auto-regressive LLM to "output a confidence score from 0 to 100" produces poorly calibrated, often hallucinated numbers that silently break automated escalation gates.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c06-q1',
          category: 'conceptual',
          prompt:
            'Why do standard auto-regressive LLMs struggle as high-speed routers and classifiers in automated workflows?',
          options: [
            {
              id: 'a',
              label:
                'They generate tokens sequentially (3–300+ seconds), burn high token costs, and output miscalibrated confidence numbers.',
              explanation:
                'Correct. Sequential generation introduces multi-second latency, token burn inflates per-decision cost, and poorly calibrated confidence scores make automated gating brittle.',
            },
            {
              id: 'b',
              label:
                'They process all criteria in parallel using 421M bidirectional weights, preventing them from reading any English text.',
              explanation:
                'Incorrect. Parallel evaluation with 421M bidirectional weights describes Laya (an RLCD decision engine), not standard auto-regressive LLMs.',
            },
            {
              id: 'c',
              label:
                'They refuse to emit categorical words unless trained with Docling OCR and local Diffusion denoising passes first.',
              explanation:
                'Incorrect. LLMs can emit category text; the issue is speed, token overhead, and miscalibrated probabilities.',
            },
            {
              id: 'd',
              label:
                'They are exclusively optimized for 70 ms deterministic classification and therefore cannot handle multi-step chat.',
              explanation:
                'Incorrect. This reverses the optimization bias—frontier LLMs were optimized for chat (RLHF) and deep reasoning (RLVR), not 70 ms classification.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 23 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q2',
          category: 'conceptual',
          prompt:
            'How does RLCD (Reinforcement Learning for Calibrated Decisions) differ from RLHF and RLVR?',
          options: [
            {
              id: 'a',
              label:
                'RLCD optimizes models for long conversational essays, whereas RLHF strictly trains sub-second routing logic gates.',
              explanation:
                'Incorrect. RLHF optimized for human conversation (2022–2023), while RLCD optimizes for calibrated decision probabilities.',
            },
            {
              id: 'b',
              label:
                'RLCD trains models specifically to produce calibrated probabilities under uncertainty instead of chat preference or math proofs.',
              explanation:
                'Correct. Unlike RLHF (human preference) and RLVR (verifiable reasoning/coding proofs), RLCD targets well-calibrated probability estimates under uncertainty.',
            },
            {
              id: 'c',
              label:
                'RLCD removes all probability scores so every classification returns an unranked free-form narrative explanation.',
              explanation:
                'Incorrect. RLCD explicitly produces calibrated probabilities through typed primitives rather than free-form narratives.',
            },
            {
              id: 'd',
              label:
                'RLCD requires at least one trillion parameters so it can never be replicated on compact open-source architectures.',
              explanation:
                'Incorrect. Laya proved RLCD works effectively on a compact 421M-parameter bidirectional ModernBERT on consumer hardware.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 23 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q3',
          category: 'scenario',
          prompt:
            'A trust-and-safety pipeline needs to check one policy rule per post ("Does this violate medical advice policy?") and return a calibrated 0.0–1.0 truth probability. Which Jev primitive fits?',
          contextBox: {
            label: 'Moderation Gate',
            content:
              'Posts above 0.90 are auto-held; posts between 0.50 and 0.90 go to human review; posts under 0.50 publish immediately.',
          },
          options: [
            {
              id: 'a',
              label:
                'Choice, because a single yes/no proposition requires ranking twelve unrelated content categories simultaneously.',
              explanation:
                'Incorrect. Choice evaluates multiple declared categorical options and returns a distribution across them, whereas this is a single true/false proposition.',
            },
            {
              id: 'b',
              label:
                'Score, because evaluating a binary policy proposition always requires predicting an unbounded financial dollar amount.',
              explanation:
                'Incorrect. Score places a query along a continuous ordered scale (like severity), not a single true/false truth proposition.',
            },
            {
              id: 'c',
              label:
                'Boolean (Noul), because it evaluates a single proposition and returns a direct calibrated truth probability from 0.0 to 1.0.',
              explanation:
                'Correct. The Boolean (Noul) primitive evaluates one proposition and outputs a calibrated true/false confidence probability between 0.0 and 1.0.',
            },
            {
              id: 'd',
              label:
                'Auto-regressive RLVR prose, because threshold gating works best when models write 500-word essays per social post.',
              explanation:
                'Incorrect. Sequential prose essays add multi-second latency and miscalibrated confidence, breaking high-speed moderation gating.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 23 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q4',
          category: 'scenario',
          prompt:
            'In the 50-item botanical classification benchmark and the open-source Laya replication, what strategic insight should guide a Product Builder’s stack?',
          options: [
            {
              id: 'a',
              label:
                'Only frontier cloud clusters can classify 50 items reliably, so local consumer hardware cannot run calibrated decisions.',
              explanation:
                'Incorrect. Open-source Laya (421M ModernBERT) proved compact bidirectional models can run locally on consumer hardware in tens of milliseconds.',
            },
            {
              id: 'b',
              label:
                'Frontier models should be deleted completely because 421M decision engines can replace complex coding and creative writing.',
              explanation:
                'Incorrect. Horizontal diversity reserves frontier models for complex, subjective, creative, and multi-step work while using decision engines for fast gating.',
            },
            {
              id: 'c',
              label:
                'Parallel evaluation is slightly slower than Claude Opus 5 (8.7s vs. 0.5s), making it useful only for offline nightly jobs.',
              explanation:
                'Incorrect. Jev ran in 0.5 seconds compared to 8.7 seconds for Claude Opus 5—19× faster, not slower.',
            },
            {
              id: 'd',
              label:
                'Compact bidirectional decision models achieve huge speedups (0.5s vs 8.7s) and run locally, favoring horizontal stack diversity.',
              explanation:
                'Correct. Jev’s 0.5s vs. 8.7s benchmark (19× faster) and Laya’s 421M ModernBERT prove that pairing fast local/parallel decision engines with frontier models beats brute-force monoliths.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 23 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q5',
          category: 'anti-pattern',
          prompt:
            'An enterprise architect insists on routing every email triage rule, spam screen, and executive strategy memo through one frontier reasoning model. What trap have they fallen into?',
          options: [
            {
              id: 'a',
              label:
                'The Monolith Trap—forcing a general-purpose foundation model to handle fast routine routing hits diminishing latency and cost returns.',
              explanation:
                'Correct. The Monolith Trap wastes compute and adds multi-second latency on routine logic-gate tasks that fast calibrated decision engines handle in 70–500 ms.',
            },
            {
              id: 'b',
              label:
                'The Parallel Sampling Trap—running one frontier model causes answers to arrive too fast for downstream enterprise databases.',
              explanation:
                'Incorrect. Frontier auto-regressive models create slow sequential latency (3–300+ s), not excessive speed.',
            },
            {
              id: 'c',
              label:
                'The Symbolic Collapse Trap—frontier reasoning models cannot draft executive memos because they only output 0.0–1.0 booleans.',
              explanation:
                'Incorrect. Frontier models excel at complex memos and creative tasks; the mistake is forcing them onto high-speed routine routing too.',
            },
            {
              id: 'd',
              label:
                'The Local Hardware Trap—centralizing on one cloud reasoning model forces every employee laptop to host a 421M ModernBERT.',
              explanation:
                'Incorrect. A single cloud reasoning model avoids local models altogether—the flaw is ignoring horizontal stack diversity.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Panel 23 · Course 06',
            },
          ],
        },
      ],
    },
  },
];
