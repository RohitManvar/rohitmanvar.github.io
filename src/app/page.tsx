import { About } from "@/components/home/about";
import { Ask } from "@/components/home/ask";
import { Bookshelf } from "@/components/home/bookshelf";
import { Contact } from "@/components/home/contact";
import { GitHubActivity } from "@/components/home/github-activity";
import { Hero } from "@/components/home/hero";
import { LatestPosts } from "@/components/home/latest-posts";
import { PhilosophyCard } from "@/components/home/philosophy-card";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { Work } from "@/components/home/work";
import { JsonLd } from "@/components/site/json-ld";
import { SiteHeader } from "@/components/site/site-header";
import { getPostSummaries } from "@/data/posts";
import { pageUrl, profilePage } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: pageUrl() } };

export default async function Page() {
  const posts = await getPostSummaries();

  return (
    <>
      <JsonLd data={profilePage} />
      <SiteHeader home />
      <main>
        <Hero />
        <Work />
        <Skills />
        <Projects />
        <About />
        <GitHubActivity />
        <PhilosophyCard />
        <Bookshelf />
        <LatestPosts posts={posts} />
        <Ask />
      </main>
      <Contact />
    </>
  );
}
