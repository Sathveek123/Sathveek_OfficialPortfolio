"use client";

import { useMemo, useState } from "react";
import { Rows, Tags } from "@/components/kit";
import { formatDate } from "@/lib/date";
import { newsEntries, newsTypeMeta, type NewsType } from "@/lib/news";

const filters: Array<{ label: string; value: "all" | NewsType }> = [
  { label: "All", value: "all" },
  { label: "Launches", value: "launch" },
  { label: "Updates", value: "update" },
  { label: "Experiments", value: "experiment" },
  { label: "Achievements", value: "achievement" },
  { label: "Learning", value: "learning" },
  { label: "Behind the scenes", value: "bts" },
];

export function NewsClient() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [query, setQuery] = useState("");

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...newsEntries]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .filter((e) => {
        if (filter !== "all" && e.type !== filter) return false;
        return !q || `${e.title} ${e.description} ${e.content} ${e.tags.join(" ")} ${(e.tech ?? []).join(" ")}`.toLowerCase().includes(q);
      });
  }, [filter, query]);

  return (
    <section className="solid band">
      <div className="wrap split">
        <div className="side">
          <h2 className="d2">All updates</h2>
          <div className="field" style={{ marginTop: 28 }}>
            <label htmlFor="news-search">Search updates</label>
            <input id="news-search" type="search" className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title, tag or technology" />
          </div>
          <div className="chips" style={{ marginTop: 20 }} role="group" aria-label="Filter updates by type">
            {filters.map((f) => (
              <button key={f.value} type="button" className="chip" aria-pressed={f.value === filter} onClick={() => setFilter(f.value)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <Rows
            items={entries.map((e) => ({
              title: e.title,
              href: `/news/${e.slug}`,
              aside: `${newsTypeMeta[e.type].label}, ${formatDate(e.date)}`,
              body: e.metrics?.improvement ? `${e.description} ${e.metrics.improvement}.` : e.description,
            }))}
          />
          {entries.length === 0 ? (
            <div>
              <p className="muted">No updates match that search.</p>
              <button
                type="button"
                className="btn quiet"
                style={{ marginTop: 18 }}
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <div style={{ marginTop: 28 }} className="muted">
              <Tags items={[...new Set(entries.flatMap((e) => e.tags))].slice(0, 10)} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
