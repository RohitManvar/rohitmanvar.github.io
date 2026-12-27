import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, SparklesIcon, BookOpenIcon, FeatherIcon } from "lucide-react";

export const DATA = {
  name: "Rohit Manvar",
  initials: "RM",
  url: "https://rohitmanvar.github.io",
  location: "Vadodara",
  locationLink: "https://www.google.com/maps/place/vadodara",
  description:
    "A Software Developer interested in\nAI, RAG, and building useful software.\nI enjoy learning new technologies,\nworking on real problems,\nand turning ideas into things that actually work.",
  summary:
    "",
  avatarUrl: "/me.jpg",

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/books", icon: BookOpenIcon, label: "Books" },
    // { href: "/philosophy", icon: FeatherIcon, label: "Philosophy" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
    // { href: "/showcase", icon: SparklesIcon, label: "Showcase" },
  ],
  contact: {
    email: "rohitmanvar.dev@gmail.com",
    tel: "+91-9662787336",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/RohitManvar",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rohit-manvar-141261216/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Linktree: {
        name: "Linktree",
        url: "https://linktr.ee/RohitManvar",
        icon: Icons.linktree,
        navbar: true,
      },

      email: {
        name: "Send Email",
        url: "mailto:rohitmanvar.dev@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  whatIWorkOn: [
    "AI & RAG Applications",
    "Backend & API Development",
    "Product Development",
    "Cloud Infrastructure & Deployment",
    "Data Pipelines",
  ],

  whyHireMe: [
    "Experience shipping production software used by consultants and clients",
    "Strong backend and database skills — FastAPI, PostgreSQL, schema design",
    "End-to-end ownership: requirements, development, testing, deployment",
    "Comfortable across the stack — from data pipelines to React frontends",
    "Cloud deployment and infrastructure experience beyond just writing code",
  ],

  productionSystems: [
    {
      title: "LFD",
      href: "https://lfd.faberinfinite.com",
      description:
        "The informational website for Faber Infinite's Lean Facility Design (LFD) Framework — walks visitors through the framework's flow, modules, and value proposition for manufacturing and operational excellence clients.",
      contributions: [
        "Built and shipped the Next.js frontend showcasing the LFD Framework's flow and information",
      ],
      tech: ["Next.js", "React", "TypeScript"],
    },
    {
      title: "LFD Cloud",
      href: "https://lfdcloud.faberinfinite.com",
      description:
        "A SaaS platform that automates the layout transformation framework, used across client sites. It has 15+ modules, including value stream mapping and layout design, and combines a RAG-based knowledge layer with real-time production metrics to cut down on manual reporting.",
      contributions: [
        "Built all 15+ modules, from PostgreSQL schemas and FastAPI endpoints to the React screens",
        "Integrated AI/RAG features on top of the core platform, improving report generation speed by 3x",
      ],
      tech: ["React", "FastAPI", "PostgreSQL", "Docker", "RAG"],
    },
    {
      title: "LFD Studio",
      href: "https://lfdstudio.faberinfinite.com",
      description:
        "The workspace layer of the LFD suite, where Lean workflows are configured and iterated on before rolling out to client teams.",
      contributions: [
        "Built the React frontend and FastAPI backend, containerized with Docker",
        "Designed the PostgreSQL data model for workflow configuration",
      ],
      tech: ["React", "FastAPI", "PostgreSQL", "Docker"],
    },
  ],

  skillGroups: [
    {
      category: "AI & Data",
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "FAISS", "RAG", "LLM Integration"],
    },
    {
      category: "Backend",
      skills: ["FastAPI", "Flask", "REST APIs", "SQLAlchemy"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "Firebase", "Supabase", "pgvector"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["Docker", "Nginx", "GitHub Actions", "CI/CD", "Linux VPS", "GCP", "AWS"],
    },
    {
      category: "Frontend & Mobile",
      skills: ["React", "Next.js", "Tailwind CSS", "Flutter"],
    },
  ],

  technicalExperience: [
    {
      company: "Faber Infinite Consulting",
      href: "https://faberinfinite.com/",
      badges: ["Full-time"],
      location: "Vadodara, India",
      title: "Software Developer",
      logoUrl: "/faber.jpg",
      start: "Jun 2026",
      end: "Present",
      bullets: [
        "Contributed to the development of LFD Cloud, LFD Studio, and Lean Facility Design (LFD) platforms, delivering automation solutions for manufacturing and operational excellence initiatives.",
        "Designed and developed scalable backend services using FastAPI and PostgreSQL, including database architecture, API development, analytics processing, and business logic implementation.",
        "Built and enhanced multiple modules including Value Stream Mapping (VSM) Automation, Risk Assessment & Recommendations, AI-powered Insights, Sustainability Management, and production analytics dashboards.",
        "Integrated AI capabilities, including LLM-based recommendations, RAG-powered knowledge retrieval, and intelligent workflow automation to improve decision-making and operational visibility.",
        "Managed production deployments and cloud infrastructure on Linux VPS environments, implementing Docker, Nginx, and CI/CD pipelines to ensure reliable releases and system scalability.",
        "Collaborated with cross-functional teams to translate business requirements into production-ready solutions, supporting the complete software lifecycle from design and development to testing and deployment.",
        "Developed data processing and reporting systems that transformed operational data into actionable insights for manufacturing, process improvement, and continuous improvement initiatives.",
      ],
      liveSystems: [
        { label: "LFD", href: "https://lfd.faberinfinite.com" },
        { label: "LFD Cloud", href: "https://lfdcloud.faberinfinite.com" },
        { label: "LFD Studio", href: "https://lfdstudio.faberinfinite.com" },
      ],
    },
    {
      company: "Faber Infinite",
      href: "https://faberinfinite.com/",
      badges: ["Internship"],
      location: "Vadodara, India",
      title: "Software Developer Intern",
      logoUrl: "/faber.jpg",
      start: "Jan 2026",
      end: "May 2026",
      bullets: [
        "Built the Value Stream Mapping (VSM) Automation Tool on LFD Studio, digitizing Lean workflows for manufacturing clients and cutting manual data entry effort by 40%.",
        "Built the React frontend and FastAPI backend for LFD Studio, containerized with Docker, improving report generation speed by 3x.",
        "Designed the PostgreSQL data model and engineered analytics logic to compute production metrics for client teams.",
        "Owned the end-to-end feature lifecycle — requirements gathering, development, testing, and deployment.",
      ],
      liveSystems: [
        { label: "LFD Studio", href: "https://lfdstudio.faberinfinite.com" },
      ],
    },
    {
      company: "Plasmid",
      href: "https://plasmid.co.in/",
      badges: ["Internship"],
      location: "Remote",
      title: "Data Science Intern",
      logoUrl: "/plasmid.jpg",
      start: "Nov 2024",
      end: "May 2025",
      bullets: [
        "Analyzed 500,000+ records across complex datasets to surface key business trends for stakeholders.",
        "Built data processing pipelines and statistical models that accelerated data extraction and improved data accuracy by 25%.",
        "Collaborated remotely with cross-functional teams to turn analysis into actionable insights that informed strategic decisions.",
      ],
    },
    {
      company: "GM EXPORTS",
      href: "",
      badges: ["Full-time"],
      location: "Rajkot",
      title: "Human Resources Assistant",
      logoUrl: "/gm2.png",
      start: "Sep 2020",
      end: "Jul 2021",
      bullets: [
        "Managed HR operations including recruitment, employee relations, and administrative tasks.",
        "Streamlined HR processes and maintained employee records.",
        "Assisted in organizing company events and training sessions."
      ],
    },
  ],
  education: [
    {
      school: "The Maharaja Sayajirao University of Baroda",
      href: "https://msubaroda.ac.in/",
      degree: "Master of Computer Applications",
      logoUrl: "/msu.jpg",
      start: "2024",
      end: "2026",
    },
    {
      school: "Atmiya Institute of Technology & Science, Rajkot",
      href: "https://atmiyauni.ac.in/",
      degree: "Bachelor of Computer Applications",
      logoUrl: "/logo.png",
      start: "2021",
      end: "2024",
    }
  ],

  projects: [
    {
      title: "Enlyghten — Data Pipeline",
      caseStudyHref: "/projects/enlyghten",
      href: "https://philo-data-pipeline.vercel.app/",
      dates: "",
      active: true,
      category: "Data Engineering",
      description:
        "Scraped and structured data on 300+ philosophers from Wikipedia — Ancient Greece to modern day — across 25+ categories. A FastAPI + PostgreSQL backend serves the data, a Next.js frontend lets you browse and filter, and a GitHub Actions workflow re-scrapes every two days to keep it fresh.",
      technologies: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Next.js",
        "Docker",
        "GitHub Actions",
      ],
      links: [
        {
          type: "Website",
          href: "https://philo-data-pipeline.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/RohitManvar/Philo-data-pipeline",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/enlyghten.png",
      video: "",
      color: "#ffffff",
      portrait: false,
    },
    {
      title: "PopcornS — Movie Recommendation",
      caseStudyHref: "/projects/popcorns",
      href: "https://movie-recommender-system-chi-plum.vercel.app/",
      dates: "",
      active: true,
      category: "Web & ML",
      description:
        "Search any movie and get instant content-based recommendations from 4,800+ films. Includes a Trending section, YouTube trailer previews, personal watchlist, and genre filters — all backed by a Python ML model served via FastAPI.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "FastAPI",
        "Python",
        "Scikit-learn",
        "React Query",
        "OMDb API",
        "TMDB API",
      ],
      links: [
        {
          type: "Website",
          href: "https://movie-recommender-system-chi-plum.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/RohitManvar/Movie-Recommender-System",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/popcorns.png",
      video: "",
      color: "#ffffff",
      portrait: false,
    },
    {
      title: "Vibe2Value",
      caseStudyHref: "/projects/vibe2value",
      href: "https://vibe2-value-rho.vercel.app/",
      dates: "",
      active: true,
      category: "Web & ML",
      description:
        "An influencer search engine built for RoCathon. Brands describe a creator vibe and get ranked results by both relevance and estimated sales potential. Powered by local AI embeddings and vector search — no external API costs.",
      technologies: [
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "pgvector",
        "Transformers.js",
        "Zod",
      ],
      links: [
        {
          type: "Website",
          href: "https://vibe2-value-rho.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/RohitManvar/Vibe2Value",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/vibe2value.png",
      video: "",
      color: "#ffffff",
      portrait: false,
    },
    {
      title: "Custom ELT Project",
      href: "https://github.com/RohitManvar/Custom-ELT-Project",
      dates: "",
      active: true,
      category: "Data Engineering",
      description:
        "A fully automated Extract, Load, Transform pipeline using Docker Compose. Spins up a source and destination PostgreSQL database, then migrates data between them using a Python script — zero manual steps after docker-compose up.",
      technologies: [
        "Python",
        "PostgreSQL",
        "Docker",
        "Docker Compose",
        "pg_dump",
        "psql",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/RohitManvar/Custom-ELT-Project",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/elt_pipeline.png",
      video: "",
      color: "#ffffff",
      portrait: false,
    },
    {
      title: "D.Ops",
      href: "https://d-ops.vercel.app/",
      dates: "",
      active: true,
      category: "Web",
      description:
        "A daily operations workspace. Plan projects with advanced Gantt charts, author rich documents, and manage sprints with a seamless, responsive UI. Built with React 19, Vite, and Supabase for real-time data sync and secure authentication.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Supabase",
      ],
      links: [
        {
          type: "Website",
          href: "https://d-ops.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/RohitManvar/D.Ops",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/d.ops.png",
      video: "",
      color: "#ffffff",
      portrait: false,
    },
    {
      title: "BookNest",
      href: "https://drive.google.com/file/d/1YnKJn6uTOcQwPDmiJw1CnP1YSrEdlKIL/view?usp=drive_link",
      dates: "",
      active: true,
      category: "Mobile",
      description:
        "A personal digital library app for Android. Browse, read, and organize e-books with a clean Material Design UI. Built with Flutter and Firebase for real-time sync and authentication.",
      technologies: [
        "Flutter",
        "Dart",
        "Firebase",
        "Supabase",
      ],
      links: [
        {
          type: "Flutter Application",
          href: "https://drive.google.com/file/d/19QJQ1gI8E0FNmOS9rRWkAVb1K7ZV_FDH/view?usp=drive_link",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/RohitManvar/BookNestFlutter",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/booknest.jpg",
      video: "",
      color: "#ffffff",
      portrait: true,
    },
    {
      title: "Weatherly",
      href: "https://github.com/RohitManvar/Weatherly",
      dates: "",
      active: true,
      category: "Web",
      description:
        "Search any city and get live weather data — temperature, humidity, wind speed, and conditions — in real time. Built as a Java web app using JSP and Servlets with an external weather API.",
      technologies: [
        "JSP",
        "Servlet",
        "JavaScript",
        "JAVA",
        "API integration",
        "NetBeans",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/RohitManvar/Weatherly",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/weatherly.png",
      video: "",
      color: "#ffffff",
      portrait: false,
    },
  ],
  philosophers: [
    {
      name: "Krishna",
      era: "Bhagavad Gita, ancient India",
      work: "Bhagavad Gita",
      coreIdea:
        "Do the work that is yours to do, fully — but release your grip on what it earns you.",
      // DRAFT — replace with your own reflection.
      perspective:
        "The setting is what makes it land: Arjuna freezes on a battlefield, and the whole text is a conversation about acting when you're uncertain and the stakes are real. Karma yoga — act without attachment to the fruit of the action — sounds like detachment until you sit with it, and then it reads as the opposite. It isn't about caring less; it's about not letting the outcome decide whether the effort was worth making. That reframed how I approach work I can't control the reception of.",
    },
    {
      name: "Buddha",
      era: "Buddhism, around the 5th century BCE",
      work: "The Dhammapada",
      coreIdea: "Suffering grows from clinging. Loosen the grip, and walk the middle way.",
      // DRAFT — replace with your own reflection.
      perspective:
        "He lived both extremes, first in comfort and then in harsh self-denial, and found that neither led to peace. What he taught instead was the Middle Way. It starts small: notice the wanting behind the discomfort before you act on it. It sits close to Krishna's idea, because both ask you to act fully and let go of what you were hoping to get.",
    },
    {
      name: "Marcus Aurelius",
      era: "Stoicism, 121–180 CE",
      work: "Meditations",
      coreIdea:
        "You don't control what happens to you — only how you respond. Everything else is noise.",
      // DRAFT — replace with your own reflection.
      perspective:
        "I read this during a stretch where I was frustrated by things completely outside my control — delays, other people's decisions, outcomes I couldn't influence. Aurelius wasn't writing for an audience; these were private notes to himself, which is why they land differently. The idea that discipline over your own reaction is the only real freedom you have reframed a lot of my day-to-day frustration. I still fail at it constantly, but I notice the failing now, which is new.",
    },
    {
      name: "Friedrich Nietzsche",
      era: "Existentialism, 1844–1900",
      work: "Thus Spoke Zarathustra",
      coreIdea:
        "Don't inherit your values — examine them, and have the courage to build your own.",
      // DRAFT — replace with your own reflection.
      perspective:
        "This one was harder to sit with. Zarathustra isn't a comfortable read — it keeps pushing back on the idea that following convention or received wisdom is enough. What stayed with me wasn't any single line but the discomfort of asking 'do I actually believe this, or did I just absorb it?' about things I'd never questioned — career choices, what counts as success, what I owe other people versus myself.",
    },
    {
      name: "Osho",
      era: "20th century, spiritual teacher",
      work: "The Book of Man, The Book of Women, Creativity, Maturity",
      coreIdea:
        "Maturity isn't age — it's the willingness to be exactly where you are without pretending otherwise.",
      // DRAFT — replace with your own reflection.
      perspective:
        "I came to Osho through curiosity about the spiritual-awareness side of things I mentioned growing up with, and stayed because his writing on maturity and creativity is oddly practical — less mysticism, more direct observation about why people perform confidence, hide uncertainty, or chase validation instead of just doing the work they care about. It's shaped how I think about building things: less about looking finished, more about being honest about what stage something is actually at.",
    },
  ],
  books: [
    {
      theme: "Self-Improvement / Personal Growth",
      books: [
        {
          title: "The Alchemist",
          author: "Paulo Coelho",
          number: 1,
          cover: "https://covers.openlibrary.org/b/id/15121528-L.jpg",
          genre: "Self-Improvement",
          view: "Read this during a time when I kept second-guessing every decision. The line 'when you want something, all the universe conspires to help you achieve it' felt almost too on-the-nose. Still think about it.",
        },
        {
          title: "Ikigai",
          author: "Francesc Miralles and Hector Garcia",
          number: 2,
          cover: "https://covers.openlibrary.org/b/id/15147241-L.jpg",
          genre: "Self-Improvement",
          view: "I drew the four circles on paper while reading this. The overlap in the middle felt less like a concept and more like a challenge. Still working on it, honestly.",
        },
        {
          title: "The Art of Being Alone",
          author: "Renuka Gavrani",
          number: 3,
          cover: "https://covers.openlibrary.org/b/id/15052166-L.jpg",
          genre: "Self-Improvement",
          view: "I used to fill every quiet moment with noise. This book made me sit with the discomfort of silence instead of running from it. Took a while to actually get there.",
        },
        {
          title: "The Power of Subconscious Mind",
          author: "Dr Joseph Murphy",
          number: 4,
          cover: "https://covers.openlibrary.org/b/id/15146952-L.jpg",
          genre: "Self-Improvement",
          view: "Went in skeptical. Came out genuinely trying to catch my own self-doubt before it spirals. Whether it's psychology or something else — the reframing actually works.",
        },
        {
          title: "Manifest",
          author: "Roxie Nafousi",
          number: 5,
          cover: "https://covers.openlibrary.org/b/id/13162460-L.jpg",
          genre: "Self-Improvement",
          view: "The part about self-sabotage hit harder than expected. I kept putting big goals off because some part of me didn't believe I deserved them. This book called that out directly.",
        },
        {
          title: "Meditations",
          author: "Marcus Aurelius",
          number: 11,
          cover: "https://covers.openlibrary.org/b/isbn/9780812968255-L.jpg",
          genre: "Self-Improvement",
        },
        {
          title: "Think and Grow Rich",
          author: "Napoleon Hill",
          number: 12,
          cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
          genre: "Self-Improvement",
        },
      ],
    },
    {
      theme: "Productivity / Skills / Social Skills",
      books: [
        {
          title: "The Art of Dealing with People",
          author: "Les Giblin",
          number: 6,
          cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRebmDk62APYb7zRnGjj42LUzRbBcWFDpEWVouZNOvUyQb-m51sP3iPaocNBnFWa_kGFTizQn7fSkXMhDqpF2MmtLsndBSh5RJDaN9RrbdpZA&s=10",
          genre: "Productivity",
          view: "I'm naturally quiet in groups. This didn't teach me to fake being outgoing — it helped me understand what people actually need when they talk. Listening differently changed more than I expected.",
        },
      ],
    },
    {
      theme: "Biography",
      books: [
        {
          title: "Biography of Abraham Lincoln",
          author: "Swami Sachchidanand",
          number: 7,
          cover: "https://covers.openlibrary.org/b/id/7117697-L.jpg",
          genre: "Biography",
          view: "Lost elections, lost friends, battled depression — and still kept going. I read this during a rough patch and felt embarrassed for wanting to give up so quickly.",
        },
      ],
    },
    {
      theme: "Fiction",
      books: [
        {
          title: "Kafan",
          author: "Premchand",
          number: 8,
          cover: "https://covers.openlibrary.org/b/id/15126939-L.jpg",
          genre: "Fiction",
          view: "A father and son sit outside while a woman dies inside. They feel nothing. Premchand doesn't explain or judge — he just shows you. I finished it and sat quietly for a bit.",
        },
        {
          title: "Usne Kaha Tha",
          author: "Chandradhar Sharma Guleri",
          number: 9,
          cover: "/covers/usne-kaha-tha.jpg",
          genre: "Fiction",
          view: "A love story told almost entirely through restraint. The ending doesn't announce itself — it just lands. Read it twice in the same sitting without meaning to.",
        },
        {
          title: "Odyssey",
          author: "Homer",
          number: 13,
          cover: "https://covers.openlibrary.org/b/isbn/9780143039952-L.jpg",
          genre: "Fiction",
        },
        {
          title: "Iliad",
          author: "Homer",
          number: 14,
          cover: "https://covers.openlibrary.org/b/id/14546467-L.jpg",
          genre: "Fiction",
        },
        {
          title: "Thus Spoke Zarathustra",
          author: "Friedrich Nietzsche",
          number: 15,
          cover: "https://covers.openlibrary.org/b/id/1017466-L.jpg",
          genre: "Fiction",
        },
        {
          title: "Days at the Morisaki Bookshop",
          author: "Satoshi Yagisawa",
          number: 24,
          cover: "https://covers.openlibrary.org/b/id/13482084-L.jpg",
          genre: "Fiction",
        },
        {
          title: "Hamlet",
          author: "William Shakespeare",
          number: 25,
          cover: "https://covers.openlibrary.org/b/id/8281954-L.jpg",
          genre: "Fiction",
        },
      ],
    },
    {
      theme: "Non-Fiction",
      books: [
        {
          title: "The Book of Man",
          author: "Osho",
          number: 16,
          cover: "https://covers.openlibrary.org/b/id/5274814-L.jpg",
          genre: "Non-Fiction",
        },
        {
          title: "The Book of Women",
          author: "Osho",
          number: 17,
          cover: "https://covers.openlibrary.org/b/isbn/9780307392909-L.jpg",
          genre: "Non-Fiction",
        },
        {
          title: "Creativity",
          author: "Osho",
          number: 18,
          cover: "https://covers.openlibrary.org/b/id/175721-L.jpg",
          genre: "Non-Fiction",
        },
        {
          title: "Maturity",
          author: "Osho",
          number: 19,
          cover: "https://covers.openlibrary.org/b/id/175757-L.jpg",
          genre: "Non-Fiction",
        },
      ],
    },
    {
      theme: "Novel",
      books: [
        {
          title: "An Inspector Calls",
          author: "J. B. Priestley",
          number: 10,
          cover: "https://archive.org/download/bmshri.inspectorcalls0000jbpr/page/cover_w500_h500.jpg",
          genre: "Novel",
          view: "Each character finds a way to avoid responsibility. Reading it, I kept catching myself doing the same mental gymnastics they do. That was uncomfortable in a good way.",
        },
        {
          title: "Samsara: Enter the Valley of the Gods",
          author: "Saksham Garg",
          number: 20,
          cover: "https://covers.openlibrary.org/b/id/15152518-L.jpg",
          genre: "Novel",
        },
        {
          title: "Pride and Prejudice",
          author: "Jane Austen",
          number: 21,
          cover: "https://covers.openlibrary.org/b/id/14348537-L.jpg",
          genre: "Novel",
        },
        {
          title: "Wuthering Heights",
          author: "Emily Brontë",
          number: 22,
          cover: "https://covers.openlibrary.org/b/id/12818862-L.jpg",
          genre: "Novel",
        },
        {
          title: "Adventures of Huckleberry Finn",
          author: "Mark Twain",
          number: 23,
          cover: "https://covers.openlibrary.org/b/id/8157718-L.jpg",
          genre: "Novel",
        },
      ],
    },
  ],
} as const;
