import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { FormName } from "@/components/blocks/formations";
import { Band, Facts, Rows, Tags } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { formatDate } from "@/lib/date";
import { newsEntries, newsTypeMeta, type NewsType } from "@/lib/news";

type Props = { params: Promise<{ slug: string }> };

const forms: Record<NewsType, FormName> = {
  launch: "ship",
  update: "stack",
  experiment: "graph",
  achievement: "stairs",
  learning: "wave",
  bts: "bars",
};

export const generateStaticParams = () => newsEntries.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = newsEntries.find((e) => e.slug === slug);
  return entry ? { title: entry.title, description: entry.description } : {};
}

export default async function NewsEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = newsEntries.find((e) => e.slug === slug);
  if (!entry) return notFound();

  const related = newsEntries
    .filter((e) => e.slug !== entry.slug)
    .map((e) => ({ e, score: (e.type === entry.type ? 2 : 0) + e.tags.filter((t) => entry.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.e.date < b.e.date ? 1 : -1))
    .slice(0, 3)
    .map((x) => x.e);

  const metrics = entry.metrics
    ? [
        { label: "Before", value: entry.metrics.before },
        { label: "After", value: entry.metrics.after },
        { label: "Impact", value: entry.metrics.improvement },
      ].filter((m) => m.value)
    : [];

  return (
    <PageShell
      title={entry.title}
      subtitle={entry.description}
      crumbs={[{ label: "Home", href: "/" }, { label: "News", href: "/news" }, { label: newsTypeMeta[entry.type].label }]}
      form={forms[entry.type]}
      meta={[newsTypeMeta[entry.type].label, formatDate(entry.date)]}
    >
      {metrics.length ? (
        <section className="solid alt band">
          <div className="wrap">
            <Facts text items={metrics} />
          </div>
        </section>
      ) : null}
      <Band title="The full story">
        <div className="prose">
          {entry.content.split("\n\n").map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {entry.tech?.length ? (
          <>
            <h3 className="d3" style={{ margin: "44px 0 14px" }}>
              Built with
            </h3>
            <Tags items={entry.tech} />
          </>
        ) : null}
        <div className="btns" style={{ marginTop: 40 }}>
          {entry.links?.article ? (
            <Link href={entry.links.article} className="btn">
              Open the related page
            </Link>
          ) : null}
          {entry.links?.github ? (
            <a href={entry.links.github} target="_blank" rel="noreferrer" className="btn quiet">
              View on GitHub
            </a>
          ) : null}
          {entry.links?.demo ? (
            <a href={entry.links.demo} target="_blank" rel="noreferrer" className="btn quiet">
              Open the demo
            </a>
          ) : null}
          <Link href="/news" className="btn quiet">
            All news
          </Link>
        </div>
      </Band>
      <Band title="Related updates" alt>
        <Rows items={related.map((r) => ({ title: r.title, body: r.description, aside: formatDate(r.date), href: `/news/${r.slug}` }))} />
      </Band>
    </PageShell>
  );
}
