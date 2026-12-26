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
