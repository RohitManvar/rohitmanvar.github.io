/** Copy for the interactive parts of the home page. */

/** Hero: "Rohit Manvar is a …" */
export const FACES = [
  {
    name: "builder",
    bg: "#2450E6",
    fg: "#FFFFFF",
    dim: "#A9BBF7",
    pillBg: "#FFFFFF",
    pillFg: "#15171C",
    text: "I’m a software developer at Faber Infinite in Vadodara, India. I build AI features, backends and data pipelines for manufacturing teams.",
    go: "Email me",
    href: "mailto:rohitmanvar.dev@gmail.com",
  },
  {
    name: "reader",
    bg: "#FFE3D6",
    fg: "#15171C",
    dim: "#B26A4C",
    pillBg: "#15171C",
    pillFg: "#FFFFFF",
    text: "There are 25 books on my shelf, from Meditations to Kafan. I write down what stays with me.",
    go: "See my books",
    href: "#books",
  },
  {
    name: "thinker",
    bg: "#10131C",
    fg: "#FFFFFF",
    dim: "#737C92",
    pillBg: "#FFFFFF",
    pillFg: "#15171C",
    text: "“I’m exerting myself to escape the same mind that traps me.”",
    go: "Read my philosophy",
    href: "/philosophy/",
  },
];

/** About: the path slider. */
export const STOPS = [
  {
    year: "2021",
    line: "I start learning how software is built.",
    place: "Bachelor of Computer Applications, Atmiya University",
    bg: "#FFE3D6",
    fg: "#15171C",
  },
  {
    year: "2024",
    line: "I analyze 500,000+ records as a data science intern.",
    place: "Plasmid, remote, while starting my master’s at MSU of Baroda",
    bg: "#B9C6F5",
    fg: "#15171C",
  },
  {
    year: "2026",
    line: "I build the software that manufacturing teams work with.",
    place: "Faber Infinite, Vadodara",
    bg: "#2450E6",
    fg: "#FFFFFF",
  },
];

/** About: the sentence visitors can change. */
export const SENTENCE = {
  what: { color: "#2450E6", words: ["AI features", "backends", "data pipelines", "web apps"] },
  tool: { color: "#C23A10", words: ["Python", "FastAPI", "PostgreSQL", "React", "Docker"] },
  read: { color: "#2450E6", words: ["philosophy", "fiction", "old epics"] },
};

/** "Go on, ask me something." */
export const QUESTIONS = [
  {
    text: "What do you do now?",
    answer: "I build AI features, backends and data pipelines for manufacturing teams.",
    go: "See the work",
    href: "#work",
  },
  {
    text: "How did you get into this?",
    answer:
      "I’ve always been curious about how things work. So I studied computer applications, and kept going to a master’s.",
    go: "Read about me",
    href: "#story",
  },
  {
    text: "What excites you?",
    answer: "Data engineering, AI, and turning slow processes into software that just runs.",
    go: "Read my blog",
    href: "/blog/",
  },
  {
    text: "What do you build with?",
    answer: "Mostly Python, FastAPI, PostgreSQL, React, Next.js, Docker and RAG.",
    go: "View my GitHub",
    href: "https://github.com/RohitManvar",
  },
  {
    text: "What do you read?",
    answer: "25 books on my shelf so far, from Meditations to Kafan. I write down what stays with me.",
    go: "See my books",
    href: "/books/",
  },
  {
    text: "Can we talk?",
    answer: "Yes. Tell me what your team is still doing by hand.",
    go: "Email me",
    href: "mailto:rohitmanvar.dev@gmail.com",
  },
];
