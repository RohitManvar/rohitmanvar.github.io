import Link from "next/link";
import type { CSSProperties } from "react";
import { h2, sectionPad } from "@/components/site/styles";
import { BOOKS, bookColors, isThinkerBook } from "@/data/library";

export function Bookshelf() {
  return (
    <section id="books" style={sectionPad}>
      <h2 style={{ ...h2, marginBottom: 14 }}>Commonplace Book</h2>
      <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
        A personal collection of readings and ideas that shape my worldview. The orange ones shaped the philosophy
        above.
      </p>
      <p style={{ margin: "14px 0 32px" }}>
        <Link href="/books/" style={{ fontWeight: 600 }}>
          View all {BOOKS.length} books
        </Link>
      </p>
      <div tabIndex={0} role="group" aria-label="Bookshelf" style={{ overflowX: "auto", paddingTop: 28 }}>
        <div
          style={{ display: "flex", alignItems: "flex-end", gap: 4, minWidth: 1160, borderBottom: "3px solid #15171C" }}
        >
          {BOOKS.map((book, i) => {
            const [background, color] = bookColors(book);
            const linked = isThinkerBook(book);
            const spine: CSSProperties = {
              flex: `${linked ? 1.5 : 1 + ((i * 7) % 5) * 0.14} 1 0`,
              minWidth: linked ? 46 : undefined,
              height: Math.max(220 + ((i * 37) % 76), book.title.length * 7.8 + 36),
              background,
              color,
              writingMode: "vertical-rl",
              display: "flex",
              alignItems: "center",
              padding: "16px 0",
              boxSizing: "border-box",
              fontSize: 15,
              lineHeight: 1.1,
              fontWeight: linked ? 600 : 500,
              whiteSpace: "nowrap",
              borderRadius: "8px 8px 0 0",
            };
            return linked ? (
              <Link key={book.title} className="spine plain" href="#philosophy" style={spine}>
                {book.title}
              </Link>
            ) : (
              <div key={book.title} className="spine" style={spine}>
                {book.title}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
