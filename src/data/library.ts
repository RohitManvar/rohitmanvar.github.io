import { DATA } from "@/data/resume";
import { curly } from "@/lib/typography";

export type Book = { title: string; author: string; number: number; genre: string; view?: string };

/** Every book in DATA.books, in shelf order. */
export const BOOKS: Book[] = (DATA.books as unknown as readonly { books: readonly Book[] }[])
  .flatMap((group) => group.books)
  .slice()
  .sort((a, b) => a.number - b.number);

const thinkerBooks = new Set(DATA.philosophers.flatMap((p) => p.work.split(", ")) as string[]);

/** True for books by the people on the Philosophy page. */
export const isThinkerBook = (book: Book) => thinkerBooks.has(book.title);

const TONES = [
  ["#15171C", "#FFFFFF"],
  ["#E3E7F0", "#15171C"],
  ["#B9C6F5", "#15171C"],
  ["#2450E6", "#FFFFFF"],
  ["#F3F5F9", "#15171C"],
];

/** Same colours for a book on the home shelf and on the Books page. */
export function bookColors(book: Book): string[] {
  if (isThinkerBook(book)) return ["#C23A10", "#FFFFFF"];
  const i = BOOKS.indexOf(book);
  return TONES[(i * 3 + Math.floor(i / 5)) % TONES.length];
}

export const note = (book: Book) => (book.view ? curly(book.view) : undefined);
