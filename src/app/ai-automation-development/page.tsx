import { TopicPage, type Topic } from "@/components/TopicPage";

export const metadata = {
  title: "AI Automation Development",
  description:
    "AI automation development services: build intelligent workflows, decision systems, and production-ready automation that scales.",
};

const faqs = [
  {
    q: "What is AI automation development?",
    a: "AI automation development is the design and implementation of systems that combine deterministic workflow automation with AI decision layers (classification, extraction, retrieval, and reasoning), so operations scale without manual overhead.",
  },
  {
    q: "Do you build rule-based systems or LLM-based systems?",
    a: "Both. In production, the best systems usually combine deterministic rules (predictability) with AI components (adaptability) behind strong interfaces and validation.",
  },
  {
    q: "How do you control cost and latency?",
    a: "Caching, prompt + retrieval optimization, batching, fallbacks, and measuring the real bottleneck. Cost/latency are treated as first-class constraints.",
  },
  {
    q: "Can you integrate with existing tools (CRM, Slack, email, internal APIs)?",
    a: "Yes. I design automation as modular components with clear contracts so integrations remain stable as requirements evolve.",
  },
  {
    q: "How do you handle hallucinations and reliability?",
    a: "Grounding (RAG), structured outputs, validation layers, deterministic post-processing, and monitoring. If an output matters, it must be checkable.",
  },
];

const topic: Topic = {
  title: "AI Automation Development",
  subtitle: "Build intelligent automation systems that reduce manual work, improve reliability, and scale with your product.",
  form: "stack",
  intro: {
    title: "Intelligent automation that scales",
    body: "I architect automation systems with clear boundaries, measurable performance, and reliability by design — so workflows stay stable as volume and complexity increase.",
    actions: [
      {
        label: "Book strategy call",
        href: "/book"
      },
      {
        label: "Engagement models",
        href: "/work-with-me"
      }
    ]
  },
  first: {
    title: "When you need AI automation",
    items: [
      "Manual processes are consuming hours per week",
      "Decisions depend on messy, unstructured data",
      "Operations are scaling but headcount can’t",
      "You need repeatable, auditable outcomes",
      "You want automation without breaking reliability"
    ]
  },
  second: {
    title: "Types of systems",
    items: [
      "Workflow automation frameworks",
      "Decision engines (rules + AI)",
      "RAG-based internal knowledge systems",
      "Document intelligence (extract/validate)",
      "Human-in-the-loop review pipelines",
      "Dashboards for monitoring + audit trails"
    ]
  },
  process: [
    {
      title: "Discovery",
      body: "Clarify goals, constraints, data sources, and success metrics."
    },
    {
      title: "Architecture",
      body: "Define boundaries, contracts, fallbacks, and failure modes."
    },
    {
      title: "Build",
      body: "Implement in milestones with validation + observability."
    },
    {
      title: "Launch",
      body: "Ship with monitoring, docs, and iteration loop."
    }
  ],
  closing: {
    title: "Ready to automate?",
    body: "Book a strategy call and I’ll map a clear architecture plan: components, risks, timelines, and the fastest path to measurable impact.",
    actions: [
      {
        label: "Book your call",
        href: "/book"
      },
      {
        label: "View case studies",
        href: "/projects"
      }
    ]
  },
  faqs,
};

export default function AIAutomationDevelopmentPage() {
  return <TopicPage topic={topic} />;
}
