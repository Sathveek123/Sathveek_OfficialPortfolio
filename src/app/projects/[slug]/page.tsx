import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { Band, Closing, Facts, Rows, Tags } from "@/components/kit";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { getProjectBySlug, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  return project ? { title: project.title, description: project.description } : {};
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const project = getProjectBySlug((await params).slug);
  if (!project) return notFound();

  const related = projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score: (p.category === project.category ? 3 : 0) + p.tech.filter((t) => project.tech.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || (a.p.year < b.p.year ? 1 : -1))
    .slice(0, 2)
    .map((x) => x.p);

  return (
    <PageShell
      title={project.title}
      subtitle={project.description}
      crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]}
      form={project.form}
      meta={[project.status, project.category]}
    >
      <Band title={project.tagline} alt layout="stack">
        <Facts
          text
          items={[
            { label: "Role", value: project.role },
            { label: "Timeline", value: project.duration },
            { label: "Status", value: project.status },
          ]}
        />
        {project.metrics?.length ? (
          <div style={{ marginTop: 56 }}>
            <Facts items={project.metrics} />
          </div>
        ) : null}
      </Band>

      <Band title="What it does">
        <Rows items={project.highlights.map((h) => ({ title: h.title, body: h.description }))} />
        <h3 className="d3" style={{ margin: "44px 0 14px" }}>
          Built with
        </h3>
        <Tags items={project.tech} />
      </Band>

      <Band title={project.challenges.length > 1 ? "What was hard" : "The hard part"} alt>
        <Rows items={project.challenges.map((c) => ({ title: c.problem, body: c.solution }))} />
      </Band>

      <section className="solid band">
        <div className="wrap">
          <h2 className="d2" style={{ marginBottom: 36 }}>
            More projects
          </h2>
          <div className="tiles">
            {related.map((r) => (
              <ProjectTile key={r.slug} project={r} />
            ))}
          </div>
        </div>
      </section>

      <Closing
        title="Want something like this?"
        body="Tell me what you’re building and where it hurts. I’ll come back with a plan."
        actions={[{ label: "Start a conversation", href: "/contact" }, { label: "All projects", href: "/projects" }]}
      />
    </PageShell>
  );
}
