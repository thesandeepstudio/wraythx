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
import { BASE_PATH, EMAIL, WHATSAPP } from "@/lib/site";
import { revealText } from "./reveal";
import styles from "./PosterWall.module.css";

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

/** Poster section. Its type and prints drift a little while it scrolls; that is
    all in the CSS (see "Drift"). */
export function Poster({
  theme,
  id,
  children,
}: {
  theme: string | undefined;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${styles.poster} ${theme}`}>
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

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    // Moved directly, without a React render for every step of the mouse.
    event.currentTarget.style.translate = `${event.clientX - start.x}px ${event.clientY - start.y}px`;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>, index: number) => {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    const [x = 0, y = 0] = event.currentTarget.style.translate
      .split(" ")
      .map(parseFloat);
    setOffsets((all) => all.map((o, i) => (i === index ? { x, y } : o)));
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
          onPointerMove={onMove}
          onPointerUp={(event) => endDrag(event, index)}
          onPointerCancel={(event) => endDrag(event, index)}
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
    <Poster id="hero" theme={styles.hero}>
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
        Social media posts and <span className="whitespace-nowrap">T-shirt</span> designs for clothing brands, cafes and
        shops.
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

  useEffect(
    () => (headline.current ? revealText(headline.current) : undefined),
    [],
  );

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
        Prefer chat?
        <br />
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.dm}
        >
          WhatsApp
        </a>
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
