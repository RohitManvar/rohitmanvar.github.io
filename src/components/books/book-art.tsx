import type { ReactNode } from "react";

/** Line drawing on each book cover, keyed by title. */
export const BOOK_ART: Record<string, ReactNode> = {
  "The Alchemist": (
    <>
      <circle cx="148" cy="38" r="20" fill="currentColor" />
      <path d="M10 130L76 36L142 130Z" fill="none" />
      <path d="M96 130L134 78L172 130" fill="none" />
    </>
  ),
  Ikigai: (
    <>
      <circle cx="78" cy="50" r="34" fill="none" />
      <circle cx="122" cy="50" r="34" fill="none" />
      <circle cx="78" cy="90" r="34" fill="none" />
      <circle cx="122" cy="90" r="34" fill="none" />
    </>
  ),
  "The Art of Being Alone": (
    <>
      <path d="M10 122H190" fill="none" />
      <circle cx="100" cy="102" r="18" fill="currentColor" />
    </>
  ),
  "The Power of Subconscious Mind": (
    <>
      <path d="M10 56H190" fill="none" />
      <path d="M60 56L82 24L104 44L122 18L146 56" fill="none" />
      <path d="M44 56L70 118L104 132L142 108L160 56" fill="currentColor" />
    </>
  ),
  Manifest: (
    <>
      <circle cx="100" cy="70" r="12" fill="currentColor" />
      <circle cx="100" cy="70" r="32" fill="none" />
      <circle cx="100" cy="70" r="54" fill="none" />
    </>
  ),
  Meditations: (
    <>
      <path d="M30 34H170M30 126H170M50 34V126M84 34V126M116 34V126M150 34V126M22 20H178" fill="none" />
    </>
  ),
  "Think and Grow Rich": (
    <>
      <path d="M20 128V100H48V128M62 128V78H90V128M104 128V52H132V128M146 128V20H174V128" fill="none" />
    </>
  ),
  "The Art of Dealing with People": (
    <>
      <circle cx="74" cy="70" r="44" fill="none" />
      <circle cx="126" cy="70" r="44" fill="none" />
    </>
  ),
  "Biography of Abraham Lincoln": (
    <>
      <path d="M66 104V22H134V104Z" fill="currentColor" />
      <path d="M34 106H166" fill="none" />
    </>
  ),
  Kafan: (
    <>
      <path d="M20 62C60 40 90 84 180 58V122H20Z" fill="none" />
      <path d="M20 92C70 72 100 112 180 90" fill="none" />
    </>
  ),
  "Usne Kaha Tha": (
    <>
      <path d="M100 126C10 70 50 10 100 48C150 10 190 70 100 126Z" fill="none" />
      <path d="M100 48L88 74L110 90L100 126" fill="none" />
    </>
  ),
  Odyssey: (
    <>
      <path d="M10 118Q32 98 55 118T100 118T145 118T190 118" fill="none" />
      <path d="M100 98V18L154 84H100" fill="none" />
      <path d="M56 98H148" fill="none" />
    </>
  ),
  Iliad: (
    <>
      <circle cx="100" cy="70" r="56" fill="none" />
      <circle cx="100" cy="70" r="36" fill="none" />
      <circle cx="100" cy="70" r="10" fill="currentColor" />
    </>
  ),
  "Thus Spoke Zarathustra": (
    <>
      <path d="M6 130L70 30L108 88L132 56L194 130Z" fill="none" />
      <circle cx="150" cy="28" r="12" fill="currentColor" />
    </>
  ),
  "Days at the Morisaki Bookshop": (
    <>
      <path
        d="M30 126V34H52V126M52 126V50H78V126M78 126V26H98V126M112 126L134 40L156 46L136 126M16 126H184"
        fill="none"
      />
    </>
  ),
  Hamlet: (
    <>
      <path d="M46 104L36 40L70 68L100 24L130 68L164 40L154 104Z" fill="none" />
      <path d="M46 120H154" fill="none" />
    </>
  ),
  "The Book of Man": (
    <>
      <path d="M100 130V16M60 56L100 16L140 56" fill="none" />
    </>
  ),
  "The Book of Women": (
    <>
      <circle cx="100" cy="52" r="34" fill="none" />
      <path d="M100 86V132M78 110H122" fill="none" />
    </>
  ),
  Creativity: (
    <>
      <path d="M20 100C40 10 80 10 90 70S130 150 140 70S170 20 184 44" fill="none" />
    </>
  ),
  Maturity: (
    <>
      <path
        d="M100 130V60M100 90C60 90 46 66 46 40C80 40 100 56 100 90M100 74C100 44 120 26 154 26C154 58 134 74 100 74"
        fill="none"
      />
    </>
  ),
  "An Inspector Calls": (
    <>
      <circle cx="88" cy="60" r="40" fill="none" />
      <path d="M118 90L160 130" fill="none" />
    </>
  ),
  "Samsara: Enter the Valley of the Gods": (
    <>
      <path d="M4 126L56 40L86 88L124 20L196 126Z" fill="none" />
      <path d="M104 56L124 70L144 52" fill="none" />
    </>
  ),
  "Pride and Prejudice": (
    <>
      <circle cx="66" cy="70" r="34" fill="none" />
      <circle cx="134" cy="70" r="34" fill="currentColor" />
    </>
  ),
  "Wuthering Heights": (
    <>
      <path d="M10 126Q80 70 190 116M120 94V24M120 50L160 34M120 66L166 56M120 36L148 16" fill="none" />
    </>
  ),
  "Adventures of Huckleberry Finn": (
    <>
      <path d="M40 92H160M40 104H160M100 92V22L142 58H100" fill="none" />
      <path d="M10 126Q32 112 55 126T100 126T145 126T190 126" fill="none" />
    </>
  ),
};
