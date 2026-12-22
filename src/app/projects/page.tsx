import { PageShell } from "@/components/PageShell";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const metadata = {
  title: "Projects",
  description: "AI platforms, trading systems, web products and Unity games built by Sathveek Nalla.",
};

export default function ProjectsPage() {
  return (
    <PageShell
      title="Projects"
      subtitle="AI platforms, trading systems, web products and games. Some are live with paying clients, some are prototypes, and I’ll tell you which is which."
      crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      form="ship"
    >
      <ProjectsClient />
    </PageShell>
  );
}
