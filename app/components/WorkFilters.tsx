"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Project } from "@/lib/projects";

import { BASE_PATH } from "@/lib/site";

const filters = ["All", "Branding", "Motion", "Graphic", "Packaging"];

function WorkCardImage({ project }: { project: Project }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return (
      <div
        aria-hidden="true"
        className="block aspect-[4/3] w-full bg-[linear-gradient(160deg,#52525b_0%,#27272a_60%,#09090b_100%)]"
      />
    );
  }

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-zinc-200"
        />
      )}
      <Image
        src={`${BASE_PATH}${project.image}`}
        alt={project.title}
        width={project.imageWidth ?? 800}
        height={project.imageHeight ?? 600}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`block h-auto w-full transition duration-700 group-hover:scale-105 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

export default function WorkFilters({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("All");
  const groupRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [pill, setPill] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  useEffect(() => {
    const group = groupRef.current;
    const button = buttonRefs.current.get(active);
    if (!group || !button) return;
    let frame = 0;
    let settled = 0;
    let layoutId = 0;
    const measure = () => {
      const groupRect = group.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      setPill({
        // getBoundingClientRect is visual-only, so add back the
        // horizontal scroll offset to get the pill's layout position.
        left: buttonRect.left - groupRect.left + group.scrollLeft,
        top: buttonRect.top - groupRect.top,
        width: buttonRect.width,
        height: buttonRect.height,
        ready: true,
      });
    };
    measure();
    frame = requestAnimationFrame(measure);
    // Keep the active filter visible in the mobile scroll row without
    // yanking the whole page on desktop/wrapped layouts.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (group.scrollWidth > group.clientWidth + 1) {
      try {
        button.scrollIntoView({
          block: "nearest",
          inline: "center",
          behavior: reduceMotion ? "auto" : "smooth",
        });
      } catch {
        /* scrollIntoView options unsupported — active tab stays put */
      }
      // Smooth scrolling moves rects async; re-measure once settled.
      settled = window.setTimeout(measure, reduceMotion ? 0 : 350);
    }
    window.addEventListener("resize", measure);
    group.addEventListener("scroll", measure, { passive: true });
    document.fonts?.ready?.then(() => measure()).catch(() => undefined);
    // Grid height changes shift ScrollReveal triggers below — tell them
    // to refresh so the highlight never gets stuck dim on mobile.
    layoutId = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("wraithx:layout"));
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settled);
      cancelAnimationFrame(layoutId);
      window.removeEventListener("resize", measure);
      group.removeEventListener("scroll", measure);
    };
  }, [active]);

  const visible = (
    active === "All" ? projects : projects.filter((p) => p.category === active)
  )
    .slice()
    .sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <>
      <div
        ref={groupRef}
        role="group"
        aria-label="Filter projects by category"
        className="relative mt-10 flex flex-nowrap items-center gap-1 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 sm:gap-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
      >
        <span
          aria-hidden="true"
          className="absolute rounded-none bg-brand-600 transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            left: pill.left,
            top: pill.top,
            width: pill.width,
            height: pill.height,
            opacity: pill.ready ? 1 : 0,
          }}
        />
        {filters.map((filter) => (
          <button
            key={filter}
            ref={(node) => {
              if (node) buttonRefs.current.set(filter, node);
              else buttonRefs.current.delete(filter);
            }}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`relative z-10 flex min-h-[44px] shrink-0 touch-manipulation items-center whitespace-nowrap rounded-none px-4 text-sm uppercase tracking-[0.16em] transition-colors duration-300 ${
              active === filter ? "text-white" : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {visible.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group mb-6 block break-inside-avoid"
          >
            <div className="relative min-h-[120px] overflow-hidden bg-zinc-100 transition duration-500 group-hover:-translate-y-1">
              <WorkCardImage project={project} />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-zinc-900/85 via-zinc-900/30 to-transparent px-6 pb-8 pt-6 opacity-0 transition duration-500 group-hover:opacity-100">
                <p className="text-xs uppercase tracking-[0.16em] text-brand-300">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  {project.summary}
                </p>
                <div className="mt-3 flex items-center justify-between gap-4 text-sm text-zinc-300">
                  <span>{project.tools}</span>
                  <span className="shrink-0 tabular-nums text-zinc-300">
                    {project.year}
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="mt-8 border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-600">
          No projects in this category yet — check back soon.
        </p>
      )}
    </>
  );
}