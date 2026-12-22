import { Actions } from "@/components/kit";

export function Hero() {
  return (
    <section className="hero" data-form="portrait" data-side="hero">
      <h1 className="hero-name" aria-label="Sathveek Nalla">
        <span className="wrap" aria-hidden="true">
          {["Sathveek", "Nalla"].map((w, l) => (
            <span key={w}>
              {w.split("").map((c, i) => (
                <b key={i} style={{ "--i": l * 8 + i } as React.CSSProperties}>
                  {c}
                </b>
              ))}
            </span>
          ))}
        </span>
      </h1>
      {/* Shown only when WebGL is unavailable. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-fallback" src="/images/portrait-cutout.webp" alt="" loading="lazy" />
      <div className="hero-body">
        <div className="wrap">
          <div className="copy">
            <p className="hero-role">AI products, trading systems and games, built from the architecture up.</p>
            <p className="lead" style={{ marginBottom: 28 }}>
              Founder of Signal Glow, a live market-intelligence platform with clients in four countries.
            </p>
            <Actions items={[{ label: "See the projects", href: "/projects" }, { label: "Let’s talk", href: "/contact" }]} />
          </div>
        </div>
      </div>
    </section>
  );
}
