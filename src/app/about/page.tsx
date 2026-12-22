import Image from "next/image";
import { Band, Checks, Closing, Rows, Steps } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { certifications, experience } from "@/lib/resume";

export const metadata = {
  title: "About",
  description: "From student to freelancer to founder: how Sathveek Nalla came to build AI products, trading systems and games.",
};

export default function AboutPage() {
  return (
    <PageShell
      title="I didn’t start as a systems architect."
      subtitle="I started curious: about how websites worked, how games were built, and why some systems scaled while others broke."
      crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      form="portrait"
      actions={[{ label: "Read the journey", href: "/journey" }]}
    >
      <section className="solid alt band">
        <div className="wrap grid2" style={{ alignItems: "center" }}>
          <Image
            className="rise"
            src="/images/about.jpeg"
            alt="Sathveek smiling in a red hoodie, leaning on a railing"
            width={1280}
            height={1131}
            sizes="(max-width: 620px) 100vw, 50vw"
            style={{ width: "100%", height: "auto", borderRadius: 6 }}
          />
          <div className="prose">
            <h2>So I began learning.</h2>
            <p>Not in a straight line. Not with a perfect roadmap. But through building.</p>
            <p>
              Freelancing taught me speed. Automation taught me structure. Trading systems taught me risk. AI systems taught me
              abstraction. Full-stack development taught me integration.
            </p>
            <p>
              All of it combined into systems thinking. I don’t see isolated features. I see interactions, dependencies, failure points
              and optimisation pathways.
            </p>
          </div>
        </div>
      </section>

      <Band title="Three phases so far" lead="I wasn’t chasing titles. I was chasing understanding.">
        <Steps
          items={[
            {
              title: "Learning by doing",
              body: "Web development, full-stack applications, game development concepts, UI experiments, and prompt engineering before it was mainstream.",
            },
            {
              title: "Automation and trading systems",
              body: "Trading bots, risk models, compounding strategies, signal refinement and execution timing. Real deployments, real users, real consequences.",
            },
            {
              title: "AI and intelligent systems",
              body: "RAG, LLM integrations, AI agents, n8n workflows, data orchestration and decision support. Not just using AI tools, but designing systems around them.",
            },
          ]}
        />
      </Band>

      <Band title="What I believe now" alt>
        <Checks
          items={[
            "Systems over features.",
            "Architecture over shortcuts.",
            "Risk control over profit chasing.",
            "Clarity over complexity.",
            "Long-term structure over short-term hype.",
          ]}
        />
      </Band>

      <Band title="What building taught me">
        <div className="prose">
          <p>
            Complexity is easy to create and hard to maintain. Anyone can stack features. Few can design systems that survive scale.
          </p>
          <p>
            I learned to slow down before speeding up. To map architecture before writing logic. To measure risk before chasing
            performance. To optimise only after understanding the bottleneck.
          </p>
          <p>
            Most growth didn’t come from success. It came from rewriting systems that “worked” but weren’t stable, debugging automation
            failures, and learning why models behave differently in production than in testing.
          </p>
          <h2>The discipline behind the work</h2>
          <p>
            Discipline became non-negotiable once systems went live. Deadlines became real. User feedback became immediate. Bugs became
            visible.
          </p>
          <p>
            That’s when I shifted from “developer experimenting” to “engineer responsible for outcomes.” I started documenting more,
            testing more, refactoring more, and measuring performance more carefully.
          </p>
        </div>
      </Band>

      <Band
        title="How I think about a system"
        lead="I don’t start with features. I start with questions: what breaks first, what scales poorly, where does risk accumulate, and how does this evolve six months from now?"
        alt
      >
        <Rows
          items={[
            { title: "Interface layer" },
            { title: "Logic layer" },
            { title: "Data layer" },
            { title: "Automation layer" },
            { title: "Control and monitoring layer" },
          ]}
        />
      </Band>

      <Band title="Experience and study">
        <Rows items={experience} />
        <h3 className="d3" style={{ margin: "56px 0 22px" }}>
          Certifications
        </h3>
        <Checks items={certifications} two />
      </Band>

      <Band title="Still learning" alt>
        <div className="prose">
          <p>
            Quantum fundamentals, advanced AI architecture patterns, optimisation techniques and infrastructure thinking. The goal isn’t
            to know everything. It’s to keep compounding knowledge.
          </p>
          <p>
            I’ve worked across web platforms, automation engines, trading logic, AI agents, RAG, data orchestration and simulation, not
            as isolated skills but as interconnected layers. I don’t panic when complexity increases. I decompose it.
          </p>
          <p>I’m not building a portfolio. I’m building capability: systems that outlast trends, with architecture that compounds over time.</p>
        </div>
      </Band>

      <Closing
        title="Systems that scale beyond me."
        body="That’s the goal. If it’s yours too, we should talk."
        actions={[{ label: "Let’s talk", href: "/contact" }, { label: "See the projects", href: "/projects" }]}
        form="stairs"
      />
    </PageShell>
  );
}
