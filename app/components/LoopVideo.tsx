"use client";

import { useEffect, useRef, useState } from "react";
import type { Picture } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site";
import styles from "./LoopVideo.module.css";

/** Silent clip that repeats, like a GIF but much smaller. It downloads and plays
    only while it is on screen. The .mp4 sits next to the still .webp picture. */
export default function LoopVideo({ picture }: { picture: Picture }) {
  const player = useRef<HTMLVideoElement | null>(null);
  // Set when the visitor stops it, so scrolling does not start it again
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    stopped.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.at(-1)?.isIntersecting;
        // Refused or failed: the still picture and the play button stay.
        if (visible && !stopped.current) video.play().catch(() => {});
        else if (!visible) video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.loop}>
      <video
        ref={player}
        src={`${BASE_PATH}${picture.src.replace(/\.webp$/, ".mp4")}`}
        poster={`${BASE_PATH}${picture.src}`}
        width={picture.width}
        height={picture.height}
        aria-label={picture.alt}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={`${playing ? "Pause" : "Play"}: ${picture.alt}`}
        onClick={() => {
          stopped.current = playing;
          if (playing) player.current?.pause();
          else player.current?.play().catch(() => {});
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={playing ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M8 5v14l11-7z"}
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
