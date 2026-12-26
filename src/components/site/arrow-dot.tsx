/** Round arrow that marks a link to a live site or a post. */
export function ArrowDot({ light = false }: { light?: boolean }) {
  return (
    <span
      className="visit-dot"
      aria-hidden="true"
      style={{
        flex: "none",
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: light ? "#FFFFFF" : "#15171C",
        color: light ? "#15171C" : "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width={20}
        height={20}
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 15L15 5M7 5h8v8" />
      </svg>
    </span>
  );
}
