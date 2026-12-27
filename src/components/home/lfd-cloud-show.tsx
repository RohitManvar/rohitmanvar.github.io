"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { VsmScene } from "@/components/home/module-scenes";
import { at } from "@/components/site/scene";

/** Shown one after another, each for this many milliseconds. */
const VIEWS = [
  { id: "vsm", label: "VSM", stay: 6500, caption: "The map draws itself, and the slowest step is flagged." },
  { id: "2d", label: "2D", stay: 6000, caption: "Each module adds its part to the layout." },
  { id: "3d", label: "3D", stay: 4000, caption: "The same layout rises into 3D." },
  { id: "walk", label: "Walkthrough", stay: 10500, caption: "Then you walk through it at eye level." },
] as const;

/** Each module and the second at which it adds its part to the 2D plan. */
const MODULES = [
  { name: "Layout", colour: "#FFC53D", start: 0.3 },
  { name: "VSM", colour: "#FF8A5F", start: 1.5 },
  { name: "AI", colour: "#C9B5FF", start: 2.8 },
  { name: "Risk", colour: "#8FD3C4", start: 4.1 },
];

/** Machine positions on the 44 by 26.4 floor, in em. */
const MACHINES = [
  [3.4, 2.6],
  [15, 2.6],
  [26.6, 2.6],
  [29.6, 13.2],
  [16.4, 13.2],
];

/**
 * LFD Cloud on one screen: the value stream map, then the layout in 2D, in 3D and as a walkthrough. It
 * moves on by itself while in view, until the visitor pauses it or picks a view. Motion and camera
 * positions are in site.css (.floor).
 */
export function LfdCloudShow() {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(false);
  // null until we know that motion is welcome; then whether the views move on by themselves.
  const [auto, setAuto] = useState<boolean | null>(null);
  const view = VIEWS[index];
  const playing = Boolean(auto && seen);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAuto(true);
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) setSeen(true);
        else if (!entry.isIntersecting) setSeen(false);
      },
      { threshold: [0, 0.5] },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % VIEWS.length), VIEWS[index].stay);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  return (
    <div ref={root} className="scene floor-scene" data-state={view.id === "2d" ? "playing" : "done"}>
      <div role="group" aria-label="LFD Cloud views" className="floor-tabs">
        {VIEWS.map(({ id, label }, i) => (
          <button
            key={id}
            type="button"
            className="floor-tab"
            aria-pressed={i === index}
            onClick={() => {
              if (auto) setAuto(false);
              setIndex(i);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="floor-box">
        {view.id === "vsm" ? (
          <div className="floor-stage map-stage">
            <VsmScene key={String(seen)} state={auto === null ? "done" : "playing"} />
          </div>
        ) : (
          <div
            className="floor-stage"
            data-view={view.id}
            role="img"
            aria-label="A factory layout: five machines joined by one flow, with a safe walkway, shown as a 2D plan, in 3D and as a walkthrough"
          >
            <div className="floor">
              <svg viewBox="0 0 440 264">
                <rect width="440" height="264" fill="#1D2333" />
                <path
                  d="M44 0V264M88 0V264M132 0V264M176 0V264M220 0V264M264 0V264M308 0V264M352 0V264M396 0V264M0 44H440M0 88H440M0 132H440M0 176H440M0 220H440"
                  stroke="#2C3448"
                  strokeWidth="1"
                />
                <rect x="1" y="1" width="438" height="262" fill="none" stroke="#8790A3" strokeWidth="2" />
                <rect className="scene-fade" style={at(4.3)} x="0" y="214" width="440" height="36" fill="#8FD3C4" />
                <g fill="none" stroke="#FF8A5F" strokeWidth="5" strokeLinecap="round">
                  <path className="scene-old" pathLength={1} d="M69 51H185Q180 107 69 157Q200 234 331 157H199" />
                  <path
                    className="scene-draw"
                    style={at(3.4)}
                    pathLength={1}
                    d="M69 51H372Q396 51 396 75V133Q396 157 372 157H199"
                  />
                </g>
              </svg>
              <div className="floor-wall north" />
              <div className="floor-wall east" />
              {MACHINES.map(([x, y], i) => (
                <div
                  key={i}
                  className={i === 2 ? "machine moved" : "machine"}
                  style={{ left: `${x}em`, top: `${y}em` }}
                >
                  <div className="scene-pop" style={at(0.5 + i * 0.15)}>
                    <div className="machine-body">
                      <i className="south">
                        <b>{i + 1}</b>
                      </i>
                      <i className="west" />
                      <i className="east" />
                      <i className="top">
                        <b>{i + 1}</b>
                      </i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="floor-caption">
        <p style={{ margin: 0 }}>{view.caption}</p>
        {auto !== null && (
          <button
            type="button"
            className="floor-tab floor-pause"
            aria-label={auto ? "Pause the views" : "Play the views"}
            onClick={() => setAuto(!auto)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <path d={auto ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 2l10 6-10 6z"} />
            </svg>
          </button>
        )}
      </div>
      <ul className="floor-modules" aria-label="Modules used" data-hidden={view.id === "vsm" || undefined}>
        {MODULES.map(({ name, colour, start }) => (
          <li key={name} style={{ "--colour": colour } as CSSProperties}>
            <span className="scene-fade" style={at(start)} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
