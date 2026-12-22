import Link from "next/link";
import { Band, Checks, Closing, Facts, Faq, Grid, Rows, Steps, Tags } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { getProjectBySlug } from "@/lib/projects";
import { skills } from "@/lib/resume";

export const metadata = {
  title: "Work with me",
  description: "Engagement models, process and standards for working with Sathveek Nalla, from a short consultation to a full build.",
};

const engagementModels = [
  {
    title: "Strategy Consultation",
    duration: "2–4 hours",
    deliverable: "Architecture direction + prioritized plan",
    bestFor: "Early-stage planning, second opinions, technical clarity",
    investment: "Project-based",
    cta: { label: "Book consultation", href: "/book" },
    items: [
      "Technical audit of current system",
      "Architecture recommendations",
      "Technology stack guidance",
      "Implementation roadmap",
      "Risk assessment",
    ],
  },
  {
    title: "System Architecture Design",
    duration: "2–3 weeks",
    deliverable: "Complete technical specification",
    bestFor: "Pre-development planning and confident execution",
    investment: "Project-based",
    cta: { label: "Request proposal", href: "/contact" },
    items: [
      "Architecture diagrams (high-level + detailed)",
      "Data model + schema direction",
      "API architecture + contracts",
      "Performance + reliability requirements",
      "Security considerations",
      "Implementation guide",
    ],
  },
  {
    title: "Full System Build",
    duration: "6–12+ weeks",
    deliverable: "Production-ready system delivery",
    bestFor: "End-to-end delivery where quality and reliability matter",
    investment: "Project-based",
    cta: { label: "Start project discussion", href: "/contact" },
    items: [
      "Architecture + implementation",
      "Performance-first execution",
      "Testing strategy + QA",
      "Deployment infrastructure",
      "Documentation + handoff",
      "Post-launch support window",
    ],
  },
  {
    title: "Long-Term Technical Partnership",
    duration: "Ongoing (6+ months)",
    deliverable: "Continuous system evolution",
    bestFor: "Teams scaling complexity and wanting an embedded architect",
    investment: "Retainer",
    cta: { label: "Discuss partnership", href: "/contact" },
    items: [
      "Architecture reviews + roadmap support",
      "Ongoing optimization",
      "New feature architecture",
      "Performance monitoring direction",
      "Priority support",
      "Quarterly architecture reviews",
    ],
  },
];

const includedStandards = [
  {
    title: "Structured systems thinking",
    desc: "No hacks. Clear architecture that scales with changing requirements.",
  },
  {
    title: "Performance-first mindset",
    desc: "Measure bottlenecks, optimize the biggest constraints, keep the system fast.",
  },
  {
    title: "Clean, documented delivery",
    desc: "Readable code, documented decisions, and handoff that your team can own.",
  },
  {
    title: "Transparent communication",
    desc: "Clear milestones, weekly progress, and no surprises.",
  },
  {
    title: "Security by design",
    desc: "Validation, least privilege, and sensible defaults from day one.",
  },
  {
    title: "Testing & quality",
    desc: "Design that’s testable, with coverage where it matters most.",
  },
];

const fit = {
  good: [
    {
      title: "AI product founders",
      desc: "Building intelligent products and need architecture that’s stable, measurable, and scalable.",
    },
    {
      title: "SaaS teams scaling",
      desc: "Complexity is increasing and performance + reliability are becoming business constraints.",
    },
    {
      title: "Trading & risk operations",
      desc: "Automation, backtesting infrastructure, and risk-first decision systems.",
    },
    {
      title: "Automation-first teams",
      desc: "Eliminating manual processes with intelligent workflows and decision layers.",
    },
    {
      title: "Simulation builders",
      desc: "Forecasting, modeling, and systems engineered for throughput and correctness.",
    },
  ],
  bad: [
    "One-off small tasks",
    "Quick fixes without clear business value",
    "Projects with no collaboration bandwidth",
    "Teams that want speed over quality",
  ],
};

const phases = [
  {
    title: "Discovery",
    bullets: [
      "Deep dive on goals + constraints",
      "Clarify success metrics",
      "Identify risks and failure modes",
      "Align on scope and next steps",
    ],
  },
  {
    title: "Architecture",
    bullets: [
      "Data flows + boundaries",
      "API contracts and system design",
      "Performance + reliability constraints",
      "Security and testing approach",
    ],
  },
  {
    title: "Implementation",
    bullets: ["Build in milestones", "Testing cycles", "Performance tuning", "Documentation as we go"],
  },
  {
    title: "Launch + handoff",
    bullets: ["Deployment support", "Observability basics", "Team enablement", "Post-launch fixes"],
  },
];

const faq = [
  {
    q: "Do you work with agencies or only direct clients?",
    a: "Both. I prefer engagements where I can understand business context and technical constraints clearly.",
  },
  {
    q: "Can you work within our existing tech stack?",
    a: "Yes. I adapt to your constraints while recommending improvements where the ROI is clear.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. Confidentiality is standard.",
  },
  {
    q: "What’s your response time?",
    a: "Within 24 hours for active engagements. Most updates run async; calls are scheduled when needed.",
  },
  {
    q: "What if scope changes?",
    a: "We handle changes via structured change requests with impact analysis before proceeding.",
  },
  {
    q: "How do we start?",
    a: "Book a strategy call. You’ll get clear next steps, and if there’s mutual fit we’ll scope a proposal.",
  },
];

const highlights = ["signal-glow", "campusconnect"].map(getProjectBySlug).filter((p) => p !== undefined);

export default function WorkWithMePage() {
  return (
    <PageShell
      title="Work with me"
      subtitle="I architect systems that scale, not quick fixes. If you want a long-term technical partner with a systems mindset, start here."
      crumbs={[{ label: "Home", href: "/" }, { label: "Work with me" }]}
      form="graph"
      actions={[{ label: "Book a strategy call", href: "/book" }, { label: "See the projects", href: "/projects" }]}
    >
      <Band title="Four ways to work together" lead="Choose the depth you need. Every engagement is architecture-led and outcome-focused." layout="stack">
        <ul className="rows">
          {engagementModels.map((m) => (
            <li key={m.title}>
              <div className="split" style={{ padding: "44px 0" }}>
                <div>
                  <h3 className="d3">{m.title}</h3>
                  <p className="muted" style={{ marginTop: 10 }}>
                    {m.bestFor}.
                  </p>
                  <Link href={m.cta.href} className="btn sm" style={{ marginTop: 24 }}>
                    {m.cta.label}
                  </Link>
                </div>
                <div style={{ display: "grid", gap: 32 }}>
                  <Facts
                    text
                    items={[
                      { label: "Duration", value: m.duration },
                      { label: "You get", value: m.deliverable },
                      { label: "Investment", value: m.investment },
                    ]}
                  />
                  <Checks items={m.items} two />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band title="Who this is for" alt>
        <Rows items={fit.good.map((x) => ({ title: x.title, body: x.desc }))} />
        <h3 className="d3" style={{ margin: "56px 0 20px" }}>
          I’m probably not the right partner for
        </h3>
        <Checks items={fit.bad} no two />
      </Band>

      <Band title="The process" lead="Transparent milestones with clear deliverables.">
        <Steps items={phases.map((p) => ({ title: p.title, body: <Checks items={p.bullets} two /> }))} />
      </Band>

      <Band title="Recent work" alt layout="stack">
        <div className="tiles">
          {highlights.map((p) => (
            <ProjectTile key={p.slug} project={p} />
          ))}
        </div>
      </Band>

      <Band title="What every engagement includes" lead="The standards you get by default, regardless of scope." layout="stack">
        <Grid items={includedStandards.map((s) => ({ title: s.title, body: s.desc }))} />
      </Band>

      <Band title="The stack I work in" alt actions={[{ label: "See the full setup", href: "/uses" }]}>
        <Rows items={skills.map((g) => ({ title: g.group, body: <Tags items={g.items} /> }))} />
      </Band>

      <Band title="Common questions">
        <Faq items={faq} />
      </Band>

      <Closing
        title="Ready to build something intelligent?"
        body="Start with a 30-minute strategy call. No pressure, just technical clarity and next steps. I take on a limited number of projects each month."
        actions={[{ label: "Book your call", href: "/book" }, { label: "Ask a question", href: "/contact" }]}
      />
    </PageShell>
  );
}
