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
    summary: "A search engine for brands. It finds creators by meaning, then ranks them by who is likely to sell.",
    image: "/shots/vibe2value.jpg",
    liveUrl: "https://vibe2-value-rho.vercel.app/",
    repoUrl: "https://github.com/RohitManvar/Vibe2Value",
    post: { href: "/blog/ranking-beyond-semantic-search/", title: "The Best Match Is Not Always the Best Answer" },
    role: "Full-stack AI engineer",
    timeline: "RoCathon project",
    overview:
      "A brand types what it wants in its own words, such as “affordable home decor for small apartments”. Vibe2Value searches 685 creators by meaning and ranks them by fit and expected sales together. Each part of the score is returned separately, so you can see why someone is first.",
    challenge:
      "Keyword search needs the exact words, and creators rarely describe themselves the way a brand does. Searching by meaning solves that, but it only answers “who talks about this?” A brand also needs to know who can sell it.",
    solution:
      "I split the search into two steps. First, find the closest creators in meaning, five times more than needed. Then score them again with 40% for meaning and 60% for expected sales, plus a small bonus when the audience fits the brand. Creators with no recent sales always come after those who have some.",
    architecture: [
      {
        name: "Embeddings",
        detail: "A small model, MiniLM, turns each profile into 384 numbers. It runs locally, with no API key.",
      },
      {
        name: "Vector search",
        detail: "pgvector keeps the numbers in PostgreSQL, so one query searches by meaning and filters by platform.",
      },
      {
        name: "Ranking",
        detail: "Meaning, expected sales and audience fit become one score. The sales figures come with the dataset.",
      },
      { name: "API", detail: "Node.js and Express serve the search, and Zod checks every request." },
      {
        name: "Evaluation",
        detail: "A script runs five searches and checks that nobody without sales ranks above someone with sales.",
      },
    ],
    outcomes: [
      "685 creators can be searched in plain language.",
      "No paid AI service, so a search costs nothing in API fees.",
      "The sales rule is now part of the sort order, so a high score can’t break it.",
    ],
    learnings: [
      "Similar and useful are different things. Search by meaning first, then rank by the goal.",
      "The 40 and 60 are my judgement. To know if they are right, people would need to mark the good results.",
    ],
    technologies: ["TypeScript", "Node.js", "Express", "PostgreSQL", "pgvector", "Transformers.js", "Zod"],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
