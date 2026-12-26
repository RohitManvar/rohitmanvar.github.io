import type { CSSProperties } from "react";

/** Page-width column shared by every section. */
export const wrap: CSSProperties = {
  maxWidth: 1360,
  margin: "0 auto",
  paddingLeft: "clamp(20px, 2.8vw, 40px)",
  paddingRight: "clamp(20px, 2.8vw, 40px)",
};

export const sectionPad: CSSProperties = {
  ...wrap,
  paddingTop: "clamp(40px, 5vw, 72px)",
  paddingBottom: "clamp(40px, 5vw, 72px)",
};

export const h1: CSSProperties = {
  margin: "0 0 20px",
  fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
  lineHeight: 1,
  fontWeight: 500,
  letterSpacing: "-0.04em",
};

export const h2: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2rem, 4vw, 3.5rem)",
  lineHeight: 1.1,
  fontWeight: 500,
  letterSpacing: "-0.03em",
};

export const pill: CSSProperties = {
  background: "#ECEEF3",
  padding: "11px 24px",
  borderRadius: 999,
  fontWeight: 600,
};
