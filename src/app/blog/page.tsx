import type { Metadata } from "next";
import { PostsBrowser } from "@/components/blog/posts-browser";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getPostSummaries } from "@/data/posts";
import { DATA } from "@/data/resume";
import { pageUrl } from "@/lib/seo";

const description =
  "Rohit Manvar writes about AI search, recommenders and data pipelines: what broke, why, and what fixed it.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: pageUrl("/blog") },
  openGraph: {
    title: `Blog | ${DATA.name}`,
    description,
    url: pageUrl("/blog"),
    siteName: DATA.name,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${DATA.name}, blog` }],
  },
};

export default async function BlogPage() {
  return (
    <>
      <SiteHeader current="Blog" />
      <PostsBrowser posts={await getPostSummaries()} />
      <SiteFooter />
    </>
  );
}
