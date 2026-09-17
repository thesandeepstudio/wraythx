"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./ScrollReveal.css";

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
  highlightedWords = [],
}: {
  children: React.ReactNode;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  highlightedWords?: string[];
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const highlightedSet = useMemo(
    () => new Set((highlightedWords ?? []).map((w) => w.toLowerCase())),
    [highlightedWords],
  );

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      const normalized = word.replace(/[^A-Za-z0-9']/g, "").toLowerCase();
      return (
        <span
          aria-hidden="true"
          className={highlightedSet.has(normalized) ? "word word--hl" : "word"}
          key={index}
        >
          {word}
        </span>
      );
    });
  }, [children, highlightedSet]);

  const fullText = typeof children === "string" ? children : undefined;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = "";
      const wordEls = el.querySelectorAll<HTMLElement>(".word");
      wordEls.forEach((w) => {
        w.style.opacity = "1";
        w.style.filter = "blur(0px)";
        w.style.transform = "";
      });
      return;
    }

    const scroller =
      scrollContainerRef && scrollContainerRef.current
        ? scrollContainerRef.current
        : window;

    const wordElements = gsap.utils.toArray<HTMLElement>(
      el.querySelectorAll(".word"),
    );

    // On small screens animating blur across dozens of words janks and
    // can leave words stuck dim if frames drop — fade/slide only there.
    const isSmallScreen = window.matchMedia("(max-width: 640px)").matches;
    const blurForWord = (base: string) =>
      enableBlur && !isSmallScreen ? base : "blur(0px)";

    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: {
        trigger: el,
        scroller,
        start: "top 85%",
        // Play once and stay visible: reversing back to dim flickers on
        // mobile scroll bounce / URL-bar resize (matches ScrollFade).
        toggleActions: "play none none none",
        once: true,
      },
    });

    timeline.fromTo(
      el,
      { transformOrigin: "0% 50%", rotate: baseRotation },
      { rotate: 0, duration: 0.4 },
      0,
    );

    const stagger = isSmallScreen ? 0.03 : 0.05;

    wordElements.forEach((word, index) => {
      timeline.fromTo(
        word,
        {
          opacity: baseOpacity,
          filter: blurForWord(
            enableBlur ? `blur(${blurStrength}px)` : "blur(0px)",
          ),
          y: 10,
        },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.5,
          // Guarantee the final state even if the trigger is interrupted
          onComplete: () => {
            word.style.opacity = "1";
            word.style.filter = "blur(0px)";
            word.style.transform = "";
          },
        },
        index * stagger,
      );
    });

    // Content above (e.g. the WorkFilters grid) can change height when
    // filters change or images decode — refresh trigger positions so the
    // highlight never gets stuck dim, especially on tall mobile layouts.
    const refreshOnLayout = () => ScrollTrigger.refresh();
    window.addEventListener("wraithx:layout", refreshOnLayout);

    return () => {
      window.removeEventListener("wraithx:layout", refreshOnLayout);
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, [
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
  ]);

  return (
    <div ref={containerRef} className={`scroll-reveal ${containerClassName}`}>
      <div
        aria-label={fullText}
        className={`scroll-reveal-text ${textClassName}`}
      >
        {splitText}
      </div>
    </div>
  );
};

export default ScrollReveal;
