import Link from "next/link";
import { h2, sectionPad } from "@/components/site/styles";
import { DATA } from "@/data/resume";
import { curly } from "@/lib/typography";

const ROWS = [
  ...DATA.philosophers.map((p) => ({ name: p.name, era: p.era, idea: curly(p.coreIdea), read: p.work as string })),
  { name: "Running and sketching", era: "Away from the screen", idea: "I’ve run a 10K, and I like to draw.", read: "" },
];

export function PhilosophyPreview() {
  return (
    <section id="philosophy" style={sectionPad}>
      <div
        className="night"
        style={{
          background: "#10131C",
          color: "#FFFFFF",
          borderRadius: 36,
          padding: "clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px) 24px",
        }}
      >
        <h2 style={{ ...h2, marginBottom: 12 }}>Philosophy</h2>
        <p style={{ margin: "0 0 40px", fontSize: 20 }}>Thinkers and ideas that changed my perspective.</p>
        {ROWS.map((row) => (
          <article
            key={row.name}
            style={{
              borderTop: "1px solid #3A4152",
              padding: "32px 0",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
              gap: "12px 48px",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 24, lineHeight: 1.25, fontWeight: 600 }}>{row.name}</h3>
              <p style={{ margin: "4px 0 0", fontSize: 16, color: "#B3BACB" }}>{row.era}</p>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 24, lineHeight: 1.35, letterSpacing: "-0.01em", textWrap: "pretty" }}>
                {row.idea}
              </p>
              {row.read && <p style={{ margin: "10px 0 0", fontSize: 16, color: "#B3BACB" }}>Read: {row.read}</p>}
            </div>
          </article>
        ))}
        <p style={{ margin: "8px 0 24px" }}>
          <Link
            className="pill"
            href="/philosophy/"
            style={{
              display: "inline-block",
              background: "#FFFFFF",
              padding: "14px 26px",
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            Read my philosophy
          </Link>
        </p>
      </div>
    </section>
  );
}
