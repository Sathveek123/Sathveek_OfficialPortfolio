"use client";

import { useMemo, useState } from "react";
import { Rows } from "@/components/kit";
import { blogCategories, type BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/date";

export function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<(typeof blogCategories)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts
      .filter((p) => {
        if (category !== "All" && p.category !== category) return false;
        return !q || `${p.title} ${p.description} ${p.tags.join(" ")} ${p.category}`.toLowerCase().includes(q);
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [posts, category, query]);

  return (
    <section className="solid band">
      <div className="wrap split">
        <div className="side">
          <h2 className="d2">Articles</h2>
          <div className="field" style={{ marginTop: 28 }}>
            <label htmlFor="blog-search">Search articles</label>
            <input id="blog-search" type="search" className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Retrieval, risk, rules" />
          </div>
          <div className="chips" style={{ marginTop: 20 }} role="group" aria-label="Filter articles by category">
            {blogCategories.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={c === category} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <Rows
            items={filtered.map((p) => ({
              title: p.title,
              body: p.description,
              aside: `${formatDate(p.date)}, ${p.readingTime}`,
              href: `/blog/${p.slug}`,
            }))}
          />
          {filtered.length === 0 ? <p className="muted">Nothing here yet for that search. Try “All” or another word.</p> : null}
        </div>
      </div>
    </section>
  );
}
