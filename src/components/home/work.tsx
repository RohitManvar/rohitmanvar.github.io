import Link from "next/link";
import { LfdCloudShow } from "@/components/home/lfd-cloud-show";
import { ArrowDot } from "@/components/site/arrow-dot";

export function Work() {
  return (
    <section
      id="work"
      style={{ maxWidth: 1360, margin: "0 auto", padding: "clamp(64px, 8vw, 120px) clamp(20px, 2.8vw, 40px)" }}
    >
      <h2
        style={{
          margin: "0 0 56px",
          fontSize: "clamp(2rem, 4vw, 3.5rem)",
          lineHeight: 1.1,
          fontWeight: 500,
          letterSpacing: "-0.03em",
          maxWidth: "19em",
          textWrap: "balance",
        }}
      >
        Three systems, live with manufacturing clients.{" "}
        <span style={{ color: "#616161" }}>I work on them from requirements to servers.</span>
      </h2>
      <div style={{ display: "grid", gap: 20 }}>
        <article
          className="night"
          style={{
            background: "#161616",
            color: "#FFFFFF",
            borderRadius: 36,
            padding: "clamp(28px, 4vw, 56px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: "40px 56px",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3 style={{ margin: 0, fontSize: 36, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.02em" }}>
              <a
                className="visit"
                href="https://lfdcloud.faberinfinite.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Open lfdcloud.faberinfinite.com"
                style={{ display: "inline-flex", alignItems: "center", gap: 14, textDecoration: "none" }}
              >
                <span
                  style={{ textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.22em" }}
                >
                  LFD Cloud
                </span>
                <ArrowDot light />
              </a>
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
              A SaaS platform that automates the layout transformation framework, used across client sites to turn a
              messy factory floor into a clear flow. I built every module, from the database to the screen.
            </p>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty", color: "#C9C9C9" }}>
              Value stream mapping (VSM), layout design, risk assessment and many more.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 56px", marginTop: 20 }}>
              <p style={{ margin: 0 }}>
                <strong
                  style={{
                    display: "block",
                    fontSize: "clamp(56px, 6vw, 72px)",
                    lineHeight: 1,
                    fontWeight: 500,
                    letterSpacing: "-0.04em",
                  }}
                >
                  15+
                </strong>
                modules, all built by me
              </p>
              <p style={{ margin: 0 }}>
                <strong
                  style={{
                    display: "block",
                    fontSize: "clamp(56px, 6vw, 72px)",
                    lineHeight: 1,
                    fontWeight: 500,
                    letterSpacing: "-0.04em",
                  }}
                >
                  3x
                </strong>
                faster report generation
              </p>
            </div>
            <p style={{ margin: "12px 0 0" }}>
              <Link href="/projects/lfd-cloud" style={{ fontWeight: 600 }}>
                Read the LFD Cloud case study
              </Link>
            </p>
          </div>
          <LfdCloudShow />
        </article>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: 20 }}
        >
          <article
            style={{
              background: "#F5F5F5",
              borderRadius: 36,
              padding: "clamp(28px, 4vw, 56px)",
              display: "flex",
              flexDirection: "column",
              gap: 40,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <h3 style={{ margin: 0, fontSize: 36, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.02em" }}>
                <a
                  className="visit"
                  href="https://ivsm.faberinfinite.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open ivsm.faberinfinite.com"
                  style={{ display: "inline-flex", alignItems: "center", gap: 14, textDecoration: "none" }}
                >
                  <span
                    style={{ textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.22em" }}
                  >
                    iVSM
                  </span>
                  <ArrowDot />
                </a>
              </h3>
              <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
                Value stream mapping software for factories. Enter the process data once and the map draws itself, with
                lead times calculated, bottlenecks flagged and AI ranking what to fix first.
              </p>
              <p style={{ margin: "20px 0 0" }}>
                <strong
                  style={{ display: "block", fontSize: 72, lineHeight: 1, fontWeight: 500, letterSpacing: "-0.04em" }}
                >
                  40%
                </strong>
                less manual data entry
              </p>
              <p style={{ margin: 0 }}>
                <Link href="/projects/ivsm" style={{ fontWeight: 600 }}>
                  Read the iVSM case study
                </Link>
              </p>
            </div>
            <svg
              className="lift"
              viewBox="0 0 600 300"
              role="img"
              aria-label="Sketch of a value stream map: four process steps joined by a line, with work moving along it"
              style={{ width: "100%", height: "auto", display: "block", marginTop: "auto" }}
            >
              <g fill="none" stroke="#171717" strokeWidth="2">
                <path d="M57 110H543" strokeDasharray="2 9" strokeLinecap="round" />
                <path d="M10 250H110V215H165V250H265V215H335V250H435V215H490V250H590" />
              </g>
              <g fill="#FFFFFF" stroke="#171717" strokeWidth="2">
                <rect x="10" y="60" width="100" height="100" rx="18" />
                <rect x="165" y="60" width="100" height="100" rx="18" />
                <rect x="335" y="60" width="100" height="100" rx="18" />
                <rect x="490" y="60" width="100" height="100" rx="18" />
              </g>
              <g fill="#FFC9B3">
                <rect x="28" y="80" width="46" height="8" rx="4" />
                <rect x="183" y="80" width="60" height="8" rx="4" />
                <rect x="353" y="80" width="38" height="8" rx="4" />
                <rect x="508" y="80" width="54" height="8" rx="4" />
              </g>
              <circle className="token" cx="57" cy="110" r="11" fill="#C23A10" />
            </svg>
          </article>
          <article
            style={{
              background: "#F5F5F5",
              borderRadius: 36,
              padding: "clamp(28px, 4vw, 56px)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h3 style={{ margin: 0, fontSize: 36, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.02em" }}>
              <a
                className="visit"
                href="https://lfd.faberinfinite.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Open lfd.faberinfinite.com"
                style={{ display: "inline-flex", alignItems: "center", gap: 14, textDecoration: "none" }}
              >
                <span
                  style={{ textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: "0.22em" }}
                >
                  LFD
                </span>
                <ArrowDot />
              </a>
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
              The public site that walks visitors through the Lean Facility Design framework, its modules and its value
              to manufacturers. I built and shipped the frontend.
            </p>
            <svg
              className="lift"
              viewBox="0 0 480 170"
              role="img"
              aria-label="Sketch of a factory floor plan with a route through it"
              style={{ width: "100%", height: "auto", display: "block", marginTop: "auto", paddingTop: 32 }}
            >
              <g fill="none" stroke="#171717" strokeWidth="2">
                <rect x="2" y="2" width="476" height="166" rx="18" />
                <path d="M150 2V60M150 108V168M320 2V100M320 146V168" />
              </g>
              <g fill="#FFFFFF">
                <rect x="26" y="26" width="54" height="40" rx="8" />
                <rect x="26" y="108" width="84" height="36" rx="8" />
                <rect x="180" y="26" width="110" height="34" rx="8" />
                <rect x="352" y="26" width="100" height="60" rx="8" />
              </g>
              <path
                d="M112 84H232Q250 84 250 104T268 124H452"
                fill="none"
                stroke="#C23A10"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="1 11"
              />
            </svg>
          </article>
        </div>
      </div>
    </section>
  );
}
