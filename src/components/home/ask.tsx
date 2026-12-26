"use client";

import Link from "next/link";
import { useState } from "react";
import { QUESTIONS } from "@/data/home";

export function Ask() {
  const [at, setAt] = useState(0);
  const { text: asked, answer, go, href } = QUESTIONS[at];
  const ask = {
    asked,
    answer,
    go,
    href,
    qs: QUESTIONS.map((q, i) => ({
      text: q.text,
      on: i === at,
      bg: i === at ? "#15171C" : "#ECEEF3",
      fg: i === at ? "#FFFFFF" : "#15171C",
      pick: () => setAt(i),
    })),
  };

  return (
    <section
      id="ask"
      style={{
        maxWidth: 1360,
        margin: "0 auto",
        padding: "clamp(40px, 5vw, 72px) clamp(20px, 2.8vw, 40px)",
        display: "flex",
        flexWrap: "wrap",
        gap: "40px 72px",
        alignItems: "stretch",
      }}
    >
      <div
        style={{ flex: "1 1 440px", minWidth: "min(100%, 280px)", display: "flex", flexDirection: "column", gap: 28 }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            lineHeight: 1.1,
            fontWeight: 500,
            letterSpacing: "-0.03em",
          }}
        >
          Go on, ask me something.
        </h2>
        <div role="group" aria-label="Questions" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {ask.qs.map((q) => (
            <button
              key={q.text}
              className="pill"
              type="button"
              onClick={q.pick}
              aria-pressed={q.on}
              style={{
                fontFamily: "inherit",
                fontSize: "inherit",
                lineHeight: "inherit",
                cursor: "pointer",
                border: 0,
                borderRadius: 999,
                padding: "11px 18px",
                fontWeight: 600,
                background: q.bg,
                color: q.fg,
              }}
            >
              {q.text}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          flex: "1 1 520px",
          minWidth: "min(100%, 280px)",
          minHeight: 420,
          boxSizing: "border-box",
          background: "#2450E6",
          color: "#FFFFFF",
          borderRadius: 36,
          padding: "clamp(28px, 4vw, 52px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 40,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img
            loading="lazy"
            src="/me-square.jpg"
            alt=""
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "50% 20%",
              flex: "none",
            }}
          />
          <p style={{ margin: 0, fontWeight: 600 }}>{ask.asked}</p>
        </div>
        <div aria-live="polite">
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)",
              lineHeight: 1.18,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              textWrap: "pretty",
            }}
          >
            {ask.answer}
          </p>
          <Link
            className="pill"
            href={ask.href}
            style={{
              display: "inline-block",
              background: "#FFFFFF",
              color: "#15171C",
              padding: "14px 26px",
              borderRadius: 999,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            {ask.go}
          </Link>
        </div>
      </div>
    </section>
  );
}
