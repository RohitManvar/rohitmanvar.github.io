import type { Screen } from "@/components/case-study/parts";

type Pair = readonly [title: string, text: string];

export type CaseStudy = {
  slug: string;
  title: string;
  /** One line for search results, llms.txt and the page description. */
  summary: string;
  lead: string;
  role: string;
  type: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  post: string;
  problem: readonly string[];
  steps: { nav: string; title: string; items: readonly Pair[]; closing: string };
  /** Three boxes in a row, then two stacked. The highlighted one holds the main logic. */
  flow: { boxes: readonly Pair[]; main: number; pair: readonly Pair[]; base: string };
  built: readonly Pair[];
  spotlight: {
    nav: string;
    title: string;
    lead: string;
    points: readonly Pair[];
    chart: { title: string; note: string; bars: readonly { name: string; value: number; label: string }[] };
    background: string;
    ink: string;
  };
  screens: readonly Screen[];
  screensNote: string;
  result: { number: string; label: string; text: string; background: string };
  learned: readonly Pair[];
  stack: readonly Pair[];
};

const screen = (name: string, height: number, title: string, text: string, alt: string): Screen => ({
  src: `/cases/${name}.webp`,
  width: 1600,
  height,
  title,
  text,
  alt,
});

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "enlyghten",
    title: "Enlyghten",
    summary: "A daily newspaper of philosophy, printed by a data pipeline that checks its own quality.",
    lead: "A daily newspaper of philosophy, printed by a data pipeline that checks its own work.",
    role: "Everything, from data to design",
    type: "Personal project",
    liveUrl: "https://philo-data-pipeline.vercel.app/",
    liveLabel: "philo-data-pipeline.vercel.app",
    repoUrl: "https://github.com/RohitManvar/Philo-data-pipeline",
    post: "/blog/messy-data-pipeline-lessons/",
    problem: [
      "Everything about the great thinkers is already online, but it is spread over hundreds of long pages. I wanted one place that gives you a new philosopher each morning, like a newspaper.",
      "The hard part was the data. Wikipedia pages are all shaped differently, and my first version guessed dates, eras and schools from the page itself. It saved Confucius in the era of “Master Kong”.",
    ],
    steps: {
      nav: "Pipeline",
      title: "How the paper gets printed",
      items: [
        ["Pick", "A hand-made list says which thinkers must always be there."],
        ["Collect", "Wikipedia gives the text and portraits. Wikidata gives dates, schools and influences."],
        ["Clean", "Text is tidied, eras are worked out from real dates, and duplicate pages are hidden."],
        ["Check", "If too much is missing, the run stops here."],
        ["Publish", "Everything is saved in one go, so readers see the old data or the new, never a mix."],
      ],
      closing: "Each source has one job, so nothing has to be guessed any more.",
    },
    flow: {
      boxes: [
        ["Sources", "Wikipedia for words and portraits, Wikidata for facts."],
        ["Python pipeline", "Collects, cleans and checks the data before anything is published."],
        ["PostgreSQL", "Keeps every thinker, with an index for searching the full text."],
      ],
      main: 1,
      pair: [
        ["FastAPI", "Search, filters, the philosopher of the day and reading lists."],
        ["Next.js", "The newspaper itself, in light and dark."],
      ],
      base: "GitHub Actions runs the pipeline every two days.",
    },
    built: [
      [
        "Data pipeline",
        "Wrote the extract, transform and load steps in Python, with waits when a source asks to slow down.",
      ],
      ["Quality checks", "Added rules that stop a poor run before it reaches readers."],
      ["Database", "Designed the PostgreSQL tables and the full-text search index."],
      ["API", "Built the FastAPI service behind search, filters and the daily pick."],
      ["Newspaper design", "Designed and built the front page, thinker pages and A to Z index."],
      ["Reading lists", "Added Google sign-in, so readers can save thinkers with their own notes."],
    ],
    spotlight: {
      nav: "Quality checks",
      title: "It stops before it prints a mistake",
      lead: "My first pipeline finished with a green tick and wrong data. Now every run has to pass four checks, or nothing is published.",
      points: [
        ["A tick is not enough", "Finished code only means nothing crashed. The checks look at the data itself."],
        ["Old data stays up", "When a check fails, readers keep the last good version."],
        [
          "Addresses don’t change",
          "A refresh updates a thinker’s page and keeps its link, so shared links still work.",
        ],
      ],
      chart: {
        title: "The least a run must have",
        note: "Share of the hand-picked thinkers, from the pipeline code.",
        bars: [
          { name: "Found at all", value: 95, label: "95%" },
          { name: "Have an era", value: 90, label: "90%" },
          { name: "Have a portrait", value: 75, label: "75%" },
          { name: "Have a school", value: 60, label: "60%" },
        ],
      },
      background: "#FFF1C9",
      ink: "#C23A10",
    },
    screens: [
      screen(
        "enlyghten-front",
        1000,
        "Front page",
        "A new philosopher leads the paper each day.",
        "Enlyghten front page with Giambattista Vico as the philosopher of the day",
      ),
      screen(
        "enlyghten-thinker",
        1000,
        "Thinker page",
        "The key facts on the left, the story on the right, and a button to save it.",
        "Enlyghten page about Socrates with his portrait, dates, era and school",
      ),
      screen(
        "enlyghten-archive",
        1000,
        "All thinkers",
        "Every name from A to Z, with a filter that works as you type.",
        "Enlyghten index of 598 philosophers in alphabetical order",
      ),
    ],
    screensNote: "Screens from the public site, taken in December 2026. Texts are adapted from Wikipedia.",
    result: {
      number: "598",
      label: "thinkers in one newspaper",
      text: "From the ancient world to today, searchable by name or idea, and refreshed without anyone pressing a button.",
      background: "#8B35B8",
    },
    learned: [
      ["Check the data, not the code", "A green tick means the code finished. It doesn’t mean the data is right."],
      ["Don’t guess facts", "Facts are better taken from structured data than read out of a page."],
    ],
    stack: [
      ["Pipeline", "Python, Wikipedia and Wikidata"],
      ["Data", "PostgreSQL"],
      ["Backend", "FastAPI"],
      ["Frontend", "Next.js, TypeScript"],
      ["Automation", "GitHub Actions, Docker"],
    ],
  },
  {
    slug: "popcorns",
    title: "PopcornS",
    summary: "Fill a bucket with films you love and get your next one, with the reason it fits.",
    lead: "Fill a bucket with films you love. Get your next one, and the reason it fits.",
    role: "Everything, from model to design",
    type: "Personal project",
    liveUrl: "https://movie-recommender-system-chi-plum.vercel.app/",
    liveLabel: "movie-recommender-system-chi-plum.vercel.app",
    repoUrl: "https://github.com/RohitManvar/PopcornS",
    post: "/blog/toy-story-recommender-bug/",
    problem: [
      "Choosing a film can take longer than watching one. Most lists show what is popular, not what is close to the films you already love, and they rarely say why.",
      "My first version had its own problem. It put everything about a film into one bag of words, so one shared first name, Andy, was enough to recommend The 40 Year Old Virgin to Toy Story fans.",
    ],
    steps: {
      nav: "How it works",
      title: "From bucket to film night",
      items: [
        ["Fill", "Add up to five films you love."],
        ["Compare", "Each one already has its 40 closest films saved."],
        ["Add up", "A film that is close to several of your picks rises to the top."],
        ["Explain", "Every match says why, like “Also directed by Pete Docter”."],
        ["Keep", "Save it to your list and tick it off after you watch it."],
      ],
      closing: "All the heavy maths is done ahead of time, so the answer appears straight away.",
    },
    flow: {
      boxes: [
        ["Film data", "About 4,800 films from the TMDB 5000 dataset."],
        ["Python model", "scikit-learn compares every pair of films on six signals."],
        ["Saved matches", "The 40 best matches for each film, kept in a data file."],
      ],
      main: 1,
      pair: [
        ["Next.js site", "Adds up the scores and writes the reason."],
        ["Artwork", "Poster and trailer links, saved so no API key is needed."],
      ],
      base: "The website runs on Vercel and needs no Python server.",
    },
    built: [
      ["Recommendation model", "Rebuilt the comparison in Python, with six signals in place of one bag of words."],
      ["Measuring it", "Wrote a test that compares the old model and the new one on the same films."],
      ["The bucket", "Designed the idea and the logic that joins several favourites."],
      [
        "Browse and search",
        "Filters by genre, decade, language and rating, kept in the address so any view can be shared.",
      ],
      ["Film pages", "Trailer, cast, similar films and a preview when a link is shared."],
      ["My list", "Saved films stay in the browser, so no account is needed."],
    ],
    spotlight: {
      nav: "The model",
      title: "Six reasons two films are alike",
      lead: "One shared word can no longer decide the result. Each kind of information is compared on its own, then counts for a fixed share.",
      points: [
        ["Story first", "Keywords, plot and genres make up most of the score."],
        ["Quality helps a little", "Well-rated films get a small boost on top."],
        ["No unknowns", "Films with fewer than 50 votes are never recommended."],
      ],
      chart: {
        title: "How much each signal counts",
        note: "Share of the match score, before the small quality boost.",
        bars: [
          { name: "Story keywords", value: 30, label: "30%" },
          { name: "Plot", value: 24, label: "24%" },
          { name: "Genres", value: 24, label: "24%" },
          { name: "Title", value: 8, label: "8%" },
          { name: "Director", value: 7, label: "7%" },
          { name: "Cast", value: 7, label: "7%" },
        ],
      },
      background: "#FFE9DF",
      ink: "#C23A10",
    },
    screens: [
      screen(
        "popcorns-bucket",
        847,
        "The bucket",
        "Pick a few favourites and watch them drop in.",
        "PopcornS bucket with Up and WALL·E picked, and more films to add below",
      ),
      screen(
        "popcorns-matches",
        941,
        "Your matches",
        "Each film shows the reason it was chosen.",
        "PopcornS matches for Up and WALL·E, led by Inside Out and Monsters, Inc., each with a reason",
      ),
      screen(
        "popcorns-browse",
        1000,
        "Browse",
        "All the films, by genre, decade, rating or language.",
        "PopcornS browse page with genre buttons and rows of film posters",
      ),
    ],
    screensNote:
      "Screens from the public site. Film data and images come from TMDB. PopcornS is not endorsed or certified by TMDB.",
    result: {
      number: "93.5%",
      label: "of films from the same series now found, up from 77.8%",
      text: "Films with fewer than 50 votes went from 30.5% of the picks to none, and the average rating of the picks rose from 5.99 to 6.75.",
      background: "#C23A10",
    },
    learned: [
      ["Measure, don’t only look", "A few numbers showed which changes really helped."],
      ["Every gain has a cost", "Leaving out rarely seen films means fewer different films get recommended."],
    ],
    stack: [
      ["Model", "Python, scikit-learn, Pandas"],
      ["Frontend", "Next.js, TypeScript, Tailwind CSS"],
      ["Data", "TMDB 5000 dataset"],
      ["Hosting", "Vercel"],
    ],
  },
  {
    slug: "vibe2value",
    title: "Vibe2Value",
    summary: "Describe the creator you need in plain words, and see who fits and who sells.",
    lead: "Describe the creator you need in plain words. See who fits, and who sells.",
    role: "Everything, from search to design",
    type: "Started at the RoCathon hackathon",
    liveUrl: "https://vibe2-value-rho.vercel.app/",
    liveLabel: "vibe2-value-rho.vercel.app",
    repoUrl: "https://github.com/RohitManvar/Vibe2Value",
    post: "/blog/ranking-beyond-semantic-search/",
    problem: [
      "A brand looks for “calm and minimal”. No creator describes themselves that way, so a keyword search finds nobody.",
      "Searching by meaning fixes that, then brings a new problem. In an earlier version, “calm and minimal” put a video game creator first, only because the sales score was so high.",
    ],
    steps: {
      nav: "How it works",
      title: "From a feeling to a ranked list",
      items: [
        ["Describe", "Type the brief in your own words."],
        ["Translate", "A small AI model turns it into 384 numbers that stand for its meaning."],
        ["Compare", "Those numbers are compared with all 685 creators."],
        ["Filter", "Anyone too far from the brief is dropped, however much they sell."],
        ["Rank", "The rest are ordered by fit and sales, and a slider sets the balance."],
      ],
      closing: "Open any creator to see exactly how the score adds up.",
    },
    flow: {
      boxes: [
        ["Next.js site", "Takes the brief and shows the ranked list with a chart."],
        ["MiniLM model", "Turns words into numbers. It runs inside the app."],
        ["Ranking", "One file decides who appears and in what order."],
      ],
      main: 2,
      pair: [
        ["In memory", "All 685 creators, ready to compare. Used by default."],
        ["pgvector", "An optional Express API with PostgreSQL, for much bigger lists."],
      ],
      base: "One app on Vercel. The first version needed three services, and when one closed, the demo stopped.",
    },
    built: [
      ["Search by meaning", "Runs the language model inside the app, so no brief is sent to an AI company."],
      ["Ranking rules", "Wrote the gate, the score and the rule for creators with no sales."],
      ["Explained scores", "Every creator shows the parts that make up the score."],
      ["Shortlist", "Save creators, compare them and export the list."],
      ["Shared searches", "The address keeps the whole search, so a link opens the same result."],
      ["Tests", "They cover the ranking rules and run real searches with the real model."],
    ],
    spotlight: {
      nav: "Ranking",
      title: "Fit opens the door. Sales set the order.",
      lead: "High sales can’t rescue a poor match any more. A creator has to be relevant before sales are even counted.",
      points: [
        ["First, a gate", "A creator needs at least 70% of the best match for that search, or they don’t appear."],
        ["Then, a score", "Fit counts for 40% and sales for 60%, until the slider is moved."],
        ["Last, a rule", "Creators with no sales always come after those with some."],
      ],
      chart: {
        title: "How the first creator scored",
        note: "Points out of 100 for “Affordable home decor for small apartments”.",
        bars: [
          { name: "Content fit", value: 39.9, label: "39.9" },
          { name: "Sales record", value: 48, label: "48.0" },
          { name: "Score", value: 87.9, label: "87.9" },
        ],
      },
      background: "#E3F4EC",
      ink: "#1F7A4D",
    },
    screens: [
      screen(
        "vibe2value-search",
        1000,
        "Search",
        "29 of the 685 creators pass the gate for this brief.",
        "Vibe2Value results for affordable home decor, with fit and sales bars and a chart",
      ),
      screen(
        "vibe2value-score",
        1000,
        "Why this creator is number 1",
        "The score is shown part by part, next to the sales and audience numbers.",
        "Vibe2Value panel explaining a score of 87.9 from content fit and sales",
      ),
    ],
    screensNote:
      "Screens from the public site. The creators are samples made for the hackathon and this project, not real people.",
    result: {
      number: "685",
      label: "creators compared on every search",
      text: "With no database, no AI API and no usage bill. Top sellers from the wrong niche no longer appear.",
      background: "#1F7A4D",
    },
    learned: [
      ["Similar is not the same as useful", "Search by meaning first, then rank by the goal."],
      ["Fit the setup to the size", "685 creators don’t need a database."],
    ],
    stack: [
      ["Frontend", "Next.js, TypeScript"],
      ["AI", "MiniLM, Transformers.js"],
      ["Optional API", "Node.js, Express, PostgreSQL, pgvector"],
      ["Hosting", "Vercel"],
    ],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
