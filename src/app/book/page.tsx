import { BookForm } from "@/components/BookForm";
import { Checks, Closing } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

export const metadata = {
  title: "Book a strategy call",
  description: "A free call about your system architecture, bottlenecks and next steps.",
};

export default function BookPage() {
  return (
    <PageShell
      title="Book your free strategy call"
      subtitle="We’ll go through your architecture, find the bottlenecks and map a path forward. No sales pitch, just technical depth."
      crumbs={[{ label: "Home", href: "/" }, { label: "Book a call" }]}
      form="text:TALK"
      actions={[{ label: "Request a time", href: "#request" }, { label: "Engagement models", href: "/work-with-me" }]}
    >
      <section id="request" className="solid alt band">
        <div className="wrap split">
          <div className="side">
            <h2 className="d2">Help me prepare</h2>
            <p className="lead">A few answers now mean we spend the call on your problem, not on background.</p>
            <h3 className="d3" style={{ margin: "40px 0 18px" }}>
              What we’ll cover
            </h3>
            <Checks
              items={[
                "Your architecture challenges",
                "Bottlenecks and risk points",
                "A scalability roadmap",
                "Stack evaluation",
                "Implementation approach",
                "Timeline and investment, if relevant",
              ]}
            />
          </div>
          <BookForm />
        </div>
      </section>
      <Closing
        title="Not ready for a call?"
        body="Look through the case studies first, or send a question in writing."
        actions={[{ label: "See the projects", href: "/projects" }, { label: "Send a message", href: "/contact" }]}
        form="stairs"
      />
    </PageShell>
  );
}
