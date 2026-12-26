"use client";

import { useEffect, useRef } from "react";
import { revealText } from "./components/reveal";

import "./ScrollReveal.css";

/** Text that comes in word by word as it scrolls into view. */
export default function ScrollReveal({
  children,
  textClassName = "",
  highlightedWords = [],
}: {
  children: string;
  textClassName?: string;
  highlightedWords?: string[];
}) {
  const text = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = text.current;
    return el ? revealText(el, el.querySelectorAll<HTMLElement>(".word")) : undefined;
  }, []);

  return (
    <div className="scroll-reveal">
      <p className="sr-only">{children}</p>
      <div
        ref={text}
        aria-hidden="true"
        className={`scroll-reveal-text ${textClassName}`}
      >
        {children.split(/(\s+)/).map((word, index) => {
          if (/^\s+$/.test(word)) return word;
          const plain = word.replace(/[^A-Za-z0-9']/g, "").toLowerCase();
          return (
            <span
              key={index}
              className={
                highlightedWords.includes(plain) ? "word word--hl" : "word"
              }
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
}
