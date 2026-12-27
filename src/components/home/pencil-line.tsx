"use client";

import { useEffect, useRef } from "react";

const LINES = [
  {
    className: "pencil-wide",
    viewBox: "0 0 1360 230",
    d: "M60 150C140 40 210 40 230 120S310 210 360 110S470 30 480 120S400 200 420 100S600 20 640 120S720 210 780 110S900 40 900 130S810 190 840 90S1030 30 1060 130S1160 200 1284 72",
    stroke: 7,
    dot: { cx: 1284, cy: 72, r: 15 },
  },
  {
    className: "pencil-small",
    viewBox: "0 0 360 150",
    d: "M14 96C36 34 62 34 72 78S104 130 124 76S172 28 174 78S134 120 146 66S218 26 234 80S272 128 336 46",
    stroke: 4.5,
    dot: { cx: 336, cy: 46, r: 9 },
  },
];

/**
 * One pencil line that draws itself when it scrolls into view and ends in a dot. Without
 * JavaScript, or with reduced motion, it is simply there. Motion is in site.css (.pencil).
 */
export function PencilLine() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seen = new IntersectionObserver(([entry]) => {
      el.dataset.state = entry.isIntersecting ? "drawing" : "waiting";
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={root} className="pencil" aria-hidden="true">
      {LINES.map((line) => (
        <svg key={line.className} className={line.className} viewBox={line.viewBox}>
          <path
            pathLength={1}
            d={line.d}
            fill="none"
            stroke="#15171C"
            strokeWidth={line.stroke}
            strokeLinecap="round"
          />
          <circle {...line.dot} fill="#C23A10" />
        </svg>
      ))}
    </div>
  );
}
