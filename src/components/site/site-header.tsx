"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DATA } from "@/data/resume";
import { LogoMark } from "./logo";
import { LogoDock } from "./logo-dock";
import { MenuIcon } from "./menu-icon";
import { wrap } from "./styles";

type Item = { label: string; href: string };

const HOME_ITEMS: Item[] = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#story" },
  { label: "Books", href: "#books" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const PAGE_ITEMS: Item[] = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: DATA.contact.social.email.url },
];

export function SiteHeader({ home = false, current }: { home?: boolean; current?: string }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);

  // Escape or a tap outside closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header
      ref={header}
      style={{
        ...wrap,
        position: "relative",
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
        ref={brand}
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
      <button
        ref={button}
        aria-label={open ? "Close menu" : "Open menu"}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen(!open)}
      >
        <MenuIcon />
      </button>
      <nav id="main-menu" aria-label="Main" className="menu" data-open={open}>
        {(home ? HOME_ITEMS : PAGE_ITEMS).map(({ label, href }, i) => {
          const active = label === current;
          return (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className={active ? undefined : "plain"}
              aria-current={active ? "page" : undefined}
              style={{ padding: "10px 0", fontWeight: active ? 700 : 400, "--i": i } as CSSProperties}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <LogoDock brand={brand} />
    </header>
  );
}
