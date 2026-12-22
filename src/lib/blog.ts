export type BlogCategory = "AI" | "Automation" | "Web" | "Trading" | "Game Dev";

export interface BlogSection {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  code?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: BlogCategory;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-ai-rule-engines-architecture-patterns",
    title: "Designing AI Rule Engines: Architecture Patterns",
    description: "A systems-first approach to predictable AI decision flows.",
    date: "2026-02-14",
    category: "AI",
    tags: ["systems", "architecture", "rule-engines"],
    readingTime: "2 min",
    featured: true,
    sections: [
      { id: "overview", title: "Overview", paragraphs: [
        "A rule engine is deterministic: given the same inputs, it produces the same output. An AI agent can be adaptive. In production, rule engines often provide the reliable backbone while AI components handle the fuzzy inputs.",
      ] },
      { id: "rules-or-models", title: "When to use rules, and when to use models", paragraphs: [
        "Use rules for policy and compliance constraints, safety boundaries, and anything that must be explainable. Use machine learning and LLMs for extraction, classification, retrieval and summarisation, then validate their output before anything acts on it.",
      ] },
      { id: "architecture", title: "Architecture", paragraphs: [
        "Structure the system as composable modules with strict inputs and outputs. Keep state transitions explicit and testable.",
      ], code: "// evaluate(context) -> decision\n// decision -> actions\n\nconst decision = engine.evaluate(context)\nif (decision.ok) dispatch(decision.actions)" },
      { id: "failure-modes", title: "Failure modes and their fixes", list: [
        "Rule conflicts: explicit precedence and linting",
        "Hidden assumptions: structured inputs and contracts",
        "Outcomes that are hard to debug: decision traces",
        "Silent drift: tests, monitoring and version pinning",
        "Unsafe updates: staged rollouts and change reviews",
      ] },
      { id: "auditability", title: "Make every decision explain itself", paragraphs: [
        "Every evaluation should emit a structured log describing which rules fired, why, and what input values were used. That trace is what turns “why did this happen?” from an investigation into a lookup.",
      ] },
    ],
  },
  {
    slug: "building-trading-bot-logic-risk-first",
    title: "Building Trading Bot Logic: Risk-First Approach",
    description: "How to structure strategy logic around risk constraints.",
    date: "2026-02-09",
    category: "Trading",
    tags: ["risk", "backtesting", "architecture"],
    readingTime: "2 min",
    sections: [
      { id: "overview", title: "Overview", paragraphs: [
        "Most trading failures come from the system, not the strategy: inconsistent data, hidden execution assumptions, weak risk boundaries and missing monitoring. The framework around the strategy is what keeps it honest.",
      ] },
      { id: "risk-first", title: "Put risk before signals", paragraphs: [
        "Risk is first-class. These controls run before any signal is executed:",
      ], list: ["Position sizing", "Exposure caps", "Stops and limits", "Volatility filters", "Circuit breakers"] },
      { id: "separation", title: "Separate data, strategy and execution", paragraphs: [
        "A clean split between the data feed, the strategy and the execution model keeps results reproducible. It also means paper trading and live trading run the same strategy core, so logic can’t drift between research and execution.",
      ] },
      { id: "overfitting", title: "Don’t trust a perfect backtest", paragraphs: [
        "Use walk-forward evaluation, baseline comparisons, robust metrics and explicit assumptions. Optimise for stability, not for the best-looking curve.",
      ] },
      { id: "going-live", title: "Go live in stages", paragraphs: [
        "Backtest, then paper trade, then go live with limits. Keep the controls tight and the logging rich at every step.",
      ] },
    ],
  },
  {
    slug: "rag-systems-retrieval-beyond-basics",
    title: "RAG Systems Beyond the Basics: Retrieval That Actually Works",
    description: "Chunking, hybrid search, reranking, and evaluation loops.",
    date: "2026-02-05",
    category: "AI",
    tags: ["rag", "evaluation", "retrieval"],
    readingTime: "2 min",
    sections: [
      { id: "overview", title: "Overview", paragraphs: [
        "Teams optimise prompts and models while retrieval silently fails. If the system fetches low-signal context, even the best model will produce confident nonsense.",
      ] },
      { id: "define-the-job", title: "Define the job", paragraphs: [
        "Clarify what the system should answer, which sources are allowed and what failure looks like. Set success metrics and constraints for latency, cost and permissions.",
      ] },
      { id: "retrieval", title: "Build the retrieval foundations", paragraphs: [
        "Treat retrieval as the core system. These usually matter more than the model:",
      ], list: ["Better chunking strategies", "Metadata discipline", "Hybrid search, semantic plus keyword, when you need it", "Reranking for precision"] },
      { id: "guardrails", title: "Add generation with guardrails", paragraphs: [
        "Use structured outputs, citations and validation. If an output triggers an action, add deterministic checks and safe fallbacks.",
      ] },
      { id: "evaluate", title: "Evaluate and monitor", paragraphs: [
        "Create a small evaluation set that represents real questions, track quality metrics, and monitor drift, cost and latency in production. If an answer matters, it must be grounded, and it must be testable.",
      ] },
    ],
  },
];

export const blogCategories: Array<"All" | BlogCategory> = [
  "All",
  "AI",
  "Automation",
  "Web",
  "Trading",
  "Game Dev",
];
