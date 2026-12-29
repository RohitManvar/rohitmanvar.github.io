"use client";

import { useState, type ReactNode } from "react";

/** Copying one database into another, as a picture. */
function EltArt() {
  const db = (x: number, fill: string) => (
    <g fill={fill}>
      <path d={`M${x} 78v72c0 11 18 18 40 18s40-7 40-18V78z`} />
      <ellipse cx={x + 40} cy="78" rx="40" ry="16" stroke="#FFF1C9" strokeWidth="4" />
    </g>
  );
  return (
    <svg viewBox="0 0 360 225" role="img" aria-label="Data moving from one PostgreSQL database to another">
      <rect width="360" height="225" fill="#FFF1C9" />
      {db(38, "#171717")}
      {db(242, "#C23A10")}
      <path className="sp-flow" d="M134 122h84" stroke="#171717" strokeWidth="5" strokeLinecap="round" />
      <path d="M206 108l16 14l-16 14" fill="none" stroke="#171717" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

type SmallProject = {
  id: string;
  name: string;
  line: string;
  picture: ReactNode;
  text: string;
  tools: string;
  links: [label: string, href: string][];
};

const shot = (name: string, alt: string) => (
  <img src={`/shots/${name}.jpg`} alt={alt} width={720} height={450} loading="lazy" />
);

const PROJECTS: SmallProject[] = [
  {
    id: "d-ops",
    name: "D.Ops",
    line: "A daily workspace that writes your update for you.",
    picture: shot("d-ops", "D.Ops home screen with a list of today’s tasks"),
    text: "Tick off tasks as you go, and D.Ops turns them into the message you send your team. The demo needs no sign-up.",
    tools: "React, Vite, Supabase",
    links: [
      ["Try D.Ops", "https://d-ops.vercel.app/"],
      ["D.Ops code", "https://github.com/RohitManvar/D.Ops"],
    ],
  },
  {
    id: "booknest",
    name: "BookNest",
    line: "A reading app for classic books, with pages that turn.",
    picture: shot("booknest", "BookNest home screen with the current book and a daily reading goal"),
    text: "Save a line you like, and it comes back days later to see if you remember the book. It also tracks a daily reading goal.",
    tools: "Flutter, Riverpod, Firebase",
    links: [["BookNest code", "https://github.com/RohitManvar/BookNestFlutter"]],
  },
  {
    id: "custom-elt",
    name: "Custom ELT",
    line: "One Docker Compose command moves a PostgreSQL database.",
    picture: <EltArt />,
    text: "Docker starts two databases, and a Python script copies everything from the first to the second.",
    tools: "Python, PostgreSQL, Docker",
    links: [["Custom ELT code", "https://github.com/RohitManvar/Custom-ELT-Project"]],
  },
  {
    id: "weatherly",
    name: "Weatherly",
    line: "Live weather for any city, as a Java web app.",
    picture: shot("weatherly", "Weatherly showing the current weather in Vadodara"),
    text: "Type a city to see its temperature, humidity and wind. Java servlets fetch it from a weather API.",
    tools: "Java, Servlets, JSP",
    links: [["Weatherly code", "https://github.com/RohitManvar/Weatherly"]],
  },
];

export function SmallProjects() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="sp-grid">
      {PROJECTS.map((project) => {
        const isOpen = open === project.id;
        return (
          <div key={project.id}>
            <h3>
              <button
                type="button"
                className="sp-button"
                aria-expanded={isOpen}
                aria-controls={`about-${project.id}`}
                onClick={() => setOpen(isOpen ? null : project.id)}
              >
                <span>{project.name}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 9.5l6 6l6-6" />
                </svg>
              </button>
            </h3>
            <p>{project.line}</p>
            <div id={`about-${project.id}`} className="sp-panel" data-open={isOpen}>
              <div>
                <div className="sp-box">
                  {project.picture}
                  <div>
                    <p>{project.text}</p>
                    <p className="sp-tools">{project.tools}</p>
                    <p className="sp-links">
                      {project.links.map(([label, href]) => (
                        <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                          {label}
                        </a>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
