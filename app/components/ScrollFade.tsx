"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { revealText } from "./reveal";

export default function ScrollFade({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => (ref.current ? revealText(ref.current) : undefined), []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
