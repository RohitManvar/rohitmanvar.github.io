"use client";

import { useState, type ChangeEvent } from "react";
import { STOPS } from "@/data/home";

export function PathSlider() {
  const [at, setAt] = useState(0);
  const trip = {
    ...STOPS[at],
    at,
    move: (e: ChangeEvent<HTMLInputElement>) => setAt(Number(e.target.value)),
  };

  return (
    <>
      <h3 style={{ margin: "96px 0 24px", fontSize: 28, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.015em" }}>
        My path
      </h3>
      <div
        aria-live="polite"
        style={{
          background: trip.bg,
          color: trip.fg,
          transition: "background .5s ease",
          borderRadius: 36,
          padding: "clamp(28px, 4vw, 56px)",
          minHeight: "clamp(360px, 31vw, 450px)",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "clamp(5rem, 12vw, 11rem)",
            lineHeight: 0.82,
            fontWeight: 500,
            letterSpacing: "-0.06em",
          }}
        >
          {trip.year}
        </p>
        <div>
          <p
            style={{
              margin: 0,
              maxWidth: "17em",
              fontSize: "clamp(1.7rem, 3.2vw, 2.9rem)",
              lineHeight: 1.08,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              textWrap: "balance",
            }}
          >
            {trip.line}
          </p>
          <p style={{ margin: "14px 0 0", fontSize: 18 }}>{trip.place}</p>
        </div>
      </div>
      <div style={{ marginTop: 28 }}>
        <label htmlFor="dial" style={{ display: "block", marginBottom: 12, fontWeight: 600 }}>
          Drag to see how I got here
        </label>
        <input
          id="dial"
          className="dial"
          type="range"
          min={0}
          max={2}
          step={1}
          value={trip.at}
          onChange={trip.move}
          aria-valuetext={trip.year}
          style={{ display: "block", width: "100%", height: 44, margin: 0 }}
        />
        <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", color: "#616161" }}>
          <span>2021</span>
          <span>2024</span>
          <span>2026</span>
        </div>
      </div>
    </>
  );
}
