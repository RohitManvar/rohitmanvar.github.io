"use client";

import { useEffect, useRef } from "react";
import {
  ARMS,
  BODY,
  COLLAR,
  FACE,
  FACE_LINES,
  FOLDS,
  GROUND,
  HAIR,
  KURTA,
  KURTA_DARK,
  LAP,
  LEG_LEFT,
  LEG_RIGHT,
  RAYS,
  SECOND,
  SHOULDER_LEFT,
  SHOULDER_RIGHT,
  SKIN_SHADE,
  STRANDS,
  TROUSERS,
  TROUSERS_DARK,
} from "./figure-strokes";

const INK = "#171717";
/** Pencil lead, a little softer than ink. */
const LEAD = "#2B2B2B";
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
 * A pencil that draws a man in meditation, then the light behind him. It draws when it scrolls into view
 * and again on hover. Without JavaScript, or with reduced motion, the finished drawing is shown.
 */
export function SketchArt() {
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
      viewBox="0 -68 500 334"
      role="img"
      aria-label="A pencil drawing a man in meditation with light behind his head"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
    >
      <g stroke={LEAD}>
        <g data-order="18" data-ms="1400" strokeWidth="0.95" opacity="0.7">
          {strokes(RAYS)}
        </g>
        <g data-order="17" data-ms="300" strokeWidth="1.4" opacity="0.45">
          {strokes(GROUND)}
        </g>
        <g data-order="10" data-ms="60" fill="#FFF8E3" stroke="none">
          <path d={BODY} />
        </g>
        <g data-order="11" data-ms="900" strokeWidth="0.9" opacity="0.42">
          {strokes(KURTA)}
        </g>
        <g data-order="12" data-ms="800" strokeWidth="0.9" opacity="0.6">
          {strokes(KURTA_DARK)}
        </g>
        <g data-order="13" data-ms="800" strokeWidth="1" opacity="0.6">
          {strokes(TROUSERS)}
        </g>
        <g data-order="14" data-ms="600" strokeWidth="1" opacity="0.72">
          {strokes(TROUSERS_DARK)}
        </g>
        <g data-order="15" data-ms="350" strokeWidth="0.8" opacity="0.5">
          {strokes(SKIN_SHADE)}
        </g>
        <g data-order="2" data-ms="60" fill={LEAD} fillOpacity="0.3" stroke="none">
          <path d={HAIR} />
        </g>
        <g data-order="3" data-ms="700" strokeWidth="1.05" opacity="0.85">
          {strokes(STRANDS)}
        </g>
        <g strokeWidth="1.7">
          <path data-order="1" data-ms="300" d={FACE} />
          <path data-order="5" data-ms="150" d={COLLAR} />
          <path data-order="6" data-ms="400" d={SHOULDER_LEFT} />
          <path data-order="6" data-ms="400" d={SHOULDER_RIGHT} />
          <path data-order="8" data-ms="350" d={LEG_LEFT} />
          <path data-order="8" data-ms="450" d={LEG_RIGHT} />
        </g>
        <g data-order="16" data-ms="400" strokeWidth="0.8" opacity="0.6">
          {strokes(SECOND)}
        </g>
        <g data-order="7" data-ms="400" strokeWidth="1.5">
          {strokes(ARMS)}
        </g>
        <g data-order="9" data-ms="450" strokeWidth="1.5">
          {strokes(LAP)}
        </g>
        <g data-order="4" data-ms="550" strokeWidth="1.5">
          {strokes(FACE_LINES)}
        </g>
        <g data-order="16" data-ms="250" strokeWidth="1.3" opacity="0.7">
          {strokes(FOLDS)}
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
