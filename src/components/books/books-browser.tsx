"use client";

import { useState } from "react";
import { FilterBar, NothingFound } from "@/components/site/filter-bar";
import { h2, wrap } from "@/components/site/styles";
import { BOOKS, note } from "@/data/library";
import { curly } from "@/lib/typography";
import { BookCover } from "./book-cover";

const GENRES = Array.from(new Set(BOOKS.map((b) => b.genre)));
const section = { ...wrap, paddingTop: 40, paddingBottom: 56 };

export function BooksBrowser() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const words = query.trim().toLowerCase();
  const found = BOOKS.filter(
    (b) => (genre === "All" || b.genre === genre) && `${b.title} ${b.author}`.toLowerCase().includes(words),
  );
  const noted = found.filter((b) => b.view);
  const others = found.filter((b) => !b.view);

  return (
    <main>
      <FilterBar
        title="Commonplace Book"
        intro="A personal collection of readings and ideas that shape my worldview."
        searchLabel="Search by title or author"
        query={query}
        onQuery={setQuery}
        categories={GENRES}
        category={genre}
        onCategory={setGenre}
      />
      {noted.length > 0 && (
        <section style={section}>
          <h2 style={{ ...h2, marginBottom: 40 }}>What stayed with me</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(540px, 100%), 1fr))",
              gap: "56px 48px",
            }}
          >
            {noted.map((book) => (
              <article
                key={book.title}
                style={{ display: "flex", flexWrap: "wrap", gap: "20px 32px", alignItems: "flex-start" }}
              >
                <div style={{ flex: "0 0 200px" }}>
                  <BookCover book={book} />
                </div>
                <div style={{ flex: "1 1 260px", minWidth: 0 }}>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 26,
                      lineHeight: 1.2,
                      fontWeight: 600,
                      letterSpacing: "-0.015em",
                      textWrap: "balance",
                    }}
                  >
                    {curly(book.title)}
                  </h3>
                  <p style={{ margin: "4px 0 14px", fontSize: 16, color: "#5C6270" }}>
                    {curly(book.author)}, {book.genre}
                  </p>
                  <p style={{ margin: 0, textWrap: "pretty" }}>{note(book)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      {others.length > 0 && (
        <section style={section}>
          <h2 style={{ ...h2, marginBottom: 40 }}>Also on the shelf</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(232px, 44%), 1fr))",
              gap: "36px 20px",
            }}
          >
            {others.map((book) => (
              <article key={book.title}>
                <BookCover book={book} />
                <p style={{ margin: "12px 0 0", fontSize: 16, color: "#5C6270" }}>{book.genre}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {found.length === 0 && (
        <NothingFound
          onClear={() => {
            setQuery("");
            setGenre("All");
          }}
        />
      )}
    </main>
  );
}
