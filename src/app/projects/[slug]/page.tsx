import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import {
  Arrow,
  Bars,
  CaseHeader,
  Links,
  Result,
  Screens,
  Section,
  Stack,
  h3,
  lead,
  quiet,
} from "@/components/case-study/parts";
import { JsonLd } from "@/components/site/json-ld";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import { caseStudy } from "@/lib/seo";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return {};

  return {
    title: `${study.title} Case Study`,
    description: study.summary,
    alternates: { canonical: `${DATA.url}/projects/${study.slug}` },
    openGraph: {
      title: `${study.title} Case Study | ${DATA.name}`,
      description: study.summary,
      url: `${DATA.url}/projects/${study.slug}`,
      images: [{ url: `/shots/${study.slug}.jpg`, alt: study.title }],
    },
  };
}

const outside = (href: string, label: string) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{ display: "inline-block", padding: "3px 0", overflowWrap: "anywhere" }}
  >
    {label}
  </a>
);

export default function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  const { steps, flow, spotlight, result } = study;
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(study) + 1) % CASE_STUDIES.length];

  return (
    <>
      <JsonLd data={caseStudy(study.slug, study.title, study.summary)} />
      <SiteHeader />
      <main>
        <CaseHeader
          back={{ href: "/#projects", label: "Back to my projects" }}
          title={study.title}
          lead={study.lead}
          facts={[
            ["Role", study.role],
            ["Type", study.type],
            ["Website", outside(study.liveUrl, study.liveLabel)],
            ["Code", outside(study.repoUrl, `${study.title} on GitHub`)],
          ]}
          sections={[
            ["problem", "Problem"],
            ["steps", steps.nav],
            ["architecture", "Architecture"],
            ["my-work", "My work"],
            ["spotlight", spotlight.nav],
            ["screens", "Screens"],
            ["result", "Result"],
            ["learned", "What I learned"],
            ["stack", "Stack"],
          ]}
        />

        <Section id="problem" title="The problem">
          {study.problem.map((text) => (
            <p key={text} style={lead}>
              {text}
            </p>
          ))}
        </Section>

        <Section id="steps" title={steps.title}>
          <ol className="case-steps">
            {steps.items.map(([title, text]) => (
              <li key={title}>
                <h3 style={h3}>{title}</h3>
                <p style={quiet}>{text}</p>
              </li>
            ))}
          </ol>
          <p style={{ ...lead, fontWeight: 600 }}>{steps.closing}</p>
        </Section>

        <Section id="architecture" title="System architecture">
          <div className="case-flow night">
            {flow.boxes.map(([title, text], i) => (
              <Fragment key={title}>
                <div className={i === flow.main ? "case-box main" : "case-box"}>
                  <h3 style={h3}>{title}</h3>
                  <p>{text}</p>
                </div>
                <Arrow />
              </Fragment>
            ))}
            <div className="case-pair">
              {flow.pair.map(([title, text]) => (
                <div key={title} className="case-box">
                  <h3 style={h3}>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <p className="case-base">{flow.base}</p>
          </div>
        </Section>

        <Section id="my-work" title="What I built">
          <ul className="case-list">
            {study.built.map(([title, text]) => (
              <li key={title}>
                <h3 style={h3}>{title}</h3>
                <p style={quiet}>{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="spotlight" title={spotlight.title}>
          <div className="case-ai" style={{ background: spotlight.background, ["--rule" as string]: spotlight.ink }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <p style={lead}>{spotlight.lead}</p>
              <ol className="case-ladder">
                {spotlight.points.map(([title, text]) => (
                  <li key={title}>
                    <h3 style={h3}>{title}</h3>
                    <p style={{ margin: 0, textWrap: "pretty" }}>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Bars {...spotlight.chart} />
          </div>
        </Section>

        <Section id="screens" title="Inside the site">
          <Screens items={study.screens} />
          <p style={quiet}>{study.screensNote}</p>
        </Section>

        <Section id="result" title="The result">
          <Result number={result.number} label={result.label} background={result.background}>
            {result.text}
          </Result>
        </Section>

        <Section id="learned" title="What I learned">
          <ul className="case-list">
            {study.learned.map(([title, text]) => (
              <li key={title}>
                <h3 style={h3}>{title}</h3>
                <p style={quiet}>{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="Built with">
          <Stack rows={study.stack} />
          <Links
            live={study.liveUrl}
            name={study.title}
            story={study.post}
            other={{ href: `/projects/${next.slug}`, label: `${next.title} case study` }}
          />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
