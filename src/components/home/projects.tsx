import Link from "next/link";
import { SmallProjects } from "./small-projects";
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
              A daily newspaper of philosophy, printed by a data pipeline. Python collects 300+ thinkers from Wikipedia
              and Wikidata, checks the quality, and publishes to PostgreSQL. GitHub Actions runs it every two days.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill ink"
                href="https://philo-data-pipeline.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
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
                target="_blank"
                rel="noopener noreferrer"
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
              alt="Enlyghten home page, laid out like a newspaper with Sri Aurobindo as the philosopher of the day"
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
              meaning, then ranks by fit and sales. A slider sets the balance, and there’s no AI bill.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill"
                href="https://vibe2-value-rho.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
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
              <a
                href="https://github.com/RohitManvar/Vibe2Value"
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: "10px 0", fontWeight: 600 }}
              >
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
              alt="Vibe2Value search results, with creators ranked by content fit and sales, and a chart comparing the two"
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
            background: "#161616",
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
              Fill a popcorn bucket with up to five films you love. PopcornS picks your next one from about 4,800 films,
              and tells you why it fits.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill"
                href="https://movie-recommender-system-chi-plum.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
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
                href="https://github.com/RohitManvar/PopcornS"
                target="_blank"
                rel="noopener noreferrer"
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
              alt="PopcornS home page, with four favourite films in a popcorn bucket and matches below"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                objectPosition: "left top",
                borderRadius: "20px 0 0 0",
                marginBottom: "-14px",
                boxShadow: "0 0 0 1px #3A3A3A",
              }}
            />
          </div>
        </article>
        <article
          style={{
            background: "linear-gradient(#FFD3AE, #FF9A63)",
            color: "#2A1006",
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
              Nether
            </h3>
            <p style={{ margin: 0, maxWidth: "32em", textWrap: "pretty" }}>
              A quiet notebook for ideas, diaries and whole books. It opens offline, saves as you type and syncs between
              devices. The sidebar’s sky follows the time of day, and a tree grows with your diary streak.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", alignItems: "center", marginTop: 12 }}>
              <a
                className="pill ink"
                href="https://netherapp.vercel.app/demo"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#2A1006",
                  color: "#FFFFFF",
                  padding: "13px 24px",
                  borderRadius: 999,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Try the demo
              </a>
              <a
                href="https://netherapp.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ padding: "10px 0", fontWeight: 600 }}
              >
                About Nether
              </a>
            </div>
          </div>
          <div style={{ padding: "48px 0 0 24px" }}>
            <img
              className="lift"
              src="/shots/nether.jpg"
              alt="Nether home screen, with a sidebar drawn as layers of ground under a morning sky"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "4 / 3",
                objectFit: "cover",
                objectPosition: "left top",
                borderRadius: "20px 0 0 0",
                marginBottom: "-14px",
                boxShadow: "0 24px 60px rgba(90, 35, 10, .3)",
              }}
            />
          </div>
        </article>
      </div>
      <SmallProjects />
    </section>
  );
}
