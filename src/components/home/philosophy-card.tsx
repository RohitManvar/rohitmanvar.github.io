import Link from "next/link";
import { BalanceTree } from "@/components/philosophy/balance-tree";
import { ArrowDot } from "@/components/site/arrow-dot";
import { h2, sectionPad } from "@/components/site/styles";

/** One card on the home page; the ideas themselves live on /philosophy/. */
export function PhilosophyCard() {
  return (
    <section id="philosophy" aria-label="Philosophy" style={sectionPad}>
      <Link className="visit philosophy-card" href="/philosophy/">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 14 }}>Philosophy</h2>
            <p style={{ margin: 0, fontSize: 20, maxWidth: "22em", textWrap: "pretty" }}>
              There is light in every dark, and dark in every light.
            </p>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 14, fontWeight: 600 }}>
            <ArrowDot light />
            Read my philosophy
          </span>
        </div>
        <BalanceTree />
      </Link>
    </section>
  );
}
