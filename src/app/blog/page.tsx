import type { Metadata } from "next";
import { PostsBrowser } from "@/components/blog/posts-browser";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getPostSummaries } from "@/data/posts";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Blog",
  description: "My thoughts on software development, life, and more.",
  openGraph: {
    title: `Blog | ${DATA.name}`,
    description: "My thoughts on software development, life, and more.",
    url: `${DATA.url}/blog`,
    siteName: DATA.name,
    type: "website",
    images: [
      {
        url: `${DATA.url}/me.jpg`,
        width: 400,
        height: 400,
        alt: `${DATA.name} Blog`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${DATA.name}`,
    description: "My thoughts on software development, life, and more.",
    images: [`${DATA.url}/me.jpg`],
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
