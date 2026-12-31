import { DATA } from "@/data/resume";

/** GitHub Pages redirects addresses without the last slash, so every address we publish has one. */
export const pageUrl = (path = "/") => new URL(path.endsWith("/") ? path : `${path}/`, DATA.url).href;

const PERSON = `${DATA.url}/#person`;
const WEBSITE = `${DATA.url}/#website`;

/** Who this site is about, on every page, so search engines and AI assistants join the pages to one person. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON,
      name: DATA.name,
      givenName: "Rohit",
      familyName: "Manvar",
      alternateName: "Rohyt",
      url: pageUrl(),
      image: `${DATA.url}/me.jpg`,
      description: DATA.description,
      email: `mailto:${DATA.contact.email}`,
      jobTitle: "Software Developer",
      worksFor: { "@type": "Organization", name: "Faber Infinite", url: "https://faberinfinite.com/" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "The Maharaja Sayajirao University of Baroda" },
        { "@type": "CollegeOrUniversity", name: "Atmiya University" },
      ],
      address: { "@type": "PostalAddress", addressLocality: DATA.location, addressCountry: "IN" },
      sameAs: Object.values(DATA.contact.social)
        .filter((s) => s.navbar)
        .map((s) => s.url),
      knowsAbout: [
        "Retrieval-augmented generation",
        "Semantic search",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "React",
        "Data pipelines",
        "Docker",
        "Linux server administration",
        "Value stream mapping software",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE,
      url: pageUrl(),
      name: DATA.name,
      // Backup site names for Google, best first. The address is there so it never needs to fall back to "GitHub".
      alternateName: ["Rohit", "Rohyt", new URL(DATA.url).host],
      inLanguage: "en",
      publisher: { "@id": PERSON },
    },
  ],
};

export const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: pageUrl(),
  name: `${DATA.name}, software developer`,
  isPartOf: { "@id": WEBSITE },
  mainEntity: { "@id": PERSON },
};

const breadcrumb = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: pageUrl(path),
  })),
});

export const blogPosting = (
  slug: string,
  post: { title: string; summary: string; publishedAt: string; tags?: string[] },
) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      datePublished: post.publishedAt,
      image: `${DATA.url}/og.png`,
      url: pageUrl(`/blog/${slug}`),
      mainEntityOfPage: pageUrl(`/blog/${slug}`),
      keywords: post.tags,
      inLanguage: "en",
      author: { "@id": PERSON, "@type": "Person", name: DATA.name, url: pageUrl() },
      isPartOf: { "@id": WEBSITE },
    },
    breadcrumb([
      ["Home", "/"],
      ["Blog", "/blog"],
      [post.title, `/blog/${slug}`],
    ]),
  ],
});

export const caseStudy = (slug: string, name: string, description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: `${name} case study`,
      description,
      url: pageUrl(`/projects/${slug}`),
      mainEntityOfPage: pageUrl(`/projects/${slug}`),
      image: `${DATA.url}/og.png`,
      inLanguage: "en",
      author: { "@id": PERSON, "@type": "Person", name: DATA.name, url: pageUrl() },
      isPartOf: { "@id": WEBSITE },
    },
    breadcrumb([
      ["Home", "/"],
      [`${name} case study`, `/projects/${slug}`],
    ]),
  ],
});
