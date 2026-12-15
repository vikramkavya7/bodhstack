import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Layers,
  Terminal,
  Compass,
  Mail,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Menu,
  X,
  FileText,
  Cpu,
  Workflow,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Bookmark,
  Clock,
  Filter,
} from 'lucide-react';

// ============================================================================
// TYPES & EDITORIAL DATA SCHEMAS (CMS-READY)
// ============================================================================

type PageId = 'home' | 'research' | 'learn' | 'guides' | 'about' | 'newsletter';

type ContentCategory =
  | 'AI Research Explained'
  | 'Technology Developments'
  | 'Technology Education'
  | 'Practical Technology'
  | 'Technology Perspectives';

interface Article {
  id: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  author: string;
  source: string;
  originalUrl: string;
  category: ContentCategory;
  featured?: boolean;
  isDemo: boolean;
  summary: string;
  keyTakeaways: string[];
  methodologyNote: string;
}

interface LearnTopic {
  id: string;
  title: string;
  level: 'Foundation' | 'Core Architecture' | 'Applied Systems';
  tagline: string;
  overview: string;
  mentalModel: string;
  keyConcepts: string[];
  questionsAnswered: string[];
}

interface PracticalGuide {
  id: string;
  title: string;
  category:
    | 'AI Tools'
    | 'Automation Workflows'
    | 'Hands-on Tutorials'
    | 'Technology Projects'
    | 'Real-world Applications';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  objective: string;
  prerequisites: string[];
  steps: { stepTitle: string; detail: string }[];
  isDemo: boolean;
}

// ============================================================================
// DEMONSTRATION CONTENT (EXPLICITLY LABELED TEMPLATES)
// ============================================================================

const CATEGORIES: {
  name: ContentCategory;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    name: 'AI Research Explained',
    description:
      'First-principles breakdowns of foundational papers, model architectures, and evaluation benchmarks.',
    icon: <FileText className="w-5 h-5 text-blue-600" />,
  },
  {
    name: 'Technology Developments',
    description:
      'Verified analysis of meaningful shifts in computing infrastructure, open-source tooling, and standards.',
    icon: <Cpu className="w-5 h-5 text-blue-600" />,
  },
  {
    name: 'Technology Education',
    description:
      'Structured conceptual guides designed to build durable mental models rather than fleeting tool familiarity.',
    icon: <BookOpen className="w-5 h-5 text-blue-600" />,
  },
  {
    name: 'Practical Technology',
    description:
      'Reproducible workflows, system architectures, and real-world engineering implementations.',
    icon: <Workflow className="w-5 h-5 text-blue-600" />,
  },
  {
    name: 'Technology Perspectives',
    description:
      'Evidence-grounded essays examining reliability, human-AI collaboration, and long-term technical trade-offs.',
    icon: <Compass className="w-5 h-5 text-blue-600" />,
  },
];

const DEMO_ARTICLES: Article[] = [
  {
    id: 'demo-art-1',
    title: 'How Attention Mechanisms Route Information in Transformer Models',
    description:
      'A structured editorial walkthrough of self-attention, key-value projections, and why context length creates quadratic compute trade-offs.',
    date: 'Demonstration Template • Issue 01',
    readTime: '8 min read',
    author: 'BodhStack Editorial Desk (Template)',
    source: 'Primary Paper Slot (e.g., arXiv / Peer-Reviewed Venue)',
    originalUrl: 'https://arxiv.org',
    category: 'AI Research Explained',
    featured: true,
    isDemo: true,
    summary:
      'This demonstration template illustrates how BodhStack translates primary machine learning literature into clear, jargon-free engineering explanations without distorting the underlying mathematics.',
    keyTakeaways: [
      'Self-attention computes pairwise relevance weights across every token in an input sequence.',
      'Memory bandwidth and KV-cache growth—not just parameter count—govern inference latency at long context lengths.',
      'Understanding attention mechanics clarifies why prompt structure and context placement affect output reliability.',
    ],
    methodologyNote:
      'Editorial standard: Every published research breakdown links directly to the canonical preprint or peer-reviewed source and distinguishes empirical findings from author speculation.',
  },
  {
    id: 'demo-art-2',
    title: 'Designing Grounded Retrieval-Augmented Generation (RAG) Pipelines',
    description:
      'An architectural examination of chunking strategies, hybrid lexical-semantic search, and citation verification for factual accuracy.',
    date: 'Demonstration Template • Issue 02',
    readTime: '10 min read',
    author: 'BodhStack Systems Group (Template)',
    source: 'Technical Documentation & Benchmark Slot',
    originalUrl: 'https://arxiv.org',
    category: 'Practical Technology',
    featured: true,
    isDemo: true,
    summary:
      'This demonstration template shows how practical architecture articles are structured: moving from problem definition to retrieval design, failure-mode analysis, and measurable evaluation criteria.',
    keyTakeaways: [
      'Dense vector embeddings alone often miss exact identifiers, acronyms, and domain-specific terminology.',
      'Combining keyword (BM25) retrieval with semantic re-ranking improves recall on technical documentation.',
      'Explicit source attribution requires preserving document metadata through every preprocessing step.',
    ],
    methodologyNote:
      'Editorial standard: Practical articles avoid vendor hype and focus on reproducible system patterns that work across open and commercial stacks.',
  },
  {
    id: 'demo-art-3',
    title:
      'Evaluating AI Agents: Deterministic Guardrails vs. Probabilistic Loops',
    description:
      'Why multi-step autonomous workflows compound error rates and how state machines restore predictability in production software.',
    date: 'Demonstration Template • Issue 03',
    readTime: '7 min read',
    author: 'BodhStack Editorial Desk (Template)',
    source: 'Systems Engineering Reference Slot',
    originalUrl: 'https://arxiv.org',
    category: 'Technology Perspectives',
    featured: true,
    isDemo: true,
    summary:
      'This demonstration layout models BodhStack’s perspective essays, analyzing where autonomous tool-calling succeeds and where deterministic software engineering remains essential.',
    keyTakeaways: [
      'Sequential probabilistic steps multiply small per-step failure rates across long execution chains.',
      'Constraining LLM decisions to structured schemas and human-in-the-loop checkpoints dramatically improves reliability.',
      'Effective teams treat language models as reasoning components inside deterministic software rather than full replacements.',
    ],
    methodologyNote:
      'Editorial standard: Perspective pieces clearly separate established engineering principles from emerging industry hypotheses.',
  },
  {
    id: 'demo-art-4',
    title: 'Small Language Models and Local Inference Hardware Trade-offs',
    description:
      'Understanding quantization, memory bandwidth bottlenecks, and when compact specialized models outperform frontier generalists.',
    date: 'Demonstration Template • Issue 04',
    readTime: '9 min read',
    author: 'BodhStack Research Review (Template)',
    source: 'Primary Benchmark & Hardware Spec Slot',
    originalUrl: 'https://arxiv.org',
    category: 'Technology Developments',
    featured: false,
    isDemo: true,
    summary:
      'This template demonstrates how BodhStack covers hardware and model efficiency developments using transparent metrics rather than marketing announcements.',
    keyTakeaways: [
      'Token generation speed on consumer hardware is primarily bounded by memory bandwidth rather than raw FLOPS.',
      '4-bit weight quantization substantially reduces VRAM footprint while preserving most reasoning capability on narrow tasks.',
      'Task-specific evaluation datasets matter more than general leaderboard averages when selecting model size.',
    ],
    methodologyNote:
      'Editorial standard: Hardware and model comparisons always specify quantization precision, context size, and test conditions.',
  },
  {
    id: 'demo-art-5',
    title: 'Mental Models for Probability, Calibration, and Model Uncertainty',
    description:
      'How token probability distributions work under the hood—and why fluent prose does not equal factual certainty.',
    date: 'Demonstration Template • Issue 05',
    readTime: '6 min read',
    author: 'BodhStack Education Desk (Template)',
    source: 'Foundational Curriculum Reference Slot',
    originalUrl: 'https://arxiv.org',
    category: 'Technology Education',
    featured: false,
    isDemo: true,
    summary:
      'A foundational educational template helping readers build intuition around next-token prediction, temperature sampling, and hallucination causes.',
    keyTakeaways: [
      'Autoregressive models optimize for plausible sequence continuation unless explicitly grounded in external evidence.',
      'Confidence in phrasing is a stylistic artifact of training data, not an internal truth meter.',
      'Verification workflows are a core literacy skill for anyone using generative systems.',
    ],
    methodologyNote:
      'Editorial standard: Educational modules prioritize timeless conceptual clarity over short-lived prompt tricks.',
  },
];

const LEARN_TOPICS: LearnTopic[] = [
  {
    id: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    level: 'Foundation',
    tagline:
      'From symbolic rules to statistical learning and modern neural networks.',
    overview:
      'Understand how machines represent knowledge, learn patterns from data, and optimize objective functions—separating real computational mechanisms from science-fiction metaphors.',
    mentalModel:
      'Think of modern AI not as a digital brain, but as high-dimensional function approximation trained via gradient optimization on structured representations.',
    keyConcepts: [
      'Training vs. Inference Lifecycle',
      'Loss Functions & Gradient Descent',
      'Data Representation & Embeddings',
      'Generalization, Overfitting & Evaluation',
    ],
    questionsAnswered: [
      'What actually happens when a model "learns" from data?',
      'Why do models fail on edge cases outside their training distribution?',
      'How do we measure accuracy vs. real-world utility?',
    ],
  },
  {
    id: 'llms',
    title: 'Large Language Models (LLMs)',
    level: 'Core Architecture',
    tagline:
      'Tokenization, Transformer architecture, pre-training, and post-training alignment.',
    overview:
      'Explore how text becomes numerical tokens, how attention layers model long-range relationships, and how instruction tuning shapes raw base models into helpful assistants.',
    mentalModel:
      'An LLM is a conditional probability engine over token sequences, refined through supervised fine-tuning and preference optimization to follow human intent.',
    keyConcepts: [
      'Subword Tokenization & Context Windows',
      'Transformer Self-Attention & Embeddings',
      'Pre-training vs. Instruction Tuning (RLHF / DPO)',
      'Temperature, Top-P & Decoding Strategies',
    ],
    questionsAnswered: [
      'Why do LLMs struggle with simple character counting or exact arithmetic?',
      'What happens when a conversation exceeds the context window?',
      'How do base models differ from chat-tuned models?',
    ],
  },
  {
    id: 'rag',
    title: 'Retrieval-Augmented Generation (RAG)',
    level: 'Applied Systems',
    tagline:
      'Connecting language models to verified, up-to-date private knowledge bases.',
    overview:
      'Learn how external document indexing, vector embeddings, hybrid search, and grounded prompting allow AI systems to answer questions using your exact source documents.',
    mentalModel:
      'RAG turns an open-book exam into a system architecture: retrieve the exact relevant paragraphs first, then instruct the model to synthesize strictly from those passages.',
    keyConcepts: [
      'Document Parsing & Semantic Chunking',
      'Vector Embeddings & Similarity Search',
      'Hybrid Search (Keyword + Dense) & Re-ranking',
      'Citation Grounding & Hallucination Reduction',
    ],
    questionsAnswered: [
      'When should I use RAG instead of fine-tuning a model?',
      'Why does poor document chunking ruin answer quality?',
      'How can users verify every claim an AI makes against source files?',
    ],
  },
  {
    id: 'ai-agents',
    title: 'AI Agents & Tool Use',
    level: 'Applied Systems',
    tagline:
      'Structured function calling, planning loops, memory, and human-in-the-loop safety.',
    overview:
      'Examine how models interact with external APIs, databases, and code interpreters—and how to architect bounded, reliable workflows without runaway errors.',
    mentalModel:
      'An agent is a control loop where a model observes state, selects a structured tool call, inspects the result, and repeats until a clear exit condition is met.',
    keyConcepts: [
      'Structured Outputs & Function Calling Schemas',
      'Short-Term State vs. Persistent Memory',
      'Routing, Reflection & Verification Loops',
      'Permission Boundaries & Deterministic Guardrails',
    ],
    questionsAnswered: [
      'What makes a system an "agent" versus a standard prompt chain?',
      'Why do unconstrained multi-agent loops fail in production?',
      'How do you design safe approval gates for high-impact actions?',
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning Systems',
    level: 'Foundation',
    tagline:
      'Classical supervised, unsupervised, and tabular methods that power everyday tech.',
    overview:
      'Before reaching for a massive generative model, learn when gradient-boosted trees, regression, clustering, and anomaly detection deliver faster, cheaper, and more explainable results.',
    mentalModel:
      'Choose the simplest mathematical model whose assumptions match your data structure—tabular problems rarely need billion-parameter neural networks.',
    keyConcepts: [
      'Feature Engineering & Data Hygiene',
      'Decision Trees, Random Forests & Gradient Boosting',
      'Precision, Recall, ROC-AUC & Calibration',
      'Data Drift & Production Monitoring',
    ],
    questionsAnswered: [
      'When is classical ML superior to deep learning or LLMs?',
      'How does data leakage silently invalidate model benchmarks?',
      'Why does model accuracy decay over time in live environments?',
    ],
  },
  {
    id: 'automation',
    title: 'Intelligent Automation',
    level: 'Applied Systems',
    tagline:
      'Combining deterministic APIs, webhooks, and AI classification into resilient workflows.',
    overview:
      'Master the intersection of traditional software automation and selective AI reasoning to eliminate repetitive knowledge work while preserving auditability.',
    mentalModel:
      'Use deterministic code for rules, data movement, and math; reserve AI strictly for unstructured interpretation, summarization, and classification.',
    keyConcepts: [
      'Event-Driven Triggers & Webhooks',
      'Structured Data Transformation (JSON / Schemas)',
      'Idempotency, Retries & Error Handling',
      'Human-in-the-Loop Review Queues',
    ],
    questionsAnswered: [
      'Which parts of a workflow should never be handed to an LLM?',
      'How do you test and debug automated pipelines reliably?',
      'How do you calculate real time saved versus maintenance overhead?',
    ],
  },
];

const PRACTICAL_GUIDES: PracticalGuide[] = [
  {
    id: 'guide-1',
    title: 'Building a Source-Cited Research Summarizer Workflow',
    category: 'Automation Workflows',
    difficulty: 'Beginner',
    duration: '30 mins',
    objective:
      'Create a repeatable reading workflow that extracts structured claims, methodology limits, and exact page references from technical PDFs.',
    prerequisites: [
      'A collection of technical PDFs or open-access papers',
      'Any structured note-taking tool (Markdown, Notion, or Obsidian)',
      'Access to an LLM interface supporting document upload',
    ],
    steps: [
      {
        stepTitle: '1. Define a Fixed Extraction Schema',
        detail:
          'Specify exact fields before reading: Core Hypothesis, Dataset/Sample Scope, Primary Finding, Stated Limitations, and Direct Quotes.',
      },
      {
        stepTitle: '2. Enforce Negative Constraints',
        detail:
          'Instruct the model to output "Not specified in source text" whenever a metric or claim is missing rather than inferring from prior training.',
      },
      {
        stepTitle: '3. Verify Quotes Against Original Text',
        detail:
          'Spot-check every extracted number and citation directly against the PDF before storing the note in your permanent knowledge base.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'guide-2',
    title: 'Evaluating AI Tools with a Standardized 5-Test Benchmark',
    category: 'AI Tools',
    difficulty: 'Beginner',
    duration: '25 mins',
    objective:
      'Replace marketing demos with your own personal evaluation suite to test whether a new tool genuinely improves your daily work.',
    prerequisites: [
      '5 real examples from your actual study or engineering tasks',
      'A simple spreadsheet or Markdown table to record pass/fail outcomes',
    ],
    steps: [
      {
        stepTitle: '1. Gather Real Edge-Case Inputs',
        detail:
          'Select 5 messy, realistic inputs you actually encounter—not clean textbook examples.',
      },
      {
        stepTitle: '2. Score Accuracy, Latency, and Edit Time',
        detail:
          'Measure how many minutes it takes to fix errors in the output compared to doing the task manually.',
      },
      {
        stepTitle: '3. Document Failure Modes',
        detail:
          'Record exactly where the tool breaks so you know when to trust it and when to bypass it.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'guide-3',
    title: 'Local Document Q&A Prototype Using Hybrid Search Concepts',
    category: 'Technology Projects',
    difficulty: 'Intermediate',
    duration: '60 mins',
    objective:
      'Assemble a clean, transparent architecture for querying personal Markdown notes with source file attribution.',
    prerequisites: [
      'Basic familiarity with Python or TypeScript',
      'A folder of 20+ structured Markdown notes',
    ],
    steps: [
      {
        stepTitle: '1. Chunk by Markdown Headings',
        detail:
          'Split documents along H2/H3 section boundaries rather than arbitrary character counts so context stays intact.',
      },
      {
        stepTitle: '2. Attach File & Section Metadata',
        detail:
          'Store filename, heading title, and last-updated date alongside every text chunk.',
      },
      {
        stepTitle: '3. Render Inline Source Footnotes',
        detail:
          'Display the exact retrieved chunks next to the generated answer so you can inspect the evidence immediately.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'guide-4',
    title: 'Designing Deterministic Input Validation for LLM Outputs',
    category: 'Hands-on Tutorials',
    difficulty: 'Intermediate',
    duration: '40 mins',
    objective:
      'Use JSON Schema validation and retry logic to ensure language model responses never crash downstream software.',
    prerequisites: [
      'Basic knowledge of JSON objects and API responses',
      'TypeScript (Zod) or Python (Pydantic)',
    ],
    steps: [
      {
        stepTitle: '1. Define Strict Schema Types',
        detail:
          'Constrain enums, required fields, and string formats explicitly in your schema definition.',
      },
      {
        stepTitle: '2. Validate Before Execution',
        detail:
          'Parse every model response through your validator before passing data to any database or external API.',
      },
      {
        stepTitle: '3. Implement Bounded Fallback States',
        detail:
          'If validation fails after one repair attempt, route the item to a human review queue rather than failing silently.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'guide-5',
    title: 'Auditing Knowledge Workflows in Small Teams',
    category: 'Real-world Applications',
    difficulty: 'Beginner',
    duration: '45 mins',
    objective:
      'Identify high-leverage documentation, support, and research bottlenecks suitable for lightweight technology improvements.',
    prerequisites: ['A list of recurring weekly team tasks'],
    steps: [
      {
        stepTitle: '1. Map Information Inputs and Outputs',
        detail:
          'Trace where information enters a process, how it is transformed, and who consumes the final result.',
      },
      {
        stepTitle: '2. Separate Judgment from Formatting',
        detail:
          'Automate repetitive formatting, tagging, and routing while keeping human ownership over final decisions.',
      },
      {
        stepTitle: '3. Establish an Accuracy Review Cadence',
        detail: 'Sample 10% of automated outputs weekly to catch drift early.',
      },
    ],
    isDemo: true,
  },
];

// ============================================================================
// REUSABLE UI COMPONENTS
// ============================================================================

const BodhStackLogo: React.FC<{ onClick?: () => void; light?: boolean }> = ({
  onClick,
  light = false,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
    aria-label="BodhStack Home"
  >
    <img
      src="/logo.png"
      alt="BodhStack Logo"
      className={`h-11 w-auto object-contain rounded-md transition-transform duration-200 group-hover:scale-[1.02] ${
        light ? 'bg-white px-2 py-1' : ''
      }`}
    />
  </button>
);

const DemoBadge: React.FC<{ label?: string }> = ({
  label = 'Demonstration Content',
}) => (
  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-orange-50 text-orange-800 border border-orange-200">
    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
    {label}
  </span>
);

const CategoryBadge: React.FC<{ category: string }> = ({ category }) => (
  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-blue-50 text-blue-700 border border-blue-100">
    {category}
  </span>
);

const ArticleCard: React.FC<{
  article: Article;
  onSelect: (article: Article) => void;
}> = ({ article, onSelect }) => (
  <article className="group bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all duration-200">
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <CategoryBadge category={article.category} />
        {article.isDemo && <DemoBadge label="Demo Layout" />}
      </div>

      <h3 className="text-lg font-bold text-[#0B132B] group-hover:text-blue-600 transition-colors leading-snug mb-2.5">
        <button
          type="button"
          onClick={() => onSelect(article)}
          className="text-left focus:outline-none focus-visible:underline"
        >
          {article.title}
        </button>
      </h3>

      <p className="text-slate-600 text-sm leading-relaxed mb-4">
        {article.description}
      </p>
    </div>

    <div className="pt-4 border-t border-slate-100 space-y-3">
      <div className="text-xs text-slate-500 space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-medium text-slate-700">{article.author}</span>
          <span className="font-mono">{article.readTime}</span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span className="truncate max-w-[65%]" title={article.source}>
            Source: {article.source}
          </span>
          <span>{article.date}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => onSelect(article)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          Read Article
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <a
          href={article.originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-[#0B132B] transition-colors"
          title="Canonical source link slot"
        >
          Original Source
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </article>
);

const ArticleModal: React.FC<{
  article: Article | null;
  onClose: () => void;
}> = ({ article, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (article) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B132B]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <CategoryBadge category={article.category} />
            {article.isDemo && <DemoBadge label="Editorial Template Preview" />}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0B132B] hover:bg-slate-100 transition-colors"
            aria-label="Close article reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2
              id="article-modal-title"
              className="text-2xl sm:text-3xl font-bold text-[#0B132B] leading-tight mb-3"
            >
              {article.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 font-mono">
              <span>{article.author}</span>
              <span>•</span>
              <span>{article.date}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Primary Source / Reference Venue
              </div>
              <div className="text-sm font-semibold text-[#0B132B]">
                {article.source}
              </div>
            </div>
            <a
              href={article.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-[#0B132B] hover:border-blue-500 hover:text-blue-600 transition-colors self-start sm:self-auto"
            >
              View Original Source
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <section className="space-y-2">
            <h3 className="text-sm font-mono uppercase tracking-wider text-blue-600 font-semibold">
              Executive Summary
            </h3>
            <p className="text-slate-700 leading-relaxed">{article.summary}</p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-blue-600 font-semibold">
              Key Technical Takeaways
            </h3>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-slate-700 text-sm sm:text-base leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-4 rounded-xl bg-blue-50/60 border border-blue-100">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0B132B] font-semibold mb-1">
              <ShieldCheck className="w-4 h-4 text-orange-500" />
              Editorial & Verification Note
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {article.methodologyNote}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

const NewsletterSection: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className={`bg-[#0B132B] text-white rounded-2xl border border-slate-800 ${
        compact ? 'p-6 sm:p-10' : 'p-8 sm:p-12'
      }`}
    >
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/70 text-blue-300 text-xs font-mono">
          <Mail className="w-3.5 h-3.5 text-orange-400" />
          BodhStack Research Briefing
        </div>

        <h2
          id="newsletter-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight"
        >
          Clarity over hype, delivered thoughtfully.
        </h2>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Receive structured explanations of foundational AI research,
          first-principles technology guides, and practical engineering
          workflows. No breaking-news noise, sponsored fluff, or daily spam.
        </p>

        {submitted ? (
          <div
            role="status"
            className="mt-6 p-4 rounded-xl bg-blue-950/70 border border-blue-700 text-blue-100 max-w-md mx-auto flex items-center justify-center gap-2.5 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
            <span>
              Thank you. Your interest has been recorded for{' '}
              <strong className="text-white">{email}</strong>.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 max-w-md mx-auto space-y-2"
          >
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                required
                className="flex-1 px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p className="text-xs text-orange-400 text-left">{error}</p>
            )}
            <p className="text-xs text-slate-400 pt-1">
              Front-end prototype preview • Zero third-party trackers.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Research & Insights Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Learn Technology Selected Topic
  const [activeLearnId, setActiveLearnId] = useState<string>(
    LEARN_TOPICS[0].id
  );

  // Practical Guides Filter & Expanded State
  const [selectedGuideCategory, setSelectedGuideCategory] =
    useState<string>('All');
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(
    PRACTICAL_GUIDES[0].id
  );

  // Dynamic SEO Title & Metadata
  useEffect(() => {
    const metaMap: Record<PageId, { title: string; description: string }> = {
      home: {
        title: 'BodhStack — Understand Technology. Use It Better.',
        description:
          'BodhStack is a research-backed technology knowledge platform helping people understand AI, emerging technologies, scientific research, and practical applications.',
      },
      research: {
        title: 'Research & Insights — BodhStack',
        description:
          'Structured, primary-source explanations of AI research papers, technical developments, and engineering perspectives.',
      },
      learn: {
        title: 'Learn Technology — BodhStack',
        description:
          'First-principles educational guides on Artificial Intelligence, Large Language Models, RAG, AI Agents, Machine Learning, and Automation.',
      },
      guides: {
        title: 'Practical Guides — BodhStack',
        description:
          'Hands-on workflows, AI tool evaluations, tutorials, and real-world technology applications.',
      },
      about: {
        title: 'About & Editorial Standards — BodhStack',
        description:
          'Learn about BodhStack’s mission, research-based methodology, and commitment to accurate technology education.',
      },
      newsletter: {
        title: 'Newsletter — BodhStack',
        description:
          'Subscribe to the BodhStack Research Briefing for clear, hype-free technology understanding.',
      },
    };

    document.title = metaMap[activePage].title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', metaMap[activePage].description);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const navigateTo = (page: PageId, categoryFilter?: ContentCategory) => {
    if (categoryFilter) {
      setSelectedCategory(categoryFilter);
    }
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'research', label: 'Research & Insights' },
    { id: 'learn', label: 'Learn Technology' },
    { id: 'guides', label: 'Practical Guides' },
    { id: 'about', label: 'About' },
    { id: 'newsletter', label: 'Newsletter' },
  ];

  const filteredArticles = DEMO_ARTICLES.filter((article) => {
    const matchesCat =
      selectedCategory === 'All' || article.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.description.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const activeLearnTopic =
    LEARN_TOPICS.find((t) => t.id === activeLearnId) || LEARN_TOPICS[0];

  const filteredGuides = PRACTICAL_GUIDES.filter(
    (g) =>
      selectedGuideCategory === 'All' || g.category === selectedGuideCategory
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* ====================================================================
          HEADER & ACCESSIBLE NAVIGATION
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BodhStackLogo onClick={() => navigateTo('home')} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0B132B] text-white'
                      : 'text-slate-600 hover:text-[#0B132B] hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0B132B] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT ROUTER
      ==================================================================== */}
      <main className="flex-1">
        {/* ------------------------------------------------------------------
            1. HOME PAGE
        ------------------------------------------------------------------ */}
        {activePage === 'home' && (
          <div>
            {/* Hero Section */}
        <section style={{ backgroundColor: '#0B132B' }} className="text-white relative overflow-hidden">

              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(#3B82F6 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative">
                                {/* Brand Cover Banner - Edge-to-Edge Fit */}
                <div className="mb-10 rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-[#041126]">
                  <img
                    src="/cover.png"
                    alt="BodhStack — Understand Technology. Use It Better."
                    className="w-full h-auto block object-cover"
                  />
                </div>

                <div className="max-w-3xl space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono text-blue-300">
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                    Research-Backed Technology Knowledge Platform
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-white">
                    Understand Technology.{' '}
                    <span className="text-blue-400">Use It Better.</span>
                  </h1>

                <div className="mb-10 rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl">
                  <img
                    src="/cover.png"
                    alt="BodhStack — Understand Technology. Use It Better."
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="max-w-3xl space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-mono text-blue-300">
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                    Research-Backed Technology Knowledge Platform
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12]">
                    Understand Technology.{' '}
                    <span className="text-blue-400">Use It Better.</span>
                  </h1>

                  <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
                    BodhStack bridges primary scientific research and real-world
                    engineering—translating artificial intelligence, emerging
                    technologies, and complex systems into clear, actionable
                    knowledge.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('research')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Explore Research & Insights
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('learn')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Start Learning Fundamentals
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Platform Positioning Banner */}
            <section className="bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold mb-2">
                      Why BodhStack Exists
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B132B] leading-snug">
                      Built for depth, accuracy, and durable understanding.
                    </h2>
                  </div>
                  <div className="md:col-span-7 text-slate-600 space-y-3 text-base leading-relaxed">
                    <p>
                      Modern technology discourse is crowded with daily hype
                      cycles, recycled press releases, and shallow tutorials.
                      BodhStack takes the opposite approach: we read primary
                      papers, verify technical claims against documentation, and
                      explain how systems actually work beneath the surface.
                    </p>
                    <p className="text-sm text-slate-500 font-medium">
                      Not a breaking news feed. Not a paid course marketplace.
                      Just rigorous, accessible technology education.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Five Core Content Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold mb-1.5">
                    Editorial Architecture
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B132B]">
                    Five Pillars of Knowledge
                  </h2>
                </div>
                <p className="text-sm text-slate-500 max-w-md">
                  Select any category to filter our structured research and
                  educational library.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => navigateTo('research', cat.name)}
                    className="group text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 rounded-lg bg-blue-50 group-hover:bg-blue-100 transition-colors">
                          {cat.icon}
                        </div>
                        <span className="text-xs font-mono text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-bold text-[#0B132B] group-hover:text-blue-600 transition-colors text-base mb-2">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                      Browse Pillar
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Featured Research & Technology Articles */}
            <section className="bg-white border-y border-slate-200 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <p className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                        Featured Layouts
                      </p>
                      <DemoBadge label="Sample Editorial Templates" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B132B]">
                      Featured Research & Insights
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo('research')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    View All Articles
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {DEMO_ARTICLES.filter((a) => a.featured).map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      onSelect={setSelectedArticle}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Latest Articles & Learning Tracks Preview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold mb-1.5">
                      Recent Additions
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B132B]">
                      Latest Editorial Templates
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('learn')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B132B] hover:text-blue-600 cursor-pointer"
                  >
                    Explore 6 Core Tech Topics
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {DEMO_ARTICLES.slice(3).map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      onSelect={setSelectedArticle}
                    />
                  ))}
                </div>
              </div>

              {/* Newsletter Block */}
              <NewsletterSection />
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------
            2. RESEARCH & INSIGHTS PAGE
        ------------------------------------------------------------------ */}
        {activePage === 'research' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                  Editorial Archive
                </span>
                <DemoBadge label="Reusable Demonstration Layouts" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B132B]">
                Research & Insights
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Structured breakdowns of primary research, technical
                architecture analyses, and verified industry developments. All
                entries below serve as transparent demonstration templates for
                upcoming publications.
              </p>
            </div>

            {/* Search & Category Filter Bar */}
            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search article titles, topics, or categories..."
                  aria-label="Search research articles"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 mr-1">
                  <Filter className="w-3.5 h-3.5" />
                  Filter:
                </span>
                {(['All', ...CATEGORIES.map((c) => c.name)] as string[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-[#0B132B] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Article Grid */}
            {filteredArticles.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onSelect={setSelectedArticle}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
                <p className="text-slate-700 font-medium">
                  No demonstration articles match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------
            3. LEARN TECHNOLOGY PAGE
        ------------------------------------------------------------------ */}
        {activePage === 'learn' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                Structured Conceptual Curriculum
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B132B]">
                Learn Technology
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Open, non-commercial conceptual guides covering six foundational
                pillars of modern intelligent systems. Built to give you clear
                mental models before touching any tool or framework.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Curriculum Selector */}
              <div
                role="tablist"
                aria-label="Technology Curriculum Topics"
                className="lg:col-span-4 space-y-2"
              >
                {LEARN_TOPICS.map((topic, index) => {
                  const isSelected = topic.id === activeLearnTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveLearnId(topic.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#0B132B] text-white border-[#0B132B] shadow-md'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono mb-1">
                        <span
                          className={
                            isSelected ? 'text-orange-400' : 'text-blue-600'
                          }
                        >
                          0{index + 1} • {topic.level}
                        </span>
                      </div>
                      <div className="font-bold text-base">{topic.title}</div>
                    </button>
                  );
                })}
              </div>

              {/* Right Topic Detail Panel */}
              <div
                role="tabpanel"
                className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs"
              >
                <div className="border-b border-slate-100 pb-5">
                  <span className="inline-block px-2.5 py-1 rounded-md text-xs font-mono bg-blue-50 text-blue-700 font-medium mb-2">
                    {activeLearnTopic.level}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B132B] mb-2">
                    {activeLearnTopic.title}
                  </h2>
                  <p className="text-slate-600 font-medium">
                    {activeLearnTopic.tagline}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Conceptual Overview
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    {activeLearnTopic.overview}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border-l-4 border-orange-500 space-y-1.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#0B132B] font-semibold">
                    Core Mental Model
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {activeLearnTopic.mentalModel}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                      Key Building Blocks
                    </h3>
                    <ul className="space-y-2">
                      {activeLearnTopic.keyConcepts.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Layers className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                      Core Questions Answered
                    </h3>
                    <ul className="space-y-2">
                      {activeLearnTopic.questionsAnswered.map((q, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Bookmark className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Ready to apply these concepts in practice?
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateTo('guides')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    Explore Practical Guides
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            4. PRACTICAL GUIDES PAGE
        ------------------------------------------------------------------ */}
        {activePage === 'guides' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold">
                  Applied Execution
                </span>
                <DemoBadge label="Demonstration Guide Templates" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B132B]">
                Practical Guides
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Step-by-step blueprints across AI tools, automation workflows,
                hands-on tutorials, technology projects, and real-world
                applications.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                'All',
                'AI Tools',
                'Automation Workflows',
                'Hands-on Tutorials',
                'Technology Projects',
                'Real-world Applications',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedGuideCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    selectedGuideCategory === cat
                      ? 'bg-[#0B132B] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Expandable Guide Cards */}
            <div className="space-y-4">
              {filteredGuides.map((guide) => {
                const isExpanded = expandedGuideId === guide.id;
                return (
                  <div
                    key={guide.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all"
                  >
                    <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <CategoryBadge category={guide.category} />
                          <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {guide.difficulty}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            {guide.duration}
                          </span>
                          {guide.isDemo && <DemoBadge label="Demo Blueprint" />}
                        </div>
                        <h2 className="text-xl font-bold text-[#0B132B]">
                          {guide.title}
                        </h2>
                        <p className="text-sm text-slate-600 max-w-3xl">
                          {guide.objective}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedGuideId(isExpanded ? null : guide.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-[#0B132B] hover:text-blue-700 font-semibold text-xs transition-colors shrink-0 self-start sm:self-center cursor-pointer"
                      >
                        <Terminal className="w-4 h-4" />
                        {isExpanded ? 'Hide Blueprint' : 'View Blueprint'}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="px-6 pb-6 pt-4 border-t border-slate-100 bg-slate-50/70 grid md:grid-cols-12 gap-6">
                        <div className="md:col-span-4 space-y-2">
                          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                            Prerequisites
                          </h3>
                          <ul className="space-y-2">
                            {guide.prerequisites.map((req, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-sm text-slate-700"
                              >
                                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="md:col-span-8 space-y-3">
                          <h3 className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                            Execution Steps
                          </h3>
                          <div className="space-y-3">
                            {guide.steps.map((s, idx) => (
                              <div
                                key={idx}
                                className="p-4 rounded-lg bg-white border border-slate-200"
                              >
                                <div className="font-bold text-sm text-[#0B132B] mb-1">
                                  {s.stepTitle}
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                  {s.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            5. ABOUT PAGE
        ------------------------------------------------------------------ */}
        {activePage === 'about' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                Mission & Editorial Standards
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B132B]">
                About BodhStack
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                <strong>BodhStack</strong> ("Bodh" — deep understanding, paired
                with the layered architecture of modern technology stacks) is an
                independent knowledge platform dedicated to helping people
                understand technology clearly and use it responsibly.
              </p>
            </div>

            {/* Clear Positioning Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                  <Sparkles className="w-4 h-4" />
                  What BodhStack Is
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      A research-grounded platform translating scientific papers
                      and technical documentation into plain language.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      A structured curriculum for building lasting mental models
                      in AI, software systems, and automation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      A practical library of reproducible workflows tested on
                      real-world problems.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-800">
                  <ShieldCheck className="w-4 h-4 text-orange-500" />
                  What BodhStack Is Not
                </div>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  <li>
                    • <strong>Not a breaking tech news portal:</strong> We do
                    not chase hourly rumor cycles or unverified press releases.
                  </li>
                  <li>
                    • <strong>Not a marketing agency:</strong> Coverage is never
                    sold to vendors or shaped by affiliate hype.
                  </li>
                  <li>
                    • <strong>Not a paid course marketplace:</strong> Core
                    foundational explanations remain open and accessible.
                  </li>
                  <li>
                    • <strong>Not a generic AI blog:</strong> We never publish
                    unverified, auto-generated filler content.
                  </li>
                </ul>
              </div>
            </div>

            {/* Editorial Standards */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-[#0B132B]">
                Our Editorial & Research Standards
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#0B132B] text-base">
                    1. Primary Sources First
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Every research explainer links directly to the original
                    preprint, peer-reviewed publication, or official technical
                    specification so readers can verify claims firsthand.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#0B132B] text-base">
                    2. Zero Fabricated Citations or Metrics
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    We state benchmark conditions, dataset limitations, and
                    uncertainties explicitly—never extrapolating narrow lab
                    results into sweeping claims.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#0B132B] text-base">
                    3. First-Principles Clarity
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Technical jargon is introduced only when it adds precision,
                    and always paired with intuitive mental models and concrete
                    examples.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#0B132B] text-base">
                    4. Transparent Demonstration Layouts
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    During platform development, structural templates are
                    explicitly marked as demonstration content until formal
                    peer-reviewed articles are published.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------
            6. NEWSLETTER PAGE
        ------------------------------------------------------------------ */}
        {activePage === 'newsletter' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                Direct Reader Dispatch
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B132B]">
                The BodhStack Newsletter
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                A calm, high-signal briefing designed for engineers, students,
                researchers, and thoughtful practitioners.
              </p>
            </div>

            <NewsletterSection />

            <div className="grid sm:grid-cols-3 gap-6 pt-2">
              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-2">
                <div className="text-xs font-mono text-orange-600 font-semibold">
                  PART 01
                </div>
                <h2 className="font-bold text-[#0B132B]">
                  One Research Paper Deconstructed
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  What the researchers tested, why the architecture matters, and
                  where the limitations lie.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-2">
                <div className="text-xs font-mono text-blue-600 font-semibold">
                  PART 02
                </div>
                <h2 className="font-bold text-[#0B132B]">
                  One Core Mental Model
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A concise visual or structural explanation of a foundational
                  AI or computing concept.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-2">
                <div className="text-xs font-mono text-slate-600 font-semibold">
                  PART 03
                </div>
                <h2 className="font-bold text-[#0B132B]">
                  One Practical Application
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A tested workflow, evaluation checklist, or implementation
                  pattern you can apply immediately.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="bg-[#0B132B] text-slate-300 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
            <div className="md:col-span-5 space-y-4">
              <BodhStackLogo onClick={() => navigateTo('home')} light />
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                Understand Technology. Use It Better. A research-backed
                knowledge platform for artificial intelligence, scientific
                research, and practical technology applications.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                Platform Navigation
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                Connect
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    LinkedIn
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    X (Twitter)
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} BodhStack. All rights reserved.</p>
            <p className="font-mono">
              Initial Release • Sample articles labeled as demonstration
              content.
            </p>
          </div>
        </div>
      </footer>

      {/* Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
