import Link from "next/link";
import { Band, Closing, Rows, Tags } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { speaking } from "@/lib/authority";

export const metadata = { title: "Speaking", description: "Talks Sathveek Nalla can give on AI architecture, automation and risk-first engineering." };

export default function SpeakingPage() {
  return (
    <PageShell
      title="Invite me to speak"
      subtitle="I speak about AI system architecture, automation, reliability and risk-first engineering. Meetups, podcasts and conference tracks welcome."
      crumbs={[{ label: "Home", href: "/" }, { label: "Speaking" }]}
      form="bars"
      actions={[{ label: "Send an invitation", href: "/contact" }]}
    >
      <Band title="Talks I can give">
        <Rows
          items={speaking.map((s) => ({
            title: s.title,
            body: (
              <>
                {s.description}
                {s.link ? (
                  <>
                    {" "}
                    <Link href={s.link} className="link">
                      Watch the talk
                    </Link>
                  </>
                ) : null}
              </>
            ),
            aside: <Tags items={s.topics} />,
          }))}
        />
      </Band>
      <Closing
        title="Got a stage?"
        body="Tell me about the audience, the format and the date."
        actions={[{ label: "Get in touch", href: "/contact" }, { label: "Read the blog", href: "/blog" }]}
        form="text:HI"
      />
    </PageShell>
  );
}
