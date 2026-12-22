"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/cn";

/** Project card whose artwork tips toward the pointer in 3D. */
export function ProjectTile({ project, wide }: { project: Project; wide?: boolean }) {
  const tip = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const s = e.currentTarget.style;
    s.setProperty("--ry", `${x * 13}deg`);
    s.setProperty("--rx", `${y * -11}deg`);
    s.setProperty("--ry-n", `${x * 2}`);
    s.setProperty("--rx-n", `${y * -2}`);
  };
  const rest = (e: PointerEvent<HTMLAnchorElement>) => {
    for (const k of ["--rx", "--ry", "--rx-n", "--ry-n"]) e.currentTarget.style.removeProperty(k);
  };

  return (
    <Link href={`/projects/${project.slug}`} className={cn("tile", wide && "wide")} onPointerMove={tip} onPointerLeave={rest}>
      <span className="tile-art">
        <Image src={`/images/forms/${project.form}.webp`} alt="" width={1100} height={760} sizes={wide ? "100vw" : "(max-width: 620px) 100vw, 50vw"} />
      </span>
      <span className="tile-head">
        <span className="d3">{project.title}</span>
        <span className="muted small">
          {project.category}, {project.status.toLowerCase()}
        </span>
      </span>
      <p>{project.tagline}</p>
    </Link>
  );
}
