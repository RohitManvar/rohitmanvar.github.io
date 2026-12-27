import type { CSSProperties } from "react";

const PAGE = "M0 -25H36V25H0Z";
/** The cover, then the pages in the order they turn. */
const LEAVES = ["#C23A10", "#A55BD0", "#F2B233", "#1E9E86"];

/** --n is the turn order when opening, --m when closing. */
const order = (n: number) => ({ "--n": n, "--m": LEAVES.length - 1 - n }) as CSSProperties;

/**
 * A book whose cover and pages turn from right to left when the menu opens, and back when
 * it closes. Each leaf is drawn twice, once per side of the spine, so the stacking stays
 * right on both sides. Motion is in site.css (.menu-icon).
 */
export function MenuIcon() {
  return (
    <svg
      className="menu-icon"
      width={38}
      height={38}
      viewBox="-45 -45 90 90"
      aria-hidden="true"
      stroke="#171717"
      strokeWidth="5.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="mi-book">
        <path d={PAGE} fill="#FFFFFF" />
        <path d="M11 -11H25M11 1H25" />
        {LEAVES.map((fill, n) => (
          <path key={fill} className="mi-right" d={PAGE} fill={fill} style={order(n)} />
        )).reverse()}
        {LEAVES.map((fill, n) => (
          <path key={fill} className="mi-left" d={PAGE} fill={fill} style={order(n)} />
        ))}
      </g>
    </svg>
  );
}
