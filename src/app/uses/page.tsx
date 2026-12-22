import { Band, Checks, Closing, Rows, Tags } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { skills } from "@/lib/resume";

export const metadata = { title: "Uses", description: "The languages, tools and setup Sathveek Nalla builds with." };

export default function UsesPage() {
  return (
    <PageShell
      title="Tools and setup"
      subtitle="What I use to build systems faster, cleaner and more reliably."
      crumbs={[{ label: "Home", href: "/" }, { label: "Uses" }]}
      form="campus"
    >
      <Band title="Skills by area">
        <Rows items={skills.map((g) => ({ title: g.group, body: <Tags items={g.items} /> }))} />
      </Band>
      <Band title="Day to day" alt>
        <div className="grid2">
          <div>
            <h3 className="d3" style={{ marginBottom: 20 }}>
              Development
            </h3>
            <Checks items={["VS Code", "Next.js, TypeScript and Tailwind", "Git and GitHub"]} />
          </div>
          <div>
            <h3 className="d3" style={{ marginBottom: 20 }}>
              AI and automation
            </h3>
            <Checks
              items={[
                "Prompt engineering workflows and agent tooling",
                "Custom bots and scheduled jobs",
                "System diagrams and documentation-first design",
              ]}
            />
          </div>
        </div>
      </Band>
      <Closing
        title="See what they build."
        body="The tools matter less than what comes out of them."
        actions={[{ label: "See the projects", href: "/projects" }, { label: "How I think", href: "/philosophy" }]}
        form="drone"
      />
    </PageShell>
  );
}
