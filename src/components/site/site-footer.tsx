import { DATA } from "@/data/resume";
import { SocialLinks } from "./social-links";
import { wrap } from "./styles";

export function SiteFooter() {
  return (
    <footer style={{ ...wrap, paddingTop: 32, paddingBottom: 40 }}>
      <div
        style={{
          borderTop: "1px solid #DADADA",
          paddingTop: 24,
          display: "flex",
          flexWrap: "wrap",
          gap: "8px 28px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a href={DATA.contact.social.email.url} style={{ padding: "10px 0", fontWeight: 600 }}>
          {DATA.contact.email}
        </a>
        <SocialLinks />
      </div>
    </footer>
  );
}
