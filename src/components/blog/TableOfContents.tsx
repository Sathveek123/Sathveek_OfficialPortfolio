"use client";

import { useEffect, useMemo, useState } from "react";

export type TocItem = {
  id: string;
  title: string;
  level: 2 | 3;
};

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null);

  const ids = useMemo(() => items.map((i) => i.id), [items]);

  useEffect(() => {
    if (!ids.length) return;

    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top > b.boundingClientRect.top ? 1 : -1));

        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 1] },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  if (!items.length) return null;

  return (
    <aside>
      <nav className="toc" aria-label="On this page">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} aria-current={i.id === activeId ? "true" : undefined}>
            {i.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
