/**
 * The three logo shapes as a menu icon. Closed, the R lies on its side; open, the
 * pieces spin into a cross. Positions and motion are in site.css (.menu-icon).
 */
export function MenuIcon() {
  return (
    <svg className="menu-icon" width={30} height={30} viewBox="-50 -50 100 100" aria-hidden="true">
      <rect className="mi-bar" x="-10.5" y="-39" width="21" height="78" rx="1" fill="#15171C" />
      <path className="mi-bowl" d="M-11.5 -23A23 23 0 0 1 -11.5 23Z" fill="#15171C" />
      <path className="mi-leg" d="M-12.5 -12.5A25 25 0 0 1 12.5 12.5H-12.5Z" fill="#C23A10" />
    </svg>
  );
}
