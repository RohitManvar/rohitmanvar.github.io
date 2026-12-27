import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/data/blog";
import { CASE_STUDIES } from "@/data/case-studies";
import { pageUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  const studies = ["lfd-cloud", "ivsm", ...CASE_STUDIES.map((study) => study.slug)];

  return [
    ...["/", "/books", "/philosophy", "/blog"].map((path) => ({ url: pageUrl(path) })),
    ...studies.map((slug) => ({ url: pageUrl(`/projects/${slug}`) })),
    // Only posts carry a date, because only their dates are real.
    ...posts.map((post) => ({ url: pageUrl(`/blog/${post.slug}`), lastModified: String(post.metadata.publishedAt) })),
  ];
}
