import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Band, Rows } from "@/components/kit";
import { PageShell } from "@/components/PageShell";
import { social } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Tell Sathveek Nalla what you’re building. Replies within 24 hours.",
};

export default function ContactPage() {
  return (
    <PageShell
      title="Let’s work together"
      subtitle="Share your goals. I’ll respond with a clear plan, a timeline and next steps, usually within 24 hours."
      crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      form="text:HI"
      actions={[{ label: "Write a message", href: "#contact-form" }, { label: "Book a call", href: "/book" }]}
    >
      <section className="solid alt band">
        <div className="wrap grid2" style={{ alignItems: "stretch" }}>
          <ContactForm />
          <Image
            src="/images/contact.jpeg"
            alt="Sathveek laughing on a forest road covered in yellow flowers"
            width={1116}
            height={1280}
            sizes="(max-width: 620px) 100vw, 50vw"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 80%", borderRadius: 6 }}
          />
        </div>
      </section>
      <Band title="Other ways to reach me" lead="I’m based in Rajam, India, and work remotely with clients anywhere. Slots are limited, so early is better.">
        <Rows
          items={[
            { title: "Book a strategy call", body: "15, 30 or 60 minutes on your architecture.", aside: "Free", href: "/book" },
            { title: "Connect on LinkedIn", body: "Best for introductions and speaking invitations.", href: social.linkedin },
            { title: "Compare engagement models", body: "From a two-hour consultation to a long-term partnership.", href: "/work-with-me" },
          ]}
        />
      </Band>
    </PageShell>
  );
}
