import { TopicPage, type Topic } from "@/components/TopicPage";

export const metadata = {
  title: "React Performance Optimization",
  description:
    "React and Next.js performance optimization: faster routes, stable Core Web Vitals, and measurable improvements.",
};

const faqs = [
  {
    q: "What do you optimize first?",
    a: "The biggest bottleneck. I measure route performance, rendering hot paths, data loading, and bundle cost — then optimize where impact is proven.",
  },
  {
    q: "Do you handle both frontend and backend performance?",
    a: "Yes. UI slowness is often data + caching. I treat the system end-to-end: API latency, caching, payload size, and rendering cost.",
  },
  {
    q: "Can you help with Core Web Vitals?",
    a: "Yes. We improve LCP, INP, and CLS by fixing render churn, font/image strategies, and reducing blocking work.",
  },
  {
    q: "Do you refactor everything?",
    a: "No. I prioritize safe, incremental changes with benchmarks so you see measurable improvements without risky rewrites.",
  },
];

const topic: Topic = {
  title: "React Performance Optimization",
  subtitle: "Make your React/Next app fast, stable, and measurable — without a rewrite.",
  form: "bars",
  intro: {
    title: "Speed is a product feature",
    body: "I optimize performance with a systems approach: measure, isolate bottlenecks, fix the highest leverage constraints, and prevent regressions.",
    actions: [
      {
        label: "Book strategy call",
        href: "/book"
      },
      {
        label: "Get checklist",
        href: "/resources/react-performance"
      }
    ]
  },
  first: {
    title: "Common symptoms",
    items: [
      "Slow route transitions",
      "Heavy dashboards with laggy tables",
      "Unstable INP due to main-thread work",
      "Large bundles and poor code splitting",
      "Re-renders and state churn",
      "Uncached data + repeated requests"
    ]
  },
  second: {
    title: "What I deliver",
    items: [
      "Baseline measurements + bottleneck map",
      "Route-level bundle + rendering improvements",
      "Data fetching + caching strategy",
      "CWV improvement plan",
      "Before/after benchmarks",
      "Guardrails to prevent regressions"
    ]
  },
  closing: {
    title: "Want measurable improvements?",
    body: "Bring one slow route and I’ll tell you what I would fix first — with a clear implementation plan.",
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

export default function ReactPerformanceOptimizationPage() {
  return <TopicPage topic={topic} />;
}
