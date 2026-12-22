import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Band, Checks, Facts, Rows } from "@/components/kit";
import { Prism } from "@/components/Prism";
import { getProjectBySlug } from "@/lib/projects";
import { certifications, experience, headlineFacts } from "@/lib/resume";
import { services } from "@/lib/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const chapters = [
  {
    slug: "signal-glow",
    lead: "An AI platform that reads stocks, crypto, forex and commodities in real time, scores every signal for confidence, and answers questions about the market in plain language.",
    facts: [
      { value: "40+", label: "assets watched" },
      { value: "4", label: "client countries" },
      { value: "5", label: "indicators per signal" },
    ],
  },
  {
    slug: "campusconnect",
    lead: "A portal for GMRIT students that puts attendance, grades, timetables, scheduling and payments behind one login.",
    facts: [{ value: "10+", label: "campus services in one place" }],
  },
  {
    slug: "sci-fi-shooter",
    lead: "A first-person shooter built from scratch in Unity. Enemies track you through the level, fire lasers, and adapt to how well you play.",
    facts: [],
  },
  {
    slug: "ai-rule-engine-design",
    lead: "A decision engine for automation that has to be predictable. Every outcome carries a trace of which rules fired and why.",
    facts: [],
  },
];

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />

        <section className="solid chapters-intro">
          <div className="wrap">
            <h2 className="d1" style={{ maxWidth: "17ch" }}>
              Same blocks. Different systems.
            </h2>
            <p className="lead" style={{ marginTop: 22 }}>
              A trading platform, a campus portal, a game and a decision engine have more in common than it seems. Scroll, and watch
              one become the next.
            </p>
          </div>
        </section>

        {chapters.map((c, i) => {
          const p = getProjectBySlug(c.slug);
          if (!p) return null;
          return (
            <section key={c.slug} className="chapter" data-form={p.form} data-side={i % 2 ? "left" : "right"}>
              <div className="wrap">
                <div className="copy">
                  <h2 className="d1">{p.title}</h2>
                  <p className="lead">{c.lead}</p>
                  {c.facts.length ? <Facts items={c.facts} /> : null}
                  <div className="btns">
                    <Link href={`/projects/${p.slug}`} className="btn">
                      Read the case study
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        <section className="solid alt band">
          <div className="wrap rise">
            <Facts items={headlineFacts} />
          </div>
        </section>

        <Band
          title="What I can build for you"
          lead="Projects are scoped and priced by outcome, never by the hour."
          actions={[{ label: "Compare services", href: "/services" }]}
        >
          <Rows items={services.map((s) => ({ title: s.title, body: s.tagline, aside: s.timeline, href: `/services/${s.slug}` }))} />
        </Band>

        <Prism />

        <Band title="Experience and study" actions={[{ label: "See all skills", href: "/uses" }]}>
          <Rows items={experience} />
        </Band>

        <Band title="Certifications" alt>
          <Checks items={certifications} two />
        </Band>

        <section id="contact" className="closing with-form" data-form="text:HI" data-side="low-left">
          <div className="wrap">
            <div className="copy" style={{ width: "100%" }}>
              <h2 className="d1">Let’s build something.</h2>
              <p className="lead">Tell me what you’re working on. I’ll reply with a clear plan, a timeline and next steps.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
