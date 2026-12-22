import { Band, Checks, Closing } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

export const metadata = { title: "Now", description: "What Sathveek Nalla is focused on, building and reading." };

export default function NowPage() {
  return (
    <PageShell
      title="What I’m working on now"
      subtitle="Current focus, active projects and what’s on my reading list. Last updated 16 February 2026."
      crumbs={[{ label: "Home", href: "/" }, { label: "Now" }]}
      form="text:NOW"
    >
      <Band title="Focus">
        <Checks
          items={[
            "Building advanced RAG systems with vector databases",
            "Researching reinforcement learning for trading strategies",
            "Scaling automation frameworks for enterprise clients",
          ]}
        />
      </Band>
      <Band title="Active projects" alt>
        <Checks
          items={[
            "AI-powered document analysis system for legal tech",
            "Real-time performance monitoring dashboard (React and WebSocket)",
            "Procedural generation engine for strategy game simulations",
          ]}
        />
      </Band>
      <Band title="Reading">
        <Checks
          items={[
            "Designing Data-Intensive Applications, Martin Kleppmann",
            "Research papers on multi-agent systems",
            "Trading psychology and risk literature",
          ]}
        />
      </Band>
      <Closing
        title="Working on something similar?"
        body="I’m always up for comparing notes."
        actions={[{ label: "Say hello", href: "/contact" }, { label: "Latest news", href: "/news" }]}
      />
    </PageShell>
  );
}
