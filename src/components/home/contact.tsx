import { SocialLinks } from "@/components/site/social-links";
import { DATA } from "@/data/resume";
import { NameDots } from "./name-dots";

export function Contact() {
  return (
    <footer
      id="contact"
      style={{
        padding: "clamp(40px, 5vw, 72px) clamp(20px, 2.8vw, 40px) 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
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
        What is your team still doing by hand?
      </h2>
      <a
        className="pill ink"
        href={DATA.contact.social.email.url}
        style={{ background: "#15171C", padding: "16px clamp(16px, 5vw, 28px)", borderRadius: 999, fontWeight: 600 }}
      >
        {DATA.contact.email}
      </a>
      <NameDots name={DATA.name} />
      <SocialLinks center />
    </footer>
  );
}
