import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { FormName } from "@/components/blocks/formations";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { Band, Rows, Tags } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { blogPosts, type BlogCategory } from "@/lib/blog";
import { formatDate } from "@/lib/date";

type Props = { params: Promise<{ slug: string }> };

const forms: Record<BlogCategory, FormName> = {
  AI: "graph",
  Automation: "stack",
  Web: "campus",
  Trading: "candles",
  "Game Dev": "drone",
};

export const generateStaticParams = () => blogPosts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return notFound();

  const related = blogPosts
    .filter((p) => p.slug !== slug)
    .map((p) => ({ p, score: (p.category === post.category ? 3 : 0) + p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, 3)
    .map((x) => x.p);

  return (
    <>
      <ReadingProgress />
      <PageShell
        title={post.title}
        subtitle={post.description}
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.category }]}
        form={forms[post.category]}
        meta={[post.category, formatDate(post.date), `${post.readingTime} read`]}
      >
        <section className="solid band">
          <div className="wrap article">
            <article className="prose">
              {post.sections.flatMap((s) => [
                <h2 key={s.id} id={s.id}>
                  {s.title}
                </h2>,
                ...(s.paragraphs ?? []).map((p) => <p key={p}>{p}</p>),
                s.list ? (
                  <ul key={`${s.id}-l`} className="checks">
                    {s.list.map((l) => (
                      <li key={l}>
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                ) : null,
                s.code ? (
                  <pre key={`${s.id}-c`} className="code">
                    {s.code}
                  </pre>
                ) : null,
              ])}
              <div style={{ marginTop: 56 }} className="muted">
                <Tags items={post.tags} />
              </div>
              <div>
                <Link href="/blog" className="link">
                  Back to all articles
                </Link>
              </div>
            </article>
            <TableOfContents items={post.sections.map((s) => ({ id: s.id, title: s.title, level: 2 as const }))} />
          </div>
        </section>
        <Band title="Read next" alt>
          <Rows items={related.map((r) => ({ title: r.title, body: r.description, aside: r.category, href: `/blog/${r.slug}` }))} />
        </Band>
      </PageShell>
    </>
  );
}
