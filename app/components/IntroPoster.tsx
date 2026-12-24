"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
import { Poster } from "./PosterWall";
import ScrollFade from "./ScrollFade";
import styles from "./PosterWall.module.css";

const stats = [
  { value: 4, suffix: "+", label: "Years experience", href: "/about" },
  { value: 18, suffix: "+", label: "Projects delivered", href: "/work" },
  { value: 12, suffix: "+", label: "Happy clients", href: "/about#clients" },
];

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(frame);
    }

    let animationFrame = 0;
    let observer: IntersectionObserver | null = null;

    const runCount = () => {
      const duration = 1400;
      const startTime = performance.now();

      const updateCount = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 4;
        setCount(Math.round(easedProgress * value));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(updateCount);
        }
      };

      animationFrame = requestAnimationFrame(updateCount);
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer?.disconnect();
          runCount();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  const final = `${value}${suffix}`;
  return (
    <div ref={ref} role="img" aria-label={`${final} ${label}`}>
      <div aria-hidden="true" className={styles.number}>
        <span className={styles.space}>{final}</span>
        <span>
          {count}
          {suffix}
        </span>
      </div>
      <p className={styles.statLabel}>{label}</p>
    </div>
  );
}

/** Bio, then the numbers, on clean white. */
export default function IntroPoster() {
  return (
    <Poster id="about" theme={styles.intro}>
      <ScrollReveal
        baseRotation={0}
        blurStrength={6}
        textClassName={styles.bio}
        highlightedWords={["bold", "last"]}
      >
        I turn bold ideas into identities, motion graphics, and visual systems
        made to last.
      </ScrollReveal>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <ScrollFade key={stat.label}>
            <Link
              href={stat.href}
              aria-label={`${stat.value}${stat.suffix} ${stat.label} — see proof`}
              className={styles.stat}
            >
              <AnimatedStat
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </Link>
          </ScrollFade>
        ))}
      </div>
    </Poster>
  );
}
