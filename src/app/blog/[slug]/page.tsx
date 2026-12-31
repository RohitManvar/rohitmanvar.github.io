import { getBlogPosts, getPost } from "@/data/blog";
import { RansomwareShow } from "@/components/blog/ransomware-show";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { JsonLd } from "@/components/site/json-ld";
import { DATA } from "@/data/resume";
import { blogPosting, pageUrl } from "@/lib/seo";
import { shortDate } from "@/lib/typography";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment, Suspense, type ReactNode } from "react";

/** A paragraph holding only one of these markers, like [[ransomware]], becomes the drawing. */
const DRAWINGS: Record<string, ReactNode> = { ransomware: <RansomwareShow /> };

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  let post = await getPost(params.slug);

  let { title, publishedAt: publishedTime, summary: description } = post.metadata;
  const url = pageUrl(`/blog/${post.slug}`);

  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: DATA.name, url: pageUrl() }],
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      authors: [pageUrl()],
      url,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  let post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <SiteHeader current="Blog" />
      <main id="blog" className="mx-auto max-w-3xl px-5 pb-24 pt-14">
        <JsonLd data={blogPosting(post.slug, post.metadata as Parameters<typeof blogPosting>[1])} />
        <h1 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{post.metadata.title}</h1>
        <div className="flex justify-between items-center mb-10 mt-4">
          <Suspense fallback={<p className="h-5" />}>
            <p className="text-base text-muted-foreground">{shortDate(String(post.metadata.publishedAt))}</p>
          </Suspense>
        </div>
        <article className="prose prose-neutral prose-lg max-w-none">
          {post.source.split(/<p>\[\[([a-z-]+)\]\]<\/p>/).map((part, i) =>
            i % 2 ? <Fragment key={i}>{DRAWINGS[part]}</Fragment> : <div key={i} dangerouslySetInnerHTML={{ __html: part }} />,
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
