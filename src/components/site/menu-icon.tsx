/**
 * A wavy pencil line that redraws itself as an up arrow when the menu opens, and
 * back again when it closes. Motion is in site.css (.menu-icon).
 */
export function MenuIcon() {
  return (
    <svg
      className="menu-icon"
      width={36}
      height={36}
      viewBox="-45 -45 90 90"
      aria-hidden="true"
      fill="none"
      stroke="#15171C"
      strokeWidth="7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path className="mi-wave" pathLength={1} d="M-33 4C-27 -18 -20 -18 -15 0S-4 18 1 0S13 -19 18 -2S25 13 33 1" />
      <path className="mi-stem" pathLength={1} d="M0 30C1 12 -1 -8 0 -28" />
      <path className="mi-head" pathLength={1} d="M-23 -5C-15 -12 -7 -20 0 -29C6 -20 14 -13 23 -6" stroke="#C23A10" />
    </svg>
  );
}
