"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/lib/projects";

type SortKey = "title" | "category" | "year" | "status" | "complexity";

type Row = {
  project: Project;
  complexity: number;
  performance: string;
};

function deriveComplexity(p: Project) {
  const base = p.tech.length;
  const metricsBoost = p.metrics?.length ? 2 : 0;
  const statusBoost = p.status === "Live" ? 2 : p.status === "In Development" ? 1 : 0;
  return Math.min(5, Math.max(1, Math.round((base + metricsBoost + statusBoost) / 3)));
}

function toCsv(rows: Row[]) {
  const header = [
    "Title",
    "Domain",
    "Year",
    "Status",
    "Role",
    "Duration",
    "System Type",
    "Complexity",
    "Performance",
    "Stack",
    "Link",
  ];

  const lines = rows.map((r) => {
    const p = r.project;
    const cols = [
      p.title,
      p.category,
      p.year,
      p.status,
      p.role,
      p.duration,
      p.tagline,
      String(r.complexity),
      r.performance,
      p.tech.join(" | "),
      `/projects/${p.slug}`,
    ];

    return cols
      .map((c) => {
        const v = String(c ?? "");
        return `"${v.replaceAll('"', '""')}"`;
      })
      .join(",");
  });

  return [header.join(","), ...lines].join("\n");
}

export function ProjectsComparisonTable() {
  const [domain, setDomain] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("year");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const rows = useMemo<Row[]>(() => {
    return projects.map((p) => {
      const perf = p.metrics?.[0] ? `${p.metrics[0].label}: ${p.metrics[0].value}` : "Not measured";
      return { project: p, complexity: deriveComplexity(p), performance: perf };
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return rows.filter((r) => {
      const p = r.project;
      if (domain !== "All" && p.category !== domain) return false;
      if (!q) return true;

      const hay = `${p.title} ${p.tagline} ${p.description} ${p.category} ${p.tech.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [rows, domain, query]);

  const sorted = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;

    const getVal = (r: Row) => {
      const p = r.project;
      switch (sortKey) {
        case "title":
          return p.title;
        case "category":
          return p.category;
        case "year":
          return p.year;
        case "status":
          return p.status;
        case "complexity":
          return r.complexity;
      }
    };

    return [...filtered].sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [filtered, sortKey, sortDir]);

  const columns: Array<{ label: string; key?: SortKey }> = [
    { label: "Project", key: "title" },
    { label: "Year", key: "year" },
    { label: "Domain", key: "category" },
    { label: "Status", key: "status" },
    { label: "Stack" },
    { label: "Headline result" },
    { label: "Complexity", key: "complexity" },
  ];

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(sorted)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "projects-analysis.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="toolbar">
        <div className="btns" style={{ flex: "1 1 420px", alignItems: "end" }}>
          <div className="field" style={{ flex: "0 1 180px" }}>
            <label htmlFor="domain">Domain</label>
            <select id="domain" value={domain} onChange={(e) => setDomain(e.target.value as "All" | ProjectCategory)} className="input">
              {projectCategories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ flex: "1 1 220px", maxWidth: 420 }}>
            <label htmlFor="query">Search</label>
            <input id="query" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="input" placeholder="Unity, RAG, Next.js" />
          </div>
        </div>
        <button type="button" className="btn quiet" onClick={exportCsv}>
          Export CSV
        </button>
      </div>

      <div className="table-wrap" tabIndex={0} role="region" aria-label="Project comparison table">
        <table className="table num">
          <thead>
            <tr>
              {columns.map((c) => {
                const active = c.key === sortKey;
                return (
                  <th key={c.label} scope="col" aria-sort={c.key ? (active ? (sortDir === "asc" ? "ascending" : "descending") : "none") : undefined}>
                    {c.key ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (active) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                          else setSortKey(c.key as SortKey);
                        }}
                      >
                        {c.label}
                        <span aria-hidden="true">{active ? (sortDir === "asc" ? " ↑" : " ↓") : ""}</span>
                      </button>
                    ) : (
                      c.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.project.slug}>
                <td>
                  <Link href={`/projects/${r.project.slug}`} className="hover:underline">
                    {r.project.title}
                  </Link>
                </td>
                <td>{r.project.year}</td>
                <td>{r.project.category}</td>
                <td>{r.project.status}</td>
                <td>{r.project.tech.slice(0, 4).join(", ")}</td>
                <td>{r.performance}</td>
                <td>
                  <span className="meter" role="img" aria-label={`${r.complexity} out of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <i key={n} className={n <= r.complexity ? "on" : undefined} />
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sorted.length === 0 ? <p className="muted" style={{ paddingTop: 20 }}>No projects match. Try another domain or a shorter search.</p> : null}
      </div>
    </div>
  );
}
