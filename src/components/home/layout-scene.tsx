"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { at } from "@/components/site/scene";

const VIEWS = [
  { id: "2d", label: "2D" },
  { id: "3d", label: "3D" },
  { id: "walk", label: "Walkthrough" },
] as const;
type View = (typeof VIEWS)[number]["id"];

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
 * One factory floor seen three ways: modules build the 2D plan, it rises into 3D, then the camera walks
 * through it. Plays on its own once in view, until the visitor picks a view. Motion and camera positions
 * are in site.css (.floor).
 */
export function LayoutScene() {
  const root = useRef<HTMLDivElement>(null);
  const picked = useRef(false);
  const timers = useRef<number[]>([]);
  const [view, setView] = useState<View>("2d");

  const stop = () => timers.current.splice(0).forEach((t) => window.clearTimeout(t));

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (picked.current) return;
        if (entry.intersectionRatio >= 0.5 && el.dataset.state !== "playing") {
          el.dataset.state = "playing";
          timers.current = [
            window.setTimeout(() => setView("3d"), 5600),
            window.setTimeout(() => setView("walk"), 9200),
          ];
        } else if (!entry.isIntersecting) {
          stop();
          el.dataset.state = "waiting";
          setView("2d");
        }
      },
      { threshold: [0, 0.5] },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      stop();
    };
  }, []);

  const pick = (next: View) => {
    picked.current = true;
    stop();
    if (root.current) root.current.dataset.state = "done";
    setView(next);
  };

  return (
    <div ref={root} className="scene floor-scene">
      <div role="group" aria-label="Layout view" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {VIEWS.map(({ id, label }) => (
          <button key={id} type="button" className="floor-tab" aria-pressed={view === id} onClick={() => pick(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="floor-box">
        <div
          className="floor-stage"
          data-view={view}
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
              <div key={i} className={i === 2 ? "machine moved" : "machine"} style={{ left: `${x}em`, top: `${y}em` }}>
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
      </div>
      <ul className="floor-modules" aria-label="Modules used">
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
