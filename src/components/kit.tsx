import Link from "next/link";
import type { ReactNode } from "react";
import type { FormName } from "@/components/blocks/formations";
import { cn } from "@/lib/cn";

export type Action = { label: string; href: string };

export function Actions({ items }: { items: Action[] }) {
  return (
    <div className="btns">
      {items.map((a, i) => (
        <Link key={a.label} href={a.href} className={cn("btn", i > 0 && "quiet")}>
          {a.label}
        </Link>
      ))}
    </div>
  );
}

/** A solid section. `split` keeps the heading beside the content; `stack` puts it on top. */
export function Band({
  title,
  lead,
  actions,
  alt,
  layout = "split",
  id,
  children,
}: {
  title: string;
  lead?: ReactNode;
  actions?: Action[];
  alt?: boolean;
  layout?: "split" | "stack";
  id?: string;
  children: ReactNode;
}) {
  const head = (
    <>
      <h2 className="d2">{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
      {actions ? <Actions items={actions} /> : null}
    </>
  );
  return (
    <section id={id} className={cn("solid band", alt && "alt")}>
      {layout === "split" ? (
        <div className="wrap split">
          <div className="side">{head}</div>
          <div className="rise">{children}</div>
        </div>
      ) : (
        <div className="wrap stacked">
          <header>{head}</header>
          <div className="rise">{children}</div>
        </div>
      )}
    </section>
  );
}

export type Item = { title: string; body?: ReactNode; aside?: ReactNode; href?: string };

export function Rows({ items }: { items: Item[] }) {
  return (
    <ul className="rows">
      {items.map((i) => {
        const inner = (
          <>
            <h3 className="d3">{i.title}</h3>
            {i.aside ? <span className="aside num">{i.aside}</span> : <span />}
            {i.body ? <div className="body">{i.body}</div> : null}
          </>
        );
        return (
          <li key={i.title}>
            {i.href ? (
              <Link href={i.href} className="row">
                {inner}
              </Link>
            ) : (
              <div className="row">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Grid({ items, cols = 3 }: { items: Item[]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`grid${cols}`}>
      {items.map((i) => (
        <li key={i.title} className="item">
          <h3 className="d3">{i.title}</h3>
          {i.body ? <div>{typeof i.body === "string" ? <p>{i.body}</p> : i.body}</div> : null}
        </li>
      ))}
    </ul>
  );
}

export function Checks({ items, no, two }: { items: string[]; no?: boolean; two?: boolean }) {
  return (
    <ul className={cn("checks", no && "no", two && "two")}>
      {items.map((x) => (
        <li key={x}>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: Item[] }) {
  return (
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title} className="item">
          <div className="item">
            <h3 className="d3">{i.title}</h3>
            {typeof i.body === "string" ? <p>{i.body}</p> : i.body}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Facts({ items, text }: { items: Array<{ label: string; value: ReactNode }>; text?: boolean }) {
  return (
    <dl className={cn("facts num", text && "text")}>
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Faq({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Transparent section: the block field shows through and builds `form`. */
export function Closing({
  title,
  body,
  actions,
  form = "text:HI",
}: {
  title: string;
  body: string;
  actions: Action[];
  form?: FormName;
}) {
  return (
    <section className="closing" data-form={form} data-side="right">
      <div className="wrap">
        <div className="copy">
          <h2 className="d1">{title}</h2>
          <p className="lead">{body}</p>
          <Actions items={actions} />
        </div>
      </div>
    </section>
  );
}
