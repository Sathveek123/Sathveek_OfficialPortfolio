import { Rows } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell
      title="This page isn’t here."
      subtitle="It may have moved, or the link may be wrong. One of these should get you back on track."
      crumbs={[{ label: "Home", href: "/" }, { label: "Not found" }]}
      form="text:404"
      actions={[{ label: "Go home", href: "/" }, { label: "See the projects", href: "/projects" }]}
    >
      <section className="solid band">
        <div className="wrap">
          <Rows
            items={[
              { title: "Services", href: "/services" },
              { title: "Blog", href: "/blog" },
              { title: "News", href: "/news" },
              { title: "Contact", href: "/contact" },
            ]}
          />
        </div>
      </section>
    </PageShell>
  );
}
