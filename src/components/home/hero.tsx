"use client";

import Link from "next/link";
import { useState } from "react";
import { FACES } from "@/data/home";

export function Hero() {
  const [at, setAt] = useState(0);
  const face = FACES[at];
  const side = {
    ...face,
    sides: FACES.map((f, i) => ({
      name: f.name,
      on: i === at,
      color: i === at ? face.fg : face.dim,
      pick: () => setAt(i),
    })),
  };

  return (
    <section id="top" style={{ padding: "8px clamp(12px, 1.6vw, 24px) 24px" }}>
      <div
        className="stage"
        style={{
          background: side.bg,
          color: side.fg,
          transition: "background .5s ease",
          borderRadius: 36,
          padding: "clamp(28px, 4vw, 56px)",
          display: "flex",
          flexWrap: "wrap",
          gap: "36px 64px",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            flex: "1 1 560px",
            minWidth: "min(100%, 270px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 40,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(1.7rem, 3vw, 2.75rem)",
              lineHeight: 1.1,
              fontWeight: 500,
              letterSpacing: "-0.03em",
            }}
          >
            Rohit Manvar is a
          </h1>
          <div
            role="group"
            aria-label="Sides of Rohit"
            style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}
          >
            {side.sides.map((s) => (
              <button
                key={s.name}
                className="word"
                type="button"
                onClick={s.pick}
                aria-pressed={s.on}
                style={{
                  fontFamily: "inherit",
                  cursor: "pointer",
                  border: 0,
                  margin: 0,
                  background: "none",
                  padding: 0,
                  color: s.color,
                  fontSize: "clamp(4.2rem, 12.5vw, 11.5rem)",
                  lineHeight: 1,
                  fontWeight: 500,
                  letterSpacing: "-0.055em",
                }}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
        <div
          style={{
            flex: "1 1 340px",
            minWidth: "min(100%, 270px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          <img
            src="/me-square.jpg"
            alt="Rohit Manvar"
            style={{
              display: "block",
              width: "100%",
              height: "clamp(280px, 27vw, 390px)",
              objectFit: "cover",
              objectPosition: "50% 25%",
              borderRadius: 24,
            }}
          />
          <div
            aria-live="polite"
            style={{
              minHeight: 190,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <p style={{ margin: 0, fontSize: 24, lineHeight: 1.32, letterSpacing: "-0.01em", textWrap: "pretty" }}>
              {side.text}
            </p>
            <Link
              className="pill"
              href={side.href}
              style={{
                background: side.pillBg,
                color: side.pillFg,
                padding: "14px 26px",
                borderRadius: 999,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {side.go}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
