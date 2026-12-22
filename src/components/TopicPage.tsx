import type { FormName } from "@/components/blocks/formations";
import { Band, Checks, Closing, Faq, Steps, type Action, type Item } from "@/components/kit";
import { PageShell } from "@/components/PageShell";

export type Topic = {
  title: string;
  subtitle: string;
  form: FormName;
  intro: { title: string; body: string; actions: Action[] };
  first: { title: string; items: string[] };
  second: { title: string; items: string[]; bad?: boolean };
  process?: Item[];
  faqs: Array<{ q: string; a: string }>;
  closing: { title: string; body: string; actions: Action[] };
};

/** Shared layout for the speciality landing pages. */
export function TopicPage({ topic: t }: { topic: Topic }) {
  return (
    <PageShell
      title={t.title}
      subtitle={t.subtitle}
      crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: t.title }]}
      form={t.form}
      actions={t.intro.actions}
    >
      <Band title={t.first.title} lead={t.intro.body}>
        <Checks items={t.first.items} />
      </Band>
      <Band title={t.second.title} alt>
        <Checks items={t.second.items} no={t.second.bad} two />
      </Band>
      {t.process ? (
        <Band title="How it runs">
          <Steps items={t.process} />
        </Band>
      ) : null}
      <Band title="Common questions" alt={Boolean(t.process)}>
        <Faq items={t.faqs} />
      </Band>
      <Closing title={t.closing.title} body={t.closing.body} actions={t.closing.actions} form="stairs" />
    </PageShell>
  );
}
