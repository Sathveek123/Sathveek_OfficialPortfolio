import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Band, Closing, Rows, Steps } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

type Guide = {
  slug: string;
  title: string;
  description: string;
  steps: Array<{ title: string; body: string }>;
  related?: Array<{ label: string; href: string }>;
};

const GUIDES: Guide[] = [
  {
    slug: "how-to-implement-rag-system",
    title: "How to Implement a RAG System",
    description: "A production-focused checklist for retrieval-first reliability.",
    steps: [
      {
        title: "Define the job",
        body: "Clarify what the system should answer, what sources are allowed, and what failure looks like. Define success metrics and constraints (latency, cost, permissions).",
      },
      {
        title: "Build retrieval foundations",
        body: "Chunking + metadata, hybrid search, and re-ranking usually matter more than the model. Treat retrieval as the core system.",
      },
      {
        title: "Add generation with guardrails",
        body: "Use structured outputs, citations, and validation. If output triggers actions, add deterministic checks and safe fallbacks.",
      },
      {
        title: "Evaluate + monitor",
        body: "Create a small evaluation set, track quality metrics, and monitor drift/cost/latency in production.",
      },
    ],
    related: [
      { label: "RAG agent development", href: "/rag-agent-development" },
      { label: "AI automation development", href: "/ai-automation-development" },
    ],
  },
  {
    slug: "how-to-optimize-react-app",
    title: "How to Optimize a React App",
    description: "Measure, isolate, fix the biggest bottleneck, and prevent regressions.",
    steps: [
      {
        title: "Measure first",
        body: "Profile the slow route. Identify whether the bottleneck is data, rendering, or bundle cost.",
      },
      {
        title: "Reduce render churn",
        body: "Fix hot components, stabilize props, memoize carefully, and avoid unnecessary state updates.",
      },
      {
        title: "Fix data + caching",
        body: "Cache repeated requests, reduce payload size, and move heavy work off the main thread.",
      },
      {
        title: "Lock it in",
        body: "Add budgets, regression checks, and route-level monitoring.",
      },
    ],
    related: [{ label: "React performance optimization", href: "/react-performance-optimization" }],
  },
];

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  return guide ? { title: guide.title, description: guide.description } : {};
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return notFound();

  return (
    <PageShell
      title={guide.title}
      subtitle={guide.description}
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Guide" }]}
      form={slug.includes("rag") ? "graph" : "bars"}
    >
      <Band title="Step by step" lead="Written for production constraints: reliability, latency, cost and maintainability.">
        <Steps items={guide.steps} />
      </Band>
      {guide.related?.length ? (
        <Band title="Go deeper" alt>
          <Rows items={guide.related.map((r) => ({ title: r.label, href: r.href }))} />
        </Band>
      ) : null}
      <Closing
        title="Want help implementing it?"
        body="If you want a production-ready build, not a prototype, book a strategy call and I’ll map a plan you can execute."
        actions={[{ label: "Book a strategy call", href: "/book" }, { label: "Work with me", href: "/work-with-me" }]}
      />
    </PageShell>
  );
}
