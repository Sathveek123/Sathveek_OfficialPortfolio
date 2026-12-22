import Link from "next/link";
import { navGroups, primaryNav, social } from "@/lib/site";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="d3">Sathveek Nalla</p>
            <p className="muted" style={{ marginTop: 10, maxWidth: "24em" }}>
              AI products, trading systems and games. Based in Rajam, Andhra Pradesh, India.
            </p>
            <div style={{ marginTop: 14 }}>
              <a href="/resume.pdf" download="Sathveek_Nalla_Resume.pdf" className="link">
                Download résumé
              </a>
            </div>
          </div>
          <nav aria-labelledby="foot-site">
            <h2 id="foot-site">Site</h2>
            <ul>
              {primaryNav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href}>{i.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="foot-work">
            <h2 id="foot-work">{navGroups[0].title}</h2>
            <ul>
              {navGroups[0].items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href}>{i.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="foot-social">
            <h2 id="foot-social">Elsewhere</h2>
            <ul>
              <li>
                <a href={social.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={social.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="foot-end">
          <p>© {new Date().getFullYear()} Sathveek Nalla</p>
          <p>Built with Next.js, TypeScript and Three.js</p>
        </div>
      </div>
    </footer>
  );
}
