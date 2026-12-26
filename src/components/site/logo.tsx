/** The "three shapes" R. The pieces assemble on load; see .m-* in site.css. */
export function LogoMark() {
  return (
    <svg
      className="mark"
      width={19.8}
      height={30}
      viewBox="23 9 54 82"
      aria-hidden="true"
      style={{ display: "block", flex: "none", overflow: "visible" }}
    >
      <rect className="m-bar" x="24" y="11" width="21" height="78" rx="1" fill="#15171C" />
      <path
        className="m-bowl"
        d="M50 12A23 23 0 0 1 50 58Z"
        fill="#15171C"
        stroke="#15171C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        className="m-leg"
        d="M50 63A25 25 0 0 1 75 88H50Z"
        fill="#C23A10"
        stroke="#C23A10"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
