import type { Metadata } from "next";
import Link from "next/link";
import { BalanceTree } from "@/components/philosophy/balance-tree";
import { Practice } from "@/components/philosophy/practice";
import { THINKER_ART } from "@/components/philosophy/thinker-art";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { h1, pill, wrap } from "@/components/site/styles";
import { DATA } from "@/data/resume";
import { curly } from "@/lib/typography";

const description =
  "The thinkers and ideas that changed how I see things — balance, Krishna, Buddha, Stoicism, Nietzsche, and Osho.";

export const metadata: Metadata = {
  title: "Philosophy",
  description,
  alternates: {
    canonical: `${DATA.url}/philosophy`,
  },
  openGraph: {
    title: `Philosophy | ${DATA.name}`,
    description,
    url: `${DATA.url}/philosophy`,
    siteName: DATA.name,
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${DATA.name} — Philosophy`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Philosophy | ${DATA.name}`,
    description,
    images: ["/og.png"],
  },
};

const jump = { ...pill, padding: "12px 22px" };

export default function PhilosophyPage() {
  const thinkers = DATA.philosophers.map((p) => ({
    ...p,
    ...(THINKER_ART[p.name] ?? { id: p.name.toLowerCase().replace(/\s+/g, "-"), bg: "#F5F5F5", art: null }),
  }));

  return (
    <>
      <SiteHeader current="Philosophy" />
      <main>
        <section style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
          <h1 style={h1}>Philosophy</h1>
          <p style={{ margin: "0 0 40px", fontSize: 21, maxWidth: "34em", textWrap: "pretty" }}>
            Thinkers and ideas that changed my perspective.
          </p>
          <nav aria-label="Thinkers" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a className="pill" href="#balance" style={jump}>
              Balance
            </a>
            {thinkers.map((t) => (
              <a key={t.id} className="pill" href={`#${t.id}`} style={jump}>
                {t.name}
              </a>
            ))}
            <a className="pill" href="#practice" style={jump}>
              Away from the screen
            </a>
          </nav>
        </section>

        <section aria-label="Thinkers and ideas" style={{ ...wrap, display: "flex", flexDirection: "column", gap: 20 }}>
          <article
            id="balance"
            style={{
              background: "#161616",
              color: "#FFFFFF",
              borderRadius: 36,
              padding: "clamp(28px, 4vw, 56px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: "40px clamp(40px, 6vw, 96px)",
              alignItems: "center",
            }}
          >
            <div>
              <h2 style={{ margin: 0, fontSize: 30, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.02em" }}>
                Balance
              </h2>
              <p style={{ margin: "6px 0 0" }}>My main philosophy</p>
              <p
                style={{
                  margin: "40px 0 32px",
                  fontSize: "clamp(1.8rem, 3.5vw, 3.1rem)",
                  lineHeight: 1.12,
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  textWrap: "balance",
                }}
              >
                There is light in every dark, and dark in every light.
              </p>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, maxWidth: "32em", textWrap: "pretty" }}>
                Yin and yang are not enemies. Each one holds a piece of the other, and life grows from both, like a tree
                from its roots.
              </p>
            </div>
            <BalanceTree />
          </article>
          {thinkers.map((t) => (
            <article
              key={t.id}
              id={t.id}
              style={{
                background: t.bg,
                color: t.bg === "#161616" ? "#FFFFFF" : "#171717",
                borderRadius: 36,
                padding: "clamp(28px, 4vw, 56px)",
                display: "flex",
                flexWrap: "wrap",
                gap: "40px clamp(40px, 6vw, 96px)",
              }}
            >
              <div
                style={{
                  flex: "1 1 340px",
                  minWidth: "min(100%, 240px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 40,
                }}
              >
                <div>
                  <h2 style={{ margin: 0, fontSize: 30, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.02em" }}>
                    {t.name}
                  </h2>
                  <p style={{ margin: "6px 0 0" }}>{t.era}</p>
                </div>
                {t.art}
              </div>
              <div
                style={{
                  flex: "1.5 1 460px",
                  minWidth: "min(100%, 240px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 32,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "clamp(1.8rem, 3.5vw, 3.1rem)",
                    lineHeight: 1.12,
                    fontWeight: 500,
                    letterSpacing: "-0.03em",
                    textWrap: "balance",
                  }}
                >
                  {curly(t.coreIdea)}
                </p>
                <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, maxWidth: "36em", textWrap: "pretty" }}>
                  {curly(t.perspective)}
                </p>
                <p style={{ margin: "auto 0 0", fontWeight: 600 }}>Read: {t.work}</p>
              </div>
            </article>
          ))}
        </section>

        <Practice />

        <section
          style={{
            ...wrap,
            paddingTop: "clamp(72px, 9vw, 136px)",
            paddingBottom: "clamp(72px, 9vw, 136px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              maxWidth: "16em",
              fontSize: "clamp(2rem, 4.6vw, 4.2rem)",
              lineHeight: 1.08,
              fontWeight: 500,
              letterSpacing: "-0.035em",
              textWrap: "balance",
            }}
          >
            “I’m exerting myself to escape the same mind that traps me.”
          </p>
          <Link
            className="pill ink"
            href="/books/"
            style={{ background: "#171717", padding: "14px 26px", borderRadius: 999, fontWeight: 600 }}
          >
            See my books
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
