"use client";

import { useEffect, useId, useRef } from "react";
import {
  BROW,
  CORNER,
  EYE,
  FOLD,
  FOLD_SHADE,
  GLOBE_GRID,
  ISLANDS,
  LAND_COLOUR,
  LASHES,
  LID_SHADE,
  LOWER,
  LOWER_LASHES,
  MAINLAND,
  UPPER,
} from "./eye-strokes";

const INK = "#171717";
const REST = { x: 398, y: 206 };
/** Milliseconds the pencil takes to move to the next part. */
const LIFT = 130;

type Point = { x: number; y: number };
type Step = { start: number; time: number; from: Point; at: (t: number) => Point; show: (t: number) => void };

const mix = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** One long stroke: the line follows the pencil. */
function lineStep(path: SVGPathElement) {
  const length = path.getTotalLength();
  return {
    at: (t: number) => path.getPointAtLength(length * t),
    show: (t: number) => {
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = `${length * (1 - t)}`;
      path.style.visibility = t > 0 ? "" : "hidden";
    },
  };
}

/** Many short strokes: each one appears as the pencil passes it. */
function groupStep(group: SVGGElement) {
  const strokes = Array.from(group.children) as SVGGeometryElement[];
  const points = strokes.map((s) => s.getPointAtLength(s.getTotalLength() / 2));
  return {
    at: (t: number) => {
      const i = t * (points.length - 1);
      const p = mix(points[Math.floor(i)], points[Math.ceil(i)], i % 1);
      return { x: p.x + Math.sin(i * 3) * 3, y: p.y + Math.cos(i * 3) * 4 };
    },
    show: (t: number) => strokes.forEach((s, i) => (s.style.opacity = t > 0 && i <= t * strokes.length ? "" : "0")),
  };
}

/**
 * A pencil that draws an eye with the Earth in it, stroke by stroke. The dot is Vadodara. It draws when it scrolls into view and again on hover.
 * Without JavaScript, or with reduced motion, the finished drawing is shown.
 */
export function SketchArt() {
  const id = useId();
  const root = useRef<SVGSVGElement>(null);
  const pencil = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const steps: Step[] = [];
    let end = 0;
    let from: Point = REST;
    svg.querySelectorAll<SVGPathElement | SVGGElement>("[data-ms]").forEach((el) => {
      const step = el instanceof SVGPathElement ? lineStep(el) : groupStep(el);
      const time = Number(el.dataset.ms);
      steps.push({ ...step, start: end + LIFT, time, from });
      from = step.at(1);
      end += LIFT + time;
    });
    const last = from;

    let raf = 0;
    let running = false;

    const place = (p: Point, tilt: number) =>
      pencil.current?.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${-48 + tilt})`);

    const frame = (ms: number) => {
      for (const s of steps) s.show(Math.max(0, Math.min(1, (ms - s.start) / s.time)));
      const now = steps.find((s) => ms < s.start + s.time);
      if (!now) return place(mix(last, REST, Math.min(1, (ms - end) / 350)), 0);
      if (ms < now.start) return place(mix(now.from, now.at(0), 1 - (now.start - ms) / LIFT), 0);
      place(now.at((ms - now.start) / now.time), Math.sin(ms / 45) * 3);
    };

    const draw = () => {
      if (running) return;
      running = true;
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const ms = now - start;
        frame(ms);
        if (ms < end + 350) raf = requestAnimationFrame(tick);
        else running = false;
      };
      raf = requestAnimationFrame(tick);
    };

    frame(0);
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

  const strokes = (list: string[]) => list.map((d) => <path key={d} d={d} />);

  return (
    <svg
      ref={root}
      viewBox="0 0 500 260"
      role="img"
      aria-label="A pencil drawing an eye with the Earth in it"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
    >
      <defs>
        <clipPath id={`${id}eye`}>
          <path d={EYE} />
        </clipPath>
      </defs>
      <path data-ms="620" d={UPPER} stroke={INK} strokeWidth="5" />
      <path data-ms="480" d={LOWER} stroke={INK} strokeWidth="2.5" />
      <g clipPath={`url(#${id}eye)`}>
        <path data-ms="480" d="M226 92A53 53 0 1 1 225.9 92" stroke={INK} strokeWidth="4" />
        <g data-ms="450" stroke={INK} strokeWidth="1">
          <circle cx="226" cy="145" r="51" fill="#FFFFFF" stroke="none" />
          {GLOBE_GRID.map((d) => (
            <path key={d} d={d} strokeOpacity="0.3" />
          ))}
        </g>
        <path data-ms="1100" d={MAINLAND} stroke="#14583A" strokeWidth="1.5" />
        <g data-ms="350" stroke="#14583A" strokeWidth="1.25">
          {strokes(ISLANDS)}
        </g>
        <g data-ms="1000" stroke="#1F7A4D" strokeWidth="2.4">
          {strokes(LAND_COLOUR)}
        </g>
        <g data-ms="420" stroke={INK} strokeWidth="1.5" opacity="0.5">
          {strokes(LID_SHADE)}
        </g>
      </g>
      <path data-ms="160" d={CORNER} stroke={INK} strokeWidth="2" />
      <g data-ms="200">
        <path d="M195 119a7 9 24 1 0 14 0a7 9 24 1 0 -14 0Z" fill="#FFFFFF" />
        <path
          d="M224.8 137.6a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0Z"
          fill="#FF8A5F"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
      </g>
      <path data-ms="420" d={FOLD} stroke={INK} strokeWidth="2" opacity="0.6" />
      <g data-ms="420" stroke={INK} strokeWidth="1.25" opacity="0.4">
        {strokes(FOLD_SHADE)}
      </g>
      <g data-ms="900" fill={INK}>
        {strokes(LASHES)}
      </g>
      <g data-ms="420" fill={INK}>
        {strokes(LOWER_LASHES)}
      </g>
      <g data-ms="1100" fill={INK} opacity="0.85">
        {strokes(BROW)}
      </g>
      <g ref={pencil} transform={`translate(${REST.x} ${REST.y}) rotate(-48)`}>
        <path d="M0 0L30 -13V13Z" fill="#FFE3D6" stroke={INK} strokeWidth="4" />
        <path d="M0 0L11 -4.8V4.8Z" fill={INK} />
        <path d="M30 -13H142V13H30Z" fill="#FF8A5F" stroke={INK} strokeWidth="4" />
        <path d="M142 -13H160V13H142Z" fill={INK} />
      </g>
    </svg>
  );
}
