import { h2, pill, sectionPad } from "@/components/site/styles";
import contributions from "@/data/contributions.json";
import { DATA } from "@/data/resume";

type Day = { date: string; contributionCount: number };

const LEVELS = ["#E7E7E7", "#BFE0CD", "#8CC9A8", "#3F9A6C", "#1F7A4D"];
const STEP = 24;
const SIZE = 18;
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

function layout(days: Day[]) {
  const max = Math.max(1, ...days.map((d) => d.contributionCount));
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const months: { label: string; x: number }[] = [];
  const cells = days.map((day, i) => {
    const slot = i + offset;
    const x = Math.floor(slot / 7) * STEP;
    const month = Number(day.date.slice(5, 7)) - 1;
    const last = months[months.length - 1];
    if (day.date.endsWith("-01") || i === 0) {
      // Skip a label that would run into the one before it.
      if (last && x - last.x < STEP * 2) months.pop();
      months.push({ label: MONTHS[month], x });
    }
    const n = day.contributionCount;
    return { x, y: 28 + (slot % 7) * STEP, level: n === 0 ? 0 : Math.ceil((n / max) * 4), ...day };
  });
  return { cells, months, width: Math.ceil((days.length + offset) / 7) * STEP - (STEP - SIZE) };
}

export function GitHubActivity() {
  const days = contributions.days as Day[];
  const graph = days.length > 0 ? layout(days) : null;
  const total = `${contributions.totalContributions.toLocaleString("en-US")} contributions in the past year`;

  return (
    <section id="github" style={sectionPad}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px 24px",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 32,
        }}
      >
        <div>
          <h2 style={{ ...h2, marginBottom: 14 }}>My GitHub Activity</h2>
          <p style={{ margin: 0, maxWidth: "34em", textWrap: "pretty" }}>
            Here’s my contribution graph showing my coding activity over the past year.
          </p>
        </div>
        <a className="pill" href={DATA.contact.social.GitHub.url} style={pill}>
          View my GitHub
        </a>
      </div>
      <div style={{ background: "#F5F5F5", borderRadius: 36, padding: "clamp(24px, 3vw, 40px)" }}>
        {graph ? (
          <>
            {/* Right to left, so a graph wider than the screen opens on the newest weeks. */}
            <div
              tabIndex={0}
              role="group"
              aria-label="Contribution graph"
              style={{ overflowX: "auto", direction: "rtl" }}
            >
              <svg
                viewBox={`0 0 ${graph.width} 190`}
                role="img"
                aria-label={total}
                style={{ display: "block", width: "100%", minWidth: 860, height: "auto", direction: "ltr" }}
              >
                <g fontSize="15" fill="#616161">
                  {graph.months.map((m) => (
                    <text key={m.x} x={m.x} y="14">
                      {m.label}
                    </text>
                  ))}
                </g>
                {graph.cells.map((c) => (
                  <rect key={c.date} x={c.x} y={c.y} width={SIZE} height={SIZE} rx="4" fill={LEVELS[c.level]}>
                    <title>{`${c.date}: ${c.contributionCount}`}</title>
                  </rect>
                ))}
              </svg>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px 24px",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 24,
                fontSize: 16,
                color: "#616161",
              }}
            >
              <p style={{ margin: 0 }}>{total}</p>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ marginRight: 4 }}>Less</span>
                {LEVELS.map((color) => (
                  <span key={color} style={{ width: 16, height: 16, borderRadius: 4, background: color }} />
                ))}
                <span style={{ marginLeft: 4 }}>More</span>
              </div>
            </div>
          </>
        ) : (
          <p style={{ margin: 0 }}>The graph couldn’t load today. You can see my latest work on GitHub.</p>
        )}
      </div>
    </section>
  );
}
