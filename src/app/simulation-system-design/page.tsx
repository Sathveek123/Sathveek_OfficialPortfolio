import { TopicPage, type Topic } from "@/components/TopicPage";

export const metadata = {
  title: "Simulation System Design",
  description:
    "Simulation system design and forecasting engine architecture: throughput, correctness, and measurable performance under scale.",
};

const faqs = [
  {
    q: "What makes simulation systems hard?",
    a: "Throughput + correctness under constraints. You’re managing large state spaces, reproducibility, edge cases, and performance trade-offs simultaneously.",
  },
  {
    q: "How do you keep results reproducible?",
    a: "Deterministic inputs, versioned datasets, seeded randomness, strict configuration schemas, and audit logs.",
  },
  {
    q: "Can this run in real time?",
    a: "Yes, depending on constraints. We design for batching, caching, parallel execution, and clearly defined time budgets.",
  },
  {
    q: "Do you build dashboards for simulation outputs?",
    a: "Yes. Observability and reporting are part of the system so stakeholders can trust the results.",
  },
];

const topic: Topic = {
  title: "Simulation System Design",
  subtitle: "Forecasting and simulation engines engineered for throughput, correctness, and debuggability.",
  form: "wave",
  intro: {
    title: "Model the world. Measure the outcome.",
    body: "I architect simulation systems with strong data boundaries, deterministic evaluation, and performance budgets — so results are trustworthy and usable.",
    actions: [
      {
        label: "Book strategy call",
        href: "/book"
      },
      {
        label: "View systems",
        href: "/projects"
      }
    ]
  },
  first: {
    title: "Use cases",
    items: [
      "Forecasting and scenario analysis",
      "Monte Carlo simulations",
      "Pricing and risk modeling",
      "Supply chain and operations modeling",
      "Capacity planning and reliability analysis"
    ]
  },
  second: {
    title: "System components",
    items: [
      "Data model + validation",
      "Simulation core (pure, testable)",
      "Execution engine (parallelism + caching)",
      "Metrics + reporting",
      "Audit logs for reproducibility",
      "Dashboards + export pipelines"
    ]
  },
  closing: {
    title: "Need a forecasting engine?",
    body: "If you need a simulation system that stays fast, correct, and maintainable, book a call and we’ll map the architecture.",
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

export default function SimulationSystemDesignPage() {
  return <TopicPage topic={topic} />;
}
