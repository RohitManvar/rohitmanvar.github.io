export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  liveUrl?: string;
  repoUrl: string;
  post: { href: string; title: string };
  role: string;
  timeline: string;
  overview: string;
  challenge: string;
  solution: string;
  architecture: { name: string; detail: string }[];
  outcomes: string[];
  learnings: string[];
  technologies: string[];
};

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "enlyghten",
    title: "Enlyghten",
    category: "Data Engineering",
    summary: "A daily newspaper of philosophy, printed by a data pipeline that checks its own quality.",
    image: "/shots/enlyghten.jpg",
    liveUrl: "https://philo-data-pipeline.vercel.app/",
    repoUrl: "https://github.com/RohitManvar/Philo-data-pipeline",
    post: {
      href: "/blog/messy-data-pipeline-lessons/",
      title: "My Pipeline Said Confucius Lived in the Era of “Master Kong”",
    },
    role: "Full-stack data engineer",
    timeline: "Personal project",
    overview:
      "Enlyghten presents 300+ thinkers as a daily newspaper, with a new philosopher leading the front page each day. Readers can search by name or idea, browse by era or school, and keep a reading list with their own notes. Behind it, a Python pipeline collects the text and facts and publishes them on a schedule.",
    challenge:
      "Wikipedia pages on philosophers are all shaped differently. The first version guessed dates, eras and schools from the page itself, so some were wrong and many were empty. A run could finish without errors and still publish bad data.",
    solution:
      "I rebuilt the pipeline around a hand-picked list of thinkers and gave each source one job. Wikipedia provides the text and portraits, and Wikidata provides dates, schools and influences. Eras are worked out from the dates. If too much is missing, the run stops before it publishes anything.",
    architecture: [
      {
        name: "Extract",
        detail: "Python collects pages in batches and waits when Wikipedia or Wikidata asks it to slow down.",
      },
      { name: "Transform", detail: "Text is cleaned, eras follow from real dates, and duplicate pages are hidden." },
      { name: "Quality checks", detail: "The run stops if too many thinkers, eras, portraits or schools are missing." },
      { name: "Load", detail: "One PostgreSQL transaction, so readers see the old data or the new, never a mix." },
      { name: "API layer", detail: "FastAPI serves search, filters, the philosopher of the day and reading lists." },
      {
        name: "Delivery",
        detail: "A Next.js newspaper with light and dark themes, search suggestions and Google sign-in.",
      },
      { name: "Automation", detail: "GitHub Actions runs the pipeline every two days." },
    ],
    outcomes: [
      "300+ thinkers, from the ancient world to today, in one searchable place.",
      "Bad data stops the pipeline instead of reaching readers.",
      "Pages keep their addresses when the data is refreshed, so shared links still work.",
    ],
    learnings: [
      "A green tick means the code finished. It doesn’t mean the data is right.",
      "Facts are better taken from structured data than guessed from a page.",
    ],
    technologies: ["Python", "PostgreSQL", "FastAPI", "Next.js", "TypeScript", "Docker", "GitHub Actions", "Wikidata"],
  },
  {
    slug: "popcorns",
    title: "PopcornS",
    category: "Web and Machine Learning",
    summary: "Fill a bucket with films you love and get your next one, with the reason it fits.",
    image: "/shots/popcorns.jpg",
    liveUrl: "https://movie-recommender-system-chi-plum.vercel.app/",
    repoUrl: "https://github.com/RohitManvar/PopcornS",
    post: { href: "/blog/toy-story-recommender-bug/", title: "How One Word Confused My Movie Recommender" },
    role: "Machine learning and full-stack developer",
    timeline: "Personal project",
    overview:
      "PopcornS takes up to five films you love and finds ones that match all of them. Every match comes with a reason, such as “Also directed by Pete Docter”. You can also browse about 4,800 films by genre, decade, language or rating, watch trailers, and keep a list of films to see.",
    challenge:
      "My first version put everything about a film into one bag of words. One shared first name could make two very different films look alike, and films almost nobody had seen kept appearing in the results.",
    solution:
      "I split the comparison into six signals: story keywords, plot, genres, title, director and cast. Each one has its own weight, and well-rated films get a small boost. The scores are worked out ahead of time, so the site needs no Python server.",
    architecture: [
      {
        name: "Recommendation model",
        detail: "Python and scikit-learn compare every pair of films on six weighted signals.",
      },
      {
        name: "Data files",
        detail: "The 40 best matches for each film are saved, so the site only has to look them up.",
      },
      { name: "Bucket", detail: "With several favourites, each film’s scores against all of them are added together." },
      {
        name: "Website",
        detail: "Next.js and TypeScript, with filters kept in the address so any view can be shared.",
      },
      {
        name: "Artwork",
        detail: "Poster and trailer links from TMDB are saved in the project, so no API key is needed.",
      },
    ],
    outcomes: [
      "Films from the same series appear in the top 10 93.5% of the time, up from 77.8%.",
      "Films with fewer than 50 votes went from 30.5% of the picks to none.",
      "The average rating of the picks rose from 5.99 to 6.75.",
    ],
    learnings: [
      "Measure the model, don’t only look at it. A few numbers showed which changes really helped.",
      "Every gain has a cost. Leaving out rarely seen films means fewer different films get recommended.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "Next.js", "TypeScript", "React Query", "Tailwind CSS"],
  },
  {
    slug: "vibe2value",
    title: "Vibe2Value",
    category: "Search and AI",
    summary: "Describe the creator you need in plain words, and see who fits and who sells.",
    image: "/shots/vibe2value.jpg",
    liveUrl: "https://vibe2-value-rho.vercel.app/",
    repoUrl: "https://github.com/RohitManvar/Vibe2Value",
    post: { href: "/blog/ranking-beyond-semantic-search/", title: "The Best Match Is Not Always the Best Answer" },
    role: "Full-stack AI engineer",
    timeline: "RoCathon project",
    overview:
      "A brand types what it needs in its own words, such as “affordable home decor for small apartments”. Vibe2Value searches 685 sample creators by meaning and ranks them by content fit and sales. A slider changes the balance between the two, and opening a creator shows how the score adds up.",
    challenge:
      "Keyword search needs the exact words, and creators rarely describe themselves the way a brand does. Searching by meaning solves that, but it brings a new problem. In an earlier version, “calm and minimal” put a video game creator first, only because the sales score was high.",
    solution:
      "I made relevance a gate and not only a number. A creator needs about 70% of the best match for that search, or they don’t appear. Those who pass are scored on fit and sales, 40 and 60 to start with. Creators with no sales always come last, because that is a sorting rule.",
    architecture: [
      {
        name: "Embeddings",
        detail: "A small model, MiniLM, turns each profile and search into 384 numbers. It runs inside the app.",
      },
      { name: "Search", detail: "All 685 creators are compared in memory, so the site needs no database to answer." },
      {
        name: "Ranking",
        detail: "One file decides the order: a relevance gate, fit, sales and a small bonus for the right audience.",
      },
      {
        name: "Larger catalogs",
        detail: "An optional Express API uses PostgreSQL and pgvector, with the same ranking code.",
      },
      {
        name: "Website",
        detail:
          "Next.js, with a chart of fit against sales, a shortlist to export, and links that keep the whole search.",
      },
      { name: "Tests", detail: "They cover the ranking rules and run real searches with the real model." },
    ],
    outcomes: [
      "Top sellers from the wrong niche no longer appear in the results.",
      "No AI API, no key and no usage bill.",
      "One app to run. The first version needed three services, and when one closed, the demo stopped working.",
    ],
    learnings: [
      "Similar and useful are different things. Search by meaning first, then rank by the goal.",
      "Use the simplest setup that fits the size. 685 creators don’t need a database.",
    ],
    technologies: ["TypeScript", "Next.js", "Transformers.js", "Node.js", "Express", "PostgreSQL", "pgvector", "Zod"],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
