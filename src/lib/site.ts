const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Set NEXT_PUBLIC_SITE_URL once a custom domain is live; Vercel supplies its own URL otherwise. */
export const siteUrl = host ? (host.startsWith("http") ? host : `https://${host}`).replace(/\/$/, "") : "http://localhost:3000";

export const social = {
  linkedin: "https://www.linkedin.com/in/sathveek-nalla-351547293/",
  github: "https://github.com/Sathveek123",
};

export const githubUsername = "Sathveek123";

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Journey", href: "/journey" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const navGroups: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Work together",
    items: [
      { label: "Work with me", href: "/work-with-me" },
      { label: "Book a call", href: "/book" },
      { label: "Speaking", href: "/speaking" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "About Sathveek",
    items: [
      { label: "About", href: "/about" },
      { label: "Philosophy", href: "/philosophy" },
      { label: "Now", href: "/now" },
      { label: "Uses", href: "/uses" },
      { label: "Stats", href: "/stats" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Specialities",
    items: [
      { label: "AI automation", href: "/ai-automation-development" },
      { label: "RAG agents", href: "/rag-agent-development" },
      { label: "Rule engines", href: "/ai-rule-engine-design" },
      { label: "Trading bots", href: "/trading-bot-architecture" },
      { label: "Simulation", href: "/simulation-system-design" },
      { label: "React performance", href: "/react-performance-optimization" },
    ],
  },
];
