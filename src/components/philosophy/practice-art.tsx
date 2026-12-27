"use client";

import type { CSSProperties } from "react";
import { Scene, at } from "@/components/site/scene";

const ROUTE =
  "M20 131.5L26.9 123.7L33.8 117L40.7 111.6L47.6 107.4L54.5 104.6L61.4 103L68.3 102.5L75.2 103.1L82.1 104.5L89 106.5L95.9 109L102.8 111.6L109.7 114.2L116.6 116.7L123.5 118.8L130.4 120.5L137.3 121.7L144.2 122.3L151.1 122.5L158 122.3L164.9 121.8L171.8 121.2L178.7 120.6L185.6 120.3L192.5 120.4L199.4 121.2L206.3 122.7L213.2 125.2L220.1 128.7L227 133.2L233.9 138.8L240.8 145.4L247.7 152.8L254.6 160.9L261.5 169.5L268.4 178.3L275.3 187L282.2 195.4L289.1 203.2L296 210L302.9 215.7L309.8 220L316.7 222.8L323.6 223.9L330.5 223.3L337.4 220.9L344.3 217L351.2 211.6L358.1 204.8L365 197L371.9 188.4L378.8 179.2L385.7 169.9L392.6 160.6L399.5 151.6L406.4 143.2L413.3 135.7L420.2 129.1L427.1 123.6L434 119.3L440.9 116.1L447.8 114L454.7 112.9L461.6 112.7L468.5 113.2L475.4 114.2L480 115.1";

/** Points along the route: x, y, and the second the runner gets there. */
const MARKS = [
  [20, 131, 0.3],
  [66, 103, 0.6],
  [119, 117, 0.9],
  [174, 121, 1.19],
  [227, 133, 1.49],
  [266, 175, 1.8],
  [303, 216, 2.09],
  [354, 209, 2.4],
  [388, 167, 2.69],
  [427, 124, 3.0],
];

/** The run: a dot follows the road, leaving the line behind it, and everything goes quiet at the end. */
export function RunArt() {
  return (
    <Scene viewBox="0 0 500 260" label="A run along a rising and falling road">
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
        <path className="scene-draw run-line" style={at(0.3)} pathLength={1} d={ROUTE} strokeWidth="4" />
        <circle className="run-ring" style={at(3.3)} cx="480" cy="115" r="13" strokeWidth="2" />
        <circle className="run-ring" style={at(3.8)} cx="480" cy="115" r="13" strokeWidth="2" />
      </g>
      {MARKS.map(([x, y, time]) => (
        <circle key={x} className="scene-pop" style={at(time)} cx={x} cy={y} r="6" fill="#FFFFFF" />
      ))}
      <circle className="runner" style={{ offsetPath: `path("${ROUTE}")` } as CSSProperties} r="13" fill="#FFFFFF" />
    </Scene>
  );
}

const TEXT = [
  "M104 88C142 80 182 83 214 97",
  "M104 122C142 114 182 117 214 131",
  "M104 156C142 148 170 149 190 156",
  "M286 97C318 83 358 80 396 88",
  "M286 131C318 117 358 114 396 122",
];

/** The book draws itself, two pages turn, the lines appear and the bookmark drops in. */
export function ReadArt() {
  return (
    <Scene viewBox="0 0 500 260" label="An open book with its pages turning">
      <g fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path
          className="scene-draw slow"
          style={at(0.2)}
          pathLength={1}
          d="M250 66C205 34 135 30 70 48V214C135 196 205 200 250 232C295 200 365 196 430 214V48C365 30 295 34 250 66Z"
        />
        <path className="scene-draw" style={at(1.4)} pathLength={1} d="M250 66V232" />
        {TEXT.map((d, i) => (
          <path key={d} className="scene-draw" style={at(3.4 + i * 0.22)} pathLength={1} d={d} stroke="#8F8F8F" />
        ))}
        {[2, 2.55].map((time) => (
          <path
            key={time}
            className="leaf"
            style={at(time)}
            d="M250 66C295 34 365 30 430 48V214C365 196 295 200 250 232Z"
            fill="#2E2E2E"
          />
        ))}
      </g>
      <path className="bookmark" style={at(4.3)} d="M340 34V112L357 96L374 112V37Z" fill="#FF8A5F" />
    </Scene>
  );
}

const PATHS = [
  "M392 58C420 40 442 44 462 26",
  "M392 130H470",
  "M392 202C420 220 442 216 462 234",
  "M108 202C80 220 58 216 38 234",
  "M108 130H30",
  "M108 58C80 40 58 44 38 26",
];

/** The compass draws itself, the needle spins until it settles, and new paths open around it. */
export function ExploreArt() {
  return (
    <Scene viewBox="0 0 500 260" label="A compass needle spinning until it finds a direction">
      <g fill="none" stroke="#171717" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <circle className="scene-draw" style={at(0.2)} pathLength={1} cx="250" cy="130" r="112" />
        <path className="scene-fade" style={at(1)} d="M250 34V50M250 210V226M154 130H170M330 130H346" />
        <g className="needle">
          <path d="M306 74L270 150L230 110Z" fill="#C23A10" />
          <path d="M194 186L230 110L270 150Z" fill="#FFFFFF" />
        </g>
      </g>
      <circle className="scene-pop" style={at(0.9)} cx="250" cy="130" r="7" fill="#171717" />
      <g fill="none" stroke="#C23A10" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 12">
        {PATHS.map((d, i) => (
          <path key={d} className="path-out" style={at(3.3 + i * 0.18)} d={d} />
        ))}
      </g>
    </Scene>
  );
}
