import type { CSSProperties } from "react";
import { MORE_TOOLS, SKILLS } from "@/data/skills";
import { SceneControl } from "./scene-control";
import { SkillScene } from "./skill-scenes";
import { h2, sectionPad } from "@/components/site/styles";

const outside = (href: string) => href.startsWith("http");

/** Each skill with its proof. Native <details>, so it opens without JavaScript. */
export function Skills() {
  return (
    <section id="skills" style={sectionPad}>
      <h2 style={{ ...h2, maxWidth: "19em", marginBottom: 48, textWrap: "balance" }}>
        What I’m good at. <span style={{ color: "#616161" }}>Open a skill to see where I used it and how.</span>
      </h2>
      <div className="skills">
        {SKILLS.map((skill, i) => (
          <details
            key={skill.name}
            className="skill"
            open={i === 0}
            style={{ "--accent": skill.color, "--tint": skill.tint } as CSSProperties}
          >
            <summary>
              <h3>{skill.name}</h3>
              <span className="skill-proof">{skill.proof}</span>
              <svg className="skill-sign" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 7.5L10 13.5L16 7.5" />
              </svg>
            </summary>
            <div className="skill-body">
              <p className="skill-problem">{skill.problem}</p>
              <ol className="skill-steps">
                {skill.steps.map((step, n) => (
                  <li key={step.title}>
                    <SkillScene skill={skill.name} step={n} />
                    <strong>{step.title}</strong>
                    {step.text}
                  </li>
                ))}
              </ol>
              <SceneControl />
              <div className="skill-end">
                <p>
                  <strong>What got better</strong>
                  {skill.result}
                </p>
                <p>
                  <strong>Built with</strong>
                  {skill.tools.join(", ")}
                </p>
                <p className="skill-links">
                  {skill.href && (
                    <a
                      className="pill"
                      href={skill.href}
                      {...(outside(skill.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      style={{ background: "#171717", color: "#FFFFFF" }}
                    >
                      {outside(skill.href) ? `Open ${skill.where}` : `See ${skill.where}`}
                    </a>
                  )}
                  {skill.code && (
                    <a
                      className="pill"
                      href={skill.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ background: "#FFFFFF", color: "#171717" }}
                    >
                      Read the code
                    </a>
                  )}
                </p>
              </div>
            </div>
          </details>
        ))}
      </div>
      <p style={{ margin: "32px 0 0", color: "#616161", textWrap: "pretty" }}>I have also worked with {MORE_TOOLS}.</p>
    </section>
  );
}
