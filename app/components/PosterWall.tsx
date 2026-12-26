"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BASE_PATH, EMAIL } from "@/lib/site";
import { isTouch, revealText } from "./touchReveal";
import styles from "./PosterWall.module.css";

gsap.registerPlugin(ScrollTrigger);

const COVERS = `${BASE_PATH}/assets/project-thumbnails`;

// A print is a window onto a cover image. sheet = full image size in px,
// crop = the part to show: [left, top, width, height] in the same px.
type Print = {
  id: string;
  file: string;
  sheet: [number, number];
  crop: [number, number, number, number];
};

const percent = (offset: number, full: number, part: number) =>
  full === part ? 0 : (offset / (full - part)) * 100;

/** Poster section. While it crosses the screen, --shift runs from -1 to 1 and
    the CSS turns that into small moves of the type and prints. */
export function Poster({
  theme,
  id,
  children,
}: {
  theme: string | undefined;
  id?: string;
  children: ReactNode;
}) {
  const section = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The first poster is already in view on load, so it starts at rest.
    const first = el.getBoundingClientRect().top + window.scrollY < 200;
    const tween = gsap.fromTo(
      el,
      { "--shift": first ? 0 : -1 },
      {
        "--shift": 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: first ? "top 100px" : "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={section} id={id} className={`${styles.poster} ${theme}`}>
      {children}
      <div aria-hidden="true" className={styles.grain} />
    </section>
  );
}

/** Pasted prints: hover or touch selects one, drag moves it. Decorative only. */
function Prints({ items, first = 0 }: { items: Print[]; first?: number }) {
  const [selected, setSelected] = useState(first);
  const [size, setSize] = useState("");
  const [offsets, setOffsets] = useState(() => items.map(() => ({ x: 0, y: 0 })));
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = nodes.current[selected];
    if (!el) return;
    const observer = new ResizeObserver(() =>
      setSize(`${el.offsetWidth} × ${el.offsetHeight} px`),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [selected]);

  const onDown = (event: PointerEvent<HTMLDivElement>, index: number) => {
    setSelected(index);
    const from = offsets[index] ?? { x: 0, y: 0 };
    drag.current = { x: event.clientX - from.x, y: event.clientY - from.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onMove = (event: PointerEvent<HTMLDivElement>, index: number) => {
    const start = drag.current;
    if (!start) return;
    const next = { x: event.clientX - start.x, y: event.clientY - start.y };
    setOffsets((all) => all.map((o, i) => (i === index ? next : o)));
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div aria-hidden="true">
      {items.map(({ id, file, sheet, crop }, index) => (
        <div
          key={id}
          ref={(node) => {
            nodes.current[index] = node;
          }}
          className={`${styles.sheet} ${styles[id] ?? ""}`}
          data-selected={selected === index}
          style={{
            aspectRatio: `${crop[2]} / ${crop[3]}`,
            translate: `${offsets[index]?.x ?? 0}px ${offsets[index]?.y ?? 0}px`,
          }}
          onPointerEnter={() => {
            if (!drag.current) setSelected(index);
          }}
          onPointerDown={(event) => onDown(event, index)}
          onPointerMove={(event) => onMove(event, index)}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className={styles.art}
            style={{
              backgroundImage: `url(${COVERS}/${file})`,
              backgroundSize: `${(sheet[0] / crop[2]) * 100}% ${(sheet[1] / crop[3]) * 100}%`,
              backgroundPosition: `${percent(crop[0], sheet[0], crop[2])}% ${percent(crop[1], sheet[1], crop[3])}%`,
            }}
          />
          {selected === index && (
            <div className={styles.box}>
              <i />
              <i />
              <i />
              <i />
              <span className={styles.pill}>{size}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const postersPrint = (id: string, x: number, y: number): Print => ({
  id,
  file: "posters.webp",
  sheet: [1920, 1080],
  crop: [x, y, 311, 415],
});

const heroPrints = [
  postersPrint("blackHole", 138, 115),
  postersPrint("rule", 1138, 549),
  postersPrint("ko", 1138, 121),
  postersPrint("clever", 1473, 115),
  postersPrint("confident", 472, 549),
  postersPrint("good", 1473, 549),
];

export function PosterHero() {
  return (
    <Poster theme={styles.hero}>
      <h1 className="sr-only">Wraythx — Sandeep. C, Visual Designer</h1>
      <Word
        wide={[["WRAY", 31.5], ["THX", 27, "thin"]]}
        stacked={[["WRAY", 28.5], ["THX", 49, "thin"]]}
      />
      <Prints items={heroPrints} first={2} />
      <p className={`${styles.corner} ${styles.topLeft}`}>
        <strong>Sandeep. C</strong>
        <br />
        Visual Designer
      </p>
      <p className={`${styles.corner} ${styles.topRight}`}>
        <strong>Branding</strong>
        <br />
        Motion
        <br />
        Editing
      </p>
      <p className={`${styles.corner} ${styles.bottomLeft} ${styles.offer}`}>
        Menus, posters, packaging and social media design for hotels, cafes and
        brands.
      </p>
      <Link href="/work" className={`fill ${styles.button} ${styles.bottomRight}`}>
        View all work
      </Link>
    </Poster>
  );
}

// One line of giant type: [text, size in vw, "thin" for the light weight].
type Line = [text: string, size: number, weight?: "thin"];

/** Giant word: heavy and thin lines, with a second set of lines for phones. */
function Word({ wide, stacked }: { wide: Line[]; stacked: Line[] }) {
  const lines = (set: Line[], className: string | undefined) => (
    <div className={className}>
      {set.map(([text, size, weight], index) => (
        <span
          key={index}
          className={weight ? styles.thin : undefined}
          style={{ "--v": size } as CSSProperties}
        >
          {text}
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className={styles.word}>
      {lines(wide, styles.wide)}
      {lines(stacked, styles.stacked)}
    </div>
  );
}

export function ContactPoster() {
  const headline = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = headline.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isTouch()) return revealText(el);
  }, []);

  return (
    <Poster id="contact" theme={styles.contact}>
      <h2 ref={headline} className={styles.headline}>
        <span className={styles.letsMake}>
          <span>Let&apos;s</span> <span>make</span>
        </span>{" "}
        <span className={styles.something}>something</span>{" "}
        <span className={styles.lasting}>
          lasting.
          <span aria-hidden="true" className={styles.box}>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span aria-hidden="true" className={styles.pill}>
            replies within 48h
          </span>
        </span>
      </h2>
      <p className={`${styles.corner} ${styles.topLeft}`}>
        <strong>Kathmandu, Nepal</strong>
        <br />
        NPT (UTC+5:45)
        <span className="sr-only">, replies within 48h</span>
      </p>
      <p className={`${styles.corner} ${styles.topRight}`}>
        Prefer DMs?
        <br />
        <a
          href="https://www.instagram.com/wraythx/"
          target="_blank"
          rel="noopener noreferrer me"
          className={styles.dm}
        >
          Instagram @wraythx
        </a>
        <br />
        <a
          href="https://www.behance.net/daboistudio" // handle is the older name, on purpose
          target="_blank"
          rel="noopener noreferrer me"
          className={styles.dm}
        >
          Behance
        </a>
      </p>
      <p className={`${styles.corner} ${styles.bottomLeft}`}>
        © {new Date().getFullYear()} <span>wraythx</span>
      </p>
      <a
        href={`mailto:${EMAIL}`}
        aria-label={`Email ${EMAIL}`}
        className={`fill ${styles.button} ${styles.bottomRight} ${styles.email}`}
      >
        {EMAIL}
      </a>
    </Poster>
  );
}
