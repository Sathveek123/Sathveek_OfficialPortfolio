import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { FormName } from "@/components/blocks/formations";
import { PageShell } from "@/components/PageShell";
import { Band, Checks, Closing, Facts, Faq } from "@/components/kit";
import { getServiceBySlug, services, type ServiceSlug } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

const forms: Record<ServiceSlug, FormName> = {
  "ai-automation-systems": "graph",
  "trading-bot-development": "candles",
  "web-application-development": "campus",
  "system-architecture-consulting": "stack",
};

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  return service ? { title: service.title, description: service.description } : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = getServiceBySlug((await params).slug);
  if (!service) return notFound();

  return (
    <PageShell
      title={service.title}
      subtitle={service.tagline}
      crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
      form={forms[service.slug]}
      actions={[{ label: "Book a strategy call", href: "/book" }, { label: "All services", href: "/services" }]}
    >
      <Band title="What you get" lead={service.description} alt layout="stack">
        <Facts
          items={[
            { label: "Typical range", value: service.typicalRange },
            { label: "Timeline", value: service.timeline },
          ]}
        />
      </Band>
      <Band title="Outcomes">
        <Checks items={service.outcomes} />
        <h3 className="d3" style={{ margin: "56px 0 20px" }}>
          Deliverables
        </h3>
        <Checks items={service.deliverables} />
      </Band>
      <Band title="Is this for you?" alt>
        <div className="grid2">
          <div>
            <h3 className="d3" style={{ marginBottom: 20 }}>
              A good fit
            </h3>
            <Checks items={service.idealFor} />
          </div>
          <div>
            <h3 className="d3" style={{ marginBottom: 20 }}>
              Not a fit
            </h3>
            <Checks items={service.notFor} no />
          </div>
        </div>
      </Band>
      <Band title="Common questions">
        <Faq items={service.faq} />
      </Band>
      <Closing
        title="Ready to scope it?"
        body="Tell me what you’re building, your constraints and your success metrics. I’ll propose the cleanest path."
        actions={[{ label: "Book a strategy call", href: "/book" }, { label: "Send a message", href: "/contact" }]}
      />
    </PageShell>
  );
}
