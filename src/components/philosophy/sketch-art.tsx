"use client";

import { useEffect, useId, useRef } from "react";
import {
  COLLAR,
  FACE,
  FEATURES,
  FIGURE,
  FINGERS,
  FOLDS,
  HAIR,
  HANDS,
  NIGHT,
  PALMS,
  RAYS,
  RISING,
  SHADE,
  STRANDS,
} from "./figure-strokes";

const INK = "#171717";
const PAPER = "#FFF8E3";
const LIGHT = "#FFC53D";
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
 * A pencil that fills the page with night, then draws rays of light and a man with his hands at his
 * temples. The light on his forehead comes last. It draws when it scrolls into view and again on hover.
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
    // Shading sits under the lines but is drawn after them, so the drawing order is written on each part.
    const parts = Array.from(svg.querySelectorAll<SVGPathElement | SVGGElement>("[data-ms]"));
    parts.sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
    parts.forEach((el) => {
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
      viewBox="60 -88 452 352"
      role="img"
      aria-label="A pencil drawing a man with light shining from his forehead"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
    >
      <clipPath id={`${id}page`}>
        <rect x="60" y="-88" width="320" height="352" rx="10" />
      </clipPath>
      <g clipPath={`url(#${id}page)`}>
        <path data-order="1" data-ms="1300" d={NIGHT} stroke={INK} strokeWidth="12" />
        <g data-order="2" data-ms="1500" stroke={PAPER} strokeWidth="1.1">
          {strokes(RAYS)}
        </g>
        <g data-order="14" data-ms="1300" stroke={PAPER} strokeWidth="1.1">
          {strokes(RISING)}
        </g>
        <path data-order="3" data-ms="1500" d={FIGURE} stroke={PAPER} strokeWidth="1.5" />
        <g data-order="4" data-ms="60" fill={PAPER}>
          <path d={FIGURE} />
        </g>
        <g data-order="10" data-ms="1500" stroke={INK} strokeWidth="1">
          {strokes(SHADE)}
        </g>
        <g data-order="5" data-ms="60" fill={INK}>
          <path d={HAIR} />
        </g>
        <g data-order="6" data-ms="500" stroke={PAPER} strokeWidth="0.7" opacity="0.55">
          {strokes(STRANDS)}
        </g>
        <g stroke={INK} strokeWidth="1.6">
          <path data-order="5" data-ms="250" d={FACE} />
          <path data-order="8" data-ms="200" d={COLLAR} />
        </g>
        <g data-order="7" data-ms="450" stroke={INK} strokeWidth="1.5">
          {strokes(FEATURES)}
        </g>
        <g data-order="9" data-ms="350" stroke={INK} strokeWidth="1.5">
          {strokes(FOLDS)}
        </g>
        <g data-order="11" data-ms="60" fill={PAPER}>
          <path d={HANDS} />
        </g>
        <g data-order="12" data-ms="500" stroke={INK} strokeWidth="1.2" fill={PAPER}>
          {strokes(FINGERS)}
        </g>
        <g data-order="13" data-ms="60" fill={PAPER}>
          <path d={PALMS} />
        </g>
        <g data-order="15" data-ms="250" fill={LIGHT}>
          <path d="M209 96a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z" fillOpacity="0.45" />
          <path d="M213.5 96a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0Z" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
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
