import { getBlogPosts } from "@/data/blog";
import { getMediumPosts } from "@/data/medium-posts";
import { curly, shortDate } from "@/lib/typography";

export type PostSummary = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  published: string;
  date: string;
  tags: string[];
  category: string;
};

const DEV_TAGS = [
  "Web Development",
  "React",
  "Next.js",
  "TypeScript",
  "Three.js",
  "3D Graphics",
  "Maps",
  "GitHub",
  "API",
  "Tutorial",
];

const DATA_TAGS = ["AI", "Machine Learning", "Data Engineering"];

function categoryOf(tags: string[]) {
  if (tags.some((t) => DATA_TAGS.includes(t))) return "AI & Data";
  return tags.some((t) => DEV_TAGS.includes(t)) ? "Website Development" : "Life & Thoughts";
}

/** Blog posts plus Medium articles, newest first. */
export async function getPostSummaries(): Promise<PostSummary[]> {
  const local = (await getBlogPosts()).map(({ slug, metadata }) => {
    const tags: string[] = metadata.tags ?? [];
    return {
      slug,
      href: `/blog/${slug}/`,
      title: curly(metadata.title),
      summary: curly(metadata.summary),
      published: String(metadata.publishedAt),
      date: shortDate(String(metadata.publishedAt)),
      tags,
      category: categoryOf(tags),
    };
  });
  const medium = getMediumPosts().map((post) => ({
    slug: post.url,
    href: post.url,
    title: curly(post.title),
    summary: curly(post.summary),
    published: post.publishedAt,
    date: shortDate(post.publishedAt),
    tags: post.tags,
    category: "Medium Articles",
  }));
  return [...local, ...medium].sort(
    (a, b) => b.published.slice(0, 10).localeCompare(a.published.slice(0, 10)) || a.slug.localeCompare(b.slug),
  );
}
