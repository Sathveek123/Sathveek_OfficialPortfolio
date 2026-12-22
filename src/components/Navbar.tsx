"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { MotionToggle } from "@/components/MotionToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { navGroups, primaryNav } from "@/lib/site";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" onClick={onClick}>
      <span className="brand-mark" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
      Sathveek Nalla
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement | null>(null);
  const close = () => menu.current?.close();
  const current = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? ("page" as const) : undefined;

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Brand />
        <nav className="nav-links" aria-label="Primary">
          {primaryNav.map((i) => (
            <Link key={i.href} href={i.href} aria-current={current(i.href)}>
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          <ThemeToggle />
          <button type="button" className="menu-btn" aria-haspopup="dialog" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
            <Menu size={22} aria-hidden="true" />
            <span className="menu-label">Menu</span>
          </button>
          <Link href="/work-with-me" className="btn sm">
            Work with me
          </Link>
        </div>
      </div>

      <dialog
        ref={menu}
        className="menu"
        aria-label="Site menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="menu-sheet">
          <div className="wrap">
            <div className="menu-top">
              <Brand onClick={close} />
              <button type="button" className="menu-btn" onClick={close}>
                <X size={22} aria-hidden="true" />
                Close
              </button>
            </div>
            <div className="menu-grid">
              <nav className="menu-main" aria-label="Main pages">
                {[{ label: "Home", href: "/" }, ...primaryNav].map((i) => (
                  <Link key={i.href} href={i.href} aria-current={current(i.href)} onClick={close}>
                    {i.label}
                  </Link>
                ))}
              </nav>
              {navGroups.map((g) => (
                <nav key={g.title} aria-label={g.title}>
                  <h2>{g.title}</h2>
                  {g.items.map((i) => (
                    <Link key={i.href} href={i.href} aria-current={current(i.href)} onClick={close}>
                      {i.label}
                    </Link>
                  ))}
                </nav>
              ))}
            </div>
            <div className="menu-foot">
              <a href="/resume.pdf" download="Sathveek_Nalla_Resume.pdf" className="btn quiet">
                Download résumé
              </a>
              <Link href="/work-with-me" className="btn" onClick={close}>
                Work with me
              </Link>
              <MotionToggle />
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
