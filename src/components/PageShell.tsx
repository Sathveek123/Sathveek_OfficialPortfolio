import type { ReactNode } from "react";
import type { FormName } from "@/components/blocks/formations";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Actions, type Action } from "@/components/kit";

export function PageShell({
  title,
  subtitle,
  crumbs,
  form,
  actions,
  meta,
  children,
}: {
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  /** Shape the 3D blocks build behind this page's header. */
  form: FormName;
  actions?: Action[];
  meta?: string[];
  children: ReactNode;
}) {
  return (
    <>
      <main id="main">
        <header className="page-head" data-form={form} data-side="right">
          <div className="wrap">
            <div className="copy">
              <Breadcrumbs items={crumbs} />
              <h1 className="d1">{title}</h1>
              {subtitle ? <p className="lead">{subtitle}</p> : null}
              {meta?.length ? (
                <p className="meta">
                  {meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </p>
              ) : null}
              {actions ? <Actions items={actions} /> : null}
            </div>
          </div>
        </header>
        {children}
      </main>
      <Footer />
    </>
  );
}
