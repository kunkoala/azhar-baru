// Project and case-study content. Each entry renders a card on /projects;
// entries with `sections` also get a detail page at /projects/[slug].

import type { ExternalLink } from "./profile";

export type ProjectStatus =
  | "Ongoing"
  | "Completed"
  | "Hackathon prototype"
  | "Not completed";

export interface ProjectSection {
  heading: string;
  body?: string;
  items?: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  /** Where the work happened, e.g. "DLR" or a hackathon name. Shown as subtitle/chip. */
  context: string;
  period: string;
  status?: ProjectStatus;
  summary: string;
  achievements?: string[];
  role?: string;
  technologies: string[];
  links?: ExternalLink[];
  image?: ProjectImage;
  sections?: ProjectSection[];
  /** Featured projects appear on the homepage and at the top of /projects. */
  featured: boolean;
}

const confidentialityNote: ProjectSection = {
  heading: "Note",
  body: "This is research software at DLR. Data, internal material and source code are not public, so this page only describes my own contributions.",
};

export const projects: Project[] = [
  {
    slug: "emfreihafen",
    title: "EmFreiHafen",
    context: "German Aerospace Center (DLR)",
    period: "2024 – Present",
    status: "Ongoing",
    summary:
      "Interactive scientific visualization application for exploring harbor energy-system scenarios.",
    role: "Working student software engineer. I manage implementation, architectural decisions, development planning, issue tracking and progress reporting for the project.",
    technologies: ["TypeScript", "React", "Lit", "amCharts", "OpenLayers", "PixiJS"],
    featured: true,
    sections: [
      {
        heading: "Contributions",
        items: [
          "Interactive dashboards",
          "Multidimensional data visualization",
          "Scenario exploration",
          "Geospatial visualization",
          "Reusable visualization components",
          "Integration with an existing research visualization architecture",
        ],
      },
      {
        heading: "Case study: procedural 2.5D harbor visualization",
        body: "An interactive isometric harbor view rendered with PixiJS. The layout is generated procedurally and deterministically: the same input always produces the same harbor.",
        items: [
          "Voronoi partitioning of the harbor area",
          "A* pathfinding",
          "Constrained building placement",
          "Deterministic procedural generation",
          "Spatial visualization",
          "Integration tests",
        ],
      },
      confidentialityNote,
    ],
  },
  {
    slug: "esid",
    title: "ESID",
    context: "German Aerospace Center (DLR)",
    period: "2024 – Present",
    status: "Ongoing",
    summary:
      "Contributions to an existing scientific visualization platform for pandemic research.",
    role: "Working student software engineer, extending features of the existing platform.",
    technologies: ["TypeScript", "React", "amCharts", "OpenLayers"],
    links: [{ label: "ESID on GitHub", href: "https://github.com/DLR-SC/ESID" }],
    featured: true,
    sections: [
      {
        heading: "Contributions",
        items: [
          "Configurable thresholds",
          "Interactive chart enhancements",
          "Relative metrics",
          "PDF and map export",
        ],
      },
      confidentialityNote,
    ],
  },
  {
    slug: "3d-football-analytics",
    title: "3D Football Analytics",
    context: "AWS World Sports Innovation Cup 2026",
    period: "May 2026",
    status: "Hackathon prototype",
    achievements: ["Students' Vote Winner", "Top 14 of 700+ teams"],
    summary:
      "Interactive 3D replay and analytics prototype for football player movement and performance.",
    role: "Team member. I worked mainly on the replay dashboard and the skeleton data pipeline.",
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Three.js",
      "React Three Fiber",
      "Python",
      "pandas",
      "AWS S3",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/hudaif747/bearcast-awsbundesliga",
      },
    ],
    featured: true,
    sections: [
      {
        heading: "Architecture",
        body: "A Python pipeline joins match event data with 21-joint skeletal tracking data (parquet) and exports per-match replay windows as JSON. The Next.js app streams those windows from S3 using HTTP range requests and renders them with Three.js.",
      },
      {
        heading: "What I built",
        items: [
          "Processing of skeletal tracking data into replay-ready animation windows",
          "3D skeleton player rendering, pitch rendering and camera handling",
          "Replays synchronized with event and analytics data",
          "Interactive event timeline",
          "Frame-by-frame KPIs for head scanning, pressure readiness and kicking mechanics",
        ],
      },
    ],
  },
  {
    slug: "bearcast",
    title: "Bearcast",
    context: "TEQYARD KI SportHack 2025",
    period: "Nov 2025",
    status: "Hackathon prototype",
    achievements: ["2nd Place"],
    summary:
      "AI analytics dashboard that answers natural-language questions about historical ticket sales and forecasts for upcoming games.",
    role: "Team member. I worked mainly on the dashboard frontend.",
    technologies: [
      "TypeScript",
      "Next.js",
      "Vercel AI SDK",
      "Recharts",
      "Python",
      "Prophet",
      "CatBoost",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/hudaif747/forecast-bear",
      },
    ],
    featured: true,
    sections: [
      {
        heading: "Overview",
        body: "Built at the TEQYARD KI SportHack for the Grizzlys Wolfsburg challenge. The dashboard combines historical ticket sales with forecasting models so staff can ask questions in plain language and get charts back.",
      },
      {
        heading: "Areas",
        items: [
          "LLM chat that picks the relevant dataset for a question",
          "Chart generation from the query intent",
          "Historical data analysis and forecasting views",
        ],
      },
    ],
  },
  {
    slug: "project-irpg",
    title: "ProjectIRPG",
    context: "Personal project",
    period: "Ongoing",
    status: "Ongoing",
    summary:
      "An original dark fantasy action RPG in Unreal Engine 5 and C++ in active development",
    technologies: ["Unreal Engine 5", "C++"],
    featured: true,
  },
  {
    slug: "voicebot-st-gallen",
    title: "Voicebot St. Gallen",
    context: "START Hack 2024, St. Gallen",
    period: "Mar 2024",
    status: "Hackathon prototype",
    summary:
      "Voicebot prototype for the Canton of St. Gallen that answers citizen questions over the phone, built as a team",
    role: "Team member.",
    technologies: [
      "Python",
      "Node.js",
      "Twilio",
      "Azure Speech",
      "OpenAI API",
      "FAISS",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/kunkoala/HACKATHON_Canton_Okegaz",
      },
    ],
    featured: false,
    sections: [
      {
        heading: "How it works",
        body: "A Twilio media stream carries the call audio to a Node.js server. Azure Speech handles speech processing. Answers come from an OpenAI model grounded in the canton's FAQ content, retrieved with OpenAI embeddings and a FAISS index (retrieval-augmented generation). When nothing relevant is found, the bot refers the caller to the general hotline.",
      },
    ],
  },
  {
    slug: "liga-minggu",
    title: "Liga Minggu",
    context: "Personal community project",
    period: "Nov 2025",
    status: "Ongoing",
    summary:
      "Full-stack futsal management platform for the Indonesian student community in Braunschweig.",
    technologies: [
      "TypeScript",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "Vitest",
      "Docker",
    ],
    links: [
      { label: "Website", href: "https://ligaminggu-ppibs.azharfr.me/" },
      { label: "Repository", href: "https://github.com/kunkoala/lets-play-futsal" },
    ],
    featured: false,
    sections: [
      {
        heading: "Features",
        items: [
          "Match organization with check-in, match clock and live scoring",
          "Team balancing by position and season rating",
          "Player statistics and leaderboard",
          "Community management",
        ],
      },
    ],
  },
  {
    slug: "sensus-ppi-jerman",
    title: "Sensus PPI Jerman",
    context: "PPI Jerman",
    period: "2023 – 2024",
    summary:
      "Nationwide census platform for the Indonesian student community in Germany. I coordinated its development as head of the IT department.",
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "tRPC",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "GitHub Actions",
    ],
    featured: false,
  },
  {
    slug: "univy",
    title: "UNIVY",
    context: "Personal learning project",
    period: "2024",
    status: "Not completed",
    summary:
      "Study-assistant experiment for turning lecture PDFs into notes and flashcards. Not finished; I used it to learn PDF parsing, RAG and desktop app packaging.",
    technologies: ["Python", "FastAPI", "LightRAG", "Docling", "React", "Tauri"],
    featured: false,
  },
  {
    slug: "iconic-2024",
    title: "ICONIC 2024 Website",
    context: "PPI Jerman",
    period: "2024",
    status: "Completed",
    summary: "Event website for ICONIC 2024. Frontend development.",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS"],
    links: [
      { label: "Website", href: "https://iconic24.ppijerman.org" },
      { label: "Repository", href: "https://github.com/ppijerman/iconic-24" },
    ],
    image: {
      src: "/projects/iconic.png",
      alt: "ICONIC 2024 website landing page",
      width: 909,
      height: 719,
    },
    featured: false,
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function hasDetailPage(project: Project): boolean {
  return Boolean(project.sections?.length || project.image);
}
