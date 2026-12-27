"use client";

import { useEffect, useRef, type RefObject } from "react";
import { LogoMark } from "./logo";

/** How far the page scrolls before the logo leaves the header. */
const LEAVE_AT = 24;

const wantsLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * On scroll, the logo mark rolls out of the header into the corner of the screen.
 * There it takes people back to the top, and rolls home when they arrive.
 */
export function LogoDock({ brand }: { brand: RefObject<HTMLAnchorElement> }) {
  const dock = useRef<HTMLButtonElement>(null);
  const rolling = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const button = dock.current;
    const roller = rolling.current;
    const home = brand.current?.querySelector<SVGElement>(".mark");
    if (!button || !roller || !home) return;

    // 0 is in the header, 1 is in the corner.
    const target = () => (window.scrollY > LEAVE_AT ? 1 : 0);
    let at = target();
    let speed = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const from = home.getBoundingClientRect();
      const left = 1 - at;
      const x = from.left + from.width / 2 - (button.offsetLeft + button.offsetWidth / 2);
      const y = Math.max(from.top + from.height / 2, -60) - (button.offsetTop + button.offsetHeight / 2);
      button.style.visibility = at === 0 ? "hidden" : "visible";
      button.style.transform = `translate(${x * left}px, ${y * left}px)`;
      button.style.setProperty("--dock", String(Math.min(1, Math.max(0, at))));
      roller.style.transform = `rotate(${-360 * at}deg)`;
      home.style.visibility = at === 0 ? "" : "hidden";
    };

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      const goal = target();
      speed += ((goal - at) * 80 - speed * 17.9) * dt;
      at += speed * dt;
      if (Math.abs(goal - at) < 0.002 && Math.abs(speed) < 0.02) {
        at = goal;
        speed = 0;
        frame = 0;
      } else {
        frame = requestAnimationFrame(step);
      }
      draw();
    };

    // Where there is no empty margin, CSS tucks the logo away while people read down the page.
    let lastY = window.scrollY;
    const tuck = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      button.dataset.tucked = String(y > lastY && y > window.innerHeight * 0.6);
      lastY = y;
    };

    const onScroll = () => {
      tuck();
      if (frame || at === target()) return;
      if (wantsLessMotion()) {
        at = target();
        draw();
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      home.style.visibility = "";
    };
  }, [brand]);

  const toTop = () => {
    brand.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: wantsLessMotion() ? "instant" : "smooth" });
  };

  return (
    <button ref={dock} type="button" className="dock" aria-label="Back to top" onClick={toTop}>
      <span ref={rolling}>
        <LogoMark />
      </span>
    </button>
  );
}
