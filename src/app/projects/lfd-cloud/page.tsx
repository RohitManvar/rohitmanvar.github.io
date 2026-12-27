import type { CSSProperties } from "react";
import type { Metadata } from "next";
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
import { SiteHeader } from "@/components/site/site-header";
import { DATA } from "@/data/resume";

const LIVE = "https://lfdcloud.faberinfinite.com";
const description =
  "How LFD Cloud turns a 15-step factory design framework into one platform: modules, architecture, AI, data model and result.";

export const metadata: Metadata = {
  title: "LFD Cloud Case Study",
  description,
  alternates: { canonical: `${DATA.url}/projects/lfd-cloud` },
  openGraph: {
    title: `LFD Cloud Case Study | ${DATA.name}`,
    description,
    url: `${DATA.url}/projects/lfd-cloud`,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "LFD Cloud case study" }],
  },
};

const SECTIONS = [
  ["problem", "Problem"],
  ["before", "Before LFD Cloud"],
  ["modules", "Modules"],
  ["architecture", "Architecture"],
  ["my-work", "My work"],
  ["ai", "AI"],
  ["data", "Data model"],
  ["screens", "Screens"],
  ["result", "Result"],
  ["stack", "Stack"],
] as const;

const MANUAL = [
  ["Draw", "Value stream maps were drawn by hand in Visio and PowerPoint."],
  ["Calculate", "Cycle time and takt time were worked out again in Excel."],
  ["Present", "The future plan lived in a separate slide deck."],
  ["Report", "Someone put the pieces together by hand, and no single version was the right one."],
];

/** The framework's own steps, in its own three phases. "live" means customers can open the module today. */
const PHASES = [
  {
    name: "Planning",
    steps: [
      { name: "Training and orientation" },
      { name: "Product, process and quantity analysis" },
      { name: "Value stream identification" },
      { name: "Value stream mapping", live: true },
      { name: "Flow management" },
    ],
  },
  {
    name: "Flow integration",
    steps: [
      { name: "Capacity planning" },
      { name: "Equipment planning" },
      { name: "Manpower planning" },
      { name: "Supply chain design" },
    ],
  },
  {
    name: "Execution readiness",
    steps: [
      { name: "Supermarket and line side design" },
      { name: "Material handling design" },
      { name: "Layout design" },
      { name: "Visual management" },
      { name: "Risk assessment", live: true },
      { name: "Project rollout plan" },
    ],
  },
];

const WORK = [
  ["React screens", "Built the screens people use to enter, see and change their data."],
  ["FastAPI services", "Wrote the endpoints, the business logic and the analytics processing."],
  ["PostgreSQL design", "Designed the database behind the modules."],
  ["RAG and AI", "Added knowledge retrieval and AI recommendations on top of the core platform."],
  ["Linux servers", "Look after the servers as admin, with Docker, Nginx and CI/CD."],
  ["From idea to release", "Turned business requirements into tested, working modules."],
];

const RISK = [
  ["Register", "List the risks, with AI suggesting ones that fit this factory."],
  ["Check", "Compare fire, exit and safety provision with the codes."],
  ["Score", "Rate severity, occurrence and detection."],
  ["Prioritise", "See which risks to act on first."],
  ["Mitigate", "Give each risk an action, an owner and a date."],
  ["Report", "Turn it into a document for the client."],
];

const SCREENS = [
  {
    src: "/lfd-cloud/risk-register.webp",
    width: 1252,
    height: 703,
    title: "Risk register",
    text: "AI suggestions on the right come from the client’s own value stream maps.",
    alt: "LFD Cloud risk register with six risks, three of them added from AI smart suggestions",
  },
  {
    src: "/lfd-cloud/risk-map.webp",
    width: 1256,
    height: 718,
    title: "Prioritisation",
    text: "Each risk is placed by how bad it is and how often it happens. The top right needs action first.",
    alt: "LFD Cloud heat map with chemical handling, safety compliance and ventilation as the highest risks",
  },
  {
    src: "/lfd-cloud/future-state.webp",
    width: 1274,
    height: 716,
    title: "Future state map",
    text: "The improved line, with the improvement points listed beside it.",
    alt: "LFD Cloud future state map of a wire galvanizing line with an improvement summary",
  },
];

const STACK = [
  ["Frontend", "React"],
  ["Backend", "Python, FastAPI, REST APIs"],
  ["Data", "PostgreSQL"],
  ["AI", "RAG, LLM integration"],
  ["Infrastructure", "Docker, Nginx, Linux VPS, CI/CD"],
] as const;

export default function LfdCloudCaseStudy() {
  return (
    <>
      <SiteHeader />
      <main>
        <CaseHeader
          title="LFD Cloud"
          lead="Designing a good factory takes 15 careful steps. I build the platform that brings them into one place."
          facts={[
            ["Role", "Software developer and server admin"],
            ["Company", "Faber Infinite, Vadodara"],
            ["Started", "2026"],
            [
              "Live at",
              <a key="live" href={LIVE}>
                lfdcloud.faberinfinite.com
              </a>,
            ],
          ]}
          sections={SECTIONS}
        />

        <Section id="problem" title="The problem">
          <p style={lead}>
            A factory is built once, and people live with its layout for decades. If machines are in the wrong place,
            material travels further every single day.
          </p>
          <p style={lead}>
            Faber Infinite has a 15-step framework called Lean Facility Design to get this right. The knowledge was
            there. The tools were not: each step had its own files, and the results had to be joined by hand.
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
        </Section>

        <Section id="modules" title="One framework, one platform">
          <p style={lead}>
            Each step of the framework is a module. Value stream mapping and risk assessment are open to customers
            today, and the others are on the public roadmap.
          </p>
          <div className="case-phases">
            {PHASES.map((phase) => (
              <div key={phase.name}>
                <h3 style={h3}>{phase.name}</h3>
                <ul>
                  {phase.steps.map((step) => (
                    <li key={step.name} className={"live" in step ? "live" : undefined}>
                      {step.name}
                      {"live" in step && <span>Live</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="architecture" title="System architecture">
          <div className="case-flow night">
            <div className="case-box">
              <h3 style={h3}>React app</h3>
              <p>One workspace, with a screen for every module.</p>
            </div>
            <Arrow />
            <div className="case-box main">
              <h3 style={h3}>FastAPI</h3>
              <p>Business logic, calculations and access rules for all the modules.</p>
            </div>
            <Arrow />
            <div className="case-pair">
              <div className="case-box">
                <h3 style={h3}>PostgreSQL</h3>
                <p>Maps, risks and production numbers.</p>
              </div>
              <div className="case-box">
                <h3 style={h3}>Knowledge layer</h3>
                <p>Finds the material that fits the question.</p>
              </div>
            </div>
            <Arrow />
            <div className="case-box">
              <h3 style={h3}>Language model</h3>
              <p>Writes suggestions and report text from what it is given.</p>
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
          <p style={quiet}>LFD Cloud is a Faber Infinite product. This page covers my part of it.</p>
        </Section>

        <Section id="ai" title="One module helps the next">
          <div className="case-ai" style={{ background: "#FFE9DF" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <p style={{ ...lead, fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)", lineHeight: 1.3, fontWeight: 500 }}>
                The risk module reads the maps the client already made.
              </p>
              <p style={lead}>
                If a line has acid pickling, AI suggests checking ventilation and protective equipment there. A person
                decides what goes on the register, and nothing has to be typed twice.
              </p>
              <p style={lead}>
                For reports, the knowledge layer finds the right material, live production numbers go in beside it, and
                the model writes from both.
              </p>
            </div>
            <ol className="case-ladder" style={{ "--rule": "#C23A10" } as CSSProperties}>
              {RISK.map(([title, text]) => (
                <li key={title}>
                  <h3 style={h3}>{title}</h3>
                  <p style={{ margin: 0, textWrap: "pretty" }}>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="data" title="Data model">
          <p style={lead}>
            The modules share the same organization and the same maps, so work done in one step is ready for the next.
          </p>
          <div className="case-nest organization">
            <Entity name="Organization" text="One client, with its users and its plan" />
            <div style={cards(320)}>
              <div className="case-nest stream">
                <Entity name="Value stream" text="Demand, working days and production line" />
                <div className="case-nest plain">
                  <Entity name="Map" text="Current state or future state, with saved versions" />
                </div>
                <div className="case-nest plain">
                  <Entity name="Process step" text="Cycle time, changeover, operators, rework, rejection" />
                </div>
              </div>
              <div className="case-nest risks">
                <Entity name="Risk register" text="Uses the maps to suggest what to look for" />
                <div className="case-nest plain">
                  <Entity name="Risk" text="Category, area, severity, occurrence, detection" />
                </div>
                <div className="case-nest plain">
                  <Entity name="Mitigation" text="Action, owner, target date" />
                </div>
              </div>
            </div>
          </div>
          <p style={quiet}>A simplified view of how the data fits together, not the production schema.</p>
        </Section>

        <Section id="screens" title="Inside the application">
          <Screens items={SCREENS} />
          <p style={quiet}>
            Screens from Faber Infinite’s <a href="https://lfd.faberinfinite.com">public product videos</a>, showing
            sample data.
          </p>
        </Section>

        <Section id="result" title="The result">
          <Result number="3x" label="faster report generation">
            The material and the numbers are already in the platform, so a report starts from a draft and not from an
            empty page.
          </Result>
        </Section>

        <Section id="stack" title="Built with">
          <Stack rows={STACK} />
          <Links live={LIVE} name="LFD Cloud" other={{ href: "/projects/ivsm", label: "iVSM case study" }} />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
