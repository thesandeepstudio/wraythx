"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { slugify, type Project } from "@/lib/projects";
import { ProjectList } from "./ClientList";
import { WorkColumns } from "./WorkGrid";
import styles from "./WorkGrid.module.css";

const filters = [
  "All",
  "Social Media",
  "Print & Menus",
  "Branding",
  "Packaging",
  "Clothing",
  "Motion",
];

// The chosen filter lives in the address (?type=branding), so Back and shared
// links open the same list.
const CHANGED = "worktype";
const readType = () =>
  new URLSearchParams(window.location.search).get("type") ?? "";
const watchType = (update: () => void) => {
  window.addEventListener("popstate", update);
  window.addEventListener(CHANGED, update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener(CHANGED, update);
  };
};
const choose = (filter: string) => {
  const url = new URL(window.location.href);
  if (filter === "All") url.searchParams.delete("type");
  else url.searchParams.set("type", slugify(filter));
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(CHANGED));
};

// Shown as large covers under "All"; every other project is a row below them.
const best = [
  "Sports Posts | Social Media Design",
  "Jaya Durga Jewellers | Social Media Campaign",
  "Nori Cafe | Stories & Reels",
  "Mantra | Menu Design",
  "MilanTails | Packaging & Product Images",
  "PIPE420 | Brand Guidelines",
  "Jawaaf Consulting Academy | Social Media Design",
  "HotBox | Buddha Design",
  "Drool | Social Media Designs",
  "LamourFits | Tee Designs",
];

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
  const type = useSyncExternalStore(watchType, readType, () => "");
  const active = filters.find((filter) => slugify(filter) === type) ?? "All";
  const visible = pick(projects, active);
  const covers =
    active === "All"
      ? best.flatMap((title) => visible.find((p) => p.title === title) ?? [])
      : visible;
  const rows = visible.filter((project) => !covers.includes(project));

  // A filter changes the page height, so scroll animations must re-measure. Not
  // when the page opens: that would stop it from starting at the top.
  const measured = useRef(active);
  useEffect(() => {
    if (measured.current === active) return;
    measured.current = active;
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
            onClick={() => choose(filter)}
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
        columns={split(covers)}
        order={covers}
        summary
      />
      {rows.length ? (
        <div className={styles.more}>
          <h2>More projects</h2>
          <ProjectList projects={rows} />
        </div>
      ) : null}
    </>
  );
}
