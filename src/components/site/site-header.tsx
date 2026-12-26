import Link from "next/link";
import { DATA } from "@/data/resume";
import { LogoMark } from "./logo";
import { wrap } from "./styles";

type Item = { label: string; href: string };

const HOME_ITEMS: Item[] = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#story" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Books", href: "#books" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const PAGE_ITEMS: Item[] = [
  { label: "Home", href: "/" },
  { label: "Philosophy", href: "/philosophy/" },
  { label: "Books", href: "/books/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: DATA.contact.social.email.url },
];

export function SiteHeader({ home = false, current }: { home?: boolean; current?: string }) {
  return (
    <header
      style={{
        ...wrap,
        paddingTop: 18,
        paddingBottom: 18,
        display: "flex",
        flexWrap: "wrap",
        gap: "6px 28px",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link
        className="brand"
        href="/"
        aria-label="Rohyt, home"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          fontWeight: 600,
          fontSize: 27,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          padding: "8px 0",
        }}
      >
        <LogoMark />
        Rohyt
      </Link>
      <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: "0 28px", alignItems: "center" }}>
        {(home ? HOME_ITEMS : PAGE_ITEMS).map(({ label, href }) => {
          const active = label === current;
          return (
            <Link
              key={label}
              href={href}
              className={active ? undefined : "plain"}
              aria-current={active ? "page" : undefined}
              style={{ padding: "10px 0", fontWeight: active ? 700 : 400 }}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
