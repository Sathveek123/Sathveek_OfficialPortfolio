import { NewsClient } from "@/components/news/NewsClient";
import { PageShell } from "@/components/PageShell";
import { newsEntries } from "@/lib/news";

export const metadata = {
  title: "News",
  description: "Launches, experiments and lessons from Sathveek Nalla, built in public.",
};

export default function NewsPage() {
  const featured = newsEntries.find((e) => e.featured);
  return (
    <PageShell
      title="Building in public"
      subtitle="Launches, experiments and lessons as they happen. Watch the process, not just the result."
      crumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
      form="bars"
      actions={featured ? [{ label: "Read the featured update", href: `/news/${featured.slug}` }] : undefined}
    >
      <NewsClient />
    </PageShell>
  );
}
