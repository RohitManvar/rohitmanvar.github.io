"use client";

import { useEffect, useRef, type RefObject } from "react";

/** How far the page scrolls before the logo leaves the header. */
const LEAVE_AT = 24;
/** Milliseconds between one piece setting off and the next. */
const GAP = 150;
/** The mark is 54 units wide and drawn 19.8px wide, the same as in the header. */
const UNITS_PER_PX = 54 / 19.8;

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
 * On scroll, the three pieces of the logo leave the header one by one and meet in the
 * corner of the screen. There the logo takes people back to the top, and the pieces return.
 */
export function LogoDock({ brand }: { brand: RefObject<HTMLAnchorElement> }) {
  const dock = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = dock.current;
    const mark = button?.querySelector("svg");
    const home = brand.current?.querySelector<SVGElement>(".mark");
    if (!button || !mark || !home) return;

    // For each piece, 0 is in the header and 1 is in the corner.
    const target = () => (window.scrollY > LEAVE_AT ? 1 : 0);
    let goal = target();
    let changed = 0;
    let frame = 0;
    let last = 0;
    const pieces = Array.from(mark.querySelectorAll<SVGGElement>("g"), (el) => ({ el, at: goal, speed: 0 }));

    const draw = () => {
      const away = pieces.some((piece) => piece.at !== 0);
      const from = home.getBoundingClientRect();
      const x = from.left - (button.offsetLeft + (button.offsetWidth - from.width) / 2);
      // The header may already be off screen, so the pieces keep to the corner's height and slide across.
      const y = Math.max(from.top - (button.offsetTop + (button.offsetHeight - from.height) / 2), 0);
      pieces.forEach(({ el, at }) => {
        const left = (1 - at) * UNITS_PER_PX;
        el.style.transform = `translate(${x * left}px, ${y * left}px)`;
      });
      button.style.visibility = away ? "visible" : "hidden";
      home.style.visibility = away ? "hidden" : "";
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      let moving = false;
      pieces.forEach((piece, i) => {
        if (piece.at === goal && piece.speed === 0) return;
        moving = true;
        if (now - changed < i * GAP) return;
        piece.speed += ((goal - piece.at) * 80 - piece.speed * 17.9) * dt;
        piece.at += piece.speed * dt;
        if (Math.abs(goal - piece.at) < 0.002 && Math.abs(piece.speed) < 0.02) {
          piece.at = goal;
          piece.speed = 0;
        }
      });
      draw();
      frame = moving ? requestAnimationFrame(step) : 0;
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
      tuck();
      if (!checking) checking = requestAnimationFrame(checkColour);
      if (goal === target()) return;
      goal = target();
      if (wantsLessMotion()) {
        pieces.forEach((piece) => (piece.at = goal));
        draw();
        return;
      }
      changed = performance.now();
      if (!frame) {
        last = changed;
        frame = requestAnimationFrame(step);
      }
    };

    draw();
    checkColour();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(checking);
      home.style.visibility = "";
    };
  }, [brand]);

  const toTop = () => {
    brand.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: wantsLessMotion() ? "instant" : "smooth" });
  };

  return (
    <button ref={dock} type="button" className="dock" aria-label="Back to top" onClick={toTop}>
      <svg width={19.8} height={30} viewBox="23 9 54 82" aria-hidden="true">
        <g className="dock-ink">
          <rect x="24" y="11" width="21" height="78" rx="1" />
        </g>
        <g className="dock-ink">
          <path d="M50 12A23 23 0 0 1 50 58Z" strokeWidth="2" strokeLinejoin="round" />
        </g>
        <g fill="#C23A10" stroke="#C23A10">
          <path d="M50 63A25 25 0 0 1 75 88H50Z" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </svg>
    </button>
  );
}
