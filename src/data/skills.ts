export type Skill = {
  name: string;
  /** Result, last step and drawings; dark enough for text on white and on the tint. */
  color: string;
  /** Panel background. */
  tint: string;
  /** The one-line result shown before the row is opened. */
  proof: string;
  where: string;
  href?: string;
  problem: string;
  /** How it was built, in order. */
  steps: { title: string; text: string }[];
  result: string;
  tools: string[];
  code?: string;
};

/** Every claim here comes from the résumé data, the case studies or the project's own code. */
export const SKILLS: Skill[] = [
  {
    name: "RAG and LLM features",
    color: "#C23A10",
    tint: "#FFE9DF",
    proof: "Reports made 3x faster",
    where: "LFD Cloud",
    href: "https://lfdcloud.faberinfinite.com",
    problem: "Consultants were writing reports by hand, from knowledge in one place and production numbers in another.",
    steps: [
      { title: "Retrieve", text: "A knowledge layer finds the material that matters for the question." },
      { title: "Add live data", text: "Real-time production metrics from PostgreSQL go in beside it." },
      { title: "Generate", text: "The language model answers from that context, not from memory." },
    ],
    result: "Report generation is 3x faster, with less manual reporting for client teams.",
    tools: ["RAG", "LLM integration", "FastAPI", "PostgreSQL", "React", "Docker"],
  },
  {
    name: "Semantic search",
    color: "#8B35B8",
    tint: "#F5E9FB",
    proof: "685 creators, searched by meaning",
    where: "Vibe2Value",
    href: "/projects/vibe2value/",
    problem:
      "Brands describe a creator as “calm” or “minimal”. Keyword search finds nothing, because nobody writes that.",
    steps: [
      {
        title: "Embed",
        text: "A small model, MiniLM, turns every profile and search into 384 numbers. It runs locally.",
      },
      {
        title: "Find",
        text: "All 685 creators are compared with the search, and weak matches are dropped. For bigger lists, pgvector does it.",
      },
      {
        title: "Re-rank",
        text: "The score starts at 40% fit and 60% sales, and a slider changes it. Creators with no sales come last.",
      },
    ],
    result: "One search balances fit and sales, explains every rank, and pays for no AI API.",
    tools: ["Embeddings", "Transformers.js", "TypeScript", "Next.js", "pgvector", "PostgreSQL"],
    code: "https://github.com/RohitManvar/Vibe2Value",
  },
  {
    name: "Backend and databases",
    color: "#1F7A4D",
    tint: "#E2F4E9",
    proof: "40% less manual data entry",
    where: "iVSM",
    href: "https://ivsm.faberinfinite.com",
    problem: "Lean teams drew value stream maps by hand and typed the same process data again and again.",
    steps: [
      { title: "Model", text: "A PostgreSQL schema holds the process data once, for every screen that needs it." },
      { title: "Calculate", text: "Analytics logic works out the production metrics on the server." },
      { title: "Serve", text: "FastAPI endpoints feed the React app that draws the map." },
    ],
    result: "Manual data entry fell by 40% for manufacturing clients.",
    tools: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "REST APIs"],
  },
  {
    name: "Data pipelines",
    color: "#5F7300",
    tint: "#F0F4D8",
    proof: "Refreshes itself every two days",
    where: "Enlyghten",
    href: "/projects/enlyghten/",
    problem: "Wikipedia pages on philosophers are all shaped differently, and they keep changing.",
    steps: [
      {
        title: "Extract",
        text: "Python collects nearly 600 thinkers from Wikipedia and Wikidata. A page it can’t use is skipped.",
      },
      { title: "Transform", text: "Text is cleaned, eras are worked out from real dates, and duplicates are hidden." },
      { title: "Load", text: "Quality checks run first. Then everything is published at once, or nothing is." },
    ],
    result: "GitHub Actions runs it every two days without me. A FastAPI service and a website read from it.",
    tools: ["Python", "Wikidata", "PostgreSQL", "GitHub Actions", "FastAPI", "Docker"],
    code: "https://github.com/RohitManvar/Philo-data-pipeline",
  },
  {
    name: "Machine learning",
    color: "#B8256E",
    tint: "#FCE6F0",
    proof: "Finds 93.5% of a film’s sequels",
    where: "PopcornS",
    href: "/projects/popcorns/",
    problem: "“What should I watch next?” needs films that are truly similar, not only popular.",
    steps: [
      { title: "Describe", text: "Each film gets six signals: keywords, plot, genres, title, director and cast." },
      { title: "Compare", text: "Scikit-learn measures how close two films are on each signal, then adds them up." },
      { title: "Serve", text: "The scores are worked out ahead of time, so the site needs no Python server." },
    ],
    result:
      "Films from the same series now show up in the top 10 93.5% of the time, up from 77.8% in my first version.",
    tools: ["Python", "Scikit-learn", "Pandas", "Next.js", "TypeScript"],
    code: "https://github.com/RohitManvar/PopcornS",
  },
  {
    name: "Linux servers and deployment",
    color: "#A05A00",
    tint: "#FFF1CF",
    proof: "I’m the server admin",
    where: "Faber Infinite",
    href: "#work",
    problem: "Software only helps a factory when it is running, and stays running after each update.",
    steps: [
      { title: "Manage", text: "As admin, I look after the Linux servers and the infrastructure the apps run on." },
      { title: "Host", text: "Docker packages each app, and Nginx sends every visitor to the right one." },
      { title: "Release", text: "CI/CD pipelines ship each update to the servers." },
    ],
    result: "Three systems run live for clients, and I handle them from requirements to servers.",
    tools: ["Linux", "VPS", "Docker", "Nginx", "CI/CD", "GitHub Actions", "GCP", "AWS"],
  },
];

export const MORE_TOOLS = "FAISS, NumPy, TensorFlow, Flask, MySQL, Supabase, Firebase, Tailwind CSS and Flutter";
