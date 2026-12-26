import Link from "next/link";
import { THINKER_ART } from "@/components/philosophy/thinker-art";
import { ArrowDot } from "@/components/site/arrow-dot";
import { h2, sectionPad } from "@/components/site/styles";
import { DATA } from "@/data/resume";

/** One card on the home page; the ideas themselves live on /philosophy/. */
export function PhilosophyCard() {
  return (
    <section id="philosophy" aria-label="Philosophy" style={sectionPad}>
      <Link className="visit philosophy-card" href="/philosophy/">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 14 }}>Philosophy</h2>
            <p style={{ margin: 0, fontSize: 20, maxWidth: "22em", textWrap: "pretty" }}>
              Thinkers and ideas that changed my perspective.
            </p>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 14, fontWeight: 600 }}>
            <ArrowDot light />
            Read my philosophy
          </span>
        </div>
        <div className="philosophy-tiles" aria-hidden="true">
          {DATA.philosophers.map(({ name }) => {
            const thinker = THINKER_ART[name];
            if (!thinker) return null;
            // The dark drawing needs a lighter tile to stand out from the dark card.
            const background = thinker.bg === "#10131C" ? "#262D3F" : thinker.bg;
            return (
              <div key={name} style={{ background, borderRadius: 24, padding: "14%" }}>
                {thinker.art}
              </div>
            );
          })}
        </div>
      </Link>
    </section>
  );
}
