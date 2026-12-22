"use client";

import { useMemo, useState } from "react";
import { Band, Closing } from "@/components/kit";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { ProjectsComparisonTable } from "@/components/projects/ProjectsComparisonTable";
import { projectCategories, projects } from "@/lib/projects";

export function ProjectsClient() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All");
  const filtered = useMemo(() => projects.filter((p) => category === "All" || p.category === category), [category]);

  return (
    <>
      <section className="solid band">
        <div className="wrap">
          <div className="toolbar">
            <h2 className="d2">Everything I’ve built</h2>
            <div className="chips" role="group" aria-label="Filter projects by domain">
              {projectCategories.map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={c === category} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="tiles">
            {filtered.map((p, i) => (
              <ProjectTile key={p.slug} project={p} wide={i === 0 && filtered.length % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <Band title="Compare them side by side" lead="Sort, filter and export every project as a table." alt layout="stack">
        <ProjectsComparisonTable />
      </Band>

      <Closing
        title="Have one like these in mind?"
        body="Tell me the constraints and what success looks like. I’ll tell you how I’d build it."
        actions={[{ label: "Book a call", href: "/book" }, { label: "Work with me", href: "/work-with-me" }]}
      />
    </>
  );
}
