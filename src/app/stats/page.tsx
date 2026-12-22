import { GitHubActivity } from "@/components/GitHubActivity";
import { Band, Checks, Closing, Facts } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { headlineFacts } from "@/lib/resume";
import { githubUsername } from "@/lib/site";

export const metadata = { title: "Stats", description: "The numbers behind Sathveek Nalla’s work, with live GitHub activity." };

export default function StatsPage() {
  return (
    <PageShell
      title="Stats"
      subtitle="The numbers behind the work, plus live activity from GitHub."
      crumbs={[{ label: "Home", href: "/" }, { label: "Stats" }]}
      form="bars"
    >
      <Band title="The work so far" alt layout="stack">
        <Facts items={headlineFacts} />
      </Band>
      <Band title="Live from GitHub" lead="Pulled from the public GitHub API and refreshed through the day.">
        <GitHubActivity username={githubUsername} />
      </Band>
      <Band title="Coming to this page" lead="Site analytics, without invasive tracking." alt>
        <Checks
          items={[
            "Privacy-friendly analytics (Plausible or Umami)",
            "Goal tracking for résumé downloads and messages",
            "Popular content and funnels",
            "A Core Web Vitals snapshot",
          ]}
        />
      </Band>
      <Closing
        title="Numbers only say so much."
        body="The case studies show how they happened."
        actions={[{ label: "See the projects", href: "/projects" }, { label: "Let’s talk", href: "/contact" }]}
        form="candles"
      />
    </PageShell>
  );
}
