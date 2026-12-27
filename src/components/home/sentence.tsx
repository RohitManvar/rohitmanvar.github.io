"use client";

import { useState } from "react";
import { SENTENCE } from "@/data/home";
import { WordArt } from "./word-art";

function Swap({ color, words }: { color: string; words: string[] }) {
  const [i, setI] = useState(0);
  const word = words[i];
  const [first, ...rest] = word.split(" ");
  return (
    <button
      className="swap"
      type="button"
      onClick={() => setI((i + 1) % words.length)}
      aria-label={`${word}, tap to change`}
      style={{ color }}
    >
      {/* The picture stays on the same line as the start of its word. */}
      <span className="keep">
        <WordArt key={word} word={word} color={color} />
        <span className="word">{first}</span>
      </span>
      {rest.length > 0 && <span className="word"> {rest.join(" ")}</span>}
    </button>
  );
}

export function Sentence() {
  return (
    <>
      <h2 className="sentence">
        I’m Rohit. I build <Swap {...SENTENCE.what} /> with{" "}
        <span className="keep">
          <Swap {...SENTENCE.tool} />,
        </span>{" "}
        and I like reading{" "}
        <span className="keep">
          <Swap {...SENTENCE.read} />.
        </span>
      </h2>
      <p style={{ margin: "20px 0 clamp(48px, 6vw, 80px)", color: "#5C6270" }}>
        Tap the coloured words to change them.
      </p>
    </>
  );
}
