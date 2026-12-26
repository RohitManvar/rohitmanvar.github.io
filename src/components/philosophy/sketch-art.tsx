"use client";

import { useEffect, useId, useRef } from "react";

const LINE =
  "M36.0 120.0L39.5 119.7L42.9 119.7L46.4 120.2L49.9 121.2L53.3 122.5L56.6 124.3L59.8 126.5L62.8 129.1L65.6 132.0L68.2 135.2L70.5 138.7L72.5 142.5L74.2 146.5L75.6 150.6L76.6 154.8L77.3 159.0L77.6 163.2L77.6 167.3L77.2 171.3L76.5 175.0L75.4 178.5L74.1 181.6L72.5 184.4L70.6 186.7L68.5 188.6L66.3 189.9L63.9 190.7L61.5 191.0L59.0 190.7L56.5 189.8L54.1 188.3L51.8 186.2L49.6 183.5L47.6 180.4L45.9 176.7L44.5 172.6L43.4 168.0L42.6 163.1L42.3 157.8L42.4 152.4L42.9 146.8L43.9 141.0L45.3 135.3L47.2 129.6L49.5 124.1L52.4 118.8L55.6 113.8L59.2 109.1L63.3 104.9L67.6 101.2L72.3 98.0L77.2 95.5L82.3 93.6L87.6 92.4L93.0 91.9L98.4 92.1L103.8 93.1L109.1 94.8L114.3 97.2L119.2 100.3L123.9 104.1L128.3 108.5L132.3 113.4L135.9 118.9L139.1 124.8L141.8 131.0L143.9 137.5L145.6 144.2L146.6 151.0L147.2 157.8L147.1 164.6L146.5 171.1L145.4 177.4L143.7 183.3L141.6 188.7L139.0 193.6L136.0 198.0L132.7 201.6L129.1 204.6L125.2 206.7L121.2 208.1L117.1 208.6L112.9 208.2L108.7 207.0L104.7 205.0L100.8 202.1L97.2 198.4L93.9 194.0L90.9 188.8L88.4 183.0L86.3 176.7L84.8 169.8L83.8 162.6L83.4 155.0L83.6 147.2L84.5 139.3L86.0 131.4L88.1 123.7L90.8 116.1L94.2 108.8L98.1 102.0L102.6 95.7L107.5 89.9L112.9 84.9L118.7 80.5L124.8 77.0L131.2 74.4L137.8 72.6L144.5 71.8L151.2 71.9L157.9 73.0L164.5 75.0L170.8 77.9L176.9 81.7L182.7 86.4L188.1 91.8L193.0 97.9L197.4 104.6L201.2 111.8L204.5 119.5L207.1 127.5L209.0 135.8L210.2 144.1L210.8 152.4L210.7 160.7L209.9 168.7L208.5 176.4L206.4 183.6L203.8 190.3L200.7 196.3L197.1 201.7L193.0 206.2L188.6 209.9L184.0 212.7L179.2 214.5L174.2 215.4L169.2 215.3L164.2 214.1L159.4 212.0L154.7 209.0L150.3 205.0L146.3 200.1L142.7 194.5L139.6 188.2L137.0 181.1L135.0 173.6L133.6 165.6L132.9 157.3L132.8 148.7L133.5 140.0L134.8 131.3L136.9 122.7L139.6 114.4L143.0 106.4L147.0 98.9L151.6 91.8L156.7 85.5L162.3 79.9L168.3 75.0L174.7 71.0L181.4 68.0L188.2 65.9L195.2 64.7L202.2 64.6L209.2 65.5L216.0 67.3L222.6 70.1L229.0 73.8L235.1 78.3L240.7 83.7L245.8 89.7L250.4 96.4L254.5 103.6L257.9 111.3L260.7 119.3L262.8 127.6L264.2 135.9L265.0 144.2L265.1 152.5L264.5 160.5L263.2 168.2L261.4 175.4L259.0 182.1L256.1 188.2L252.7 193.6L248.9 198.3L244.8 202.1L240.5 205.0L235.9 207.0L231.2 208.1L226.5 208.2L221.8 207.4L217.2 205.6L212.8 203.0L208.7 199.5L204.9 195.1L201.5 190.1L198.6 184.3L196.1 178.0L194.2 171.2L192.8 163.9L192.1 156.3L192.0 148.6L192.5 140.7L193.6 132.8L195.4 125.0L197.8 117.4L200.8 110.2L204.3 103.3L208.4 97.0L212.9 91.2L217.9 86.0L223.2 81.6L228.8 77.9L234.7 75.0L240.7 73.0L246.9 71.8L253.1 71.4L259.2 71.9L265.2 73.3L271.1 75.4L276.7 78.4L282.0 82.0L287.0 86.4L291.6 91.3L295.7 96.7L299.4 102.6L302.5 108.9L305.1 115.4L307.2 122.2L308.6 129.0L309.6 135.8L309.9 142.5L309.8 149.0L309.1 155.2L307.9 161.1L306.3 166.6L304.3 171.5L301.9 175.9L299.2 179.7L296.3 182.8L293.1 185.2L289.8 186.9L286.4 187.9L283.0 188.1L279.6 187.6L276.3 186.4L273.2 184.5L270.3 182.0L267.6 178.8L265.3 175.1L263.2 170.9L261.6 166.2L260.4 161.2L259.5 155.9L259.2 150.4L259.3 144.7L259.9 139.0L260.9 133.2L262.4 127.6L264.3 122.2L266.6 116.9L269.4 112.0L272.5 107.4L275.9 103.3L279.6 99.6L283.6 96.5L287.8 93.8L292.1 91.7L296.5 90.2L301.0 89.3L305.5 89.0L309.9 89.3L314.3 90.1L318.5 91.4L322.6 93.3L326.5 95.6L330.1 98.4L333.4 101.5L336.5 105.0L339.2 108.7L341.6 112.7L343.6 116.8L345.3 121.0L346.6 125.2L347.6 129.4L348.2 133.5L348.5 137.5L348.5 141.3L348.2 144.8L347.6 148.0L346.8 150.9L345.8 153.5L344.6 155.7L343.3 157.5L341.9 158.8L340.4 159.8L338.9 160.3L337.5 160.3L336.0 160.0";
const HATCH =
  "M-41 217L77 58M-33 221L90 66M-21 219L96 59M-14 217L103 67M-3 226L116 58M4 224L125 66M16 217L133 64M23 218L141 57M34 226L150 60M43 223L162 66M50 221L169 61M58 220L180 57M66 224L184 62M77 220L199 58M86 218L205 59M94 225L212 63M106 217L218 59M114 223L229 60M121 222L236 64M133 227L251 68M138 219L262 65M149 227L268 66M157 218L276 58M167 228L284 56M174 218L296 60M184 217L307 61M193 217L308 58M204 218L317 62M211 228L327 62M222 221L343 62M229 221L344 61M238 227L360 62M246 219L364 58M256 226L372 57M268 223L388 61M277 224L395 65M284 217L400 66M295 227L410 64";
const DURATION = 4200;

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

/**
 * A pencil that draws its own scribble: older loops fade, with light shading behind.
 * It draws when it scrolls into view and again on hover. Without JavaScript, or with
 * reduced motion, the finished drawing is shown.
 */
export function SketchArt() {
  const id = useId();
  const root = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const rough = useRef<SVGPathElement>(null);
  const shaded = useRef<SVGRectElement>(null);
  const pencil = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = root.current;
    const path = line.current;
    if (!svg || !path || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const length = path.getTotalLength();
    let raf = 0;
    let running = false;

    const show = (t: number) => {
      const at = path.getPointAtLength(length * t);
      const tilt = t < 1 ? Math.sin(t * 60) * 3 : 0;
      pencil.current?.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${-48 + tilt})`);
      for (const el of [path, rough.current]) {
        el?.style.setProperty("stroke-dasharray", `${length} ${length}`);
        el?.style.setProperty("stroke-dashoffset", `${length * (1 - t)}`);
      }
      // The shading follows a loop behind the pencil.
      shaded.current?.setAttribute("width", `${t < 1 ? Math.max(0, 340 * t - 40) : 500}`);
    };

    const draw = () => {
      if (running) return;
      running = true;
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const t = Math.min(1, (now - start) / DURATION);
        show(ease(t));
        if (t < 1) raf = requestAnimationFrame(tick);
        else running = false;
      };
      raf = requestAnimationFrame(tick);
    };

    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        view.disconnect();
        draw();
      },
      { threshold: 0.5 },
    );
    view.observe(svg);
    const card = svg.closest("article");
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") draw();
    };
    card?.addEventListener("pointerenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      view.disconnect();
      card?.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return (
    <svg
      ref={root}
      viewBox="0 0 500 260"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
    >
      <defs>
        <linearGradient id={`${id}fade`} gradientUnits="userSpaceOnUse" x1="36" y1="0" x2="330" y2="0">
          <stop offset="0" stopColor="#15171C" stopOpacity="0.08" />
          <stop offset="0.45" stopColor="#15171C" stopOpacity="0.45" />
          <stop offset="1" stopColor="#15171C" />
        </linearGradient>
        <clipPath id={`${id}loops`}>
          <path d={LINE} />
        </clipPath>
        <clipPath id={`${id}shaded`}>
          <rect ref={shaded} width="500" height="260" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}loops)`}>
        <g clipPath={`url(#${id}shaded)`}>
          <path d={HATCH} stroke={`url(#${id}fade)`} strokeWidth="1.5" opacity="0.5" />
        </g>
      </g>
      <path
        ref={rough}
        d={LINE}
        transform="translate(4 -5) rotate(1.2 190 140)"
        stroke={`url(#${id}fade)`}
        strokeWidth="1.5"
        opacity="0.55"
      />
      <path ref={line} d={LINE} stroke={`url(#${id}fade)`} strokeWidth="4" />
      <g ref={pencil} transform="translate(336 160) rotate(-48)">
        <path d="M0 0L30 -13V13Z" fill="#FFE3D6" stroke="#15171C" strokeWidth="4" />
        <path d="M0 0L11 -4.8V4.8Z" fill="#15171C" />
        <path d="M30 -13H142V13H30Z" fill="#FF8A5F" stroke="#15171C" strokeWidth="4" />
        <path d="M142 -13H160V13H142Z" fill="#15171C" />
      </g>
    </svg>
  );
}
