import { Band, Closing, Grid, Rows } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { resources } from "@/lib/authority";
import { resourcePages } from "@/lib/resources";

export const metadata = {
  title: "Resources",
  description: "Free templates, guides and checklists for AI systems, trading bots, React performance and system design.",
};

export default function ResourcesPage() {
  return (
    <PageShell
      title="Resources"
      subtitle="Free templates, guides and frameworks I use when designing systems."
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      form="stack"
    >
      <Band title="Available now" lead="Leave your email and I’ll send it over.">
        <Rows items={Object.values(resourcePages).map((r) => ({ title: r.title, body: r.subtitle, aside: "Free", href: `/resources/${r.slug}` }))} />
      </Band>
      <Band title="Read right away" alt>
        <Rows
          items={[
            { title: "How to implement a RAG system", body: "A production-focused checklist for retrieval-first reliability.", aside: "Guide", href: "/guides/how-to-implement-rag-system" },
            { title: "How to optimize a React app", body: "Measure, isolate, fix the biggest bottleneck, and prevent regressions.", aside: "Guide", href: "/guides/how-to-optimize-react-app" },
            { title: "LangChain vs LlamaIndex", body: "A practical comparison for production RAG and agent workflows.", aside: "Comparison", href: "/vs/langchain-vs-llamaindex" },
            { title: "Pinecone vs Weaviate", body: "Vector database trade-offs: operations, cost and retrieval features.", aside: "Comparison", href: "/vs/pinecone-vs-weaviate" },
          ]}
        />
      </Band>
      <Band title="Coming soon" layout="stack">
        <Grid cols={2} items={resources.map((r) => ({ title: r.title, body: r.description }))} />
      </Band>
      <Closing
        title="Need something specific?"
        body="Tell me what would help you, and I’ll point you to the closest thing I have."
        actions={[{ label: "Send a message", href: "/contact" }]}
      />
    </PageShell>
  );
}
