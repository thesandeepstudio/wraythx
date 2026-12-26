"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  projectHref,
  projects,
  type Picture,
  type Project,
} from "@/lib/projects";
import { BASE_PATH } from "@/lib/site";
import ScrollFade from "./ScrollFade";
import { isTouch, revealPicture } from "./touchReveal";
import next from "../projects/[slug]/Project.module.css";
import styles from "./WorkGrid.module.css";

gsap.registerPlugin(ScrollTrigger);

const pick = (titles: string[]) =>
  titles.flatMap((title) => projects.find((p) => p.title === title) ?? []);

// Both columns end at about the same height; check that after a change here.
const featured = [
  pick([
    "Sports Posts | Social Media Design",
    "Nori Cafe | Stories & Reels",
    "MilanTails | Packaging & Product Images",
    "NCS Edits | Motion Video Series",
  ]),
  pick([
    "Jaya Durga Jewellers | Social Media Campaign",
    "Mantra | Menu Design",
    "PIPE420 | Brand Guidelines",
    "Drool | Social Media Designs",
  ]),
];

// On phones: one from each column in turn
const featuredOrder = (featured[0] ?? []).flatMap((project, index) => [
  project,
  ...(featured[1]?.slice(index, index + 1) ?? []),
]);

/** Picture that opens up, from blurred to sharp, as it scrolls in. */
export function Reveal({
  picture,
  sizes,
  eager = false,
}: {
  picture: Picture;
  sizes: string;
  eager?: boolean;
}) {
  const frame = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isTouch()) return revealPicture(el);
    const timeline = gsap.timeline({
      defaults: { duration: 1.1, ease: "expo.out" },
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
    timeline
      .fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)" },
        0,
      )
      // Slower ease than the wipe, so the blur is still visible as it opens.
      .fromTo(
        el,
        { filter: "blur(14px)" },
        { filter: "blur(0px)", ease: "power2.out", clearProps: "filter" },
        0,
      )
      .fromTo(el.firstElementChild, { scale: 1.25 }, { scale: 1 }, 0);
    // Never open on an empty box: hold until the picture is in, 1.2s at most.
    const image = el.querySelector("img");
    let hold = 0;
    if (image && !image.complete) {
      const go = () => {
        window.clearTimeout(hold);
        timeline.timeScale(1);
      };
      timeline.eventCallback("onStart", () => {
        if (image.complete) return;
        timeline.timeScale(0.0001);
        hold = window.setTimeout(go, 1200);
        image.addEventListener("load", go, { once: true });
      });
    }
    return () => {
      window.clearTimeout(hold);
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <div ref={frame} className={styles.frame}>
      <div>
        <Image
          src={`${BASE_PATH}${picture.src}`}
          alt={picture.alt}
          width={picture.width}
          height={picture.height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className={styles.cover}
        />
      </div>
    </div>
  );
}

/** Main picture of a project. */
export function Cover({
  project,
  alt = "",
  ...rest
}: {
  project: Project;
  sizes: string;
  alt?: string;
  eager?: boolean;
}) {
  if (!project.image) return null;
  const picture = {
    src: project.image,
    width: project.imageWidth ?? 800,
    height: project.imageHeight ?? 600,
    alt,
  };
  return <Reveal picture={picture} {...rest} />;
}

/** Stores where the mouse is over a link, so the cover can lean to it. */
export const lean = (event: PointerEvent<HTMLAnchorElement>) => {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  event.currentTarget.style.setProperty("--x", x.toFixed(3));
  event.currentTarget.style.setProperty("--y", y.toFixed(3));
};

/** Cover with name and year. Opens up on scroll, leans to the mouse on hover. */
export function Tile({
  project,
  order,
  summary = false,
}: {
  project: Project;
  order?: number;
  summary?: boolean;
}) {
  const [name, job] = project.title.split(" | ");

  return (
    <Link
      href={projectHref(project.title)}
      className={styles.tile}
      style={{ order }}
      onPointerMove={lean}
    >
      <Cover project={project} sizes="(max-width: 767px) 100vw, 50vw" />
      <ScrollFade className={styles.caption}>
        <h3>
          <span className={styles.name}>{name}</span>
          {job ? <span className={styles.job}>{job}</span> : null}
          {summary ? (
            <span className={styles.summary}>{project.summary}</span>
          ) : null}
        </h3>
        <p>
          {project.category} · {project.year}
        </p>
      </ScrollFade>
    </Link>
  );
}

/** Link to the next project at the end of a project page. */
export function NextProject({ project }: { project: Project }) {
  return (
    <Link
      href={projectHref(project.title)}
      className={next.next}
      onPointerMove={lean}
    >
      <ScrollFade>
        <p>Next project</p>
        <h2>
          <span>{project.title.split(" | ")[0]}</span>
        </h2>
      </ScrollFade>
      <Cover project={project} sizes="(max-width: 767px) 100vw, 50vw" />
    </Link>
  );
}

/** Two columns of big covers, level at the top. On phones they become one
    column, in `order` when it is given. */
export function WorkColumns({
  columns,
  order,
  summary = false,
}: {
  columns: Project[][];
  order?: Project[];
  summary?: boolean;
}) {
  return (
    <div className={styles.columns}>
      {columns.map((column, index) => (
        <div
          key={index}
          className={styles.column}
        >
          {column.map((project) => (
            <Tile
              key={project.title}
              project={project}
              order={order?.indexOf(project)}
              summary={summary}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Homepage pick of the work. */
export default function WorkGrid() {
  return (
    <section id="work" className={styles.work}>
      <ScrollFade className={styles.head}>
        <h2>Selected work</h2>
        <Link href="/work" className={`fill ${styles.all}`}>
          View all work
        </Link>
      </ScrollFade>
      <WorkColumns columns={featured} order={featuredOrder} />
    </section>
  );
}
