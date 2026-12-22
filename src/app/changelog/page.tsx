import { Band, Rows } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { changelog } from "@/lib/authority";
import { formatDate } from "@/lib/date";

export const metadata = { title: "Changelog", description: "What changed on this site, and why." };

const labels = { feature: "Feature", fix: "Fix", design: "Design", perf: "Performance" };

export default function ChangelogPage() {
  return (
    <PageShell
      title="Changelog"
      subtitle="Improvements to this site, shipped in public: what changed and why it matters."
      crumbs={[{ label: "Home", href: "/" }, { label: "Changelog" }]}
      form="stairs"
    >
      <Band title="Every change">
        <Rows
          items={[...changelog]
            .sort((a, b) => (a.date < b.date ? 1 : -1))
            .map((e) => ({
              title: e.title,
              body: e.description,
              aside: `${labels[e.type]}, ${formatDate(e.date)}${e.version ? `, v${e.version}` : ""}`,
            }))}
        />
      </Band>
    </PageShell>
  );
}
