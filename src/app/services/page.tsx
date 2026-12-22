import { PageShell } from "@/components/PageShell";
import { Band, Checks, Closing, Faq, Rows, Steps } from "@/components/kit";
import { services } from "@/lib/services";

export const metadata = {
  title: "Services",
  description: "AI automation, trading bots, web applications and system architecture, scoped and priced by outcome.",
};

export default function ServicesPage() {
  return (
    <PageShell
      title="Services"
      subtitle="AI automation, trading systems and high-performance web products, designed as systems. Clear scope, clean interfaces, measurable outcomes."
      crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      form="stack"
      actions={[{ label: "Book a strategy call", href: "/book" }, { label: "Engagement models", href: "/work-with-me" }]}
    >
      <Band title="Pick the outcome you want" lead="I’ll design the system that gets you there.">
        <Rows
          items={services.map((s) => ({
            title: s.title,
            body: s.tagline,
            aside: (
              <>
                {s.typicalRange}
                <br />
                <span className="muted">{s.timeline}</span>
              </>
            ),
            href: `/services/${s.slug}`,
          }))}
        />
      </Band>

      <Band title="How a project runs" lead="No surprises. Clear milestones and tight feedback loops." alt>
        <Steps
          items={[
            { title: "Discovery", body: "Clarify constraints, success metrics and scope." },
            { title: "Architecture", body: "Design interfaces, risks and a clean execution plan." },
            { title: "Build", body: "Implement with instrumentation, tests and iteration." },
            { title: "Validate", body: "Measure outcomes and harden edge cases." },
            { title: "Deploy", body: "Production readiness, monitoring and docs." },
            { title: "Support", body: "Handoff, with optional retainers for improvements." },
          ]}
        />
      </Band>

      <Band title="Every project includes">
        <Checks
          two
          items={[
            "Clean, maintainable code",
            "Architecture docs and diagrams",
            "A deployment guide",
            "Performance and reliability checks",
            "A 30-day support window",
          ]}
        />
        <h3 className="d3" style={{ margin: "56px 0 20px" }}>
          Who I work with
        </h3>
        <Checks
          two
          items={[
            "Startups shipping AI-powered products",
            "SaaS teams scaling reliability and performance",
            "Founders who want a systems-first partner",
            "Technical teams needing architecture clarity",
          ]}
        />
      </Band>

      <Band title="Before you ask" alt>
        <Faq
          items={[
            {
              q: "Do you do hourly billing?",
              a: "No. Projects are scoped and priced by outcome. This keeps incentives aligned: ship impact, not hours.",
            },
            {
              q: "What’s your response time?",
              a: "Typically within 24 hours on weekdays. For active projects, we define communication and escalation paths upfront.",
            },
            {
              q: "Can you work with my team?",
              a: "Yes. I can embed as an architecture partner or deliver a focused implementation sprint.",
            },
          ]}
        />
      </Band>

      <Closing
        title="Ready to start?"
        body="Bring the problem. We’ll scope a clear next step together."
        actions={[{ label: "Book a strategy call", href: "/book" }, { label: "Send a message", href: "/contact" }]}
      />
    </PageShell>
  );
}
