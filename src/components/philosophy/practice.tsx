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
          <svg
            viewBox="0 0 500 260"
            aria-hidden="true"
            fill="none"
            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
          >
            <path
              d="M20.0 131.5L22.3 128.8L24.6 126.2L26.9 123.7L29.2 121.3L31.5 119.1L33.8 117.0L36.1 115.1L38.4 113.2L40.7 111.6L43.0 110.0L45.3 108.6L47.6 107.4L49.9 106.3L52.2 105.4L54.5 104.6L56.8 103.9L59.1 103.4L61.4 103.0L63.7 102.7L66.0 102.5L68.3 102.5L70.6 102.6L72.9 102.8L75.2 103.1L77.5 103.5L79.8 103.9L82.1 104.5L84.4 105.1L86.7 105.8L89.0 106.5L91.3 107.3L93.6 108.1L95.9 109.0L98.2 109.8L100.5 110.7L102.8 111.6L105.1 112.5L107.4 113.4L109.7 114.2L112.0 115.1L114.3 115.9L116.6 116.7L118.9 117.5L121.2 118.2L123.5 118.8L125.8 119.4L128.1 120.0L130.4 120.5L132.7 121.0L135.0 121.3L137.3 121.7L139.6 122.0L141.9 122.2L144.2 122.3L146.5 122.4L148.8 122.5L151.1 122.5L153.4 122.5L155.7 122.4L158.0 122.3L160.3 122.1L162.6 122.0L164.9 121.8L167.2 121.6L169.5 121.4L171.8 121.2L174.1 121.0L176.4 120.8L178.7 120.6L181.0 120.4L183.3 120.3L185.6 120.3L187.9 120.3L190.2 120.3L192.5 120.4L194.8 120.6L197.1 120.8L199.4 121.2L201.7 121.6L204.0 122.1L206.3 122.7L208.6 123.4L210.9 124.3L213.2 125.2L215.5 126.2L217.8 127.4L220.1 128.7L222.4 130.1L224.7 131.6L227.0 133.2L229.3 135.0L231.6 136.8L233.9 138.8L236.2 140.9L238.5 143.1L240.8 145.4L243.1 147.8L245.4 150.2L247.7 152.8L250.0 155.4L252.3 158.1L254.6 160.9L256.9 163.7L259.2 166.6L261.5 169.5L263.8 172.4L266.1 175.3L268.4 178.3L270.7 181.2L273.0 184.1L275.3 187.0L277.6 189.9L279.9 192.7L282.2 195.4L284.5 198.1L286.8 200.7L289.1 203.2L291.4 205.6L293.7 207.9L296.0 210.0L298.3 212.1L300.6 213.9L302.9 215.7L305.2 217.3L307.5 218.7L309.8 220.0L312.1 221.1L314.4 222.0L316.7 222.8L319.0 223.3L321.3 223.7L323.6 223.9L325.9 223.8L328.2 223.6L330.5 223.3L332.8 222.7L335.1 221.9L337.4 220.9L339.7 219.8L342.0 218.5L344.3 217.0L346.6 215.4L348.9 213.5L351.2 211.6L353.5 209.5L355.8 207.2L358.1 204.8L360.4 202.3L362.7 199.7L365.0 197.0L367.3 194.2L369.6 191.3L371.9 188.4L374.2 185.4L376.5 182.3L378.8 179.2L381.1 176.1L383.4 173.0L385.7 169.9L388.0 166.7L390.3 163.6L392.6 160.6L394.9 157.5L397.2 154.5L399.5 151.6L401.8 148.7L404.1 145.9L406.4 143.2L408.7 140.6L411.0 138.1L413.3 135.7L415.6 133.4L417.9 131.2L420.2 129.1L422.5 127.1L424.8 125.3L427.1 123.6L429.4 122.0L431.7 120.6L434.0 119.3L436.3 118.1L438.6 117.0L440.9 116.1L443.2 115.3L445.5 114.6L447.8 114.0L450.1 113.6L452.4 113.2L454.7 112.9L457.0 112.8L459.3 112.7L461.6 112.7L463.9 112.8L466.2 113.0L468.5 113.2L470.8 113.5L473.1 113.9L475.4 114.2L477.7 114.6L480.0 115.1"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="20" cy="131" r="6" fill="#FFFFFF" />
            <circle cx="66" cy="103" r="6" fill="#FFFFFF" />
            <circle cx="119" cy="117" r="6" fill="#FFFFFF" />
            <circle cx="174" cy="121" r="6" fill="#FFFFFF" />
            <circle cx="227" cy="133" r="6" fill="#FFFFFF" />
            <circle cx="266" cy="175" r="6" fill="#FFFFFF" />
            <circle cx="303" cy="216" r="6" fill="#FFFFFF" />
            <circle cx="354" cy="209" r="6" fill="#FFFFFF" />
            <circle cx="388" cy="167" r="6" fill="#FFFFFF" />
            <circle cx="427" cy="124" r="6" fill="#FFFFFF" />
            <circle cx="480" cy="115" r="13" fill="#FFFFFF" />
          </svg>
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
          <svg
            viewBox="0 0 500 260"
            aria-hidden="true"
            fill="none"
            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
          >
            <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M250 66C205 34 135 30 70 48V214C135 196 205 200 250 232C295 200 365 196 430 214V48C365 30 295 34 250 66Z" />
              <path d="M250 66V232" />
              <path
                d="M104 88C142 80 182 83 214 97M104 122C142 114 182 117 214 131M104 156C142 148 170 149 190 156"
                stroke="#8F8F8F"
              />
              <path d="M286 97C318 83 358 80 396 88M286 131C318 117 358 114 396 122" stroke="#8F8F8F" />
            </g>
            <path d="M340 34V112L357 96L374 112V37Z" fill="#FF8A5F" />
          </svg>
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
          <svg
            viewBox="0 0 500 260"
            aria-hidden="true"
            fill="none"
            style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}
          >
            <g stroke="#171717" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="250" cy="130" r="112" />
              <path d="M250 34V50M250 210V226M154 130H170M330 130H346" />
              <path d="M306 74L270 150L230 110Z" fill="#C23A10" />
              <path d="M194 186L230 110L270 150Z" fill="#FFFFFF" />
            </g>
            <circle cx="250" cy="130" r="7" fill="#171717" />
            <path
              d="M392 58C420 40 442 44 462 26M392 130H470M392 202C420 220 442 216 462 234M108 58C80 40 58 44 38 26M108 130H30M108 202C80 220 58 216 38 234"
              stroke="#C23A10"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="1 12"
            />
          </svg>
        </article>
      </div>
    </section>
  );
}
