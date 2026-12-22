import { Closing } from "@/components/kit";
import type { FormName } from "@/components/blocks/formations";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "Journey",
  description: "The path from learning to code to founding Signal Glow, told in order.",
};

type Moment = { title: string; body: string[] };
type Part = { title: string; intro: string; form: FormName; side: "left" | "right"; moments: Moment[] };

const parts: Part[] = [
  {
    title: "Learning to build",
    intro: "Coding from scratch, web fundamentals, full-stack practice and a first look at games.",
    form: "campus",
    side: "right",
    moments: [
      {
        title: "Curiosity without direction",
        body: [
          "There was no master plan. No clear roadmap. No mentor guiding each step. I was fascinated by how websites loaded, how a click triggered something invisible, and how games responded instantly to player actions.",
          "I wasn’t thinking about careers, freelancing or AI. I was trying to understand how things worked.",
        ],
      },
      {
        title: "Learning without structure",
        body: [
          "The early days were chaotic: watching tutorials, trying code, breaking code, rewriting code. Sometimes it worked. Most times it didn’t.",
          "But every bug forced me to think deeper, and every failure exposed a gap. You don’t learn programming by watching. You learn it by debugging.",
        ],
      },
      {
        title: "Discovering full-stack thinking",
        body: [
          "Eventually, frontend wasn’t enough. I wanted to know how data was stored, how APIs connected and how logic executed on the server.",
          "I stopped seeing pages and started seeing flows: user, request, server, database, response.",
        ],
      },
      {
        title: "What games taught me",
        body: [
          "I explored game mechanics beyond visuals: state systems, game loops, logic triggers, simulation behaviour. Every system is controlled state, plus logic, plus feedback.",
          "That idea later shaped how I built trading systems and AI workflows.",
        ],
      },
    ],
  },
  {
    title: "Real clients, real stakes",
    intro: "Trading logic, risk models, automation systems, and the discipline that comes with being paid.",
    form: "candles",
    side: "left",
    moments: [
      {
        title: "The freelancing leap",
        body: [
          "Freelancing changed everything: expectations, deadlines, accountability. Development stopped being practice and became responsibility.",
          "It forced me to communicate clearly, deliver consistently, fix issues quickly and think about reliability.",
        ],
      },
      {
        title: "Enter trading systems",
        body: [
          "Trading logic introduced real stakes: compounding strategies, signal timing, execution windows, loss recovery. Risk multiplies at scale, and a weak architecture collapses fast.",
          "Failures weren’t just bugs. They were lessons in risk modelling. Profit is not the goal. Controlled systems are.",
        ],
      },
      {
        title: "The 10K delivery milestone",
        body: [
          "One system scaled to more than 10,000 successful client deliveries. That meant support requests, live usage, feedback loops and performance monitoring.",
          "That level of exposure changes how you think about uptime, failure rates and scalability. You can’t go back to casual building.",
        ],
      },
      {
        title: "Signal Glow, the turning point",
        body: [
          "Signal Glow was proof that an idea could move from concept to logic to deployment to live users.",
          "Shipping something live changes your psychology. You stop chasing cool features and focus on stability, maintainability and update discipline.",
        ],
      },
    ],
  },
  {
    title: "Designing intelligent systems",
    intro: "Prompt engineering, RAG, AI agents, n8n automations, LLM integrations and data services.",
    form: "graph",
    side: "right",
    moments: [
      {
        title: "AI and automation",
        body: [
          "AI accelerated everything, but I wasn’t satisfied with using tools. I wanted to design systems around them. How does an agent retrieve context? Manage memory? Scale without breaking?",
          "AI didn’t replace logic. It amplified the need for better architecture.",
        ],
      },
      {
        title: "Systems thinking, solidified",
        body: [
          "I stopped asking “How do I build this feature?” and started asking “How does this system behave under stress?”",
          "I began designing in layers: interface, logic, data, automation, monitoring. If those aren’t aligned, everything else is temporary.",
        ],
      },
      {
        title: "Lessons that changed me",
        body: [
          "Complexity impresses beginners. Simplicity scales. Risk ignored becomes disaster later. Shipping exposes weaknesses faster than theory.",
          "Discipline is more important than talent. Architecture decisions compound over time.",
        ],
      },
    ],
  },
];

export default function JourneyPage() {
  return (
    <PageShell
      title="From curiosity to systems architecture"
      subtitle="Student, then freelancer, then founder. This is the path that connects the work you see on this site."
      crumbs={[{ label: "Home", href: "/" }, { label: "Journey" }]}
      form="stairs"
    >
      {parts.map((p, i) => (
        <div key={p.title}>
          {i > 0 ? (
            <section className="chapter" data-form={p.form} data-side={p.side} style={{ minHeight: "100svh" }}>
              <div className="wrap">
                <div className="copy">
                  <h2 className="d1">{p.title}</h2>
                  <p className="lead">{p.intro}</p>
                </div>
              </div>
            </section>
          ) : (
            <section className="solid band" style={{ paddingBottom: 48 }}>
              <div className="wrap">
                <h2 className="d1">{p.title}</h2>
                <p className="lead" style={{ marginTop: 20 }}>
                  {p.intro}
                </p>
              </div>
            </section>
          )}
          <section className="solid band">
            <div className="wrap">
              <ol className="rows">
                {p.moments.map((m) => (
                  <li key={m.title}>
                    <div className="split rise" style={{ padding: "36px 0" }}>
                      <h3 className="d3">{m.title}</h3>
                      <div className="prose">
                        {m.body.map((b) => (
                          <p key={b}>{b}</p>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      ))}
      <Closing
        title="Still climbing."
        body="Mastery isn’t a milestone. It’s a trajectory, and the next step might be your project."
        actions={[{ label: "Work with me", href: "/work-with-me" }, { label: "See the projects", href: "/projects" }]}
        form="stairs"
      />
    </PageShell>
  );
}
