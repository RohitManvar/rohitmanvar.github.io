import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { h1, h2, pill, sectionPad, wrap } from "@/components/site/styles";

export const lead: CSSProperties = { margin: 0, fontSize: 21, maxWidth: "34em", textWrap: "pretty" };
export const h3: CSSProperties = { margin: 0, fontSize: 21, lineHeight: 1.3, fontWeight: 600 };
export const quiet: CSSProperties = { margin: 0, color: "#616161", textWrap: "pretty" };
export const cards = (min: number): CSSProperties => ({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`,
  gap: 20,
});

type Pairs = readonly (readonly [string, string])[];

export function CaseHeader({
  back = { href: "/#work", label: "Back to my work" },
  title,
  lead: text,
  facts,
  sections,
}: {
  back?: { href: string; label: string };
  title: string;
  lead: string;
  facts: readonly (readonly [string, ReactNode])[];
  sections: Pairs;
}) {
  return (
    <section style={{ ...wrap, paddingTop: "clamp(40px, 5vw, 72px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
      <p style={{ margin: "0 0 28px" }}>
        <Link href={back.href}>{back.label}</Link>
      </p>
      <h1 style={h1}>{title}</h1>
      <p style={{ ...lead, fontSize: "clamp(1.4rem, 2.4vw, 2rem)", lineHeight: 1.3, maxWidth: "28em" }}>{text}</p>
      <dl className="case-facts">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <nav aria-label="Case study sections" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {sections.map(([id, label]) => (
          <a key={id} className="pill" href={`#${id}`} style={{ ...pill, padding: "12px 22px" }}>
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      style={{ ...sectionPad, display: "flex", flexDirection: "column", gap: "clamp(24px, 3vw, 40px)" }}
    >
      <h2 id={`${id}-title`} style={h2}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Entity({ name, text }: { name: string; text: string }) {
  return (
    <div>
      <h3 style={h3}>{name}</h3>
      <p style={{ margin: 0, textWrap: "pretty" }}>{text}</p>
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="case-arrow" viewBox="0 0 32 16" aria-hidden="true" fill="none" stroke="#FF8A5F" strokeWidth="2">
      <path d="M1 8h29M23 1.5L30 8l-7 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export type Screen = { src: string; width: number; height: number; title: string; text: string; alt: string };

export function Screens({ items }: { items: readonly Screen[] }) {
  return items.map((s) => (
    <figure key={s.title} style={{ margin: 0, display: "flex", flexDirection: "column", gap: 16 }}>
      <figcaption>
        <h3 style={h3}>{s.title}</h3>
        <p style={quiet}>{s.text}</p>
      </figcaption>
      <div className="case-shot" tabIndex={0} role="group" aria-label={`${s.title}, scrolls sideways on small screens`}>
        <Image src={s.src} width={s.width} height={s.height} alt={s.alt} />
      </div>
    </figure>
  ));
}

type Bar = { name: string; value: number; label: string };

/** One series on a scale of 100. Every bar carries its own number, so it reads as a list too. */
export function Bars({ title, note, bars }: { title: string; note: string; bars: readonly Bar[] }) {
  return (
    <figure className="case-bars">
      <figcaption>
        <h3 style={h3}>{title}</h3>
        <p style={quiet}>{note}</p>
      </figcaption>
      <dl>
        {bars.map((bar) => (
          <div key={bar.name}>
            <dt>{bar.name}</dt>
            <dd>{bar.label}</dd>
            <i aria-hidden="true" style={{ width: `${bar.value}%` }} />
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function Result({
  number,
  label,
  background,
  children,
}: {
  number: string;
  label: string;
  background?: string;
  children: ReactNode;
}) {
  return (
    <div className="case-result" style={{ background }}>
      <p style={{ margin: 0, fontSize: 24, lineHeight: 1.35, fontWeight: 600 }}>
        <strong
          style={{
            display: "block",
            fontSize: number.length > 4 ? "clamp(4.5rem, 12vw, 11rem)" : "clamp(6rem, 17vw, 15rem)",
            lineHeight: 0.95,
            fontWeight: 500,
            letterSpacing: "-0.05em",
          }}
        >
          {number}
        </strong>
        {label}
      </p>
      <p style={lead}>{children}</p>
    </div>
  );
}

export function Stack({ rows }: { rows: Pairs }) {
  return (
    <dl className="case-stack">
      {rows.map(([name, tools]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{tools}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Links({
  live,
  name,
  other,
  story,
}: {
  live: string;
  name: string;
  other: { href: string; label: string };
  story?: string;
}) {
  return (
    <p style={{ margin: 0, display: "flex", flexWrap: "wrap", gap: 12 }}>
      <a
        className="pill"
        href={live}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...pill, background: "#171717", color: "#FFFFFF" }}
      >
        Open {name}
      </a>
      {story && (
        <Link className="pill" href={story} style={pill}>
          Read the story
        </Link>
      )}
      <Link className="pill" href={other.href} style={pill}>
        {other.label}
      </Link>
      <Link className="pill" href="/#contact" style={pill}>
        Ask me about it
      </Link>
    </p>
  );
}
