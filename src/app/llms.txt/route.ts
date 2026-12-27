import { getBlogPosts } from "@/data/blog";
import { CASE_STUDIES } from "@/data/case-studies";
import { QUESTIONS } from "@/data/home";
import { DATA } from "@/data/resume";
import { SKILLS } from "@/data/skills";
import { pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain summary of the site for AI assistants, built from the same data as the pages. */
export async function GET() {
  const posts = await getBlogPosts();
  posts.sort((a, b) => String(b.metadata.publishedAt).localeCompare(String(a.metadata.publishedAt)));
  const { GitHub, LinkedIn } = DATA.contact.social;

  const text = `# ${DATA.name}

> ${DATA.description}

- Website: ${pageUrl()}
- Email: ${DATA.contact.email}
- GitHub: ${GitHub.url}
- LinkedIn: ${LinkedIn.url}

## Work at Faber Infinite

- [LFD Cloud case study](${pageUrl("/projects/lfd-cloud")}): a SaaS platform for factory layout design, with 15+ modules built by ${DATA.name}
- [iVSM case study](${pageUrl("/projects/ivsm")}): value stream mapping software with 40% less manual data entry

## Personal projects

${CASE_STUDIES.map((s) => `- [${s.title} case study](${pageUrl(`/projects/${s.slug}`)}): ${s.summary}`).join("\n")}

## Skills

${SKILLS.map((s) => `- ${s.name} (${s.where}): ${s.result} Built with ${s.tools.join(", ")}.`).join("\n")}

## Questions and answers

${QUESTIONS.map((q) => `- ${q.text} ${q.answer}`).join("\n")}

## Blog

${posts.map((p) => `- [${p.metadata.title}](${pageUrl(`/blog/${p.slug}`)}): ${p.metadata.summary}`).join("\n")}

## More

- [Books](${pageUrl("/books")}): what ${DATA.name} reads, with notes
- [Philosophy](${pageUrl("/philosophy")}): the thinkers behind the work
`;

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
