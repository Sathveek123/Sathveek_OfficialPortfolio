import type { FormName } from "@/components/blocks/formations";

export type ProjectCategory = "AI" | "Automation" | "Web" | "Trading" | "Game Dev";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  description: string;
  year: string;
  role: string;
  duration: string;
  status: "Live" | "In Development" | "Prototype";
  tech: string[];
  metrics?: Array<{ label: string; value: string }>;
  highlights: Array<{ title: string; description: string }>;
  challenges: Array<{ problem: string; solution: string }>;
  links?: { github?: string; demo?: string };
  featured?: boolean;
  /** Shape the 3D blocks build for this project; also names its still in /images/forms. */
  form: Extract<FormName, "candles" | "campus" | "drone" | "ship" | "graph" | "bars" | "stack" | "wave">;
}

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI",
  "Automation",
  "Web",
  "Trading",
  "Game Dev",
];

export const projects: Project[] = [
  {
    slug: "signal-glow",
    form: "candles",
    title: "Signal Glow",
    tagline: "A live AI market-intelligence platform with clients in four countries.",
    category: "Trading",
    description:
      "Founded and shipped a production AI SaaS that delivers real-time signals across stocks, crypto, forex and commodities to clients in India, the USA, the Philippines and Bangladesh.",
    year: "2024",
    role: "Founder and lead developer",
    duration: "2024 to present",
    status: "Live",
    tech: ["Python", "LLM", "RAG", "Telegram API", "AWS", "asyncio"],
    metrics: [
      { label: "Assets analysed", value: "40+" },
      { label: "Client countries", value: "4" },
      { label: "Signal confidence range", value: "50–90%" },
    ],
    highlights: [
      {
        title: "Ask the market a question",
        description:
          "An LLM and RAG system answers natural-language market queries, with a voice assistant for hands-free insight and decision support.",
      },
      {
        title: "Real-time signals engine",
        description:
          "Reads EMA, RSI, MACD, ADX and Bollinger Bands across the asset list and attaches a confidence score to every signal.",
      },
      {
        title: "Built to be sold",
        description:
          "Client lock systems, IAM, subscriptions and billing, legal protections, risk-management tools and live dashboards.",
      },
    ],
    challenges: [
      {
        problem: "A freelance trading bot had to become a product many clients could rely on at once.",
        solution:
          "Rebuilt it on a concurrent asyncio architecture with access control, billing and a dashboard around the signals engine.",
      },
    ],
    featured: true,
  },
  {
    slug: "campusconnect",
    form: "campus",
    title: "CampusConnect",
    tagline: "One student portal in place of ten separate campus tools.",
    category: "Web",
    description:
      "A full-stack campus platform for GMRIT students that brings attendance, grades, timetables, scheduling and payments into a single portal.",
    year: "2024",
    role: "Designer and full-stack developer",
    duration: "2024",
    status: "Live",
    tech: ["Next.js", "React", "Firebase", "Tailwind", "shadcn/ui"],
    metrics: [{ label: "Services in one portal", value: "10+" }],
    highlights: [
      {
        title: "Tools students open every day",
        description:
          "Attendance Analyzer, Safe Bunk Calculator, GPA and CGPA tracker, AI Schedule Assistant, Smart Timetable and Payments Hub.",
      },
      {
        title: "Real-time by default",
        description: "Firebase handles the live database, authentication and cloud storage.",
      },
      {
        title: "Finished interface",
        description: "Dark mode, accessibility features and considered micro-interactions throughout.",
      },
    ],
    challenges: [
      {
        problem: "Ten services can easily feel like ten products.",
        solution: "Owned the whole path from system design to live deployment, so every tool shares one interface and one account.",
      },
    ],
  },
  {
    slug: "sci-fi-shooter",
    form: "drone",
    title: "Sci-Fi Shooter",
    tagline: "A first-person shooter with enemies that hunt you down.",
    category: "Game Dev",
    description:
      "A complete FPS prototype built from scratch in Unity, with NavMesh enemy AI, a volumetric laser weapon and 3D spatial audio.",
    year: "2024",
    role: "Game developer",
    duration: "2024",
    status: "Prototype",
    tech: ["Unity3D", "C#", "NavMesh AI", "Mixamo"],
    highlights: [
      {
        title: "Enemies that chase and shoot",
        description: "NavMesh agents pursue the player through the level and attack with lasers.",
      },
      {
        title: "A weapon with weight",
        description: "Volumetric beam with cooldown, recoil simulation and muzzle-flash effects.",
      },
      {
        title: "Adaptive difficulty",
        description: "ML-driven gameplay mechanics adjust the challenge to the player.",
      },
    ],
    challenges: [
      {
        problem: "Combat has to read clearly in a fast first-person view.",
        solution: "Built a full health and UI system with spatial audio, so threats are heard as well as seen.",
      },
    ],
  },
  {
    slug: "space-shooter-2d",
    form: "ship",
    title: "Space Shooter 2D",
    tagline: "An endless mobile game that never spawns the same wave twice.",
    category: "Game Dev",
    description:
      "Developed and released an endless mobile game with procedurally spawned enemy waves, dynamic scoring and an interface tuned for mobile and PC.",
    year: "2024",
    role: "Game developer",
    duration: "2024",
    status: "Live",
    tech: ["Unity3D", "C#"],
    highlights: [
      { title: "Procedural waves", description: "Enemy waves are generated as you play, so each run is different." },
      { title: "Two platforms, one interface", description: "Cross-platform UI optimised for both mobile and PC." },
    ],
    challenges: [
      {
        problem: "An endless game goes flat without a reason to keep playing.",
        solution: "Paired procedural spawning with dynamic scoring and immersive background music.",
      },
    ],
  },
  {
    slug: "quotex-signal-bot",
    form: "wave",
    title: "Quotex Signal Bot",
    tagline: "The autonomous bot that grew into Signal Glow.",
    category: "Automation",
    description:
      "An autonomous Telegram bot that analyses more than 40 forex and crypto assets in real time and sends one high-quality signal a minute.",
    year: "2024",
    role: "Developer",
    duration: "2024",
    status: "Live",
    tech: ["Python", "asyncio", "Telegram Bot API", "yfinance", "pandas"],
    metrics: [
      { label: "Assets analysed", value: "40+" },
      { label: "Signals per minute", value: "1" },
    ],
    highlights: [
      { title: "Disciplined delivery", description: "One signal a minute, scored for confidence with EMA and RSI, to avoid overtrading." },
      { title: "Adaptive asset rotation", description: "Moves between assets and filters out unclear markets instead of forcing a call." },
    ],
    challenges: [
      {
        problem: "Watching 40 assets at once without falling behind the market.",
        solution: "A clean async architecture with countdown alerts and error filtering.",
      },
    ],
  },
  {
    slug: "ai-rule-engine-design",
    form: "graph",
    title: "AI Rule Engine Design",
    tagline: "Modular decision systems with predictable automation.",
    category: "AI",
    description:
      "Designed a composable rule engine to power deterministic decision flows, triggers, and policy-based automation with strong observability.",
    year: "2026",
    role: "Systems Architect",
    duration: "3 weeks",
    status: "Prototype",
    tech: ["TypeScript", "Node.js", "Testing", "Architecture"],
    metrics: [
      { label: "Decision latency", value: "< 25ms" },
      { label: "Rules coverage", value: "92%" },
      { label: "Incident rate", value: "0" },
    ],
    highlights: [
      {
        title: "Policy-first architecture",
        description:
          "Rules expressed as policies with strict inputs/outputs to keep execution predictable and testable.",
      },
      {
        title: "Auditability",
        description:
          "Every decision logs a trace explaining which rules fired and why (debuggable by design).",
      },
      {
        title: "Extensibility",
        description:
          "Plug-in rule packs for new domains without changing the core evaluator.",
      },
    ],
    challenges: [
      {
        problem: "Rule conflicts and ordering edge cases.",
        solution:
          "Introduced explicit precedence + deterministic evaluation and a test harness for regression scenarios.",
      },
      {
        problem: "Hard-to-debug ‘why did this happen?’ outcomes.",
        solution:
          "Added a decision trace format and structured logging with stable event schemas.",
      },
    ],
  },
  {
    slug: "algorithmic-trading-bot-logic",
    form: "bars",
    title: "Algorithmic Trading Bot Logic",
    tagline: "Risk-first strategy systems with measurable performance.",
    category: "Trading",
    description:
      "Built a strategy evaluation framework with risk constraints, position sizing, and backtesting hooks to avoid logic drift between research and execution.",
    year: "2026",
    role: "Automation Engineer",
    duration: "4 weeks",
    status: "In Development",
    tech: ["Python", "Backtesting", "Risk", "Data"],
    metrics: [
      { label: "Backtest runtime", value: "-42%" },
      { label: "Risk violations", value: "0" },
      { label: "Strategy iterations", value: "30+" },
    ],
    highlights: [
      {
        title: "Risk constraints as first-class",
        description:
          "Stops, limits, exposure caps, and volatility filters enforced before signal execution.",
      },
      {
        title: "Deterministic simulation",
        description:
          "Clean separation between data feed, strategy, and execution model to keep results reproducible.",
      },
    ],
    challenges: [
      {
        problem: "Overfitting and misleading metrics.",
        solution:
          "Implemented walk-forward evaluation and baseline comparisons with robust reporting.",
      },
    ],
  },
  {
    slug: "full-stack-dashboard-engineering",
    form: "stack",
    title: "Full-Stack Dashboard Engineering",
    tagline: "Real-time monitoring + analytics dashboards.",
    category: "Web",
    description:
      "Delivered dashboards with real-time metrics, alerting hooks, and a clean information hierarchy designed for decision-making.",
    year: "2025",
    role: "Full-Stack Engineer",
    duration: "2 weeks",
    status: "Live",
    tech: ["Next.js", "TypeScript", "Tailwind", "APIs"],
    highlights: [
      {
        title: "Information design",
        description:
          "Prioritized signal over noise with tiered KPIs and progressive disclosure.",
      },
      {
        title: "Performance",
        description:
          "Virtualized lists and reduced render churn to keep interactions responsive.",
      },
    ],
    challenges: [
      {
        problem: "Data volume causing UI lag.",
        solution:
          "Added client-side caching and rendering optimization for heavy tables.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
