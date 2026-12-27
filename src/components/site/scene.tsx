"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Seconds after the scene scrolls into view. */
export const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/**
 * Plays once each time it scrolls into view. Without JavaScript, or with reduced motion, the finished
 * drawing is simply there. Motion is in site.css (.scene).
 */
export function Scene({
  label,
  viewBox,
  state,
  children,
}: {
  label: string;
  viewBox: string;
  /** Set by a parent that decides when to play; otherwise the scene watches the screen itself. */
  state?: "playing" | "done";
  children: ReactNode;
}) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || state) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) el.dataset.state = "playing";
        else if (!entry.isIntersecting) el.dataset.state = "waiting";
      },
      { threshold: [0, 0.5] },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [state]);

  return (
    <svg ref={root} className="scene" data-state={state} viewBox={viewBox} role="img" aria-label={label}>
      {children}
    </svg>
  );
}
