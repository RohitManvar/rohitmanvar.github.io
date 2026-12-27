import type { ReactNode } from "react";

const spark = "M0 -17C2 -5 5 -2 17 0C5 2 2 5 0 17C-2 5 -5 2 -17 0C-5 -2 -2 -5 0 -17Z";
const page = "M0 -16H22V16H0Z";

/** One small drawing per word in SENTENCE (src/data/home.ts), on a 70 by 54 tile. */
const ART: Record<string, ReactNode> = {
  "AI features": (
    <g fill="#FFFFFF" stroke="none">
      <g transform="translate(-8 2)">
        <path className="wa-spark" d={spark} />
      </g>
      <g transform="translate(17 -9) scale(.55)">
        <path className="wa-spark" d={spark} />
      </g>
    </g>
  ),
  backends: [-17, 3].map((y) => (
    <g key={y}>
      <rect x="-21" y={y} width="42" height="13" rx="4" />
      <path className="wa-spark" d={`M12 ${y + 6.5}h.1`} strokeWidth="5" />
    </g>
  )),
  "data pipelines": (
    <>
      <circle cx="-23" r="5" fill="#FFFFFF" stroke="none" />
      <circle cx="23" r="5" fill="#FFFFFF" stroke="none" />
      <path className="wa-flow" d="M-13 0C-6 -16 6 16 13 0" />
    </>
  ),
  "web apps": (
    <>
      <rect x="-22" y="-17" width="44" height="34" rx="6" />
      <path d="M-22 -7H22M-12 5H3" />
    </>
  ),
  Python: <path d="M-9 -11L-20 0L-9 11M9 -11L20 0L9 11" strokeWidth="5" />,
  FastAPI: <path d="M4 -18L-10 3H0L-4 18L10 -3H0Z" fill="#FFFFFF" />,
  PostgreSQL: <path d="M-16 -11A16 6 0 0 1 16 -11A16 6 0 0 1 -16 -11V11A16 6 0 0 0 16 11V-11M-16 0A16 6 0 0 0 16 0" />,
  React: <path d="M-20 -16H-4V16H-20ZM6 -16H20V-4H6ZM6 6H20V16H6Z" />,
  Docker: <path d="M0 -18L18 -9V9L0 18L-18 9V-9ZM-18 -9L0 0L18 -9M0 0V18" />,
  philosophy: (
    <>
      <path d="M0 -16H-22V16H0Z" />
      <path d={page} />
      <path d="M7 -6H15M7 2H15" strokeWidth="3" />
      <path className="wa-right" d={page} fill="#E8CFF5" />
      <path className="wa-left" d={page} fill="#E8CFF5" />
    </>
  ),
  fiction: (
    <>
      <path d="M6 -16A17 17 0 1 0 14 9A14 14 0 0 1 6 -16Z" fill="#FFFFFF" />
      <g transform="translate(17 -8) scale(.5)">
        <path className="wa-spark" d={spark} fill="#FFFFFF" stroke="none" />
      </g>
    </>
  ),
  "old epics": <path d="M-8 -19C14 -13 14 13 -8 19M-8 -19L-14 0L-8 19M-22 0H22M14 -7L22 0L14 7" />,
};

export function WordArt({ word, color }: { word: string; color: string }) {
  return (
    <svg
      className="word-art"
      viewBox="-35 -27 70 54"
      aria-hidden="true"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ background: color }}
    >
      {ART[word]}
    </svg>
  );
}
