"use client";

import { useEffect, useRef, type RefObject } from "react";

const wantsLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Whether the page is dark at this point of the screen. */
function isDarkAt(x: number, y: number, skip: Element) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (skip.contains(el)) continue;
    const [r, g, b, a = 1] = (getComputedStyle(el).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
    if (a > 0.5) return 0.299 * r + 0.587 * g + 0.114 * b < 110;
  }
  return false;
}

/**
 * Once the header logo has scrolled away, the logo fades in at the corner of the screen,
 * where it takes people back to the top. The fade itself is in site.css.
 */
export function LogoDock({ brand }: { brand: RefObject<HTMLAnchorElement> }) {
  const dock = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = dock.current;
    const home = brand.current;
    if (!button || !home) return;

    const show = () => {
      button.dataset.shown = String(home.getBoundingClientRect().bottom <= 0);
    };

    // Where there is no empty margin, CSS tucks the logo away while people read down the page.
    let lastY = window.scrollY;
    const tuck = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      button.dataset.tucked = String(y > lastY && y > window.innerHeight * 0.6);
      lastY = y;
    };

    // The black pieces turn white over dark sections.
    let checking = 0;
    const checkColour = () => {
      checking = 0;
      const x = button.offsetLeft + button.offsetWidth / 2;
      const y = button.offsetTop + button.offsetHeight / 2;
      button.dataset.onDark = String(isDarkAt(x, y, button));
    };

    const onScroll = () => {
      show();
      tuck();
      if (!checking) checking = requestAnimationFrame(checkColour);
    };

    show();
    checkColour();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(checking);
    };
  }, [brand]);

  const toTop = () => {
    brand.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: wantsLessMotion() ? "instant" : "smooth" });
  };

  return (
    <button ref={dock} type="button" className="dock" aria-label="Back to top" onClick={toTop}>
      <svg width={19.8} height={30} viewBox="23 9 54 82" aria-hidden="true">
        <rect className="dock-ink" x="24" y="11" width="21" height="78" rx="1" />
        <path className="dock-ink" d="M50 12A23 23 0 0 1 50 58Z" strokeWidth="2" strokeLinejoin="round" />
        <path d="M50 63A25 25 0 0 1 75 88H50Z" fill="#C23A10" stroke="#C23A10" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
