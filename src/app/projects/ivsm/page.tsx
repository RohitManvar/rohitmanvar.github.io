import type { Metadata } from "next";
import Image from "next/image";
import {
  Arrow,
  CaseHeader,
  Entity,
  Links,
  Result,
  Screens,
  Section,
  Stack,
  cards,
  h3,
  lead,
  quiet,
} from "@/components/case-study/parts";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/site/json-ld";
import { SiteHeader } from "@/components/site/site-header";
import { DATA } from "@/data/resume";
import { caseStudy } from "@/lib/seo";

const LIVE = "https://ivsm.faberinfinite.com";
const description =
  "How iVSM turns hand-drawn value stream maps into software: the problem, the architecture, the AI, the data model and the result.";

export const metadata: Metadata = {
  title: "iVSM Case Study: Value Stream Mapping Software",
  description,
  alternates: { canonical: `${DATA.url}/projects/ivsm` },
  openGraph: {
    title: `iVSM Case Study: Value Stream Mapping Software | ${DATA.name}`,
    description,
    url: `${DATA.url}/projects/ivsm`,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "iVSM case study" }],
  },
};

const SECTIONS = [
  ["problem", "Problem"],
  ["before", "Before iVSM"],
  ["architecture", "Architecture"],
  ["my-work", "My work"],
  ["ai", "AI"],
  ["data", "Data model"],
  ["screens", "Screens"],
  ["result", "Result"],
  ["stack", "Stack"],
] as const;

const MANUAL = [
  ["Walk the line", "Time each step and count the stock waiting between steps."],
  ["Draw the map", "Boxes and arrows by hand, on a whiteboard or in Visio."],
  ["Type it again", "The same numbers go into a separate spreadsheet."],
  ["Do the maths", "Takt time and lead time are worked out by formula."],
  ["Start over", "One cycle time changes, and the drawing and the sheet are both out of date."],
];

const WORK = [
  ["Frontend and backend", "Built the mapping tool with a React frontend and a FastAPI backend."],
  ["Data model", "Designed the PostgreSQL model that holds the process data."],
  ["Calculations", "Wrote the analytics logic that turns that data into production metrics."],
  ["AI features", "Connected language models to give recommendations inside the product."],
  ["Servers and releases", "Ran it in Docker behind Nginx on Linux servers, with CI/CD for updates."],
  ["The whole cycle", "Gathered the requirements, then developed, tested and deployed."],
];

const AI = [
  ["Rules look first", "Every step is checked against takt time, breakdowns, changeover, line balance and yield."],
  ["Names are removed", "Project, client, site, supplier and customer names are taken out before anything is sent."],
  ["AI reads the notes", "It finds what the numbers can’t show, in the notes people wrote on the shop floor."],
  ["One click applies it", "Findings are ranked by impact, and an accepted one goes straight into the future map."],
];

const SCREENS = [
  {
    src: "/ivsm/current-state.webp",
    width: 1540,
    height: 417,
    title: "Current state map",
    text: "Each box is drawn from the process data. Triangles show the days of stock waiting between steps.",
    alt: "iVSM current state map with CNC turning, gear hobbing, deburring and heat treatment, and stock between them",
  },
  {
    src: "/ivsm/future-state.webp",
    width: 1800,
    height: 557,
    title: "Future state map",
    text: "The same line after the fixes, with FIFO lanes, a supermarket and less stock between steps.",
    alt: "iVSM future state map of the same line with FIFO lanes, a supermarket and a solution note",
  },
  {
    src: "/ivsm/timeline.webp",
    width: 1716,
    height: 267,
    title: "Timeline and summary",
    text: "Waiting time on top, working time below, and the totals worked out for you.",
    alt: "iVSM timeline with a summary: total lead time 16.5 days and total value-added time 156 seconds",
  },
];

const STACK = [
  ["Frontend", "React"],
  ["Backend", "Python, FastAPI, REST APIs"],
  ["Data", "PostgreSQL"],
  ["AI", "LLM integration, rule-based analysis"],
  ["Infrastructure", "Docker, Nginx, Linux VPS, CI/CD"],
] as const;

export default function IvsmCaseStudy() {
  return (
    <>
      <JsonLd data={caseStudy("ivsm", "iVSM", description)} />
      <SiteHeader />
      <main>
        <CaseHeader
          title="iVSM"
          lead="Factories used to draw this map by hand. I helped turn it into software that draws itself."
          facts={[
            ["Role", "Software developer, frontend to servers"],
            ["Company", "Faber Infinite, Vadodara"],
            ["Started", "2026"],
            [
              "Website",
              <a
                key="live"
                href={LIVE}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block", padding: "3px 0" }}
              >
                ivsm.faberinfinite.com
              </a>,
            ],
          ]}
          sections={SECTIONS}
        />

        <Section id="problem" title="The problem">
          <p style={lead}>
            Most of the time a product spends in a factory, nobody is working on it. It is waiting. A value stream map
            shows where, by drawing every step from supplier to customer on one page.
          </p>
          <p style={lead}>
            Lean teams know this works. But making the map took so long that there was little time left to act on it,
            and it was out of date soon after the workshop ended.
          </p>
        </Section>

        <Section id="before" title="How it was done before">
          <ol className="case-steps">
            {MANUAL.map(([title, text]) => (
              <li key={title}>
                <h3 style={h3}>{title}</h3>
                <p style={quiet}>{text}</p>
              </li>
            ))}
          </ol>
          <p style={{ ...lead, fontWeight: 600 }}>
            In iVSM the numbers go in once, by typing or from Excel. The map and every calculation follow from them.
          </p>
        </Section>

        <Section id="architecture" title="System architecture">
          <div className="case-flow night">
            <div className="case-box">
              <h3 style={h3}>People</h3>
              <p>Engineers, managers and consultants sign in with a role: Admin, Editor or Viewer.</p>
            </div>
            <Arrow />
            <div className="case-box">
              <h3 style={h3}>React app</h3>
              <p>Collects the process data and draws the map on a canvas people can edit.</p>
            </div>
            <Arrow />
            <div className="case-box main">
              <h3 style={h3}>FastAPI</h3>
              <p>Holds the business logic, the lean calculations and the bottleneck rules.</p>
            </div>
            <Arrow />
            <div className="case-pair">
              <div className="case-box">
                <h3 style={h3}>PostgreSQL</h3>
                <p>Keeps the process data in one place.</p>
              </div>
              <div className="case-box">
                <h3 style={h3}>Language model</h3>
                <p>Reads shop-floor notes, with names removed first.</p>
              </div>
            </div>
            <p className="case-base">
              Runs in Docker containers behind Nginx on Linux servers, released through CI/CD.
            </p>
          </div>
        </Section>

        <Section id="my-work" title="What I built">
          <ul className="case-list">
            {WORK.map(([title, text]) => (
              <li key={title}>
                <h3 style={h3}>{title}</h3>
                <p style={quiet}>{text}</p>
              </li>
            ))}
          </ul>
          <p style={quiet}>iVSM is a Faber Infinite product. This page covers my part of it.</p>
        </Section>

        <Section id="ai" title="Rules first, then AI">
          <div className="case-ai">
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <p style={lead}>
                A cycle time above takt time is a fact, so plain rules find it. AI is used only for what rules can’t do:
                understanding what people wrote.
              </p>
              <ol className="case-ladder">
                {AI.map(([title, text]) => (
                  <li key={title}>
                    <h3 style={h3}>{title}</h3>
                    <p style={{ margin: 0, textWrap: "pretty" }}>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Image
              src="/ivsm/recommendations.webp"
              width={640}
              height={1290}
              alt="iVSM recommendations panel: gear hobbing runs at 31 seconds against a takt time of 28.2, with a suggested fix and an Apply button"
              style={{ width: "100%", maxWidth: 400, height: "auto", justifySelf: "center", borderRadius: 24 }}
            />
          </div>
        </Section>

        <Section id="data" title="Data model">
          <p style={lead}>
            Everything belongs to one organization, so one client never sees another client’s factory. Measurements are
            entered once, and results like lead time are calculated from them.
          </p>
          <div className="case-nest organization">
            <Entity name="Organization" text="One plant or one client" />
            <div style={cards(220)}>
              <div className="case-nest plain">
                <Entity name="Member" text="Role: Admin, Editor or Viewer" />
              </div>
              <div className="case-nest plain">
                <Entity name="Audit log" text="Sign-ins, changes and role updates" />
              </div>
            </div>
            <div className="case-nest stream">
              <Entity name="Value stream" text="Customer demand, shifts and working days" />
              <div className="case-nest map">
                <Entity name="Map" text="Current state or future state" />
                <div style={cards(200)}>
                  <div className="case-nest plain">
                    <Entity name="Process step" text="Cycle time, changeover, operators, OEE, rework, rejection" />
                  </div>
                  <div className="case-nest plain">
                    <Entity name="Inventory" text="Stock between two steps, in days of waiting" />
                  </div>
                  <div className="case-nest plain">
                    <Entity name="Finding" text="Problem, impact, cost, and open or applied" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p style={quiet}>A simplified view of how the data fits together, not the production schema.</p>
        </Section>

        <Section id="screens" title="Inside the application">
          <Screens items={SCREENS} />
          <p style={quiet}>
            Screens from{" "}
            <a href={LIVE} target="_blank" rel="noopener noreferrer">
              the public iVSM site
            </a>
            , showing a sample gear line and no client data.
          </p>
        </Section>

        <Section id="result" title="The result">
          <Result number="40%" label="less manual data entry">
            Process data is entered once and used everywhere, so nobody types the same numbers into a drawing and then
            into a spreadsheet.
          </Result>
        </Section>

        <Section id="stack" title="Built with">
          <Stack rows={STACK} />
          <Links live={LIVE} name="iVSM" other={{ href: "/projects/lfd-cloud", label: "LFD Cloud case study" }} />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
