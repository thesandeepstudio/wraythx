"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Video } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site";
import styles from "./VideoRow.module.css";

function Clip({ video }: { video: Video }) {
  const player = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  return (
    // Width follows the shape, so clips side by side have the same height.
    <div className={styles.clip} style={{ flexGrow: video.width / video.height }}>
      <video
        ref={player}
        src={`${BASE_PATH}${video.src}.mp4`}
        poster={`${BASE_PATH}${video.src}.webp`}
        width={video.width}
        height={video.height}
        aria-label={video.alt}
        preload="none"
        playsInline
        controls={started}
        onPlay={(event) => {
          setStarted(true);
          document.querySelectorAll("video").forEach((other) => {
            if (other !== event.currentTarget) other.pause();
          });
        }}
      />
      {started ? null : (
        <button
          type="button"
          aria-label={`Play: ${video.alt}`}
          onClick={() => {
            setStarted(true);
            player.current?.focus();
            // Refused or failed: the video's own controls are showing by now.
            player.current?.play().catch(() => {});
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** Videos side by side. Nothing downloads until one is tapped. */
export default function VideoRow({ videos }: { videos: Video[] }) {
  const tall = videos.every((video) => video.height > video.width);
  const across = !tall ? 2 : videos.length % 3 === 0 ? 3 : 4;
  return (
    // Up to three share one row. More of them, all the same shape, make a grid.
    <div
      className={videos.length > 3 ? styles.grid : styles.row}
      style={{ "--across": across } as CSSProperties}
      data-tall={tall || undefined}
    >
      {videos.map((video) => (
        <Clip key={video.src} video={video} />
      ))}
    </div>
  );
}
