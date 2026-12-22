import { Band, Closing, Rows } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "Technical philosophy",
  description: "Twelve principles behind how Sathveek Nalla designs, builds and maintains production software.",
};

const principles = [
  {
    title: "Systems over features",
    body: "Most teams ship features. I architect systems. Features are short-lived; systems compound. I think in boundaries, data flows, failure modes, and scale trajectories — so the product stays predictable as complexity grows.",
  },
  {
    title: "Logic over hacks",
    body: "Clever code ages badly. Clear logic survives. I optimize for readability, stable interfaces, and behavior you can explain. That’s what lets your team maintain velocity without fear.",
  },
  {
    title: "Performance over hype",
    body: "I don’t chase trends. I measure. Before adopting a tool, I ask what it costs (latency, complexity, ops burden) and what it unlocks (reliability, speed, clarity). What matters is the outcome in production.",
  },
  {
    title: "Architecture over chaos",
    body: "Code without architecture becomes chaos. Chaos becomes technical debt. Good architecture is boring in the best way: predictable, testable, and changeable — even under pressure.",
  },
  {
    title: "Documentation is not optional",
    body: "Undocumented systems are fragile systems. I document decisions, contracts, and runbooks so the next engineer can move fast without breaking things. Future you should never have to guess.",
  },
  {
    title: "Testing is design feedback",
    body: "If something is hard to test, it’s telling you something. I treat tests as a feedback loop that forces cleaner boundaries, smaller units, and safer refactors.",
  },
  {
    title: "Security is a foundation",
    body: "Security added later is security theater. I build it in through data modeling, validation, least privilege, and sane defaults — so you don’t ship risks you can’t unwind.",
  },
  {
    title: "Measure before optimizing",
    body: "Premature optimization is real — but so is premature pessimization. I measure first, then optimize the biggest bottleneck with proven techniques and validate the impact.",
  },
  {
    title: "Code is for humans",
    body: "Computers execute code. Humans maintain it. I write for the engineer six months from now — readable names, explicit behavior, and minimal magic.",
  },
  {
    title: "Automation reduces friction",
    body: "If you do something twice, automate it. I automate testing, deploys, quality checks, monitoring, and backups — because manual processes don’t scale.",
  },
  {
    title: "Simplicity is sophisticated",
    body: "Complexity is easy; simplicity is earned. Simple systems are easier to test, debug, and evolve. I reduce surface area and keep the architecture teachable.",
  },
  {
    title: "Long-term thinking",
    body: "I don’t build for this sprint. I build for the next scale jump. Long-term thinking prevents expensive rewrites and creates systems that get better over time.",
  },
];

export default function PhilosophyPage() {
  return (
    <PageShell
      title="Systems over shortcuts"
      subtitle="How I design, build and think about production software: clarity over cleverness, architecture over chaos, and performance that’s measured, not guessed."
      crumbs={[{ label: "Home", href: "/" }, { label: "Philosophy" }]}
      form="stack"
    >
      <Band title="How I design" lead="Decisions that come before the first line of code.">
        <Rows items={principles.slice(0, 4)} />
      </Band>
      <Band title="How I build" lead="Habits that keep a codebase safe to change." alt>
        <Rows items={principles.slice(4, 8)} />
      </Band>
      <Band title="How it lasts" lead="What makes a system better in a year, not worse.">
        <Rows items={principles.slice(8)} />
      </Band>
      <Closing
        title="Sound like your kind of engineering?"
        body="Start with a strategy call. We’ll clarify constraints, map a system plan and decide the right engagement."
        actions={[{ label: "Book a strategy call", href: "/book" }, { label: "Engagement models", href: "/work-with-me" }]}
      />
    </PageShell>
  );
}
