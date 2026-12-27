"use client";

import { h1, wrap } from "./styles";

type Props = {
  title: string;
  intro: string;
  searchLabel: string;
  query: string;
  onQuery: (value: string) => void;
  categories: string[];
  category: string;
  onCategory: (value: string) => void;
};

/** Page title with search and category buttons, shared by Books and Blog. */
export function FilterBar({ title, intro, searchLabel, query, onQuery, categories, category, onCategory }: Props) {
  return (
    <section style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
      <h1 style={h1}>{title}</h1>
      <p style={{ margin: "0 0 40px", fontSize: 21, maxWidth: "34em", textWrap: "pretty" }}>{intro}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 24px", alignItems: "center" }}>
        <input
          className="field"
          type="search"
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          style={{
            flex: "0 1 360px",
            minWidth: 0,
            boxSizing: "border-box",
            color: "#171717",
            background: "#F5F5F5",
            border: "1px solid #8A8A8A",
            borderRadius: 999,
            padding: "12px 24px",
          }}
        />
        <div role="group" aria-label="Filter" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {["All", ...categories].map((label) => {
            const on = label === category;
            return (
              <button
                key={label}
                className="pill"
                type="button"
                aria-pressed={on}
                onClick={() => onCategory(label)}
                style={{
                  fontWeight: 600,
                  border: 0,
                  borderRadius: 999,
                  padding: "12px 22px",
                  cursor: "pointer",
                  background: on ? "#171717" : "#EEEEEE",
                  color: on ? "#FFFFFF" : "#171717",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function NothingFound({ onClear }: { onClear: () => void }) {
  return (
    <p role="status" style={{ ...wrap, paddingTop: 24, paddingBottom: 72, fontSize: 24 }}>
      Nothing matches that.{" "}
      <button
        type="button"
        onClick={onClear}
        style={{
          fontWeight: 600,
          color: "#171717",
          background: "none",
          border: 0,
          padding: 0,
          textDecoration: "underline",
          cursor: "pointer",
        }}
      >
        Show everything
      </button>
    </p>
  );
}
