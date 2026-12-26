import { About } from "@/components/home/about";
import { Ask } from "@/components/home/ask";
import { Bookshelf } from "@/components/home/bookshelf";
import { Contact } from "@/components/home/contact";
import { GitHubActivity } from "@/components/home/github-activity";
import { Hero } from "@/components/home/hero";
import { LatestPosts } from "@/components/home/latest-posts";
import { PhilosophyPreview } from "@/components/home/philosophy-preview";
import { Projects } from "@/components/home/projects";
import { Work } from "@/components/home/work";
import { SiteHeader } from "@/components/site/site-header";
import { getPostSummaries } from "@/data/posts";

export default async function Page() {
  const posts = await getPostSummaries();

  return (
    <>
      <SiteHeader home />
      <main>
        <Hero />
        <Work />
        <Projects />
        <About />
        <GitHubActivity />
        <PhilosophyPreview />
        <Bookshelf />
        <LatestPosts posts={posts} />
        <Ask />
      </main>
      <Contact />
    </>
  );
}
