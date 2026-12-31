"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { label: "Before", caption: "The application runs. Its files and its backup sit on the same server." },
  { label: "Attack", caption: "Ransomware locks the files one by one. The application stops." },
  { label: "Backup", caption: "The backup is on the same server, so it gets locked too." },
  { label: "Your copy", caption: "A copy kept somewhere else isn’t touched." },
  { label: "Restore", caption: "That copy brings the application back, on a new and clean server." },
] as const;

const STAY = 4500;
const FILES = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 44 + (i % 3) * 114, y: 88 + Math.floor(i / 3) * 74 }));

function Lock({ x, y }: { x: number; y: number }) {
  return (
    <g className="rw-lock" transform={`translate(${x} ${y})`}>
      <path d="M-8 -2V-9A8 8 0 0 1 8 -9V-2" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      <rect x="-13" y="-3" width="26" height="20" rx="4" fill="#FFFFFF" />
    </g>
  );
}

/** How ransomware reaches a backup on the same server, in five steps. Motion is in site.css (.rw). */
export function RansomwareShow() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  // null until we know that motion is welcome; then whether the steps move on by themselves.
  const [auto, setAuto] = useState<boolean | null>(null);
  const playing = Boolean(auto && seen);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAuto(true);
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.intersectionRatio >= 0.5), {
      threshold: [0, 0.5],
    });
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStep((step + 1) % STEPS.length), STAY);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const down = step >= 1 && step <= 3;

  return (
    <figure ref={root} className="rw not-prose" data-step={step}>
      <div role="group" aria-label="Steps of the attack" className="rw-tabs">
        {STEPS.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === step}
            onClick={() => {
              if (auto) setAuto(false);
              setStep(i);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 640 360" role="img" aria-label={STEPS[step].caption}>
        <rect className="rw-server" x="20" y="20" width="376" height="320" rx="20" />
        <text x="44" y="62" className="rw-title">
          {step === 4 ? "New server" : "Server"}
        </text>
        <circle className={down ? "rw-bad" : "rw-good"} cx="242" cy="54" r="8" />
        <text x="372" y="62" textAnchor="end" className="rw-text">
          {down ? "App down" : "App runs"}
        </text>
        {FILES.map(({ x, y }, i) => (
          <g key={i} className="rw-file" data-locked={down} style={{ ["--d" as string]: `${i * 0.35}s` }}>
            <rect x={x} y={y} width="100" height="62" rx="10" />
            <path className="rw-lines" d={`M${x + 18} ${y + 22}H${x + 82}M${x + 18} ${y + 40}H${x + 60}`} />
            <Lock x={x + 50} y={y + 28} />
          </g>
        ))}
        <g className="rw-file" data-locked={step === 2 || step === 3} style={{ ["--d" as string]: "0.6s" }}>
          <rect x="44" y="246" width="328" height="70" rx="10" />
          <text x="64" y="290" className="rw-text">
            Backup
          </text>
          <Lock x={330} y={278} />
        </g>
        <path className="rw-arrow" d="M456 180H412M424 166L410 180L424 194" />
        <g className="rw-copy">
          <rect x="466" y="96" width="154" height="168" rx="20" />
          <path d="M508 136V176C508 192 578 192 578 176V136" />
          <ellipse cx="543" cy="136" rx="35" ry="12" />
          <text x="543" y="236" textAnchor="middle" className="rw-text">
            Your copy
          </text>
        </g>
      </svg>
      <figcaption>
        <span>{STEPS[step].caption}</span>
        {auto !== null && (
          <button type="button" onClick={() => setAuto(!auto)}>
            {auto ? "Pause" : "Play"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
