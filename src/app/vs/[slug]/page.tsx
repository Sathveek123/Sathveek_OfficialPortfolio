import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Band, Checks, Closing, Rows } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

type VsPage = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  prosA: string[];
  prosB: string[];
  verdict: string;
  links?: Array<{ label: string; href: string }>;
};

const VS_PAGES: VsPage[] = [
  {
    slug: "langchain-vs-llamaindex",
    title: "LangChain vs LlamaIndex",
    description: "A practical comparison for production RAG and agent workflows.",
    summary:
      "Both can ship production systems. The decision depends on whether you want a broader agent framework (LangChain) or a retrieval-first toolkit with strong indexing patterns (LlamaIndex).",
    prosA: [
      "Broad ecosystem + integrations",
      "Agent/tooling primitives",
      "Good for orchestration-heavy flows",
    ],
    prosB: [
      "Retrieval/indexing focus",
      "Great for document pipelines",
      "Strong patterns for RAG evaluation",
    ],
    verdict:
      "If your core is retrieval + knowledge workflows, start with LlamaIndex. If orchestration and multi-step tool use is central, LangChain is often faster to iterate with.",
    links: [
      { label: "RAG agent development", href: "/rag-agent-development" },
      { label: "AI automation development", href: "/ai-automation-development" },
    ],
  },
  {
    slug: "pinecone-vs-weaviate",
    title: "Pinecone vs Weaviate",
    description: "Vector database trade-offs: operations, cost, and retrieval features.",
    summary:
      "Both are viable. The right choice depends on your hosting constraints, filtering needs, and operational preferences.",
    prosA: ["Managed ops simplicity", "Predictable scaling model", "Fast to start"],
    prosB: ["Self-hosting optional", "Flexible schema + modules", "Strong filtering patterns"],
    verdict:
      "Pick the database your team can operate confidently. Retrieval reliability matters more than minor benchmark differences.",
    links: [{ label: "RAG agent development", href: "/rag-agent-development" }],
  },
];

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => VS_PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = VS_PAGES.find((p) => p.slug === slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function VsPage({ params }: Props) {
  const { slug } = await params;
  const page = VS_PAGES.find((p) => p.slug === slug);
  if (!page) return notFound();

  const [a, b] = page.title.split(" vs ");
  const others = VS_PAGES.filter((p) => p.slug !== slug);

  return (
    <PageShell
      title={page.title}
      subtitle={page.description}
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Comparison" }]}
      form="text:VS"
    >
      <Band title="What each does well" lead={page.summary} layout="stack">
        <div className="grid2">
          {[
            { name: a, pros: page.prosA },
            { name: b, pros: page.prosB },
          ].map((x) => (
            <div key={x.name} className="panel">
              <h3 className="d3" style={{ marginBottom: 22 }}>
                {x.name}
              </h3>
              <Checks items={x.pros} />
            </div>
          ))}
        </div>
      </Band>
      <Band title="The verdict" alt>
        <p className="d3" style={{ lineHeight: 1.45 }}>
          {page.verdict}
        </p>
      </Band>
      <Band title="Keep reading">
        <Rows
          items={[
            ...others.map((o) => ({ title: o.title, body: o.description, href: `/vs/${o.slug}` })),
            ...(page.links ?? []).map((l) => ({ title: l.label, href: l.href })),
          ]}
        />
      </Band>
      <Closing
        title="Still deciding?"
        body="Bring your constraints to a call and we’ll choose the one your team can operate confidently."
        actions={[{ label: "Book a strategy call", href: "/book" }, { label: "Work with me", href: "/work-with-me" }]}
      />
    </PageShell>
  );
}
