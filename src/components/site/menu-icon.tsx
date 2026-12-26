/** A small book: the cover swings open with the menu. Motion is in site.css (.menu-icon). */
export function MenuIcon() {
  return (
    <svg
      className="menu-icon"
      width={36}
      height={36}
      viewBox="-45 -45 90 90"
      aria-hidden="true"
      stroke="#15171C"
      strokeWidth="5.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="mi-book">
        <path d="M0 -25H36V25H0Z" fill="#FFFFFF" />
        <path d="M11 -11H25M11 1H25" />
        <path className="mi-cover" d="M0 -25H36V25H0Z" fill="#C23A10" />
      </g>
    </svg>
  );
}
