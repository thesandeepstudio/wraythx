"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/lib/projects";
import { WorkColumns } from "./WorkGrid";
import styles from "./WorkGrid.module.css";

const filters = ["All", "Branding", "Motion", "Graphic", "Packaging"];

const pick = (projects: Project[], filter: string) =>
  projects
    .filter((p) => filter === "All" || p.category === filter)
    .sort((a, b) => Number(b.year) - Number(a.year));

/** Fills two columns in order, always adding to the shorter one. */
function split(projects: Project[]) {
  const left: Project[] = [];
  const right: Project[] = [];
  let difference = 0; // left height minus right
  for (const project of projects) {
    // cover height plus its caption, as a share of the column width
    const height =
      (project.imageHeight ?? 600) / (project.imageWidth ?? 800) + 0.25;
    if (difference <= 0) {
      left.push(project);
      difference += height;
    } else {
      right.push(project);
      difference -= height;
    }
  }
  return [left, right];
}

export default function WorkFilters({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All");
  const visible = pick(projects, active);

  // A filter changes the page height, so scroll animations must re-measure.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [active]);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className={styles.filters}
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={styles.filter}
          >
            {filter} <span>{pick(projects, filter).length}</span>
          </button>
        ))}
      </div>
      {/* new key per filter, so the covers open again */}
      <WorkColumns
        key={active}
        columns={split(visible)}
        order={visible}
        summary
      />
    </>
  );
}
