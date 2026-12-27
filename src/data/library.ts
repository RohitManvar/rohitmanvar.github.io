import { DATA } from "@/data/resume";
import { curly } from "@/lib/typography";

export type Book = { title: string; author: string; number: number; genre: string; view?: string; cover?: string };

/** Every book in DATA.books, in shelf order. */
export const BOOKS: Book[] = (DATA.books as unknown as readonly { books: readonly Book[] }[])
  .flatMap((group) => group.books)
  .slice()
  .sort((a, b) => a.number - b.number);

const thinkerBooks = new Set(DATA.philosophers.flatMap((p) => p.work.split(", ")) as string[]);

/** True for books by the people on the Philosophy page. */
export const isThinkerBook = (book: Book) => thinkerBooks.has(book.title);

const TONES = [
  ["#171717", "#FFFFFF"],
  ["#E7E7E7", "#171717"],
  ["#FFE08A", "#171717"],
  ["#1F7A4D", "#FFFFFF"],
  ["#F5F5F5", "#171717"],
];

/** Same colours for a book on the home shelf and on the Books page. */
export function bookColors(book: Book): string[] {
  if (isThinkerBook(book)) return ["#C23A10", "#FFFFFF"];
  const i = BOOKS.indexOf(book);
  return TONES[(i * 3 + Math.floor(i / 5)) % TONES.length];
}

export const note = (book: Book) => (book.view ? curly(book.view) : undefined);
