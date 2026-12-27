import Link from "next/link";
export function Projects() {
  return (
    <section
      id="projects"
      style={{
        maxWidth: 1360,
        margin: "0 auto",
        padding: "clamp(40px, 5vw, 72px) clamp(20px, 2.8vw, 40px) clamp(64px, 8vw, 120px)",
      }}
    >
      <h2
        style={{
          margin: "0 0 56px",
          fontSize: "clamp(2rem, 4vw, 3.5rem)",
          lineHeight: 1.1,
          fontWeight: 500,
          letterSpacing: "-0.03em",
        }}
      >
        Built on my own time
      </h2>
      <div style={{ display: "grid", gap: 20 }}>
        <article
          style={{
            background: "#F5F5F5",
            borderRadius: 36,
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: "0 24px",
            alignItems: "end",
          }}
        >
          <div
            style={{
              padding: "clamp(28px, 4vw, 56px)",
              alignSelf: "center",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.1rem, 11vw, 2.75rem)",
                lineHeight: 1.1,
                fontWeight: 600,
                letterSpacing: "-0.025em",
              }}
            >
              Enlyghten
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
              A daily newspaper of philosophy, printed by a data pipeline. A Python scraper cleans up 300+ Wikipedia
              pages into PostgreSQL, FastAPI serves them, and GitHub Actions runs it all again every two days.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill ink"
                href="https://philo-data-pipeline.vercel.app/"
                style={{
                  background: "#171717",
                  color: "#FFFFFF",
                  padding: "13px 24px",
                  borderRadius: 999,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Read today’s edition
              </a>
              <a
                href="https://github.com/RohitManvar/Philo-data-pipeline"
                style={{ padding: "10px 0", fontWeight: 600 }}
              >
                Enlyghten code
              </a>
              <Link href="/projects/enlyghten/" style={{ padding: "10px 0", fontWeight: 600 }}>
                Case study
              </Link>
            </div>
          </div>
          <div style={{ padding: "48px 0 0 24px" }}>
            <img
              className="lift"
              src="/shots/enlyghten.jpg"
              alt="Enlyghten home page, laid out like a newspaper with Socrates as the lead story"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                objectPosition: "left top",
                borderRadius: "20px 0 0 0",
                marginBottom: "-14px",
                boxShadow: "0 24px 60px rgba(60, 50, 20, .18)",
              }}
            />
          </div>
        </article>
        <article
          className="night"
          style={{
            background: "#0B1A17",
            color: "#FFFFFF",
            borderRadius: 36,
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: "0 24px",
            alignItems: "end",
          }}
        >
          <div
            style={{
              padding: "clamp(28px, 4vw, 56px)",
              alignSelf: "center",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.1rem, 11vw, 2.75rem)",
                lineHeight: 1.1,
                fontWeight: 600,
                letterSpacing: "-0.025em",
              }}
            >
              Vibe2Value
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
              Brands ask for “calm and minimal”, and no creator profile says that. This search engine matches on
              meaning, then ranks by likely sales. The embeddings run locally, so there’s no AI bill.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill"
                href="https://vibe2-value-rho.vercel.app/"
                style={{
                  background: "#FFFFFF",
                  padding: "13px 24px",
                  borderRadius: 999,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Search creators
              </a>
              <a href="https://github.com/RohitManvar/Vibe2Value" style={{ padding: "10px 0", fontWeight: 600 }}>
                Vibe2Value code
              </a>
              <Link href="/projects/vibe2value/" style={{ padding: "10px 0", fontWeight: 600 }}>
                Case study
              </Link>
            </div>
          </div>
          <div style={{ padding: "48px 0 0 24px" }}>
            <img
              className="lift"
              src="/shots/vibe2value.jpg"
              alt="Vibe2Value search results, with creators ranked by a combined score"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                objectPosition: "left top",
                borderRadius: "20px 0 0 0",
                marginBottom: "-14px",
                boxShadow: "0 0 0 1px #2C4A42",
              }}
            />
          </div>
        </article>
        <article
          className="night"
          style={{
            background: "#241A0C",
            color: "#FFFFFF",
            borderRadius: 36,
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: "0 24px",
            alignItems: "end",
          }}
        >
          <div
            style={{
              padding: "clamp(28px, 4vw, 56px)",
              alignSelf: "center",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.1rem, 11vw, 2.75rem)",
                lineHeight: 1.1,
                fontWeight: 600,
                letterSpacing: "-0.025em",
              }}
            >
              PopcornS
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
              Name a film you like and get similar ones from a catalog of 4,800+. I built the recommender, then added
              what a real evening needs: trailers, genre filters, trending titles and a watchlist.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill"
                href="https://movie-recommender-system-chi-plum.vercel.app/"
                style={{
                  background: "#FFFFFF",
                  padding: "13px 24px",
                  borderRadius: 999,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Find a film
              </a>
              <a
                href="https://github.com/RohitManvar/Movie-Recommender-System"
                style={{ padding: "10px 0", fontWeight: 600 }}
              >
                PopcornS code
              </a>
              <Link href="/projects/popcorns/" style={{ padding: "10px 0", fontWeight: 600 }}>
                Case study
              </Link>
            </div>
          </div>
          <div style={{ padding: "48px 0 0 24px" }}>
            <img
              className="lift"
              src="/shots/popcorns.jpg"
              alt="PopcornS home page, showing filters and a grid of trending films"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                objectPosition: "left top",
                borderRadius: "20px 0 0 0",
                marginBottom: "-14px",
                boxShadow: "0 0 0 1px #57452A",
              }}
            />
          </div>
        </article>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))",
          gap: "32px 40px",
          marginTop: 64,
        }}
      >
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: 21, fontWeight: 600 }}>
            <a href="https://d-ops.vercel.app/">D.Ops</a>
          </h3>
          <p style={{ margin: 0, textWrap: "pretty" }}>A daily workspace I built for projects and tools.</p>
        </div>
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: 21, fontWeight: 600 }}>
            <a href="https://github.com/RohitManvar/BookNestFlutter">BookNest</a>
          </h3>
          <p style={{ margin: 0, textWrap: "pretty" }}>An Android library for reading and organizing e-books.</p>
        </div>
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: 21, fontWeight: 600 }}>
            <a href="https://github.com/RohitManvar/Custom-ELT-Project">Custom ELT</a>
          </h3>
          <p style={{ margin: 0, textWrap: "pretty" }}>One Docker Compose command moves a PostgreSQL database.</p>
        </div>
        <div>
          <h3 style={{ margin: "0 0 6px", fontSize: 21, fontWeight: 600 }}>
            <a href="https://github.com/RohitManvar/Weatherly">Weatherly</a>
          </h3>
          <p style={{ margin: 0, textWrap: "pretty" }}>Live weather for any city, as a Java web app.</p>
        </div>
      </div>
    </section>
  );
}
