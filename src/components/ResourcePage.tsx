import type { FormName } from "@/components/blocks/formations";
import { Checks, Closing, type Action } from "@/components/kit";
import { LeadMagnetForm } from "@/components/LeadMagnetForm";
import { PageShell } from "@/components/PageShell";

export type Resource = {
  slug: string;
  title: string;
  subtitle: string;
  form: FormName;
  inside: string[];
  note?: string;
  intentLabel?: string;
  intentOptions?: string[];
  includeCompany?: boolean;
  closing: { title: string; body: string; actions: Action[] };
};

export function ResourcePage({ resource: r }: { resource: Resource }) {
  return (
    <PageShell
      title={r.title}
      subtitle={r.subtitle}
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: r.title }]}
      form={r.form}
      actions={[{ label: "Request it", href: "#request" }]}
    >
      <section id="request" className="solid alt band">
        <div className="wrap split">
          <div className="side">
            <h2 className="d2">What’s inside</h2>
            {r.note ? <p className="lead">{r.note}</p> : null}
            <div style={{ marginTop: 32 }}>
              <Checks items={r.inside} />
            </div>
          </div>
          <LeadMagnetForm
            resource={r.slug}
            intentLabel={r.intentLabel}
            intentOptions={r.intentOptions}
            includeCompany={r.includeCompany}
            onSuccessRedirect={`/resources/${r.slug}/thanks`}
          />
        </div>
      </section>
      <Closing {...r.closing} form="text:TALK" />
    </PageShell>
  );
}

export function ThanksPage({ resource, tip }: { resource: { title: string; slug: string }; tip: string }) {
  return (
    <PageShell
      title="Request received"
      subtitle={`I’ll email you the ${resource.title}. If it doesn’t turn up, check your spam folder. ${tip}`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources" },
        { label: resource.title, href: `/resources/${resource.slug}` },
        { label: "Thanks" },
      ]}
      form="text:DONE"
      actions={[{ label: "Book a call", href: "/book" }, { label: "Back to resources", href: "/resources" }]}
    >
      {null}
    </PageShell>
  );
}
