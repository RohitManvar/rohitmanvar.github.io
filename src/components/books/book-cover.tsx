import { bookColors, type Book } from "@/data/library";
import { curly } from "@/lib/typography";
import { BOOK_ART } from "./book-art";
import { CoverPhoto } from "./cover-photo";

export function BookCover({ book }: { book: Book }) {
  const [background, color] = bookColors(book);
  return (
    <div
      className="cover"
      style={{
        aspectRatio: "2 / 3",
        boxSizing: "border-box",
        background,
        color,
        borderRadius: "6px 14px 14px 6px",
        padding: "20px 18px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <p style={{ margin: 0, fontSize: 20, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.015em" }}>
        {curly(book.title)}
      </p>
      <svg
        viewBox="0 0 200 140"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{ display: "block", width: "100%", height: "auto", flex: "0 1 auto", minHeight: 0 }}
      >
        {BOOK_ART[book.title]}
      </svg>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.25 }}>{curly(book.author)}</p>
      {book.cover && <CoverPhoto src={book.cover} />}
    </div>
  );
}
