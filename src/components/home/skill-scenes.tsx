import type { CSSProperties, ReactNode } from "react";

/*
 * One small moving drawing per step, three per skill. Everything is drawn in its finished
 * place; site.css brings it there. Without motion the finished drawing is what you see.
 */

const INK = "#15171C";
/** The skill's own colour, set on .skill in skills.tsx. */
const HOT = "currentColor";
const MID = "#B9BECB";

type Motion = { t: number; x?: number; y?: number; s?: number; r?: number; to?: number };

const vars = ({ t, x = 0, y = 0, s = 1, r = 0, to = 1 }: Motion) =>
  ({ "--t": `${t}s`, "--x": `${x}px`, "--y": `${y}px`, "--s": s, "--r": `${r}deg`, "--to": to }) as CSSProperties;

/** Arrives from an offset and stays. */
const In = ({ children, ...m }: Motion & { children: ReactNode }) => (
  <g className="sc sc-in" style={vars(m)}>
    {children}
  </g>
);
/** Already there, then moves to its finished place. */
const Shift = ({ children, ...m }: Motion & { children: ReactNode }) => (
  <g className="sc sc-shift" style={vars(m)}>
    {children}
  </g>
);
/** Fades down to `to`. */
const Fade = ({ children, ...m }: Motion & { children: ReactNode }) => (
  <g className="sc sc-fade" style={{ ...vars(m), opacity: m.to }}>
    {children}
  </g>
);
const Draw = ({ t, d, stroke = INK, width = 3 }: { t: number; d: string; stroke?: string; width?: number }) => (
  <path
    className="sc sc-draw"
    style={vars({ t })}
    pathLength={1}
    d={d}
    fill="none"
    stroke={stroke}
    strokeWidth={width}
  />
);
const Grow = ({ t, up, children }: { t: number; up?: boolean; children: ReactNode }) => (
  <g className={`sc ${up ? "sc-up" : "sc-write"}`} style={vars({ t })}>
    {children}
  </g>
);

const Page = ({ x, y, hot, w = 34, h = 42 }: { x: number; y: number; hot?: boolean; w?: number; h?: number }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="5"
      fill={hot ? HOT : "#FFFFFF"}
      stroke={hot ? HOT : INK}
      strokeWidth="2"
    />
    <path
      d={`M${x + 8} ${y + 13}h${w - 16}M${x + 8} ${y + 22}h${w - 20}`}
      stroke={hot ? "#FFFFFF" : MID}
      strokeWidth="3"
      strokeLinecap="round"
    />
  </g>
);
const Tag = ({ x, y, w, children, hot }: { x: number; y: number; w: number; children: string; hot?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height="26" rx="13" fill={hot ? HOT : INK} />
    <text x={x + w / 2} y={y + 17.5} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">
      {children}
    </text>
  </g>
);
const Card = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
);
const Film = ({ x, y, hot }: { x: number; y: number; hot?: boolean }) => (
  <g>
    <rect x={x} y={y} width="44" height="60" rx="6" fill={hot ? HOT : INK} />
    <path d={`M${x + 17} ${y + 21}l13 9l-13 9z`} fill="#FFFFFF" />
  </g>
);

const SPOTS = [
  [118, 10],
  [166, 10],
  [214, 10],
  [262, 10],
  [118, 66],
  [166, 66],
  [214, 66],
  [262, 66],
];
const NEAR = [
  [150, 38],
  [196, 52],
  [142, 82],
];
const FAR = [
  [28, 26],
  [62, 96],
  [84, 40],
  [226, 104],
  [258, 28],
  [292, 78],
  [246, 66],
  [20, 74],
  [108, 12],
  [110, 112],
];
const NUMBERS = [34, 58, 22, 70, 46, 82, 30, 62, 40, 74];

const SCENES: Record<string, [ReactNode, ReactNode, ReactNode]> = {
  "RAG and LLM features": [
    <>
      <rect x="4" y="34" width="74" height="50" rx="14" fill={INK} />
      <path d="M22 80v18l18-16z" fill={INK} />
      <text x="41" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="600">
        ?
      </text>
      {SPOTS.map(([x, y]) => (
        <Page key={`${x}${y}`} x={x} y={y} />
      ))}
      <In t={0.9} s={0.7}>
        <Page x={166} y={66} hot />
      </In>
      <In t={1.4} s={0.7}>
        <Page x={262} y={10} hot />
      </In>
    </>,
    <>
      <Card x={90} y={4} w={140} h={112} />
      <In t={0} x={-80}>
        <Page x={104} y={16} hot />
      </In>
      <In t={0.35} x={-80}>
        <Page x={104} y={63} hot />
      </In>
      {[30, 52, 40, 70].map((h, i) => (
        <Grow key={h} t={0.9 + i * 0.18} up>
          <rect x={152 + i * 17} y={104 - h} width="11" height={h} rx="3" fill={INK} />
        </Grow>
      ))}
    </>,
    <>
      <Card x={96} y={2} w={128} h={116} />
      {[92, 100, 76, 98, 54].map((w, i) => (
        <Grow key={w} t={0.2 + i * 0.36}>
          <rect x="110" y={16 + i * 19} width={w} height="8" rx="4" fill={i === 0 ? HOT : INK} />
        </Grow>
      ))}
      <In t={2.1} s={0.3}>
        <circle cx="224" cy="104" r="15" fill={HOT} />
        <path d="M217 104l5 5l9-10" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      </In>
    </>,
  ],
  "Semantic search": [
    <>
      <Tag x={4} y={47} w={74} hot>
        calm
      </Tag>
      <Draw t={0.3} d="M90 60h26M108 52l9 8l-9 8" />
      {NUMBERS.map((h, i) => (
        <Grow key={h} t={0.7 + i * 0.1} up>
          <rect x={134 + i * 18} y={104 - h} width="11" height={h} rx="3" fill={INK} />
        </Grow>
      ))}
    </>,
    <>
      {FAR.map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill={MID} />
      ))}
      {NEAR.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6" fill={MID} />
      ))}
      <In t={0.3} s={0.1}>
        <circle cx="166" cy="62" r="50" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 6" />
      </In>
      <In t={0} s={0.2}>
        <circle cx="166" cy="62" r="9" fill={HOT} />
      </In>
      {NEAR.map(([x, y], i) => (
        <In key={x} t={0.9 + i * 0.2} s={0.4}>
          <circle cx={x} cy={y} r="8" fill={INK} />
        </In>
      ))}
    </>,
    <>
      <Shift t={0.5} y={40}>
        <rect x="60" y="8" width="66" height="26" rx="6" fill={INK} />
        <rect x="129" y="8" width="126" height="26" rx="6" fill={HOT} />
      </Shift>
      <Shift t={0.5} y={-40}>
        <rect x="60" y="48" width="92" height="26" rx="6" fill={INK} />
        <rect x="155" y="48" width="44" height="26" rx="6" fill={HOT} />
      </Shift>
      <Fade t={1.2} to={0.3}>
        <rect x="60" y="88" width="80" height="26" rx="6" fill={INK} />
      </Fade>
    </>,
  ],
  "Backend and databases": [
    <>
      <Draw t={0.7} d="M98 34h40v52h40" width={2} />
      <Draw t={1.1} d="M138 60h40V34h0" width={2} />
      <In t={0} y={-20}>
        <Card x={14} y={8} w={84} h={56} />
        <path d="M14 26h84" stroke={HOT} strokeWidth="5" />
        <path d="M26 40h50M26 51h36" stroke={MID} strokeWidth="4" strokeLinecap="round" />
      </In>
      <In t={0.4} y={20}>
        <Card x={178} y={4} w={84} h={48} />
        <path d="M178 21h84" stroke={INK} strokeWidth="5" />
        <path d="M190 36h46" stroke={MID} strokeWidth="4" strokeLinecap="round" />
      </In>
      <In t={0.7} y={20}>
        <Card x={178} y={66} w={84} h={48} />
        <path d="M178 83h84" stroke={INK} strokeWidth="5" />
        <path d="M190 98h58" stroke={MID} strokeWidth="4" strokeLinecap="round" />
      </In>
    </>,
    <>
      {[12, 48, 84].map((y, i) => (
        <In key={y} t={i * 0.25} x={-30}>
          <rect x="16" y={y} width="46" height="24" rx="6" fill={INK} />
        </In>
      ))}
      <Draw t={0.8} d="M70 24L112 52M70 60h42M70 96L112 68" width={2} />
      <rect x="116" y="26" width="70" height="68" rx="16" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <text x="151" y="72" textAnchor="middle" fontSize="34" fontWeight="600" fill={INK}>
        Σ
      </text>
      <Draw t={1.3} d="M194 60h30M216 52l9 8l-9 8" />
      <In t={1.6} s={0.3}>
        <rect x="238" y="38" width="66" height="44" rx="10" fill={HOT} />
        <path d="M252 68l12-12l10 8l16-16" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      </In>
    </>,
    <>
      <Draw t={0.9} d="M58 42h206" width={2} />
      {[10, 92, 174, 256].map((x, i) => (
        <In key={x} t={i * 0.25} y={-16}>
          <rect
            x={x}
            y="18"
            width="52"
            height="48"
            rx="9"
            fill={i === 2 ? HOT : "#FFFFFF"}
            stroke={i === 2 ? HOT : INK}
            strokeWidth="2"
          />
        </In>
      ))}
      <Draw t={1.3} d="M10 108h52V88h30v20h52V88h30v20h52V88h30v20h52" width={2} />
    </>,
  ],
  "Data pipelines": [
    <>
      {[0, 1, 2, 3, 4].map((i) =>
        i === 2 ? (
          <Fade key={i} t={1.3} to={0.25}>
            <rect
              x="136"
              y="32"
              width="46"
              height="58"
              rx="6"
              fill="none"
              stroke={INK}
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <path d="M150 52l18 18M168 52l-18 18" stroke={INK} strokeWidth="3" />
          </Fade>
        ) : (
          <In key={i} t={i * 0.25} y={-26}>
            <Page x={12 + i * 62} y={32 - (i % 2) * 6} w={46} h={58 + (i % 3) * 8} />
          </In>
        ),
      )}
    </>,
    <>
      <Shift t={0.4} x={-46} y={4} r={-9}>
        <rect x="90" y="8" width="140" height="22" rx="6" fill={INK} />
      </Shift>
      <Shift t={0.6} x={52} y={-4} r={7}>
        <rect x="90" y="38" width="140" height="22" rx="6" fill={INK} />
      </Shift>
      <Shift t={0.8} x={-28} y={6} r={5}>
        <rect x="90" y="68" width="140" height="22" rx="6" fill={INK} />
      </Shift>
      <Fade t={1.3} to={0}>
        <rect x="104" y="96" width="140" height="22" rx="6" fill={HOT} />
        <path d="M118 107h112" stroke="#FFFFFF" strokeWidth="3" />
      </Fade>
    </>,
    <>
      <path d="M108 26v70c0 24 104 24 104 0V26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <ellipse cx="160" cy="26" rx="52" ry="16" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      {[0, 1, 2].map((i) => (
        <In key={i} t={0.2 + i * 0.35} y={-44}>
          <rect x="122" y={88 - i * 18} width="76" height="11" rx="5" fill={i === 2 ? HOT : INK} />
        </In>
      ))}
      <Shift t={1.4} r={-360}>
        <circle cx="270" cy="60" r="24" fill="none" stroke="none" />
        <path d="M288 60a18 18 0 1 1-6-13M284 38v11h-11" fill="none" stroke={INK} strokeWidth="3" />
      </Shift>
    </>,
  ],
  "Machine learning": [
    <>
      <Film x={138} y={30} hot />
      <In t={0.1} x={50} y={24} s={0.4}>
        <Tag x={34} y={8} w={58}>
          plot
        </Tag>
      </In>
      <In t={0.35} x={-50} y={24} s={0.4}>
        <Tag x={214} y={8} w={66}>
          genre
        </Tag>
      </In>
      <In t={0.6} x={60} s={0.4}>
        <Tag x={14} y={47} w={86}>
          keywords
        </Tag>
      </In>
      <In t={0.85} x={-60} s={0.4}>
        <Tag x={226} y={47} w={56}>
          cast
        </Tag>
      </In>
      <In t={1.1} x={50} y={-24} s={0.4}>
        <Tag x={36} y={86} w={56}>
          crew
        </Tag>
      </In>
    </>,
    <>
      <path d="M70 112H290M70 112V6" stroke={MID} strokeWidth="2" />
      <Draw t={0.1} d="M70 112L236 46" width={4} stroke={HOT} />
      <circle cx="236" cy="46" r="8" fill={HOT} />
      <g className="sc sc-swing" style={vars({ t: 0.7 })}>
        <path d="M70 112L182 47" stroke={INK} strokeWidth="4" />
        <circle cx="182" cy="47" r="8" fill={INK} />
      </g>
      <Draw t={1.6} d="M144 83A80 80 0 0 0 139 72" width={3} />
    </>,
    <>
      <Film x={20} y={30} hot />
      <Draw t={0.2} d="M78 60h28M98 52l9 8l-9 8" />
      {[0, 1, 2, 3].map((i) => (
        <In key={i} t={0.6 + i * 0.12} x={-20}>
          <Film x={120 + i * 50} y={30} />
        </In>
      ))}
    </>,
  ],
  "Linux servers and deployment": [
    <>
      <rect x="6" y="12" width="142" height="96" rx="12" fill={INK} />
      <path d="M22 34l9 8l-9 8" fill="none" stroke="#FFFFFF" strokeWidth="4" />
      {[78, 100, 60].map((w, i) => (
        <Grow key={w} t={0.1 + i * 0.45}>
          <rect x={i === 0 ? 42 : 22} y={38 + i * 20} width={w} height="7" rx="3.5" fill={i === 0 ? "#FFFFFF" : MID} />
        </Grow>
      ))}
      {[8, 45, 82].map((y, i) => (
        <g key={y}>
          <rect x="186" y={y} width="118" height="30" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <path d={`M202 ${y + 15}h46`} stroke={MID} strokeWidth="5" />
          <circle cx="270" cy={y + 15} r="5" fill={MID} />
          <circle cx="287" cy={y + 15} r="5" fill={MID} />
          <In t={0.7 + i * 0.35} s={0.3}>
            <circle cx="270" cy={y + 15} r="6" fill={HOT} />
            <circle cx="287" cy={y + 15} r="6" fill={HOT} />
          </In>
        </g>
      ))}
    </>,
    <>
      <path d="M20 60h112M160 60L244 22M160 60h84M160 60l84 38" stroke={MID} strokeWidth="2" />
      <In t={0} x={-100}>
        <circle cx="116" cy="60" r="7" fill={HOT} />
      </In>
      <circle cx="146" cy="60" r="22" fill={INK} />
      <text x="146" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="600">
        N
      </text>
      {[4, 44, 84].map((y, i) => (
        <g key={y}>
          <rect x="246" y={y} width="58" height="32" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <In t={0.8 + i * 0.3} x={-90} y={44 - y}>
            <circle cx="262" cy={y + 16} r="6" fill={HOT} />
          </In>
        </g>
      ))}
    </>,
    <>
      <path d="M58 60h204" stroke={MID} strokeWidth="3" />
      <Draw t={0.3} d="M58 60h204" width={3} />
      {[58, 160, 262].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="60" r="24" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <In t={0.2 + i * 0.55} s={0.3}>
            <circle cx={x} cy="60" r="24" fill={i === 2 ? HOT : INK} />
            <path d={`M${x - 9} 60l7 7l12-14`} fill="none" stroke="#FFFFFF" strokeWidth="4" />
          </In>
        </g>
      ))}
    </>,
  ],
};

export function SkillScene({ skill, step }: { skill: string; step: number }) {
  return (
    <svg className="skill-scene" viewBox="0 0 320 120" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      {SCENES[skill]?.[step]}
    </svg>
  );
}
