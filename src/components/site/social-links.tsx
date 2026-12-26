import { DATA } from "@/data/resume";

export function SocialLinks({ center = false }: { center?: boolean }) {
  const { GitHub, LinkedIn, Linktree } = DATA.contact.social;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : undefined, gap: "0 28px" }}>
      {[GitHub, LinkedIn, Linktree].map((s) => (
        <a key={s.name} href={s.url} style={{ padding: "10px 0" }}>
          {s.name}
        </a>
      ))}
    </div>
  );
}
