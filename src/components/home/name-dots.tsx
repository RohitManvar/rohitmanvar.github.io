"use client";

import { useEffect, useRef } from "react";

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; color: string };

/** The name drawn in dots: they scatter when it scrolls into view, settle, and move away from the pointer. */
export function NameDots({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let radius = 2;
    let raf = 0;
    let seen = false;
    let burst = false;
    let mouse: { x: number; y: number } | null = null;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const reach = Math.min(110, w / 9);
      for (const d of dots) {
        if (!motion.matches) {
          d.vx += (d.hx - d.x) * 0.018;
          d.vy += (d.hy - d.y) * 0.018;
          if (mouse) {
            const dx = d.x - mouse.x;
            const dy = d.y - mouse.y;
            const q = Math.hypot(dx, dy) || 1;
            if (q < reach) {
              const k = (1 - q / reach) * 1.7;
              d.vx += (dx / q) * k - (dy / q) * k * 0.5;
              d.vy += (dy / q) * k + (dx / q) * k * 0.5;
            }
          }
          d.vx *= 0.88;
          d.vy *= 0.88;
          d.x += d.vx;
          d.y += d.vy;
        }
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const wake = () => {
      cancelAnimationFrame(raf);
      if (motion.matches || !seen) return;
      const tick = () => {
        draw();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const build = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sample = document.createElement("canvas");
      sample.width = w;
      sample.height = h;
      const c = sample.getContext("2d", { willReadFrequently: true });
      if (!c) return;
      const family = getComputedStyle(el).fontFamily;
      let size = h * 0.9;
      c.font = `700 ${size}px ${family}`;
      size *= Math.min(1, (w * 0.99) / c.measureText(name).width);
      c.font = `700 ${size}px ${family}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(name, w / 2, h / 2);

      const px = c.getImageData(0, 0, w, h).data;
      const step = Math.max(3, Math.round(size / 34));
      radius = step * 0.4;
      dots = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (px[(y * w + x) * 4 + 3] <= 120) continue;
          const color = Math.random() < 0.14 ? "#E04A1C" : Math.random() < 0.3 ? "#2450E6" : "#15171C";
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, color });
        }
      }
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      mouse = x > 0 && y > 0 && x < w && y < h ? { x, y } : null;
    };
    const resize = new ResizeObserver(() => {
      if (el.clientWidth !== w || el.clientHeight !== h) build();
    });
    const view = new IntersectionObserver(
      (entries) => {
        seen = entries[entries.length - 1].isIntersecting;
        if (seen && !burst && !motion.matches) {
          burst = true;
          for (const d of dots) {
            d.vx = (Math.random() - 0.5) * 60;
            d.vy = (Math.random() - 0.7) * 50;
          }
        }
        wake();
      },
      { threshold: 0.15 },
    );
    const onMotion = () => {
      build();
      wake();
    };

    build();
    document.fonts?.ready.then(build);
    resize.observe(el);
    view.observe(el);
    motion.addEventListener("change", onMotion);
    // A lifted finger sends no more moves, so let the dots settle.
    const onLift = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") mouse = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onLift);
    window.addEventListener("pointercancel", onLift);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      view.disconnect();
      motion.removeEventListener("change", onMotion);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onLift);
      window.removeEventListener("pointercancel", onLift);
    };
  }, [name]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`${name}, spelled out in dots`}
      style={{ display: "block", width: "100%", height: "clamp(120px, 24vw, 340px)" }}
    />
  );
}
