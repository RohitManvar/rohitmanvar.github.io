"use client";

import { useState } from "react";
import { SENTENCE } from "@/data/home";

function useWord({ color, words }: { color: string; words: string[] }) {
  const [i, setI] = useState(0);
  return { color, word: words[i], next: () => setI((i + 1) % words.length) };
}

export function Sentence() {
  const say = {
    what: useWord(SENTENCE.what),
    tool: useWord(SENTENCE.tool),
    read: useWord(SENTENCE.read),
  };

  return (
    <>
      <h2
        style={{
          margin: 0,
          minHeight: "3.3em",
          maxWidth: "14.5em",
          fontSize: "clamp(2.5rem, 6.4vw, 5.75rem)",
          lineHeight: 1.08,
          fontWeight: 500,
          letterSpacing: "-0.045em",
        }}
      >
        <img
          src="/me-square.jpg"
          alt=""
          style={{
            display: "inline-block",
            width: "1.05em",
            height: ".82em",
            objectFit: "cover",
            objectPosition: "50% 22%",
            borderRadius: ".41em",
            verticalAlign: "-.06em",
            marginRight: ".16em",
          }}
        />
        I’m Rohit. I build{" "}
        <button
          className="swap"
          type="button"
          onClick={say.what.next}
          aria-label="{{say.what.word}}, tap to change"
          style={{
            fontFamily: "inherit",
            cursor: "pointer",
            border: 0,
            margin: 0,
            display: "inline",
            background: "none",
            padding: 0,
            fontSize: "inherit",
            lineHeight: "inherit",
            fontWeight: "inherit",
            letterSpacing: "inherit",
            color: say.what.color,
          }}
        >
          {say.what.word}
        </button>{" "}
        with{" "}
        <span style={{ whiteSpace: "nowrap" }}>
          <button
            className="swap"
            type="button"
            onClick={say.tool.next}
            aria-label="{{say.tool.word}}, tap to change"
            style={{
              fontFamily: "inherit",
              cursor: "pointer",
              border: 0,
              margin: 0,
              display: "inline",
              background: "none",
              padding: 0,
              fontSize: "inherit",
              lineHeight: "inherit",
              fontWeight: "inherit",
              letterSpacing: "inherit",
              color: say.tool.color,
            }}
          >
            {say.tool.word}
          </button>
          ,
        </span>{" "}
        and I like reading{" "}
        <span style={{ whiteSpace: "nowrap" }}>
          <button
            className="swap"
            type="button"
            onClick={say.read.next}
            aria-label="{{say.read.word}}, tap to change"
            style={{
              fontFamily: "inherit",
              cursor: "pointer",
              border: 0,
              margin: 0,
              display: "inline",
              background: "none",
              padding: 0,
              fontSize: "inherit",
              lineHeight: "inherit",
              fontWeight: "inherit",
              letterSpacing: "inherit",
              color: say.read.color,
            }}
          >
            {say.read.word}
          </button>
          .
        </span>
      </h2>
      <p style={{ margin: "20px 0 clamp(48px, 6vw, 80px)", color: "#5C6270" }}>
        Tap the coloured words to change them.
      </p>
    </>
  );
}
