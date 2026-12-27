import { ExploreArt, ReadArt, RunArt } from "./practice-art";
import { SketchArt } from "./sketch-art";

export function Practice() {
  return (
    <section
      id="practice"
      style={{
        maxWidth: 1360,
        margin: "0 auto",
        paddingLeft: "clamp(20px, 2.8vw, 40px)",
        paddingRight: "clamp(20px, 2.8vw, 40px)",
        paddingTop: "clamp(72px, 9vw, 136px)",
      }}
    >
      <h2
        style={{
          margin: "0 0 36px",
          fontSize: "clamp(2rem, 4vw, 3.5rem)",
          lineHeight: 1.1,
          fontWeight: 500,
          letterSpacing: "-0.03em",
        }}
      >
        Away from the screen
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(320px, 40%)), 1fr))",
          gap: 20,
        }}
      >
        <article
          id="running"
          style={{
            boxSizing: "border-box",
            background: "#C23A10",
            color: "#FFFFFF",
            borderRadius: 36,
            padding: "clamp(28px, 4vw, 56px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.8rem, 5.6vw, 5.25rem)",
                lineHeight: 1,
                fontWeight: 500,
                letterSpacing: "-0.045em",
                textWrap: "balance",
              }}
            >
              I run for peace.
            </h3>
            <p style={{ margin: "14px 0 0", fontSize: 24, lineHeight: 1.35, letterSpacing: "-0.01em" }}>
              The road is quiet, and so is my mind.
            </p>
          </div>
          <RunArt />
        </article>
        <article
          id="sketching"
          style={{
            boxSizing: "border-box",
            background: "#FFF1C9",
            color: "#171717",
            borderRadius: 36,
            padding: "clamp(28px, 4vw, 56px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.8rem, 5.6vw, 5.25rem)",
                lineHeight: 1,
                fontWeight: 500,
                letterSpacing: "-0.045em",
                textWrap: "balance",
              }}
            >
              I sketch to slow down.
            </h3>
            <p style={{ margin: "14px 0 0", fontSize: 24, lineHeight: 1.35, letterSpacing: "-0.01em" }}>
              One line at a time.
            </p>
          </div>
          <SketchArt />
        </article>
        <article
          id="reading"
          style={{
            boxSizing: "border-box",
            background: "#161616",
            color: "#FFFFFF",
            borderRadius: 36,
            padding: "clamp(28px, 4vw, 56px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.8rem, 5.6vw, 5.25rem)",
                lineHeight: 1,
                fontWeight: 500,
                letterSpacing: "-0.045em",
                textWrap: "balance",
              }}
            >
              I read to think deeper.
            </h3>
            <p style={{ margin: "14px 0 0", fontSize: 24, lineHeight: 1.35, letterSpacing: "-0.01em" }}>
              25 books on my shelf, and counting.
            </p>
          </div>
          <ReadArt />
        </article>
        <article
          id="exploring"
          style={{
            boxSizing: "border-box",
            background: "#FFE3D6",
            color: "#171717",
            borderRadius: 36,
            padding: "clamp(28px, 4vw, 56px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(2.8rem, 5.6vw, 5.25rem)",
                lineHeight: 1,
                fontWeight: 500,
                letterSpacing: "-0.045em",
                textWrap: "balance",
              }}
            >
              I explore new things.
            </h3>
            <p style={{ margin: "14px 0 0", fontSize: 24, lineHeight: 1.35, letterSpacing: "-0.01em" }}>
              Curiosity picks the direction.
            </p>
          </div>
          <ExploreArt />
        </article>
      </div>
    </section>
  );
}
