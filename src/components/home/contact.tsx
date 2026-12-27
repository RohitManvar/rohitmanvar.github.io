import { SocialLinks } from "@/components/site/social-links";
import { DATA } from "@/data/resume";
import { PencilLine } from "./pencil-line";

export function Contact() {
  return (
    <footer
      id="contact"
      style={{ padding: "clamp(24px, 3vw, 40px) clamp(20px, 2.8vw, 40px) clamp(20px, 2.8vw, 40px)" }}
    >
      <div
        className="night"
        style={{
          background: "#10131C",
          color: "#FFFFFF",
          borderRadius: "clamp(24px, 2.8vw, 36px)",
          padding: "clamp(48px, 5vw, 72px) clamp(12px, 2.8vw, 40px) 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(24px, 2.4vw, 32px)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            lineHeight: 1.06,
            fontWeight: 500,
            letterSpacing: "-0.035em",
            textWrap: "balance",
          }}
        >
          Messy in. Simple out.
        </h2>
        <a
          className="pill"
          href={DATA.contact.social.email.url}
          style={{
            background: "#FFFFFF",
            color: "#15171C",
            padding: "16px clamp(12px, 5vw, 28px)",
            borderRadius: 999,
            fontWeight: 600,
            fontSize: "min(1em, 5vw)",
            maxWidth: "100%",
          }}
        >
          {DATA.contact.email}
        </a>
        <PencilLine />
        <SocialLinks center />
      </div>
    </footer>
  );
}
