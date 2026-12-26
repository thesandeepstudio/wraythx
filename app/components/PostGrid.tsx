"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Picture } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site";
import { Reveal } from "./WorkGrid";
import styles from "./PostGrid.module.css";

/** Keeps every row full, whatever the count. Posts of the same shape in a row
    form a run: 3 across on desktop, 2 on phones, and leftovers get wider. */
function widths(pictures: Picture[]) {
  const result: string[] = [];
  let start = 0;
  while (start < pictures.length) {
    const first = pictures[start];
    let end = start + 1;
    while (
      !first?.wide &&
      pictures[end] &&
      !pictures[end]?.wide &&
      pictures[end]?.width === first?.width &&
      pictures[end]?.height === first?.height
    ) {
      end += 1;
    }
    const count = end - start;
    const halves = count % 3 === 1 ? 4 : count % 3 === 2 ? 2 : 0;
    for (let i = 0; i < count; i += 1) {
      const names = [styles.post];
      if (count === 1) names.push(styles.wide);
      else if (count - i <= halves) names.push(styles.half);
      if (count % 2 === 1 && i === count - 1) names.push(styles.last);
      result.push(names.join(" "));
    }
    start = end;
  }
  return result;
}

/** Social posts side by side. Tap one to see it large. */
export default function PostGrid({ pictures }: { pictures: Picture[] }) {
  const dialog = useRef<HTMLDialogElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const classes = widths(pictures);
  const picture = open === null ? undefined : pictures[open];

  const step = (by: number) =>
    setOpen((now) =>
      now === null ? now : (now + by + pictures.length) % pictures.length,
    );

  return (
    <>
      <div className={styles.grid}>
        {pictures.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className={classes[index]}
            aria-label={`Enlarge: ${item.alt}`}
            onClick={() => {
              setOpen(index);
              dialog.current?.showModal();
            }}
          >
            <Reveal
              picture={{ ...item, alt: "" }}
              sizes={item.wide ? "100vw" : "(max-width: 767px) 50vw, 33vw"}
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Post, enlarged"
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        onTouchStart={(event) => {
          // two fingers is a zoom, not a swipe
          touchX.current =
            event.touches.length === 1 ? (event.touches[0]?.clientX ?? null) : null;
        }}
        onTouchEnd={(event) => {
          const from = touchX.current;
          const to = event.changedTouches[0]?.clientX;
          touchX.current = null;
          if (from === null || to === undefined) return;
          if (Math.abs(to - from) > 50) step(to < from ? 1 : -1);
        }}
      >
        {picture ? (
          <Image
            key={picture.src}
            src={`${BASE_PATH}${picture.src}`}
            alt={picture.alt}
            width={picture.width}
            height={picture.height}
            loading="eager"
            className={styles.large}
          />
        ) : null}
        <div className={styles.bar}>
          <button type="button" onClick={() => step(-1)}>
            Previous
          </button>
          <span aria-live="polite">
            {(open ?? 0) + 1} / {pictures.length}
          </span>
          <button type="button" onClick={() => step(1)}>
            Next
          </button>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
