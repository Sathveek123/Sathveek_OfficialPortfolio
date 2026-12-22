import { TopicPage, type Topic } from "@/components/TopicPage";

export const metadata = {
  title: "AI Rule Engine Design",
  description:
    "AI rule engine design and decision system development: predictable automation with strong auditability and performance.",
};

const faqs = [
  {
    q: "What’s the difference between a rule engine and an AI agent?",
    a: "A rule engine is deterministic: given the same inputs, it produces the same output. An AI agent can be adaptive. In production, rule engines often provide the reliable backbone while AI components handle fuzzy inputs.",
  },
  {
    q: "When should we use rules vs ML/LLMs?",
    a: "Use rules for policy and compliance constraints, safety boundaries, and anything that must be explainable. Use ML/LLMs for extraction, classification, retrieval, and summarization — then validate outputs before action.",
  },
  {
    q: "How do you ensure auditability?",
    a: "Decision traces. Every evaluation emits structured logs describing which rules fired, why, and what input values were used.",
  },
  {
    q: "Can you support non-technical rule authors?",
    a: "Yes. We can add a rules DSL, versioning, and a safe review workflow. The key is strong validation and a sandbox.",
  },
];

const topic: Topic = {
  title: "AI Rule Engine Design",
  subtitle: "Build deterministic decision systems with clear policies, predictable behavior, and audit-ready traces.",
  form: "graph",
  intro: {
    title: "Deterministic decisions. Observable outcomes.",
    body: "I architect rule engines that stay reliable under change: strict inputs/outputs, precedence, regression testing, and decision traces for debuggability.",
    actions: [
      {
        label: "Related case study",
        href: "/projects/ai-rule-engine-design"
      },
      {
        label: "Book strategy call",
        href: "/book"
      }
    ]
  },
  first: {
    title: "What a production rule engine includes",
    items: [
      "Rule schemas with strict validation",
      "Deterministic evaluation order + precedence",
      "Decision traces (explainability)",
      "Test harness + regression scenarios",
      "Versioning + safe rollout",
      "Metrics + monitoring hooks"
    ]
  },
  second: {
    title: "Common failure modes (and fixes)",
    items: [
      "Rule conflicts: explicit precedence + linting",
      "Hidden assumptions: structured inputs + contracts",
      "Hard-to-debug outcomes: decision traces",
      "Silent drift: tests + monitoring + version pinning",
      "Unsafe updates: staged rollouts + change reviews"
    ],
    bad: true
  },
  closing: {
    title: "Need a decision engine?",
    body: "If your product has policies, risk rules, or complex conditional flows, a rule engine can become a strategic moat — predictable and evolvable.",
    actions: [
      {
        label: "Work with me",
        href: "/work-with-me"
      },
      {
        label: "Ask a question",
        href: "/contact"
      }
    ]
  },
  faqs,
};

export default function AIRuleEngineDesignPage() {
  return <TopicPage topic={topic} />;
}
