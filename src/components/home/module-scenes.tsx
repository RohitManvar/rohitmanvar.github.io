"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const CORAL = "#FF8A5F";
const YELLOW = "#FFC53D";
const TEAL = "#8FD3C4";
const LILAC = "#C9B5FF";
const INK = "#15171C";

/** Seconds after the scene scrolls into view. */
const at = (seconds: number) => ({ "--at": `${seconds}s` }) as CSSProperties;

/**
 * Plays once each time it scrolls into view. Without JavaScript, or with reduced motion, the finished
 * drawing is simply there. Motion is in site.css (.scene).
 */
function Scene({ label, children }: { label: string; children: ReactNode }) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) el.dataset.state = "playing";
        else if (!entry.isIntersecting) el.dataset.state = "waiting";
      },
      { threshold: [0, 0.5] },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <svg ref={root} className="scene" viewBox="0 0 440 330" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const PROCESSES = [
  { name: "Cut", time: 26 },
  { name: "Weld", time: 34 },
  { name: "Paint", time: 54 },
  { name: "Pack", time: 20 },
];

/** A value stream map that draws itself, then flags the slowest step. */
export function VsmScene() {
  return (
    <Scene label="A value stream map drawing itself: supplier, four process steps, customer and a timeline, with the slowest step flagged as the bottleneck">
      <g fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path className="scene-draw" style={at(0.2)} pathLength={1} d="M8 116V70L30 56V70L52 56V70L90 56V116Z" />
        <path className="scene-draw" style={at(0.2)} pathLength={1} d="M350 116V70L372 56V70L394 56V70L432 56V116Z" />
        <rect className="scene-draw" style={at(0.5)} pathLength={1} x="160" y="10" width="120" height="40" rx="8" />
      </g>
      <g fill="#FFFFFF" fontSize="15" textAnchor="middle">
        <text className="scene-fade" style={at(0.7)} x="49" y="100">
          Supplier
        </text>
        <text className="scene-fade" style={at(0.7)} x="391" y="100">
          Customer
        </text>
        <text className="scene-fade" style={at(0.9)} x="220" y="35">
          Planning
        </text>
      </g>
      <g fill="none" stroke={LILAC} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="scene-draw" style={at(1.1)} pathLength={1} d="M391 50V30H292" />
        <path className="scene-fade" style={at(1.6)} d="M299 23L291 30L299 37" />
        <path className="scene-draw" style={at(1.5)} pathLength={1} d="M150 30H49V48" />
        <path className="scene-fade" style={at(2)} d="M42 42L49 50L56 42" />
      </g>
      <g fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="scene-draw" style={at(1.9)} pathLength={1} d="M49 122V158M42 152L49 160L56 152" />
        <path className="scene-draw" style={at(3)} pathLength={1} d="M391 162V126M384 132L391 124L398 132" />
      </g>
      {PROCESSES.map(({ name, time }, i) => {
        const x = 12 + i * 114;
        const slow = name === "Paint";
        return (
          <g key={name}>
            {i > 0 && (
              <g className="scene-fade" style={at(2 + i * 0.25)}>
                <path d={`M${x - 36} 197H${x - 4}`} stroke="#FFFFFF" strokeWidth="2" strokeDasharray="2 5" />
                <path d={`M${x - 20} 184L${x - 8} 206H${x - 32}Z`} fill={YELLOW} />
              </g>
            )}
            <g className="scene-pop" style={at(1.9 + i * 0.25)}>
              <rect x={x} y="166" width="74" height="62" rx="10" fill="#FFFFFF" />
              <text x={x + 37} y="192" fill={INK} fontSize="16" fontWeight="600" textAnchor="middle">
                {name}
              </text>
              <rect x={x + 10} y="206" width="54" height="8" rx="4" fill="#E3E6EE" />
            </g>
            <rect
              className="scene-grow"
              style={at(3)}
              x={x + 10}
              y="206"
              width={time}
              height="8"
              rx="4"
              fill={slow ? "#C23A10" : INK}
            />
          </g>
        );
      })}
      <g className="scene-pop" style={at(3.6)}>
        <rect x="237" y="163" width="80" height="68" rx="13" fill="none" stroke={CORAL} strokeWidth="4" />
        <path
          d="M225 124H329Q337 124 337 132V146Q337 154 329 154H285L277 162L269 154H225Q217 154 217 146V132Q217 124 225 124Z"
          fill={CORAL}
        />
        <text x="277" y="144" fill={INK} fontSize="15" fontWeight="600" textAnchor="middle">
          Bottleneck
        </text>
      </g>
      <path
        className="scene-draw"
        style={at(3.4)}
        pathLength={1}
        d="M12 286H86V260H126V286H200V260H240V286H314V260H354V286H428"
        fill="none"
        stroke={TEAL}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <text className="scene-fade" style={at(4.4)} x="220" y="318" fill={TEAL} fontSize="15" textAnchor="middle">
        Lead time, calculated
      </text>
    </Scene>
  );
}

const MODULES = [
  { name: "Layout", colour: YELLOW, start: 0.3 },
  { name: "VSM", colour: CORAL, start: 1.5 },
  { name: "AI", colour: LILAC, start: 2.8 },
  { name: "Risk", colour: TEAL, start: 4.1 },
];

const MACHINES = [
  [34, 84],
  [150, 84],
  [266, 84],
  [296, 190],
  [164, 190],
];

/** A factory floor built step by step. Each module lights up and adds its part, in its own colour. */
export function LayoutScene() {
  return (
    <Scene label="A factory layout being built: the Layout module places the machines, VSM draws the flow, AI moves one machine to shorten it, and Risk adds a safe walkway">
      {MODULES.map(({ name, colour, start }, i) => (
        <g key={name} fontSize="15" fontWeight="600" textAnchor="middle">
          <rect x={7 + i * 109} y="7" width="99" height="32" rx="16" fill="none" stroke="#6B7180" strokeWidth="2" />
          <text x={56 + i * 109} y="28" fill="#C3C8D4">
            {name}
          </text>
          <g className="scene-fade" style={at(start)}>
            <rect x={6 + i * 109} y="6" width="101" height="34" rx="17" fill={colour} />
            <text x={56 + i * 109} y="28" fill={INK}>
              {name}
            </text>
          </g>
        </g>
      ))}
      <rect x="7" y="58" width="426" height="264" rx="18" fill="none" stroke="#6B7180" strokeWidth="2" />
      <g className="scene-fade" style={at(4.3)}>
        <rect x="20" y="272" width="400" height="36" rx="10" fill={TEAL} />
        <text x="220" y="295" fill={INK} fontSize="15" fontWeight="600" textAnchor="middle">
          Safe walkway
        </text>
      </g>
      <g fill="none" stroke={CORAL} strokeWidth="4" strokeLinecap="round">
        <path className="scene-old" pathLength={1} d="M69 109H185Q180 165 69 215Q200 292 331 215H199" />
        <path
          className="scene-draw"
          style={at(3.4)}
          pathLength={1}
          d="M69 109H372Q396 109 396 133V191Q396 215 372 215H199"
        />
      </g>
      <rect
        className="scene-fade"
        style={at(3)}
        x="35"
        y="191"
        width="68"
        height="48"
        rx="11"
        fill="none"
        stroke={LILAC}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      {MACHINES.map(([x, y], i) => (
        <g key={i} className={i === 2 ? "scene-moved" : undefined}>
          <g className="scene-pop" style={at(0.5 + i * 0.15)}>
            <rect x={x} y={y} width="70" height="50" rx="12" fill={YELLOW} />
            <text x={x + 35} y={y + 32} fill={INK} fontSize="19" fontWeight="600" textAnchor="middle">
              {i + 1}
            </text>
          </g>
        </g>
      ))}
    </Scene>
  );
}
