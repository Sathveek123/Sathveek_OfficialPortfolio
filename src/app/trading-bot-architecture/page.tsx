import { TopicPage, type Topic } from "@/components/TopicPage";

export const metadata = {
  title: "Trading Bot Architecture",
  description:
    "Trading bot architecture and automated trading system design: risk-first strategy evaluation, backtesting integrity, and production reliability.",
};

const faqs = [
  {
    q: "Do you build strategies or the system around strategies?",
    a: "Both. Most failures come from the system: inconsistent data, hidden execution assumptions, weak risk boundaries, and missing monitoring. I architect the framework that keeps strategies honest.",
  },
  {
    q: "How do you prevent overfitting?",
    a: "Walk-forward evaluation, baseline comparisons, robust metrics, and explicit assumptions. We optimize for stability, not a perfect backtest.",
  },
  {
    q: "Can you design for paper trading and live execution?",
    a: "Yes. The architecture separates the strategy core from the execution model so paper/live are consistent and testable.",
  },
  {
    q: "What about risk management?",
    a: "Risk is first-class: position sizing, exposure caps, stops, volatility filters, and circuit breakers enforced before signal execution.",
  },
];

const topic: Topic = {
  title: "Trading Bot Architecture",
  subtitle: "Risk-first automation: strategy evaluation frameworks that don’t break under real market constraints.",
  form: "candles",
  intro: {
    title: "Trading systems are reliability systems",
    body: "I architect trading automation with deterministic simulation, risk boundaries, and monitoring so the system behaves predictably — even when the market doesn’t.",
    actions: [
      {
        label: "Related case study",
        href: "/projects/algorithmic-trading-bot-logic"
      },
      {
        label: "Get framework",
        href: "/resources/trading-bot-framework"
      }
    ]
  },
  first: {
    title: "Architecture pillars",
    items: [
      "Clean separation: data feed, strategy, execution",
      "Deterministic simulation + reproducible results",
      "Risk constraints enforced before signals",
      "Backtesting integrity checks",
      "Audit trail: decisions and reasons",
      "Monitoring + circuit breakers"
    ]
  },
  second: {
    title: "Common failure modes",
    items: [
      "Logic drift between research and live execution",
      "Data quality issues and survivorship bias",
      "Latency and slippage assumptions",
      "Missing guardrails during volatility",
      "No observability until after loss"
    ],
    bad: true
  },
  closing: {
    title: "Want a risk-first architecture review?",
    body: "Book a strategy call and I’ll map the top reliability risks in your trading automation and the fastest path to hardening the system.",
    actions: [
      {
        label: "Book your call",
        href: "/book"
      },
      {
        label: "Work with me",
        href: "/work-with-me"
      }
    ]
  },
  faqs,
};

export default function TradingBotArchitecturePage() {
  return <TopicPage topic={topic} />;
}
