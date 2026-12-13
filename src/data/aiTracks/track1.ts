import type { AiCourseContent } from '../../types/aiHub';
import { AI_COURSE_MAP } from '../aiHubCatalog';

export const TRACK_1_COURSES: AiCourseContent[] = [
  // ─── COURSE 01: Machine Learning: A Guide to ML, AI, & Deep Learning ───
  {
    ...AI_COURSE_MAP[1],
    productBuilderWhy:
      'Defaulting to a frontier Large Language Model for spam filtering or ticket routing inflates inference bills tenfold. Mapping where classic Machine Learning ends, how Self-Supervised pre-training works, and where alignment sits helps you pick the cheapest model that meets accuracy targets.',
    diagram: {
      kind: 'nested-hierarchy',
      title: 'True Containment: AI to Machine Learning to Deep Learning to Transformers',
      caption:
        'Select each concentric ring to inspect scope, data requirements, and typical production latency budgets.',
      formula: 'AI ⊃ Machine Learning ⊃ Deep Learning ⊃ Transformers (with RLHF as post-training alignment)',
      nestIndent: 10,
      nodes: [
        {
          id: 'c01-ai',
          label: 'Artificial Intelligence (AI)',
          sublabel: 'Rules, Search & Statistical Systems',
          badge: 'Outer Ring',
          tone: 'violet',
          detail:
            'Broadest discipline covering deterministic heuristics, constraint solvers, search trees, and statistical learners. Latency can be under 1 millisecond for rule engines.',
        },
        {
          id: 'c01-ml',
          label: 'Machine Learning (ML)',
          sublabel: 'Statistical Parameters Fit to Data',
          badge: 'Subset of AI',
          tone: 'sky',
          detail:
            'Encompasses Supervised, Semi-Supervised, Self-Supervised, Unsupervised, and Reinforcement Learning. Tabular classifiers often run in 5 to 20 milliseconds on CPU.',
        },
        {
          id: 'c01-dl',
          label: 'Deep Learning (DL)',
          sublabel: 'Multi-Layer Neural Representations',
          badge: 'Subset of ML',
          tone: 'emerald',
          detail:
            'Stacks nonlinear neural layers to extract features from raw pixels, waveforms, or token sequences without manual feature engineering. Requires GPU acceleration.',
        },
        {
          id: 'c01-transformers',
          label: 'Transformer Foundation Models',
          sublabel: 'Self-Supervised Pre-Training + Post-Training Alignment',
          badge: 'Subset of DL',
          tone: 'amber',
          detail:
            'Attention-based neural networks pre-trained via Self-Supervised Learning, then aligned in a separate post-training stage using Supervised Fine-Tuning and RLHF.',
        },
      ],
    },
    sections: [
      {
        id: 'c01-s1',
        heading: 'The Nested Taxonomy and the Training-Inference Split',
        badge: 'Foundations',
        body: 'Artificial Intelligence is the outer umbrella covering any automated decision system, including hand-coded logic and search algorithms. Machine Learning sits inside it as the family of methods that learn statistical parameters from data. Deep Learning sits inside Machine Learning and stacks multi-layer neural networks to process raw text, audio, and images.',
        bullets: [
          'Model Training: An offline compute job that adjusts internal weights across historical examples until prediction error drops to target levels.',
          'AI Inference: Live execution where the frozen model serves predictions on unseen production inputs, driving per-request latency and variable margin.',
          'Scoping Decision: Product Managers separate one-time training investment from recurring inference unit economics before approving an architecture.',
        ],
        callout: {
          label: 'Cost Split',
          text: 'Accuracy gaps usually trace back to training data quality, whereas latency spikes and gross-margin erosion live in production inference.',
          tone: 'violet',
        },
      },
      {
        id: 'c01-s2',
        heading: 'Supervised, Semi-Supervised, and Self-Supervised Learning',
        badge: 'Learning Paradigms',
        body: 'Choosing a learning paradigm depends on how expensive it is to label your data. Classic enterprise tasks rely on human labels, whereas modern language models scale by turning raw unlabeled text into their own training signal.',
        bullets: [
          'Supervised Learning: Trains on explicit human-labeled pairs for Regression (continuous values like home prices) or Classification (discrete binary, multi-class, or multi-label tags).',
          'Semi-Supervised Learning: Combines a small pool of expensive labeled records with a large pool of unlabeled records to cut annotation spend.',
          'Self-Supervised Learning: Generates training targets directly from raw unlabeled data, such as predicting the next token in a sentence, which powers Large Language Model pre-training.',
        ],
      },
      {
        id: 'c01-s3',
        heading: 'Unsupervised Discovery and Reinforcement Learning',
        badge: 'Structure & Control',
        body: 'When no target label exists, or when an agent must make sequential choices over time, teams use Unsupervised Learning or Reinforcement Learning (RL). Each method solves a distinct product shape and fails outside its lane.',
        bullets: [
          'Clustering: Groups unlabeled records by shared similarity, such as K-Means customer segmentation or hierarchical topic trees.',
          'Dimensionality Reduction: Compresses high-dimensional features using Principal Component Analysis (PCA) or Autoencoders, which are neural networks trained to squeeze input through a narrow bottleneck and reconstruct it.',
          'Reinforcement Learning: Optimizes a sequential policy through State, Action, and Reward feedback loops, balancing exploration of new actions against exploitation of known winners.',
          'Product Limit: RL requires a reliable reward signal and safe simulation environment; deploying unguarded exploration directly on live users causes costly regressions.',
        ],
      },
      {
        id: 'c01-s4',
        heading: 'Post-Training Alignment: Where RLHF Actually Sits',
        badge: 'Modern GenAI',
        body: 'Self-Supervised pre-training teaches a Transformer to predict plausible internet text, not to follow instructions safely. Turning a base model into an assistant requires a separate post-training alignment stage that sits as a sibling of pre-training rather than a nested layer inside Transformers.',
        bullets: [
          'Supervised Fine-Tuning (SFT): Shows the pre-trained model curated examples of helpful instruction-response pairs to shape basic assistant behavior.',
          'RLHF Alignment: Reinforcement Learning from Human Feedback trains a Reward Model on human preference rankings, then updates the language model policy to prefer higher-ranked replies.',
          'Preference Alternatives: Methods such as Direct Preference Optimization (DPO) align models directly on preference pairs without training a separate Reward Model.',
        ],
      },
      {
        id: 'c01-s5',
        heading: 'Worked Example: Scoping Four Support Features to the Right Paradigm',
        badge: 'Decision Table',
        body: 'Suppose a B2B software team handles 100,000 support tickets per month and wants four AI features. A lightweight classifier costs $0.0002 per call versus $0.015 for a frontier Large Language Model. Running all four features on a frontier model costs $6,000 monthly, whereas matching each task to the simplest paradigm cuts spend under $300 and saves over $4,000 monthly.',
        bullets: [
          'Spam Triage: Binary Supervised Classification on labeled tickets runs at 10 ms and $20 per 100,000 tickets instead of $1,500 on a frontier model.',
          'Weekly Ticket Volume Forecast: Regression on historical weekly counts predicts staffing needs with repeatable numeric error bounds.',
          'Emergent Bug Discovery: Unsupervised K-Means clustering groups unlabeled complaint logs overnight so Product Managers spot unknown outages.',
          'Drafting Refund Replies: A Self-Supervised Transformer aligned with RLHF handles open-ended empathetic writing only for the 15,000 complex escalations ($225 per month).',
        ],
        callout: {
          label: 'Product Manager Check',
          text: 'Before requesting a frontier language model, confirm whether the output is a number, a fixed tag, an unlabeled cluster, or open-ended prose.',
          tone: 'lime',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Scope to the Simplest Paradigm That Fits Your Data and Output',
      rule: 'Use Supervised ML for labeled numbers or tags, Semi-Supervised when annotation budgets are tight, Unsupervised for discovery or compression, RL for sequential reward loops, and Self-Supervised Transformers with post-training alignment only for open-ended unstructured tasks.',
      watchOut:
        'Conflating Artificial Intelligence with frontier chatbots pushes teams to spend 50x more on inference latency and compute for basic classification tasks that classic models solve faster.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c01-q1',
          category: 'conceptual',
          prompt:
            'A product deck nests RLHF inside Transformers as a sub-architecture of Deep Learning. What is technically inaccurate about that diagram?',
          options: [
            {
              id: 'a',
              label:
                'RLHF is a self-supervised pre-training objective used to predict masked tokens across raw web pages.',
              explanation:
                'Incorrect. Next-token and masked-token prediction happen during Self-Supervised pre-training, whereas RLHF runs later during post-training alignment.',
            },
            {
              id: 'b',
              label:
                'RLHF is a post-training alignment stage built on Reinforcement Learning, sitting as a sibling of pre-training.',
              explanation:
                'Correct. Transformers are a Deep Learning architecture pre-trained via Self-Supervised Learning, while RLHF is a separate post-training alignment stage using Reinforcement Learning.',
            },
            {
              id: 'c',
              label:
                'RLHF is a specialized Transformer self-attention layer that routes long prompts across multiple GPUs.',
              explanation:
                'Incorrect. RLHF is a training and alignment procedure that updates policy weights using a Reward Model, not a neural attention layer.',
            },
            {
              id: 'd',
              label:
                'RLHF is a supervised classification head attached after inference to filter out low-confidence outputs.',
              explanation:
                'Incorrect. RLHF shapes the base model policy during post-training using human preference rankings rather than acting as a post-hoc classifier.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q2',
          category: 'conceptual',
          prompt:
            'How does a foundation language model learn grammar and world patterns from billions of raw web pages without human annotators labeling every sentence?',
          options: [
            {
              id: 'a',
              label:
                'It runs Semi-Supervised Learning by requiring human reviewers to tag a labeled seed of web documents first.',
              explanation:
                'Incorrect. Semi-Supervised Learning pairs a small human-labeled seed with unlabeled data, which still requires manual category labels rather than raw text targets.',
            },
            {
              id: 'b',
              label:
                'It runs Supervised Fine-Tuning over curated human question-and-answer pairs scraped from public encyclopedias.',
              explanation:
                'Incorrect. Supervised Fine-Tuning happens after pre-training on much smaller curated instruction datasets, not across billions of raw unlabeled web pages.',
            },
            {
              id: 'c',
              label:
                'It applies Unsupervised K-Means clustering to group raw web sentences into fixed grammar and topic buckets.',
              explanation:
                'Incorrect. Unsupervised clustering partitions data into groups without generating a predictive token sequence target for language modeling.',
            },
            {
              id: 'd',
              label:
                'It uses Self-Supervised Learning to turn raw text into training targets by predicting masked or upcoming tokens.',
              explanation:
                'Correct. Self-Supervised Learning constructs its own supervision signal directly from unlabeled data, enabling massive pre-training without manual sentence labels.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q3',
          category: 'scenario',
          prompt:
            'Your security team needs to compress 400 noisy network telemetry metrics into 12 compact signals to spot unusual server traffic without labeled attack logs. Which approach fits?',
          contextBox: {
            label: 'Telemetry Constraint',
            content:
              'You have millions of normal server logs, zero labeled intrusion examples, and need compact representations that flag reconstruction anomalies.',
          },
          options: [
            {
              id: 'a',
              label:
                'Unsupervised Dimensionality Reduction using PCA or an Autoencoder trained to compress and reconstruct normal logs.',
              explanation:
                'Correct. Autoencoders squeeze high-dimensional input through a narrow bottleneck and reconstruct it; unusual traffic fails to reconstruct cleanly without needing attack labels.',
            },
            {
              id: 'b',
              label:
                'Multi-class Supervised Classification using human-labeled intrusion categories drawn from historical attack records.',
              explanation:
                'Incorrect. The scenario explicitly states you have zero labeled intrusion examples, so Supervised Classification lacks the ground truth it requires.',
            },
            {
              id: 'c',
              label:
                'Post-training RLHF alignment where security analysts rank candidate prose paragraphs written by a language model.',
              explanation:
                'Incorrect. RLHF aligns generative text assistants to human preferences and does not compress unlabeled 400-metric numerical telemetry.',
            },
            {
              id: 'd',
              label:
                'Reinforcement Learning policies optimizing sequential firewall actions against a delayed security reward signal.',
              explanation:
                'Incorrect. Reinforcement Learning optimizes sequential action policies from reward feedback, whereas this task requires unlabeled feature compression and anomaly reconstruction.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q4',
          category: 'scenario',
          prompt:
            'A marketplace team has 1.5 million unlabeled product listings and budget to pay domain experts to label only 4,000 items into 25 taxonomy categories. Which paradigm fits best?',
          options: [
            {
              id: 'a',
              label:
                'Pure Unsupervised Clustering so the algorithm invents its own arbitrary groupings instead of using the 25 categories.',
              explanation:
                'Incorrect. Unsupervised clustering discovers groupings on its own and will not align reliably with the 25 required business taxonomy categories.',
            },
            {
              id: 'b',
              label:
                'Linear Regression to fit a continuous numerical trendline across listing creation timestamps and infer category IDs.',
              explanation:
                'Incorrect. Regression predicts continuous numerical quantities, whereas assigning listings to 25 discrete categories is a classification problem.',
            },
            {
              id: 'c',
              label:
                'Semi-Supervised Learning that pairs the 4,000 expert-labeled listings with the 1.5 million unlabeled items.',
              explanation:
                'Correct. Semi-Supervised Learning is built for scarce annotation budgets, combining a small labeled anchor set with a large unlabeled pool to reach target accuracy.',
            },
            {
              id: 'd',
              label:
                'Direct Preference Optimization to align generated listing descriptions directly from pairwise shopper rankings.',
              explanation:
                'Incorrect. DPO aligns generative text directly from pairwise preferences without training a separate Reward Model, and does not solve discrete catalog classification under label scarcity.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 01',
            },
          ],
        },
        {
          id: 'ai-c01-q5',
          category: 'anti-pattern',
          prompt:
            'An operations lead argues that because Model Training already cost $80,000, routing 100,000 monthly spam checks through a frontier LLM adds negligible ongoing cost. What is wrong?',
          options: [
            {
              id: 'a',
              label:
                'AI Inference runs only once during initial model setup, so training costs are the sole recurring monthly line item.',
              explanation:
                'Incorrect. This reverses the lifecycle: training is periodic, whereas AI Inference executes on every live user request and drives recurring cost.',
            },
            {
              id: 'b',
              label:
                'AI Inference hits every live request, so frontier LLMs for binary spam checks inflate ongoing cost and latency.',
              explanation:
                'Correct. Recurring unit economics live in AI Inference; a classic Supervised classifier handles binary spam filtering for a fraction of the latency and cost.',
            },
            {
              id: 'c',
              label:
                'Frontier LLMs must re-run full parameter pre-training every night before classifying the next batch of spam.',
              explanation:
                'Incorrect. Hosted LLMs run frozen weights during inference without nightly retraining; the real issue is per-request inference cost and latency on simple binary triage.',
            },
            {
              id: 'd',
              label:
                'Using a Supervised classifier forces the team to run RLHF human preference ranking before every single spam check.',
              explanation:
                'Incorrect. Classic Supervised classifiers train directly on labeled spam examples and never require RLHF post-training alignment.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 01',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 02: Predictive vs. Generative AI ───
  {
    ...AI_COURSE_MAP[2],
    productBuilderWhy:
      'Asking a text generator to estimate loan defaults or inventory demand adds latency, drift, and audit risk. Separating Predictive AI (scores and labels) from Generative AI (created artifacts) lets you assign each system the job it handles reliably.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Scores and Labels vs. Generated Artifacts',
      caption:
        'Compare Predictive AI and Generative AI across output shape, evaluation metrics, and unit economics, then inspect each operating block.',
      leftColumnTitle: 'Predictive AI (Scores & Labels)',
      rightColumnTitle: 'Generative AI (Created Artifacts)',
      rows: [
        {
          dimension: 'Primary Output',
          left: 'Numeric estimates, class labels, or calibrated risk probabilities (e.g., 0.78 churn risk).',
          right: 'Novel unstructured artifacts: prose, source code, summaries, audio, or synthesized images.',
          tone: 'sky',
        },
        {
          dimension: 'Input Format',
          left: 'Structured tabular features: billing rows, event counts, sensor time series.',
          right: 'Unstructured prompts, documents, pixel grids, or multimodal context windows.',
          tone: 'violet',
        },
        {
          dimension: 'Repeatability',
          left: 'Repeatable inference: a fixed model returns the same score for identical input features.',
          right: 'Stochastic sampling: temperature and decoding randomness allow varied valid outputs.',
          tone: 'amber',
        },
        {
          dimension: 'Key Eval Metrics',
          left: 'Precision, recall, Area Under ROC Curve (AUC), Mean Absolute Error (MAE).',
          right: 'Faithfulness, task completion, human preference, and schema validity.',
          tone: 'emerald',
        },
      ],
      nodes: [
        {
          id: 'c02-pred-score',
          label: 'Predictive Risk & Forecast',
          sublabel: 'WHO · WHEN · HOW MUCH',
          badge: 'Predictive',
          tone: 'sky',
          detail:
            'Estimates probabilities or numeric forecasts from structured records. Repeatable for audit logs, even when the output itself is a probability such as 0.34 default risk.',
        },
        {
          id: 'c02-pred-models',
          label: 'Tabular & Series Models',
          sublabel: 'Gradient Boosting · ARIMA · LSTM',
          badge: 'Engines',
          tone: 'amber',
          detail:
            'Tree ensembles (XGBoost, LightGBM, Random Forests) dominate tabular scoring; ARIMA and Long Short-Term Memory (LSTM) networks forecast sequential demand or sensor wear.',
        },
        {
          id: 'c02-gen-synth',
          label: 'Generative Synthesis',
          sublabel: 'WHAT TO SAY OR SHOW',
          badge: 'Generative',
          tone: 'violet',
          detail:
            'Produces human-facing text, code, or imagery using Transformer attention or Diffusion denoising. Excels at open-ended expression where multiple phrasing choices are acceptable.',
        },
        {
          id: 'c02-hybrid',
          label: 'Chained Hybrid Flow',
          sublabel: 'Score First → Generate Second',
          badge: 'Architecture',
          tone: 'emerald',
          detail:
            'Run a fast Predictive model across every account to trigger a targeted Generative call only on high-priority segments, cutting token spend while preserving auditability.',
        },
      ],
    },
    sections: [
      {
        id: 'c02-s1',
        heading: 'Scores and Labels vs. Generated Artifacts',
        badge: 'Core Distinction',
        body: 'Many teams mislabel Predictive AI as "deterministic" and Generative AI as "probabilistic." That phrasing creates confusion because a credit-scoring model outputs a probability of default. The real dividing line is output shape: Predictive AI produces bounded scores, probabilities, or labels, whereas Generative AI produces new unstructured artifacts.',
        bullets: [
          'Repeatable Inference: Given a frozen model and identical tabular inputs, a Predictive classifier returns the exact same probability every run, supporting regulatory audits.',
          'Stochastic Generation: Generative models sample across large vocabularies or pixel spaces, so identical prompts can produce different valid phrasings or layouts.',
          'Why LLMs Are Generative: Although a Large Language Model predicts the next token internally, its product contract is creating novel text, code, or summaries rather than scoring tabular rows.',
        ],
      },
      {
        id: 'c02-s2',
        heading: 'Predictive AI: Tabular Models and Risk Scoring',
        badge: 'Forecasting',
        body: 'Predictive models remain the default workhorse whenever your business decision hinges on a number, a discrete category, or a time-series forecast built from structured operational tables.',
        bullets: [
          'Core Task Mappings: Continuous numbers map to Regression, discrete buckets map to Classification, and ordered measurements map to Time Series forecasting.',
          'Dominant Architectures: Decision Trees, Random Forests, and Gradient Boosting dominate tabular data; ARIMA and Long Short-Term Memory (LSTM) networks handle sequential trends.',
          'Production Strengths: Fraud screening, demand planning, predictive maintenance, and credit scoring run in milliseconds with clear feature attribution.',
          'When Not to Use It: Predictive models struggle when signals live inside messy free-text emails or multi-page contracts unless an upstream extractor structures those fields first.',
        ],
      },
      {
        id: 'c02-s3',
        heading: 'Generative AI: Transformers, Diffusion, and Limits',
        badge: 'Creation',
        body: 'Generative models earn their higher compute cost when the user expects tailored language, working code, summaries, or visual assets that cannot be pre-written in a lookup table.',
        bullets: [
          'Transformer Attention: Weighs relationships across every token in the input context to generate coherent prose, code patches, or structured summaries.',
          'Diffusion Models: Learn visual structure by iteratively adding Gaussian noise during training and reversing that noise step by step to synthesize new images.',
          'Failure Modes: Hallucinated facts, prompt sensitivity, and higher per-call latency make Generative AI a poor fit for high-volume numeric scoring or strict financial forecasts.',
        ],
      },
      {
        id: 'c02-s4',
        heading: 'Worked Example: Hybrid Churn Triage for 50,000 Accounts',
        badge: 'Hybrid Economics',
        body: 'A B2B software Product Manager wants to reduce quarterly churn across 50,000 active accounts. Running a frontier LLM across every account usage log every week would cost roughly $750 per run (assuming $0.015 per account) and produce inconsistent risk ratings.',
        bullets: [
          'Step 1 (Predictive Filter): A Gradient Boosting model scores all 50,000 structured billing and login rows in under 2 minutes total at negligible CPU cost, outputting calibrated churn probabilities.',
          'Step 2 (Threshold Gate): Only the 1,200 accounts scoring above 0.72 churn risk enter the retention queue, cutting downstream volume by 97.6 percent.',
          'Step 3 (Generative Action): A Transformer drafts personalized outreach emails for those 1,200 accounts using their top three risk factors, costing roughly $18 per weekly run.',
          'Optional Data Loop: When labeled historical churn cases are scarce, teams can also use Synthetic Data Generation (covered in Course 4) to augment rare enterprise cancellation patterns.',
        ],
        callout: {
          label: 'Architecture Rule',
          text: 'Use Predictive AI to decide WHO, WHEN, or HOW MUCH; pass that structured signal to Generative AI to decide WHAT TO SAY or SHOW.',
          tone: 'sky',
        },
      },
    ],
    productDecisionTakeaway: {
      heading: 'Assign Risk Scoring to Predictive Models and Creation to Generative Models',
      rule: 'Use Gradient Boosting, Random Forests, or Time Series models for auditable scores, labels, and numeric forecasts over structured tables; reserve Transformers and Diffusion models for unstructured creation; chain them so predictive gates trigger targeted generation.',
      watchOut:
        'Prompting an LLM to compute credit default odds or warehouse demand directly from raw spreadsheets introduces sampling drift, opaque feature attribution, and avoidable token spend.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c02-q1',
          category: 'conceptual',
          prompt:
            'A colleague calls Predictive AI "deterministic" and claims it never deals with probabilities. Why is that framing misleading for a Product Manager?',
          options: [
            {
              id: 'a',
              label:
                'Predictive models add random Gaussian noise at inference time, so identical inputs return different risk scores.',
              explanation:
                'Incorrect. Gaussian denoising belongs to Diffusion Models; a fixed Predictive model returns the exact same score when given identical input features.',
            },
            {
              id: 'b',
              label:
                'Predictive models only generate open-ended prose paragraphs and cannot output numeric scores or category labels.',
              explanation:
                'Incorrect. Producing bounded scores, probabilities, and labels is the defining job of Predictive AI, whereas open-ended prose belongs to Generative AI.',
            },
            {
              id: 'c',
              label:
                'Predictive inference is repeatable for a fixed input, yet outputs are often risk probabilities like loan default.',
              explanation:
                'Correct. Calling Predictive AI deterministic confuses repeatable inference with output type; credit and churn models routinely output calibrated probabilities.',
            },
            {
              id: 'd',
              label:
                'Predictive models require temperature sampling during tabular classification so analysts see varied fraud estimates.',
              explanation:
                'Incorrect. Temperature sampling is used in Generative decoding; tabular classifiers evaluate fixed decision paths without injecting random sampling noise.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q2',
          category: 'scenario',
          prompt:
            'A retail bank must score 200,000 loan applications monthly with auditable feature attribution and identical scores for identical applicant tables. Which stack fits?',
          options: [
            {
              id: 'a',
              label:
                'A Predictive Gradient Boosting or Random Forest model trained on structured historical credit and repayment tables.',
              explanation:
                'Correct. Tabular tree ensembles excel at structured risk scoring, deliver repeatable inference for regulatory audits, and run at low CPU latency.',
            },
            {
              id: 'b',
              label:
                'A conversational Transformer prompted with raw applicant JSON and asked to estimate a percentage chance of default.',
              explanation:
                'Incorrect. Prompted LLMs suffer from sampling variance, high token costs across 200,000 rows, and weak feature attribution for banking regulators.',
            },
            {
              id: 'c',
              label:
                'A Diffusion Model trained on historical loan agreements to synthesize visual risk heatmaps for every loan officer.',
              explanation:
                'Incorrect. Diffusion Models synthesize unstructured imagery rather than computing repeatable tabular default probabilities from applicant rows.',
            },
            {
              id: 'd',
              label:
                'An unsupervised K-Means clustering pipeline that assigns random loan approval thresholds without historical defaults.',
              explanation:
                'Incorrect. Credit scoring requires labeled historical repayment outcomes to estimate default probability accurately rather than unsupervised grouping.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q3',
          category: 'conceptual',
          prompt:
            'How do Transformer architectures and Diffusion Models differ in the way they generate unstructured artifacts?',
          options: [
            {
              id: 'a',
              label:
                'Transformers forecast tabular inventory via ARIMA lags, whereas Diffusion Models run Random Forests on text logs.',
              explanation:
                'Incorrect. ARIMA and Random Forests are classic Predictive AI methods, not Generative Transformer or Diffusion architectures.',
            },
            {
              id: 'b',
              label:
                'Transformers require strictly labeled binary classes, whereas Diffusion Models summarize multi-page legal PDFs.',
              explanation:
                'Incorrect. Transformers process unstructured text and code without binary labels, and Diffusion Models focus on image and media synthesis rather than PDF summaries.',
            },
            {
              id: 'c',
              label:
                'Transformers reverse Gaussian pixel noise iteratively, whereas Diffusion Models apply token attention to debug code.',
              explanation:
                'Incorrect. This swaps the two mechanisms: Diffusion Models learn to reverse added visual noise, whereas Transformers rely on token attention.',
            },
            {
              id: 'd',
              label:
                'Transformers weigh token relationships via attention for text, whereas Diffusion Models reverse visual noise for images.',
              explanation:
                'Correct. Transformers use attention mechanisms to generate text and code sequences, while Diffusion Models synthesize imagery by reversing iterative noise.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q4',
          category: 'scenario',
          prompt:
            'Your SaaS growth team manages 50,000 accounts and wants personalized retention emails only for high-risk subscribers without blowing the LLM budget. How should you architect it?',
          contextBox: {
            label: 'Budget Constraint',
            content:
              'Running a frontier LLM on all 50,000 accounts weekly costs $750 per run; only about 1,200 accounts actually sit at high churn risk.',
          },
          options: [
            {
              id: 'a',
              label:
                'Run an LLM over all 50,000 billing tables to estimate churn odds, then use ARIMA to write personalized email copy.',
              explanation:
                'Incorrect. This reverses each model role: ARIMA forecasts numeric time series and cannot draft personalized outreach emails.',
            },
            {
              id: 'b',
              label:
                'Score all 50,000 accounts with a Predictive model, then pass only high-risk accounts to Generative AI for drafting.',
              explanation:
                'Correct. Predictive scoring filters the 50,000 rows cheaply and repeatably so the Generative model only drafts tailored emails for the 1,200 flagged accounts.',
            },
            {
              id: 'c',
              label:
                'Train a Diffusion Model on quarterly usage spreadsheets so it renders custom retention banners for all 50,000 users.',
              explanation:
                'Incorrect. Diffusion Models do not score tabular churn probability, and sending retention offers to all 50,000 accounts wastes budget on healthy users.',
            },
            {
              id: 'd',
              label:
                'Keep Predictive scoring and Generative outreach completely disconnected so email prompts never receive risk factors.',
              explanation:
                'Incorrect. Passing the top predictive risk factors into the generative prompt is what makes the retention email specific and effective.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 02',
            },
          ],
        },
        {
          id: 'ai-c02-q5',
          category: 'anti-pattern',
          prompt:
            'A factory operations lead replaces an LSTM bearing-failure model with a zero-shot LLM prompt over raw vibration logs. What operational problem did they introduce?',
          options: [
            {
              id: 'a',
              label:
                'The LLM will refuse to process any unstructured maintenance notes written by technicians alongside the sensor feeds.',
              explanation:
                'Incorrect. LLMs handle unstructured maintenance notes well; the problem is asking a text generator to replace a structured time-series forecaster.',
            },
            {
              id: 'b',
              label:
                'The LLM will output overly rigid deterministic thresholds that ignore sudden spikes in bearing vibration frequency.',
              explanation:
                'Incorrect. LLMs are stochastic text generators rather than rigid deterministic threshold engines; the risk is inconsistent and costly scoring.',
            },
            {
              id: 'c',
              label:
                'They traded a fast repeatable time-series forecaster for a slower stochastic generator prone to numeric drift.',
              explanation:
                'Correct. Sequential sensor failure forecasting belongs to Time Series models like ARIMA or LSTMs; zero-shot LLMs add latency, token cost, and inconsistent estimates.',
            },
            {
              id: 'd',
              label:
                'Zero-shot prompting forces the plant to delete all historical sensor records before any new bearing alerts can fire.',
              explanation:
                'Incorrect. Prompting does not require deleting historical logs; the defect is choosing a Generative text model for a structured time-series task.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 02',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 03: Inside a Neuron ───
  {
    ...AI_COURSE_MAP[3],
    productBuilderWhy:
      'A single misaligned input scale or improperly encoded postal code can stall model training for weeks. Tracing one artificial neuron from feature prep to backpropagation equips you to ask sharp data-hygiene and experiment-tracking questions in model reviews.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'Forward Pass and Learning Loop Inside a Single Neuron',
      caption:
        'Click each stage to see how numeric inputs become a weighted signal, pass through a nonlinear gate, and update via loss feedback.',
      formula: 'z = w1·x1 + w2·x2 + w3·x3 + w4·x4 + b  →  output = activation(z)',
      nodes: [
        {
          id: 'c03-prep',
          label: '1. Feature Prep',
          sublabel: 'Scale Numeric · Encode IDs',
          badge: 'Input',
          tone: 'violet',
          detail:
            'Continuous metrics are scaled to comparable ranges (such as 0 to 1), while categorical IDs like postal codes use one-hot vectors or embeddings rather than raw numbers.',
        },
        {
          id: 'c03-sum',
          label: '2. Weighted Sum + Bias',
          sublabel: 'Learned Dials & Offset',
          badge: 'Linear',
          tone: 'sky',
          detail:
            'Each input multiplies its learned weight, then adds a bias offset (b) that shifts how easily the neuron fires across small or large feature values.',
        },
        {
          id: 'c03-act',
          label: '3. Nonlinear Activation',
          sublabel: 'ReLU [0, ∞) · Sigmoid (0, 1)',
          badge: 'Gate',
          tone: 'amber',
          detail:
            'ReLU passes positive values unchanged and zeroes negatives; Sigmoid squashes any sum into (0, 1). Nonlinearity stops stacked layers from collapsing into one line.',
        },
        {
          id: 'c03-layers',
          label: '4. Deep Layer Stack',
          sublabel: 'Hierarchical Features',
          badge: 'Network',
          tone: 'emerald',
          detail:
            'Outputs feed downstream layers so early neurons detect simple relationships and deeper layers combine them into complex visual, pricing, or language patterns.',
        },
        {
          id: 'c03-backprop',
          label: '5. Loss & Backprop',
          sublabel: 'Measure Error → Nudge Weights',
          badge: 'Train',
          tone: 'rose',
          detail:
            'A loss function scores prediction error; backpropagation computes each parameter gradient so optimization nudges weights downhill across tracked runs.',
        },
      ],
    },
    sections: [
      {
        id: 'c03-s1',
        heading: 'Feature Scaling and Categorical Encoding',
        badge: 'Data Hygiene',
        body: 'Neural networks consume floating-point vectors, not raw spreadsheets. Before numbers enter the first layer, engineers normalize continuous features onto a shared scale so a large unit like square footage does not overwhelm a small count like bathrooms. Equally important, categorical codes must never be treated as continuous numbers.',
        bullets: [
          'Continuous Normalization: Rescaling numeric metrics (such as square footage, bedrooms, or walkability scores) into a 0 to 1 or zero-mean range keeps parameter updates stable.',
          'Categorical Anti-Pattern: Normalizing a 5-digit Zip Code like 19104 into 0.77 implies that higher postal numbers mean "more" of a quantity, which injects false math.',
          'Proper Encoding: Geographic IDs and product SKUs are converted into one-hot indicator columns or learned dense embeddings before entering a neural layer.',
        ],
      },
      {
        id: 'c03-s2',
        heading: 'Weights, Bias, and Nonlinear Activation Functions',
        badge: 'Neuron Mechanics',
        body: 'Inside one neuron, weights act as learned importance multipliers and bias (b) shifts the firing threshold. After computing the weighted sum plus bias, an activation function applies a nonlinear curve that gives deep networks their expressive power.',
        bullets: [
          'Bias Parameter (b): Adds a constant offset so a neuron can still fire when feature values are near zero, or stay quiet until evidence crosses a threshold.',
          'Sigmoid Activation: Maps any real number into the bounded interval (0, 1), making it useful when the final output layer must represent a binary probability.',
          'ReLU Activation: Rectified Linear Unit computes max(0, z), returning 0 for negative sums and passing positive sums straight through over the unbounded range [0, infinity).',
          'Why Nonlinearity Matters: Without nonlinear activations, stacking ten or ten thousand linear layers mathematically collapses into a single flat linear equation.',
        ],
      },
      {
        id: 'c03-s3',
        heading: 'Worked Example: Tracing One Home-Pricing Neuron',
        badge: 'Hand Calculation',
        body: 'Trace a single neuron scoring a residential listing using four genuine continuous features scaled between 0 and 1: Square Footage (2,200 sq. ft. -> 0.65), Bedrooms (3 -> 0.43), Bathrooms (2 -> 0.40), and Walkability Score (77 out of 100 -> 0.77). Suppose training learned weights w = {0.9, 0.3, 0.2, 1.1} and bias b = -0.20.',
        bullets: [
          'Sq. Ft. (2,200) → Normalized 0.65 × Weight 0.9 → Contribution 0.585',
          'Bedrooms (3) → Normalized 0.43 × Weight 0.3 → Contribution 0.129',
          'Bathrooms (2) → Normalized 0.40 × Weight 0.2 → Contribution 0.080',
          'Walkability (77/100) → Normalized 0.77 × Weight 1.1 → Contribution 0.847',
          'Sum Plus Bias: 0.585 + 0.129 + 0.080 + 0.847 - 0.20 = 1.441; ReLU outputs 1.441 directly, while Sigmoid squashes 1.441 to 0.81.',
        ],
        callout: {
          label: 'Notice the Range Difference',
          text: 'For z = 1.441, ReLU outputs 1.441 (unbounded above zero) whereas Sigmoid outputs 0.81 (strictly bounded between 0 and 1).',
          tone: 'gold',
        },
      },
      {
        id: 'c03-s4',
        heading: 'How Training Works: Loss, Gradients, and Backpropagation',
        badge: 'Learning Loop',
        body: 'An untrained network starts with random weights and biases, so its first predictions are guesses. Training is an iterative loop that measures how wrong those guesses are and nudges millions of parameters to shrink future error.',
        bullets: [
          'Loss Function: Computes a single error number comparing the model prediction against the true historical outcome (for example, squared dollar error on a home sale).',
          'Backpropagation: Traces error backward from the output layer to every earlier weight and bias, calculating each parameter gradient (direction and slope of error).',
          'Gradient Descent Update: Subtracts a small step (controlled by the learning rate) along each gradient so the next training pass produces lower loss.',
          'Experiment Tracking: Teams log dataset versions, feature encodings, learning rates, and validation loss in tools like MLflow so Product Managers can compare candidate models objectively.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Own Feature Hygiene, Target Metrics, and Reproducible Experiment Tracking',
      rule: 'In model design reviews, verify that continuous inputs are scaled uniformly, categorical IDs are encoded rather than normalized as numbers, the loss function matches business cost, and every training run is logged for auditability before launch.',
      watchOut:
        'Approving a model trained on unscaled raw columns or numeric-encoded IDs like postal codes introduces silent bias and unstable training runs that fail when new regions or cohorts arrive.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c03-q1',
          category: 'anti-pattern',
          prompt:
            'A data pipeline normalizes 5-digit US Zip Codes (such as 19104) into a 0 to 1 continuous input alongside square footage. Why is this a feature-engineering bug?',
          options: [
            {
              id: 'a',
              label:
                'Neural networks reject floating-point decimals below 1.0 and require raw 5-digit integers for geographic lookups.',
              explanation:
                'Incorrect. Neural networks operate natively on floating-point decimals; the issue is treating a nominal category code as a continuous numeric magnitude.',
            },
            {
              id: 'b',
              label:
                'Scaling 5-digit postal codes saturates Sigmoid activations because normalized inputs still exceed the (0, 1) bound.',
              explanation:
                'Incorrect. Min-max scaling keeps values inside [0, 1]; the defect is not saturation, but implying false numeric order across nominal region codes.',
            },
            {
              id: 'c',
              label:
                'Backpropagation cannot compute partial weight gradients whenever a feature vector mixes integers with decimals.',
              explanation:
                'Incorrect. Once cast to floating-point tensors, backpropagation differentiates all numeric inputs; the flaw is semantic distortion of categorical IDs.',
            },
            {
              id: 'd',
              label:
                'Postal codes are categorical IDs, so scaling implies false numeric order rather than one-hot or learned embeddings.',
              explanation:
                'Correct. Zip Code 19104 is not numerically greater than 10001 in home value; categorical IDs must be one-hot encoded or mapped to learned embeddings.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q2',
          category: 'conceptual',
          prompt:
            'How does the output range of a ReLU activation function differ from a Sigmoid activation function when given a positive weighted sum like z = 1.441?',
          options: [
            {
              id: 'a',
              label:
                'Both ReLU and Sigmoid strictly compress every positive weighted sum into the bounded probability interval (0, 1).',
              explanation:
                'Incorrect. Only Sigmoid squashes inputs into (0, 1); ReLU passes positive values straight through without an upper ceiling.',
            },
            {
              id: 'b',
              label:
                'ReLU outputs over [0, infinity) passing 1.441 unchanged, whereas Sigmoid bounds every input inside (0, 1).',
              explanation:
                'Correct. ReLU computes max(0, z), which zeroes negative sums and preserves positive sums unbounded above zero, whereas Sigmoid bounds outputs strictly between 0 and 1.',
            },
            {
              id: 'c',
              label:
                'ReLU converts positive sums into negative loss gradients, whereas Sigmoid doubles the input value at every layer.',
              explanation:
                'Incorrect. ReLU never outputs negative values and Sigmoid never doubles values above 1; gradients are computed separately during backpropagation.',
            },
            {
              id: 'd',
              label:
                'Sigmoid passes values above 1.0 unchanged for regression, whereas ReLU clips every activation at exactly 0.50.',
              explanation:
                'Incorrect. This reverses their behavior: Sigmoid saturates near 1.0 and never exceeds it, while ReLU has no upper clip at 0.50.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q3',
          category: 'conceptual',
          prompt:
            'What happens mathematically if an engineer stacks 50 neural network layers but removes all nonlinear activation functions such as ReLU and Sigmoid?',
          options: [
            {
              id: 'a',
              label:
                'The network automatically discovers deeper nonlinear interactions because linear matrix math runs faster on GPUs.',
              explanation:
                'Incorrect. Faster matrix math does not add expressive power; removing nonlinearities eliminates the ability to curve decision boundaries.',
            },
            {
              id: 'b',
              label:
                'Every hidden neuron produces strictly bounded probabilities between 0 and 1, causing vanishing gradients immediately.',
              explanation:
                'Incorrect. Bounded probabilities come from Sigmoid activations, not linear layers; removing nonlinearities collapses all stacked layers into one linear equation.',
            },
            {
              id: 'c',
              label:
                'All 50 stacked layers mathematically collapse into a single linear equation unable to capture curved patterns.',
              explanation:
                'Correct. Any composition of linear functions simplifies to one linear function, so deep networks require nonlinear activations to model complex data.',
            },
            {
              id: 'd',
              label:
                'Each neuron automatically scales its own raw inputs into [0, 1] without requiring upstream feature normalization.',
              explanation:
                'Incorrect. Without bounded activations like Sigmoid, raw linear weighted sums can grow arbitrarily large and never self-normalize.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q4',
          category: 'conceptual',
          prompt:
            'In plain terms, what do the loss function and backpropagation accomplish during a neural network training loop?',
          options: [
            {
              id: 'a',
              label:
                'Loss measures prediction error against ground truth, and backpropagation traces each weight gradient to shrink it.',
              explanation:
                'Correct. The loss function quantifies error on each batch, and backpropagation assigns blame backward so gradient descent nudges weights and biases downhill.',
            },
            {
              id: 'b',
              label:
                'Loss normalizes raw input columns into [0, 1], and backpropagation selects the best learning rate automatically.',
              explanation:
                'Incorrect. Feature scaling happens in upstream data preparation, and learning-rate schedules are configured separately from gradient backpropagation.',
            },
            {
              id: 'c',
              label:
                'Loss freezes initial random weights during training, and backpropagation logs live inference latency in production.',
              explanation:
                'Incorrect. Training updates initial weights to reduce loss rather than freezing them, and production latency telemetry is separate from backpropagation.',
            },
            {
              id: 'd',
              label:
                'Loss computes the forward weighted sum z, and backpropagation replaces ReLU activations with Sigmoid layers.',
              explanation:
                'Incorrect. The forward pass computes z before loss evaluates error against labels, and backpropagation adjusts weights rather than swapping activation functions.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 03',
            },
          ],
        },
        {
          id: 'ai-c03-q5',
          category: 'scenario',
          prompt:
            'In the home-pricing neuron trace (w = {0.9, 0.3, 0.2, 1.1} for Sq. Ft., Bedrooms, Bathrooms, Walkability), a stakeholder asks what the bias term b = -0.20 does. How do you explain it?',
          contextBox: {
            label: 'Neuron Review',
            content:
              'A business stakeholder worries that "bias" inside the neuron math means the pricing model discriminates against certain neighborhoods.',
          },
          options: [
            {
              id: 'a',
              label:
                'It is a demographic fairness audit score that automatically blocks unfair neighborhood pricing before launch.',
              explanation:
                'Incorrect. Mathematical neuron bias is an additive offset, completely distinct from social or statistical dataset bias.',
            },
            {
              id: 'b',
              label:
                'It deletes the lowest-weighted feature (Bathrooms at 0.2) so the neuron skips unnecessary floating-point multiplies.',
              explanation:
                'Incorrect. Bias does not prune or delete features; all four inputs remain active in the weighted sum.',
            },
            {
              id: 'c',
              label:
                'It logs each training epoch into MLflow so engineers can roll back broken checkpoints after deployment.',
              explanation:
                'Incorrect. MLflow handles experiment tracking outside the model graph; bias is a learned numeric parameter inside each neuron.',
            },
            {
              id: 'd',
              label:
                'It adds a learned constant offset that shifts the neuron firing threshold independently of the four input values.',
              explanation:
                'Correct. Adding bias (b) shifts the activation curve left or right so the neuron can fire more easily or require stronger combined evidence.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 03',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 04: Synthetic Data Generation (SDG) ───
  {
    ...AI_COURSE_MAP[4],
    productBuilderWhy:
      'Domain fine-tuning stalls when legal blocks external APIs and subject-matter experts can only write 50 training examples. Synthetic Data Generation scales internal documents into auditable fine-tuning datasets, provided you separate local hosting from PII scrubbing and calibrate your Judge model.',
    diagram: {
      kind: 'pipeline-flow',
      title: 'The 4-Stage Synthetic Data Generation (SDG) Pipeline',
      caption:
        'Follow how raw internal files pass through layout parsing and PII scrubbing, human seed templates, LLM scaling, and calibrated Judge filtering.',
      formula: 'Parse & Scrub PII → Human Seed Q&A → LLM Scaling → Judge + Human Spot-Check',
      nodes: [
        {
          id: 'c04-parse',
          label: '1. Parse & Scrub PII',
          sublabel: 'Docling OCR + Redaction',
          badge: 'Stage 1',
          tone: 'violet',
          detail:
            'Convert complex PDFs and tables into structured JSON or Markdown via tools like IBM Docling, then run explicit PII redaction before any generator sees the text.',
        },
        {
          id: 'c04-seed',
          label: '2. Human Seed Q&A',
          sublabel: '50–100 Gold Pairs',
          badge: 'Stage 2',
          tone: 'sky',
          detail:
            'Domain experts write a compact set of Question and Answer pairs defining exact tone, refusal rules, citation format, and edge-case reasoning.',
        },
        {
          id: 'c04-scale',
          label: '3. LLM Scaling',
          sublabel: 'Seed + JSON → Thousands',
          badge: 'Stage 3',
          tone: 'amber',
          detail:
            'A generator LLM reads structured chunks alongside the seed examples to synthesize thousands of candidate training pairs, including rare edge scenarios.',
        },
        {
          id: 'c04-judge',
          label: '4. Judge + Human Audit',
          sublabel: 'Faithfulness · Relevance · Diversity',
          badge: 'Stage 4',
          tone: 'rose',
          detail:
            'A cross-family Judge LLM scores Faithfulness, Relevance, and Diversity, calibrated against a 5 to 10 percent human spot-check to catch self-preference bias.',
        },
      ],
    },
    sections: [
      {
        id: 'c04-s1',
        heading: 'When to Fine-Tune with Synthetic Data vs. Use RAG',
        badge: 'Architecture Choice',
        body: 'Before building a Synthetic Data Generation (SDG) pipeline, confirm that fine-tuning is the right tool. Retrieval-Augmented Generation (RAG, covered in Course 8) injects fresh documents at query time without retraining weights, whereas SDG plus fine-tuning bakes consistent behavior into a smaller, faster model.',
        bullets: [
          'Choose RAG First: When facts change weekly, legal requires verbatim source citations, or you only need question answering over living internal wikis.',
          'Choose SDG + Fine-Tuning: When you need a compact model to follow strict output schemas, domain taxonomy, specialized tone, or low-latency classification at scale.',
          'Combine Both: Teams often use SDG to fine-tune a small model to reason accurately over retrieved passages, pairing fast style adaptation with fresh RAG facts.',
        ],
      },
      {
        id: 'c04-s2',
        heading: 'Document Parsing, PII Scrubbing, and Human Seed Templates',
        badge: 'Stages 1 & 2',
        body: 'Fine-tuning on garbled PDF tables or unredacted customer records scales defects into model weights. Disciplined pipelines separate infrastructure locality from actual privacy sanitization.',
        bullets: [
          'Layout-Aware Parsing: Open-source tools such as IBM Docling combine Optical Character Recognition (OCR) and table structure analysis to export clean JSON or Markdown locally.',
          'Local Execution vs. PII Scrubbing: Running SDG inside your private network stops external vendor transfer, yet it does NOT remove Personally Identifiable Information (PII) by itself; an explicit redaction pass must strip names, IDs, and account numbers before generation.',
          'Manual Seed Data: Subject-matter experts craft 50 to 100 high-precision Question and Answer (Q&A) pairs that teach exact formatting, refusal boundaries, and domain terminology.',
        ],
        callout: {
          label: 'Privacy Boundary',
          text: 'Local hosting controls where compute runs; explicit PII redaction controls whether sensitive customer fields leak into fine-tuned model weights.',
          tone: 'sky',
        },
      },
      {
        id: 'c04-s3',
        heading: 'Scaling Generation and Calibrating the Judge Model',
        badge: 'Stages 3 & 4',
        body: 'In Stage 3, a generator LLM pairs parsed source chunks with the human seed template to synthesize thousands of Q&A pairs, including rare compliance edge cases absent from production logs. In Stage 4, a Judge LLM filters weak pairs before training.',
        bullets: [
          'Faithfulness: Verifies that every claim and numeric figure in the synthetic answer is strictly supported by the source chunk.',
          'Relevance and Diversity: Checks that answers address the question directly while avoiding repetitive templates that cause overfitting.',
          'Judge Self-Preference Bias: LLM judges systematically favor outputs written by their own model family and reward verbose replies over accurate concise ones.',
          'Human Spot-Check Calibration: Use a different model family for the Judge than the generator, and have domain experts audit 5 to 10 percent of scored pairs to verify Judge agreement before training.',
        ],
      },
      {
        id: 'c04-s4',
        heading: 'Worked Example: Building a 2,500-Pair Insurance Claims Dataset',
        badge: 'Pipeline Artifact',
        body: 'An insurance Product Manager needs a fast local 8-billion-parameter model to classify and explain policy exclusions without sending claimant data to external APIs. The team builds a version-controlled SDG pipeline as testable code.',
        bullets: [
          'Stage 1 Output: 40 policy manuals (1,800 pages) parsed locally with Docling into 620 structured JSON sections, followed by automated PII scrubbing that replaces 142 sample policyholder names and claim numbers.',
          'Stage 2 Output: Claims adjusters author 60 gold Q&A seed pairs covering standard approvals, deductibles, and 15 rare flood-exclusion edge cases.',
          'Stage 3 Output: A generator LLM expands the 620 JSON sections and 60 seeds into 3,400 candidate Q&A pairs.',
          'Stage 4 Gate: A cross-family Judge drops 900 pairs (610 failed Faithfulness on invented deductible figures, 290 failed Diversity); adjusters spot-check 150 kept pairs and confirm 94 percent agreement, yielding 2,500 versioned training pairs.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Treat Synthetic Data as a Redacted, Calibrated, Version-Controlled Pipeline',
      rule: 'Use RAG when facts change rapidly; use SDG fine-tuning when you need compact models with strict behavior. Always parse layouts accurately, run explicit PII redaction separate from local hosting, and calibrate cross-family Judge filters with human spot-checks.',
      watchOut:
        'Feeding unverified synthetic pairs straight into training, or assuming local execution alone removes PII, bakes hallucinated figures and memorized customer identifiers into model weights.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c04-q1',
          category: 'anti-pattern',
          prompt:
            'An engineering lead argues that running Synthetic Data Generation on local company GPUs automatically guarantees the fine-tuned model contains zero customer PII. What is the flaw?',
          options: [
            {
              id: 'a',
              label:
                'Local hosting blocks external transfer, yet unredacted customer names and IDs can still leak into training pairs.',
              explanation:
                'Correct. Local execution controls infrastructure perimeter, not data content; an explicit PII scrubbing pass is still required so sensitive identifiers do not leak into fine-tuned weights.',
            },
            {
              id: 'b',
              label:
                'Local GPUs cannot run open-source parsers like IBM Docling, forcing teams to upload raw PDFs to public cloud endpoints.',
              explanation:
                'Incorrect. Docling runs locally on commodity CPU or GPU hardware; the privacy gap is skipping explicit PII redaction on the parsed text.',
            },
            {
              id: 'c',
              label:
                'Running models locally disables Stage 4 Judge scoring, so every synthetic pair bypasses Faithfulness evaluation.',
              explanation:
                'Incorrect. Judge models can run locally or in private VPCs; the error is equating network locality with PII removal.',
            },
            {
              id: 'd',
              label:
                'Local fine-tuning requires replacing all structured JSON sections with unparsed scanned images to protect privacy.',
              explanation:
                'Incorrect. Unparsed scans degrade training quality and still contain embedded PII; clean parsing plus explicit redaction is the right sequence.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q2',
          category: 'scenario',
          prompt:
            'Your team uses the exact same LLM family to generate 5,000 synthetic Q&A pairs and to act as the automated Judge, with zero human review. What risk threatens dataset quality?',
          options: [
            {
              id: 'a',
              label:
                'The generator will refuse to read Docling JSON files unless a different OCR library parses the source tables first.',
              explanation:
                'Incorrect. Docling JSON compatibility is unrelated to Judge evaluation bias; the defect is uncalibrated self-evaluation.',
            },
            {
              id: 'b',
              label:
                'The pipeline will lose version control and become unable to reproduce the same 5,000 pairs on subsequent code runs.',
              explanation:
                'Incorrect. Reproducibility depends on pinned code, prompts, and seeds, whereas using one model to judge itself creates scoring bias.',
            },
            {
              id: 'c',
              label:
                'Judge self-preference bias passes weak answers unless cross-family judges and human audits calibrate scoring.',
              explanation:
                'Correct. LLM judges favor their own model family and verbose phrasing; pairing a cross-family Judge with a 5 to 10 percent human spot-check catches silent scoring drift.',
            },
            {
              id: 'd',
              label:
                'Fine-tuning will automatically switch into Retrieval-Augmented Generation mode and ignore all 5,000 synthetic pairs.',
              explanation:
                'Incorrect. Fine-tuning updates model weights directly from the dataset and does not switch to RAG; the risk is training on biased, weakly filtered pairs.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q3',
          category: 'scenario',
          prompt:
            'Your synthetic generator produced 3,400 insurance Q&A pairs. Questions vary well and stay on topic, yet several answers invent deductible amounts absent from the policy manuals. Which Judge metric catches this?',
          contextBox: {
            label: 'Quality Audit',
            content:
              'Answers read smoothly and directly address the prompt, but numeric deductible thresholds do not appear in the parsed source JSON.',
          },
          options: [
            {
              id: 'a',
              label:
                'Diversity, because invented deductible numbers indicate the generator reused identical question phrasing across chunks.',
              explanation:
                'Incorrect. Diversity measures variety in question structure and topic coverage, not whether numeric claims match the source document.',
            },
            {
              id: 'b',
              label:
                'Faithfulness, because it verifies whether every claim and number in the answer is strictly grounded in the source text.',
              explanation:
                'Correct. Faithfulness checks factual grounding against the original parsed chunk, filtering out hallucinated deductible numbers before fine-tuning.',
            },
            {
              id: 'c',
              label:
                'Relevance, because any answer containing an invented deductible figure automatically fails to address the user question.',
              explanation:
                'Incorrect. Relevance checks whether the reply addresses the question; an answer can look highly relevant while fabricating policy figures.',
            },
            {
              id: 'd',
              label:
                'PII Redaction, because deductible dollar amounts are treated as personal customer identifiers and stripped automatically.',
              explanation:
                'Incorrect. PII redaction strips personal identifiers like names and claim numbers, not general policy deductible clauses.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q4',
          category: 'scenario',
          prompt:
            'A Product Manager wants an internal assistant that answers questions over HR policies updated every Friday and must cite exact page numbers. Should they build an SDG fine-tuning pipeline or RAG?',
          options: [
            {
              id: 'a',
              label:
                'SDG fine-tuning, because retraining model weights every Friday is cheaper and preserves verbatim page citations better.',
              explanation:
                'Incorrect. Retraining weights weekly for changing facts is expensive, and fine-tuned weights do not guarantee verbatim live citations.',
            },
            {
              id: 'b',
              label:
                'SDG fine-tuning without a Judge, because removing Stage 4 lets the team retrain weights fast enough for weekly edits.',
              explanation:
                'Incorrect. Skipping the Judge degrades model quality and still picks the wrong architecture for rapidly changing source facts.',
            },
            {
              id: 'c',
              label:
                'Docling OCR alone without any retrieval or generation model, because JSON exports answer employee HR questions directly.',
              explanation:
                'Incorrect. Docling parses unstructured files into structured JSON or Markdown; an application still needs retrieval and a model to answer questions.',
            },
            {
              id: 'd',
              label:
                'RAG, because retrieval handles weekly document updates and exact source citations without repeatedly retraining weights.',
              explanation:
                'Correct. RAG excels when knowledge changes frequently and requires verbatim citations, whereas SDG fine-tuning targets stable tone, schemas, or compact task behavior.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 04',
            },
          ],
        },
        {
          id: 'ai-c04-q5',
          category: 'conceptual',
          prompt:
            'Why do teams invest subject-matter expert time authoring 50 to 100 manual seed Q&A pairs in Stage 2 instead of prompting the generator LLM directly on raw parsed JSON?',
          options: [
            {
              id: 'a',
              label:
                'Seed pairs anchor desired tone, output format, refusal boundaries, and domain style before Stage 3 scales volume.',
              explanation:
                'Correct. Without gold human seeds, a generator LLM drifts into generic phrasing and misses domain-specific refusal rules or formatting standards.',
            },
            {
              id: 'b',
              label:
                'Manual seed pairs replace Stage 3 entirely because 60 examples are sufficient to fine-tune a domain model from scratch.',
              explanation:
                'Incorrect. Sixty examples rarely provide enough coverage on their own; Stage 3 scales the seed template into thousands of diverse training pairs.',
            },
            {
              id: 'c',
              label:
                'Seed pairs automatically scrub customer PII from upstream PDFs so engineers can skip explicit redaction in Stage 1.',
              explanation:
                'Incorrect. Seed templates define target Q&A behavior; PII scrubbing is a separate Stage 1 privacy step applied to parsed documents.',
            },
            {
              id: 'd',
              label:
                'Seed pairs eliminate self-preference bias in Stage 4 so the team never needs a human spot-check after Judge scoring.',
              explanation:
                'Incorrect. Human seeds guide generation quality, but Stage 4 still needs cross-family judges and human spot-checks to verify output faithfulness.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 04',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 05: Neuro-Symbolic AI ───
  {
    ...AI_COURSE_MAP[5],
    productBuilderWhy:
      'High confidence scores from a vision or language model do not prove logical compliance, and regulators rarely accept opaque weights as proof. Neuro-Symbolic AI pairs neural extraction with formal rules, provided you budget for symbol grounding and ongoing rule maintenance.',
    diagram: {
      kind: 'layered-stack',
      title: 'The Neuro-Symbolic Execution Stack',
      caption:
        'Trace how messy inputs move from neural perception through symbol grounding into formal First-Order Logic validation and belief revision.',
      formula: 'Neural Extraction → Grounded Predicates → First-Order Logic Solver → Audited Verdict',
      connectors: true,
      nodes: [
        {
          id: 'c05-neural',
          label: '1. Neural Perception Layer',
          sublabel: 'Messy Text, Pixels & Signals',
          badge: 'Extract',
          tone: 'sky',
          detail:
            'Reads unstructured invoices, contracts, or sensor feeds to estimate candidate attributes and confidence scores where hand-coded parsers break.',
        },
        {
          id: 'c05-grounding',
          label: '2. Symbol-Grounding Bridge',
          sublabel: 'Continuous Vectors → Discrete Predicates',
          badge: 'Risk Point',
          tone: 'amber',
          detail:
            'Maps noisy neural outputs onto typed logical symbols (such as CounterpartyJurisdiction). Upstream extraction errors silently corrupt downstream logic if thresholds are loose.',
        },
        {
          id: 'c05-fol',
          label: '3. Symbolic Rule Engine (FOL)',
          sublabel: 'IF ... THEN Constraints',
          badge: 'Verify',
          tone: 'violet',
          detail:
            'Evaluates First-Order Logic rules over grounded predicates, guaranteeing consistent policy enforcement and an exact proof trace of which clauses fired.',
        },
        {
          id: 'c05-revision',
          label: '4. Belief Revision & Rule Ops',
          sublabel: 'Explicit Updates vs. Retraining',
          badge: 'Maintain',
          tone: 'emerald',
          detail:
            'Updates formal rules directly when regulations or exceptions change, avoiding million-row retraining while requiring disciplined rule-base engineering.',
        },
      ],
    },
    sections: [
      {
        id: 'c05-s1',
        heading: 'Why Pure Neural and Pure Symbolic Systems Fail Alone',
        badge: 'Two Blind Spots',
        body: 'Classic Symbolic AI and modern Neural Networks fail in mirror-image ways. A pure rule engine enforces strict logic yet shatters when reality bends outside its templates. A pure neural network handles messy sensory variation yet memorizes correlations without proving why a verdict holds.',
        bullets: [
          'Pure Symbolic Limit: A rigid rule stating "if it has leaves and a stem, then it is a plant" fails to classify a desert cactus because no human encoded every botanical exception.',
          'Pure Neural Limit: A vision network trained on photos develops statistical intuition, yet it can misclassify a realistic plastic toy plant and cannot cite a verifiable compliance rule.',
          'Product Implication: In regulated domains such as banking compliance, contract review, or clinical screening, opaque correlations fail audit requirements.',
        ],
      },
      {
        id: 'c05-s2',
        heading: 'The Symbol-Grounding Problem and Hybrid Architecture',
        badge: 'Hardest Seam',
        body: 'Neuro-Symbolic AI connects a neural layer for perception to a symbolic solver using First-Order Logic (FOL) for reasoning. The hardest engineering challenge sits at the boundary between them, known as the symbol-grounding problem.',
        bullets: [
          'Symbol-Grounding Problem: Converting continuous, noisy neural activations (pixels, embeddings, or extracted text spans) into clean, trustworthy discrete predicates for the logic solver.',
          'Error Propagation Reality: Neuro-Symbolic AI does not magically defeat heavy visual noise; if heavy graffiti fools a neural detector into missing an octagon, the logic layer receives the wrong symbol and still fails.',
          'Guardrail Design: Product Managers mitigate grounding errors by setting confidence thresholds that route ambiguous extractions to human review instead of forcing a false binary symbol.',
        ],
      },
      {
        id: 'c05-s3',
        heading: 'Worked Example: First-Order Logic Rule for Wire Compliance',
        badge: 'FOL Artifact',
        body: 'Consider a cross-border payments team screening unstructured wire memos and vendor PDFs for anti-money-laundering holds. A neural extractor reads messy invoices and emits structured predicates; a First-Order Logic solver enforces the compliance policy.',
        bullets: [
          'Neural Extraction Output: TransactionAmount(tx_409, 14500), CounterpartyJurisdiction(tx_409, HighRisk), VerifiedBeneficiary(tx_409, False).',
          'First-Order Logic Rule: IF TransactionAmount(t) > 10000 AND CounterpartyJurisdiction(t, HighRisk) AND NOT VerifiedBeneficiary(t) THEN HoldForCompliance(t).',
          'Auditable Trace: The solver outputs HoldForCompliance(tx_409) and logs the exact three predicates that triggered the hold, giving regulators a reproducible proof rather than a black-box score.',
          'Grounding Fallback: If the neural extractor scores CounterpartyJurisdiction below 0.85 confidence due to a smudged scan, the workflow escalates tx_409 to an analyst before running the rule.',
        ],
        callout: {
          label: 'Accountability Split',
          text: 'Humans own governance, ethics, and legal accountability; symbolic rules provide deterministic constraint enforcement and audit trails.',
          tone: 'violet',
        },
      },
      {
        id: 'c05-s4',
        heading: 'Belief Revision, Maintenance Costs, and When to Skip It',
        badge: 'Honest Trade-Offs',
        body: 'A common error in AI decks is calling symbolic rule updates "Meta-Learning." In machine learning, Meta-Learning means learning to learn across many tasks so a model adapts fast to new tasks. Updating a formal rule base when an exception appears is actually belief revision or Inductive Logic Programming (ILP).',
        bullets: [
          'Belief Revision Example: When a knowledge base assumes all mammals have fur and encounters a whale, engineers or ILP tools revise the rule to require lungs and live birth. That update avoids retraining a neural network on millions of photos.',
          'Hidden Maintenance Cost: Symbolic rule bases accumulate conflicting clauses, edge-case overrides, and schema drift over time, requiring dedicated domain engineers and regression test suites.',
          'When to Skip Neuro-Symbolic AI: Avoid building a formal logic solver for casual chat, creative marketing copy, or fast-moving consumer taxonomies where a standard LLM or tabular classifier costs far less to maintain.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Use Neuro-Symbolic AI Only Where Auditable Rules Justify Maintenance Cost',
      rule: 'Pair neural perception with First-Order Logic when regulations require deterministic constraint checks and proof traces; invest in symbol-grounding thresholds and rule-base testing; use simpler ML or LLMs when audit proofs are unnecessary.',
      watchOut:
        'Assuming a symbolic layer fixes upstream neural perception errors, or underestimating the engineering cost of keeping hundreds of formal rules conflict-free, turns hybrid pilots into brittle maintenance traps.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c05-q1',
          category: 'conceptual',
          prompt:
            'What is the symbol-grounding problem in a Neuro-Symbolic architecture, and why must Product Managers plan for it?',
          options: [
            {
              id: 'a',
              label:
                'It is the GPU memory overhead caused by running First-Order Logic rules inside a Transformer attention layer.',
              explanation:
                'Incorrect. First-Order Logic solvers run as symbolic reasoning engines separate from GPU attention layers; symbol grounding is a mapping accuracy problem.',
            },
            {
              id: 'b',
              label:
                'It is the legal restriction preventing human compliance analysts from viewing which symbolic clauses triggered a hold.',
              explanation:
                'Incorrect. Symbolic solvers specifically improve auditability by exposing which clauses fired; symbol grounding concerns upstream feature-to-symbol conversion.',
            },
            {
              id: 'c',
              label:
                'It is the challenge of mapping noisy neural extractions onto discrete symbols without passing bad predicates onward.',
              explanation:
                'Correct. If the neural extractor misreads a smudged invoice or occluded sign, it passes a false predicate to the logic layer, causing an accurately executed rule to reach the wrong verdict.',
            },
            {
              id: 'd',
              label:
                'It is the inability of symbolic logic engines to evaluate numeric inequalities like TransactionAmount greater than 10000.',
              explanation:
                'Incorrect. Symbolic rule engines evaluate numeric comparisons cleanly; the bottleneck is reliably extracting the right numbers from messy real-world inputs.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q2',
          category: 'conceptual',
          prompt:
            'A vendor claims their system uses "Meta-Learning" because engineers can edit a formal rule from "mammals have fur" to handle whales without retraining. What is the accurate term?',
          options: [
            {
              id: 'a',
              label:
                'Self-Supervised Pre-Training, because editing one logical predicate updates billions of Transformer attention weights.',
              explanation:
                'Incorrect. Self-Supervised Pre-Training learns statistical weights from raw unlabeled text rather than revising explicit symbolic rules.',
            },
            {
              id: 'b',
              label:
                'Backpropagation, because changing a biological rule computes loss gradients backward through a First-Order Logic tree.',
              explanation:
                'Incorrect. Backpropagation updates continuous neural weights via calculus gradients, not discrete logical definitions in a knowledge base.',
            },
            {
              id: 'c',
              label:
                'Dimensionality Reduction, because compressing biological traits removes exceptions from the symbolic knowledge base.',
              explanation:
                'Incorrect. Dimensionality Reduction compresses high-dimensional numeric features and does not handle symbolic exception updates.',
            },
            {
              id: 'd',
              label:
                'Belief revision or Inductive Logic Programming, whereas Meta-Learning means learning to learn across multiple tasks.',
              explanation:
                'Correct. Updating explicit logical definitions to accommodate an exception is belief revision (or ILP); Meta-Learning refers to training models to adapt rapidly across tasks.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q3',
          category: 'scenario',
          prompt:
            'In the wire-transfer compliance system, a smudged PDF scan causes the neural extractor to emit CounterpartyJurisdiction with only 0.58 confidence. What should happen next?',
          contextBox: {
            label: 'Compliance Policy',
            content:
              'The First-Order Logic rule holds transfers above $10,000 to HighRisk jurisdictions without a verified beneficiary. Grounding threshold is 0.85.',
          },
          options: [
            {
              id: 'a',
              label:
                'Escalate the wire to a human compliance analyst before running the rule, preventing a low-confidence symbol from misfiring.',
              explanation:
                'Correct. Routing sub-threshold extractions (0.58 < 0.85) to human review stops uncertain perception outputs from silently corrupting deterministic symbolic logic.',
            },
            {
              id: 'b',
              label:
                'Force the neural score up to 1.0 automatically because First-Order Logic solvers always self-correct upstream OCR mistakes.',
              explanation:
                'Incorrect. Logic solvers trust the predicates they receive; forcing a low-confidence guess into a hard symbol creates false holds or missed violations.',
            },
            {
              id: 'c',
              label:
                'Retrain the entire neural extractor from scratch on 1 million new invoices before allowing that single wire to proceed.',
              explanation:
                'Incorrect. Retraining on a million rows for one smudged scan is operationally impossible; a confidence escalation gate resolves the case immediately.',
            },
            {
              id: 'd',
              label:
                'Delete the First-Order Logic rule permanently and let the neural extractor approve or block international wires directly.',
              explanation:
                'Incorrect. Dropping the symbolic layer eliminates the auditable regulatory proof trace that motivated the hybrid design in the first place.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q4',
          category: 'scenario',
          prompt:
            'A consumer startup wants an AI feature to suggest casual weekend dinner recipes from pantry photos. Should the Product Manager invest in a Neuro-Symbolic FOL rule engine?',
          options: [
            {
              id: 'a',
              label:
                'Yes, because every computer vision feature requires formal First-Order Logic proofs to recognize ingredients accurately.',
              explanation:
                'Incorrect. Pure vision models and multimodal LLMs recognize pantry ingredients well without formal logic solvers, and recipes require no regulatory proof.',
            },
            {
              id: 'b',
              label:
                'No, because authoring and maintaining formal symbolic rules adds heavy engineering overhead unnecessary for casual recipes.',
              explanation:
                'Correct. Neuro-Symbolic systems carry real rule-maintenance and testing costs; they pay off in regulated, audit-heavy workflows, not casual consumer inspiration.',
            },
            {
              id: 'c',
              label:
                'Yes, because symbolic rules are free to maintain once written and automatically adapt to new cuisines without edits.',
              explanation:
                'Incorrect. Symbolic rule bases require ongoing engineering, conflict resolution, and updates whenever domain taxonomies evolve.',
            },
            {
              id: 'd',
              label:
                'No, because First-Order Logic engines can only process financial wire transfers and refuse to accept food predicates.',
              explanation:
                'Incorrect. First-Order Logic can represent any domain predicates; the reason to skip it here is unfavorable maintenance cost relative to low stakes.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 05',
            },
          ],
        },
        {
          id: 'ai-c05-q5',
          category: 'anti-pattern',
          prompt:
            'A stakeholder slide claims: "Neuro-Symbolic AI owns Ethics and Governance while humans bring Creativity." What is wrong with that responsibility split?',
          options: [
            {
              id: 'a',
              label:
                'Symbolic solvers cannot enforce deterministic constraints, so neural weights must own legal compliance instead.',
              explanation:
                'Incorrect. Symbolic solvers excel at deterministic constraint checks; the flaw is assigning moral and legal governance ownership to software.',
            },
            {
              id: 'b',
              label:
                'Human teams should never write explicit rules because manual constraints always reduce system auditability.',
              explanation:
                'Incorrect. Explicit human-authored rules increase auditability in high-stakes domains by recording why a decision fired.',
            },
            {
              id: 'c',
              label:
                'Pure neural models already prove ethical compliance through high confidence scores without needing human sign-off.',
              explanation:
                'Incorrect. High neural confidence scores reflect statistical correlation, not ethical judgment or auditable legal reasoning.',
            },
            {
              id: 'd',
              label:
                'Humans own governance, ethics, and accountability, whereas symbolic rules supply auditable constraint enforcement.',
              explanation:
                'Correct. Software cannot hold ethical or legal accountability; organizations own governance and use symbolic rules as verifiable enforcement tools.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 05',
            },
          ],
        },
      ],
    },
  },

  // ─── COURSE 06: Calibrated Decision Engines: Jev & RLCD ───
  {
    ...AI_COURSE_MAP[6],
    productBuilderWhy:
      'Routing every support ticket or policy check through a conversational Large Language Model burns tokens, adds multi-second latency, and returns uncalibrated confidence guesses. Calibrated decision engines and compact encoder classifiers let you split fast routing gates from heavyweight generation.',
    diagram: {
      kind: 'comparison-matrix',
      title: 'Auto-Regressive LLMs vs. Calibrated Decision Engines',
      caption:
        'Compare sequential token generators against single-pass calibrated decision engines across execution pass, speed, calibration, and stack role.',
      leftColumnTitle: 'Auto-Regressive LLMs (RLHF / RLVR)',
      rightColumnTitle: 'Calibrated Decision Engines (Jev / Laya · RLCD)',
      rows: [
        {
          dimension: 'Execution Pass',
          left: 'Sequential token-by-token generation where each output token depends on all prior tokens.',
          right: 'Single forward pass over input state and typed criteria without generating prose.',
          tone: 'sky',
        },
        {
          dimension: 'Latency Profile',
          left: '3 to 300+ seconds on multi-item screening (8.7 s for 50 botanical items on Opus 5).',
          right: '70 to 500 ms hosted (0.5 s for 50 items, 17.4x faster); 30 to 50 ms locally on Laya.',
          tone: 'emerald',
        },
        {
          dimension: 'Calibration',
          left: 'Verbalized confidence is often overconfident and poorly matched to real error rates.',
          right: 'Trained with strictly proper scoring rules so 0.80 confidence matches ~80% true rate.',
          tone: 'amber',
        },
        {
          dimension: 'Best Product Role',
          left: 'Open-ended synthesis, multi-step coding, document drafting, and complex reasoning.',
          right: 'High-volume triage, guardrail gating, intent routing, and threshold-based escalation.',
          tone: 'violet',
        },
      ],
      nodes: [
        {
          id: 'c06-autoreg',
          label: 'Auto-Regressive LLMs',
          sublabel: 'RLHF Chat & RLVR Reasoning',
          badge: 'System 2',
          tone: 'rose',
          detail:
            'Frontier models tuned via RLHF for chat and RLVR for verifiable coding/math proofs excel at deep generation, yet pay heavy sequential latency on simple routing.',
        },
        {
          id: 'c06-rlcd',
          label: 'RLCD Decision Engines',
          sublabel: 'Jev (Hosted) · Laya (421M ModernBERT)',
          badge: 'System 1',
          tone: 'emerald',
          detail:
            'Reinforcement Learning for Calibrated Decisions optimizes proper scoring rules (like Brier score) so probabilities support safe automated escalation thresholds.',
        },
        {
          id: 'c06-primitives',
          label: 'Typed Decision Primitives',
          sublabel: 'Choice · Score · Boolean (Noul)',
          badge: 'API Shape',
          tone: 'sky',
          detail:
            'Replaces fragile regex parsing with typed outputs: Choice (option distribution), Score (ordered scale), and Noul (calibrated 0.0 to 1.0 truth probability).',
        },
        {
          id: 'c06-alternatives',
          label: 'Practical Alternatives',
          sublabel: 'Fine-Tuned Encoders & Scaling',
          badge: 'Trade-Offs',
          tone: 'amber',
          detail:
            'Teams can also compare Jev and Laya against fine-tuned DeBERTa or ModernBERT classifiers with temperature scaling, or small LLM logprobs when labeled data already exists.',
        },
      ],
    },
    sections: [
      {
        id: 'c06-s1',
        heading: 'Auto-Regressive Bottlenecks and Probability Calibration',
        badge: 'Core Concepts',
        body: 'Frontier language models are auto-regressive, meaning they generate output one token at a time where each new token depends on everything emitted before it. Since 2022, labs optimized these models via Reinforcement Learning from Human Feedback (RLHF) for fluent chat and Reinforcement Learning with Verifiable Rewards (RLVR) for coding and math proofs, leaving fast operational routing underserved.',
        bullets: [
          'What Calibration Means: A model is calibrated when its predicted probabilities match observed reality; across 100 tickets scored at 0.80 probability of billing intent, roughly 80 should actually be billing issues.',
          'Why LLMs Miscalibrate: Asking a chat-tuned LLM to print "confidence: 95%" produces verbalized prose guesses that often stay overconfident even when the answer is wrong.',
          'Sequential Tax: Running an auto-regressive model across 50 items forces repeated token generation, creating multi-second waits and unnecessary token spend.',
        ],
      },
      {
        id: 'c06-s2',
        heading: 'RLCD, Typed Primitives, and Single-Pass Encoders',
        badge: 'Decision Engines',
        body: 'TypeSafe AI introduced Jev using Reinforcement Learning for Calibrated Decisions (RLCD), and open-source contributors released Laya (built on 421-million-parameter ModernBERT) under Apache 2.0. Rather than generating prose sequentially, encoder-based decision models evaluate the input and criteria in a single forward pass.',
        bullets: [
          'Proper Scoring Rules: RLCD trains models with strictly proper scoring rules such as the Brier score or log loss, penalizing overconfident wrong answers heavily.',
          'Choice Primitive: Evaluates an input against declared categories and returns a calibrated probability distribution summing to 1.0 across all options.',
          'Score Primitive: Places an item along an ordered numeric scale (such as severity 1 to 5) alongside calibrated uncertainty.',
          'Boolean Primitive (Noul): Evaluates a single true/false proposition and outputs a direct calibrated truth probability between 0.0 and 1.0.',
        ],
      },
      {
        id: 'c06-s3',
        heading: 'Worked Example: Moderation Gate Latency and Thresholds',
        badge: 'Benchmark & Routing',
        body: 'In TypeSafe AI published benchmarks sorting 50 botanical items, an auto-regressive frontier model (Claude Opus 5) took 8.7 seconds writing answers, whereas Jev finished in 0.5 seconds (8.7 divided by 0.5 equals 17.4x faster). Here is how a trust-and-safety Product Manager applies a calibrated Noul gate to medical-advice moderation.',
        bullets: [
          'Auto-Hold Band (p >= 0.90): Posts scoring 0.90 or higher for policy violation are held automatically before publication, because calibrated 0.90 confidence means at most 10 percent false positives.',
          'Human Review Band (0.50 <= p < 0.90): Borderline posts route to trust-and-safety moderators, focusing human hours strictly on genuinely uncertain cases.',
          'Auto-Publish Band (p < 0.50): Low-risk posts publish in under 100 milliseconds without waiting on a multi-second generative call.',
          'Escalation Split: Only flagged disputes requiring custom policy explanations invoke a frontier LLM to draft user appeal replies.',
        ],
        callout: {
          label: 'Math Check',
          text: '8.7 seconds divided by 0.5 seconds is 17.4x faster. Always verify vendor benchmark ratios and test them on your own domain distribution.',
          tone: 'sky',
        },
      },
      {
        id: 'c06-s4',
        heading: 'Balanced Comparison: Alternatives and Limits',
        badge: 'Vendor Neutrality',
        body: 'Hosted RLCD APIs like Jev are not the only path to fast calibrated routing. Product Managers should weigh vendor lock-in, labeling cost, and task flexibility against established open-source alternatives.',
        bullets: [
          'Fine-Tuned Compact Classifiers: If you already hold 2,000 labeled tickets, fine-tuning ModernBERT or DeBERTa with post-hoc temperature scaling or Platt scaling often matches accuracy at lower hosting cost.',
          'Small LLM Logprobs: Extracting token log-probabilities from a compact open-weight LLM with temperature scaling works well when criteria change daily and zero-shot flexibility matters.',
          'Hard Limits of Decision Engines: Encoder decision models cannot write summaries, draft code, or synthesize open-ended research; they complement frontier models inside a horizontally diversified stack.',
        ],
      },
    ],
    productDecisionTakeaway: {
      heading: 'Pair Sub-Second Calibrated Gates with Frontier Models Only Where Generation Pays',
      rule: 'Use calibrated single-pass decision models (RLCD engines like Jev/Laya or fine-tuned temperature-scaled encoders) for high-volume routing, triage, and moderation thresholds; reserve auto-regressive frontier models for open-ended reasoning and writing.',
      watchOut:
        'Wiring automated escalation thresholds to verbalized LLM confidence numbers ("rate your certainty from 0 to 100") silently breaks moderation and routing SLAs because chat-tuned prose scores are poorly calibrated.',
    },
    quiz: {
      passingPercentage: 80,
      questions: [
        {
          id: 'ai-c06-q1',
          category: 'conceptual',
          prompt:
            'A Product Manager says a classifier is "well calibrated" at the 0.80 confidence level. What concrete empirical behavior does that statement guarantee?',
          options: [
            {
              id: 'a',
              label:
                'Every single prediction scored at 0.80 will execute in 80 milliseconds or less on local CPU hardware.',
              explanation:
                'Incorrect. Calibration measures how closely predicted probabilities match actual outcome frequencies, not inference latency in milliseconds.',
            },
            {
              id: 'b',
              label:
                'Across 100 predictions assigned 0.80 probability, roughly 80 of those cases actually turn out to be true.',
              explanation:
                'Correct. Probability calibration means predicted confidence matches real-world frequency, enabling teams to set trustworthy automation thresholds.',
            },
            {
              id: 'c',
              label:
                'The model achieves at least 80 percent token compression compared to an auto-regressive frontier LLM prompt.',
              explanation:
                'Incorrect. Token compression relates to prompt efficiency, whereas probability calibration measures the honesty of confidence scores.',
            },
            {
              id: 'd',
              label:
                'At least 80 percent of the training dataset was written by human labelers rather than synthetic pipelines.',
              explanation:
                'Incorrect. Dataset composition is separate from calibration; a model is calibrated when its output probabilities align with observed hit rates.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q2',
          category: 'conceptual',
          prompt:
            'How does Reinforcement Learning for Calibrated Decisions (RLCD) differ from RLHF and RLVR in its optimization objective?',
          options: [
            {
              id: 'a',
              label:
                'RLCD optimizes strictly proper scoring rules for honest probabilities rather than chat preference or coding proofs.',
              explanation:
                'Correct. RLHF targets conversational helpfulness and RLVR targets verifiable reasoning proofs, whereas RLCD penalizes overconfidence to produce calibrated probabilities.',
            },
            {
              id: 'b',
              label:
                'RLCD trains models to generate longer multi-paragraph reasoning chains before outputting a final category word.',
              explanation:
                'Incorrect. Generating long sequential reasoning chains is characteristic of auto-regressive RLVR models, not single-pass RLCD decision engines.',
            },
            {
              id: 'c',
              label:
                'RLCD eliminates all numeric probability scores so downstream engineers only parse free-form natural language.',
              explanation:
                'Incorrect. RLCD replaces fragile prose parsing with typed primitives that return explicit calibrated probabilities.',
            },
            {
              id: 'd',
              label:
                'RLCD requires trillion-parameter auto-regressive models and cannot run on compact encoders like ModernBERT.',
              explanation:
                'Incorrect. Open-source Laya demonstrated RLCD on a compact 421-million-parameter ModernBERT encoder running locally in tens of milliseconds.',
            },
          ],
          correctOptionId: 'a',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q3',
          category: 'scenario',
          prompt:
            'A trust-and-safety pipeline must evaluate one binary policy rule per post ("Does this give unverified medical advice?") to drive a three-band threshold gate. Which primitive fits?',
          contextBox: {
            label: 'Threshold Bands',
            content:
              'Hold automatically at p >= 0.90; route 0.50 to 0.89 to human moderators; publish immediately below 0.50.',
          },
          options: [
            {
              id: 'a',
              label:
                'Choice, because evaluating a single yes-or-no policy rule requires ranking ten unrelated topic categories first.',
              explanation:
                'Incorrect. Choice returns a probability distribution across multiple distinct categories, whereas this workflow tests a single binary proposition.',
            },
            {
              id: 'b',
              label:
                'Score, because binary policy gating requires placing every social post on an unbounded continuous dollar scale.',
              explanation:
                'Incorrect. Score maps inputs onto an ordered scale such as severity 1 to 5, not a single true/false truth probability.',
            },
            {
              id: 'c',
              label:
                'Auto-regressive RLVR prose, because threshold routing works fastest when a model writes 300-word explanations per post.',
              explanation:
                'Incorrect. Sequential prose adds multi-second latency and verbalized confidence guesses that break sub-second moderation gates.',
            },
            {
              id: 'd',
              label:
                'Boolean (Noul), because it evaluates one proposition and returns a calibrated 0.0 to 1.0 truth probability directly.',
              explanation:
                'Correct. The Boolean (Noul) primitive is built for single true/false policy propositions, outputting a calibrated truth probability ready for threshold gating.',
            },
          ],
          correctOptionId: 'd',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q4',
          category: 'scenario',
          prompt:
            'Your support team already has 3,000 clean human-labeled tickets across 8 stable routing queues and wants zero external API dependency. What is a strong alternative to a hosted RLCD API?',
          options: [
            {
              id: 'a',
              label:
                'Prompting a frontier auto-regressive cloud model to verbalize a 0 to 100 certainty score on every incoming ticket.',
              explanation:
                'Incorrect. That adds external API dependency, higher latency, and poorly calibrated verbalized confidence scores.',
            },
            {
              id: 'b',
              label:
                'Replacing the routing queues with an unsupervised Diffusion Model trained to draw ticket priority charts locally.',
              explanation:
                'Incorrect. Diffusion Models generate unstructured imagery and do not classify support tickets into 8 discrete queues.',
            },
            {
              id: 'c',
              label:
                'Fine-tuning a compact encoder like ModernBERT or DeBERTa locally and calibrating outputs with temperature scaling.',
              explanation:
                'Correct. When labeled data already exists for stable queues, a locally hosted fine-tuned encoder with post-hoc temperature or Platt scaling delivers fast, calibrated routing with zero vendor lock-in.',
            },
            {
              id: 'd',
              label:
                'Deploying a 421M decision engine to both route tickets and write long custom legal settlement letters for escalations.',
              explanation:
                'Incorrect. Compact encoder decision engines cannot draft open-ended prose; they handle routing while generative models handle complex writing.',
            },
          ],
          correctOptionId: 'c',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 06',
            },
          ],
        },
        {
          id: 'ai-c06-q5',
          category: 'anti-pattern',
          prompt:
            'A platform architect insists on routing high-volume spam screening, intent triage, and executive memo drafting through one frontier reasoning model. What trade-off are they ignoring?',
          options: [
            {
              id: 'a',
              label:
                'Frontier reasoning models cannot draft executive memos because RLVR removes their ability to write natural prose.',
              explanation:
                'Incorrect. Frontier models excel at complex synthesis and executive memos; the waste occurs when forcing them onto simple high-volume routing.',
            },
            {
              id: 'b',
              label:
                'Using one slow auto-regressive model for routing inflates latency and cost compared to a split horizontal stack.',
              explanation:
                'Correct. Horizontal stack diversity pairs fast single-pass decision models (17.4x faster in the 50-item benchmark) for routing with frontier LLMs reserved for complex generation.',
            },
            {
              id: 'c',
              label:
                'Single-pass encoder models are slower than sequential token generation, so combining tasks into one LLM cuts latency.',
              explanation:
                'Incorrect. Single-pass encoders execute in tens to hundreds of milliseconds, far faster than sequential auto-regressive generation.',
            },
            {
              id: 'd',
              label:
                'Centralizing on one cloud reasoning model forces every customer mobile device to download a 421M ModernBERT file.',
              explanation:
                'Incorrect. A cloud frontier model runs remotely and does not push local encoder weights to customer devices; the flaw is ignoring horizontal specialization.',
            },
          ],
          correctOptionId: 'b',
          citations: [
            {
              bookId: 'ai-hub',
              bookShortTitle: 'AI Knowledge Hub',
              location: 'Track 1 · Course 06',
            },
          ],
        },
      ],
    },
  },
];
