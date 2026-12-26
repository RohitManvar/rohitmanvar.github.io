import { PathSlider } from "./path-slider";
import { Sentence } from "./sentence";

export function About() {
  return (
    <section
      id="story"
      style={{
        maxWidth: 1360,
        margin: "0 auto",
        padding: "clamp(40px, 5vw, 72px) clamp(20px, 2.8vw, 40px)",
        paddingTop: "clamp(64px, 8vw, 120px)",
      }}
    >
      <Sentence />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
          gap: "32px 80px",
          alignItems: "start",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "clamp(1.6rem, 2.8vw, 2.5rem)",
            lineHeight: 1.2,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          “I’m exerting myself to escape the same mind that traps me.”
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: "38em" }}>
          <p style={{ margin: 0, textWrap: "pretty" }}>
            I was born and raised in Junagadh. I’ve always been curious about how things work, and early on, I loved
            exploring the mysteries of life and developing a sense of spiritual awareness.
          </p>
          <p style={{ margin: 0, textWrap: "pretty" }}>
            Back when I worked as an HR Assistant, I often faced issues with salary processing, ERP software, and
            attendance systems. One day, I watched how professionals solved those problems with technology, and it left
            a lasting impression—I realized I wanted to understand and build such solutions myself.
          </p>
          <p style={{ margin: 0, textWrap: "pretty" }}>
            That moment pushed me to pursue a Bachelor’s in Computer Applications at Atmiya University, Rajkot, where I
            explored programming, theory, and built a strong technical foundation.
          </p>
          <p style={{ margin: 0, textWrap: "pretty" }}>
            I later pursued a Master of Computer Applications at The Maharaja Sayajirao University of Baroda, where I
            continued developing my technical skills and exploring different areas of AI, DE, Software development.
          </p>
          <p style={{ margin: 0, textWrap: "pretty" }}>
            Today, I am a Software Developer with interests centered around Data Engineering, AI, and building scalable
            software systems. I enjoy working with data, automation, backend technologies, and applications that solve
            real problems. I’m passionate about turning processes into efficient, data-driven solutions, and I see every
            project as an opportunity to learn, build, and create meaningful impact through technology.
          </p>
        </div>
      </div>

      <PathSlider />
      <h3
        id="experience"
        style={{ margin: "80px 0 20px", fontSize: 28, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.015em" }}
      >
        Experience and education
      </h3>
      <ol
        style={{
          listStyle: "none",
          margin: 0,
          padding: "8px clamp(20px, 3vw, 40px)",
          borderRadius: 36,
          background: "#F3F5F9",
        }}
      >
        <li
          style={{
            padding: "22px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "4px 32px",
          }}
        >
          <strong style={{ fontSize: 21, fontWeight: 600 }}>Software Developer</strong>
          <span>Faber Infinite, Vadodara</span>
          <span style={{ color: "#5C6270" }}>2026 to now, first as an intern</span>
        </li>
        <li
          style={{
            borderTop: "1px solid #D5D9E2",
            padding: "22px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "4px 32px",
          }}
        >
          <strong style={{ fontSize: 21, fontWeight: 600 }}>Data Science Intern</strong>
          <span>Plasmid, remote. 500,000+ records analyzed</span>
          <span style={{ color: "#5C6270" }}>2024 to 2025</span>
        </li>
        <li
          style={{
            borderTop: "1px solid #D5D9E2",
            padding: "22px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "4px 32px",
          }}
        >
          <strong style={{ fontSize: 21, fontWeight: 600 }}>Master of Computer Applications</strong>
          <span>MSU of Baroda</span>
          <span style={{ color: "#5C6270" }}>2024 to 2026</span>
        </li>
        <li
          style={{
            borderTop: "1px solid #D5D9E2",
            padding: "22px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "4px 32px",
          }}
        >
          <strong style={{ fontSize: 21, fontWeight: 600 }}>Bachelor of Computer Applications</strong>
          <span>Atmiya, Rajkot</span>
          <span style={{ color: "#5C6270" }}>2021 to 2024</span>
        </li>
        <li
          style={{
            borderTop: "1px solid #D5D9E2",
            padding: "22px 0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "4px 32px",
          }}
        >
          <strong style={{ fontSize: 21, fontWeight: 600 }}>Human Resources Assistant</strong>
          <span>GM Exports, Rajkot</span>
          <span style={{ color: "#5C6270" }}>2020 to 2021</span>
        </li>
      </ol>
      <h3 style={{ margin: "80px 0 16px", fontSize: 28, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.015em" }}>
        What I build with
      </h3>
      <p
        style={{
          margin: 0,
          fontSize: "clamp(1.35rem, 2.2vw, 2rem)",
          lineHeight: 1.4,
          letterSpacing: "-0.015em",
          textWrap: "pretty",
        }}
      >
        <span style={{ color: "#1C43CC" }}>Python, FastAPI, PostgreSQL, React, Next.js, Docker and RAG</span>. Also
        Flask, SQLAlchemy, pgvector, FAISS, Pandas, NumPy, Scikit-learn, TensorFlow, MySQL, Supabase, Firebase, Nginx,
        GitHub Actions, GCP, AWS, Tailwind CSS and Flutter.
      </p>
    </section>
  );
}
