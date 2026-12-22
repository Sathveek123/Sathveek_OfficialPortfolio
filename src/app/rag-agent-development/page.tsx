import { TopicPage, type Topic } from "@/components/TopicPage";

export const metadata = {
  title: "RAG Agent Development",
  description:
    "RAG agent development and AI knowledge base architecture: retrieval-first reliability with measurable accuracy and cost control.",
};

const faqs = [
  {
    q: "What is RAG?",
    a: "Retrieval-Augmented Generation: a pattern where the system retrieves relevant context (documents, records, facts) and then generates an answer grounded in that context.",
  },
  {
    q: "How do you improve answer accuracy?",
    a: "Better retrieval (chunking, embeddings, metadata filters), better ranking, better prompts, and validation. Most RAG failures are retrieval failures.",
  },
  {
    q: "How do you handle privacy and security?",
    a: "Access control on retrieval, scoped indexes, encryption in transit/at rest, redaction, and audit logs. The retrieval layer must respect permissions.",
  },
  {
    q: "Do you support evaluation and monitoring?",
    a: "Yes. We define measurable quality metrics, run evaluation sets, and monitor drift/cost/latency in production.",
  },
];

const topic: Topic = {
  title: "RAG Agent Development",
  subtitle: "Build reliable AI knowledge systems: retrieval-first answers, measurable accuracy, and cost control.",
  form: "graph",
  intro: {
    title: "Ground answers in your data",
    body: "I architect RAG systems with strong retrieval foundations, evaluation, and guardrails — so the system is useful, safe, and maintainable.",
    actions: [
      {
        label: "Book strategy call",
        href: "/book"
      },
      {
        label: "AI automation services",
        href: "/ai-automation-development"
      }
    ]
  },
  first: {
    title: "RAG architecture patterns",
    items: [
      "Chunking + metadata strategies",
      "Hybrid retrieval (semantic + keyword)",
      "Re-ranking for precision",
      "Citations and traceability",
      "Structured outputs + validation",
      "Human-in-the-loop escalation"
    ]
  },
  second: {
    title: "Common constraints",
    items: [
      "Cost control under heavy usage",
      "Latency budgets for interactive UX",
      "Permissions + multi-tenant security",
      "Freshness and document sync",
      "Evaluation: quality you can measure"
    ]
  },
  closing: {
    title: "Want a RAG roadmap?",
    body: "Book a call and I’ll map a retrieval-first architecture plan with evaluation, monitoring, and security built in.",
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

export default function RAGAgentDevelopmentPage() {
  return <TopicPage topic={topic} />;
}
