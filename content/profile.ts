// Single source of truth for personal, experience, skills and education content.
// Edit here; pages and metadata read from these exports.

export interface ExternalLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Azhar Rahadian",
  title: "Software Engineer",
  focus: "Scientific Visualization, Interactive Graphics & AI Applications",
  location: "Braunschweig, Germany",
  nationality: "Indonesian",
  email: "azharffrahadian@gmail.com",
  siteUrl: "https://profile.azharfr.me",
  // Used for <meta name="description"> and social cards.
  metaDescription:
    "Azhar Rahadian, software engineer in Braunschweig, Germany. Working student at the German Aerospace Center (DLR) building interactive scientific visualization. Interested in computer graphics, game development, AI applications and performance engineering.",
} as const;

/** "What I'm doing now" lines on the homepage. Keep current. */
export const now: { label: string; text: string; href?: string }[] = [
  {
    label: "Work",
    text: "Building EmFreiHafen at DLR: interactive visualization for harbor energy-system research.",
    href: "/projects/emfreihafen",
  },
  {
    label: "Game dev",
    text: "ProjectIRPG, a dark fantasy action RPG in Unreal Engine 5 and C++.",
  },
  {
    label: "Community",
    text: "Liga Minggu, a futsal manager for the Indonesian student community in Braunschweig.",
    href: "/projects/liga-minggu",
  },
  {
    label: "Study",
    text: "Business Information Systems at TU Braunschweig.",
  },
];

export const links: ExternalLink[] = [
  { label: "GitHub", href: "https://github.com/kunkoala" },
  { label: "LinkedIn", href: "https://linkedin.com/in/azharfr" },
  { label: "Email", href: `mailto:${profile.email}` },
];

export const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "C1" },
  { name: "German", level: "C1" },
];

export const interests = [
  "Real-time computer graphics",
  "GPU technologies",
  "Game development",
  "Software architecture",
  "Performance engineering",
  "Artificial intelligence",
  "Music composition for games and films",
];

export interface WorkGroup {
  /** Optional sub-heading, e.g. a project name. */
  title?: string;
  /** Slug in content/projects.ts; links the sub-heading. */
  project?: string;
  items: string[];
}

export interface Role {
  title: string;
  period?: string;
  groups: WorkGroup[];
  technologies?: string[];
}

export interface Experience {
  organization: string;
  /** Second line under the organization, e.g. institute or legal name. */
  detail?: string;
  location?: string;
  kind: "work" | "volunteer";
  roles: Role[];
}

export const experience: Experience[] = [
  {
    organization: "German Aerospace Center (DLR)",
    detail: "Institute of Software Technology",
    location: "Braunschweig",
    kind: "work",
    roles: [
      {
        title: "Working Student Software Engineer",
        period: "Sep 2024 – Present",
        groups: [
          {
            title: "EmFreiHafen",
            project: "emfreihafen",
            items: [
              "Own implementation, architecture decisions, planning, issue tracking and progress reporting.",
              "Interactive dashboards for energy-system research: charts, multidimensional data, scenario exploration and maps.",
              "Procedurally generated 2.5D isometric harbor in PixiJS: Voronoi partitioning, A* pathfinding, constrained building placement, deterministic generation, integration tests.",
            ],
          },
          {
            title: "ESID",
            project: "esid",
            items: [
              "Extending a visualization platform for pandemic research: configurable thresholds, chart interactions, relative metrics, PDF and map export.",
            ],
          },
          {
            title: "Architecture",
            items: [
              "Evaluating frontend frameworks, Web Components and architecture approaches.",
            ],
          },
        ],
        technologies: [
          "TypeScript",
          "React",
          "Lit",
          "PixiJS",
          "OpenLayers",
          "amCharts",
          "Git",
        ],
      },
    ],
  },
  {
    organization: "PPI Jerman",
    detail: "Vereinigung Indonesischer Studenten e.V.",
    kind: "volunteer",
    roles: [
      {
        title: "Cloud infrastructure",
        groups: [
          {
            items: [
              "Migrating services from Hetzner and Railway to Microsoft Azure.",
              "Consolidating cloud hosting; managing DNS, hosting, databases and deployments.",
            ],
          },
        ],
      },
      {
        title: "Head of Information Technology Department",
        period: "Sep 2023 – Sep 2024",
        groups: [
          {
            items: [
              "Led a nine-member IT team.",
              "Coordinated development of a nationwide census platform (Sensus PPI Jerman).",
              "Oversaw digital infrastructure and worked with other departments and stakeholders.",
            ],
          },
        ],
      },
    ],
  },
  {
    organization: "Institute of Energy and Process Systems Engineering (InES)",
    detail: "TU Braunschweig",
    location: "Braunschweig",
    kind: "work",
    roles: [
      {
        title: "IT Student Assistant",
        period: "Sep 2021 – Jun 2023",
        groups: [
          {
            items: [
              "Administered Linux and Windows systems: accounts, permissions, software, remote desktop access.",
              "Maintained lab workstations and IT infrastructure; supported research staff.",
              "Performed and documented DGUV V3 electrical equipment inspections.",
            ],
          },
        ],
      },
    ],
  },
];

export interface SkillGroup {
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    name: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "SQL", "Java"],
  },
  {
    name: "Graphics & visualization",
    items: [
      "Unreal Engine 5",
      "Three.js",
      "PixiJS",
      "OpenLayers",
      "amCharts",
      "Interactive visualization",
      "Procedural generation",
      "Spatial algorithms",
    ],
  },
  {
    name: "Application development",
    items: [
      "React",
      "Next.js",
      "Lit",
      "Web Components",
      "Node.js",
      "FastAPI",
      "API integration",
    ],
  },
  {
    name: "AI applications",
    items: [
      "LLM integration",
      "AI-assisted analytics",
      "Natural language interfaces",
      "Retrieval-augmented generation",
    ],
  },
  {
    name: "Infrastructure & databases",
    items: ["Git", "Docker", "Microsoft Azure", "AWS", "PostgreSQL", "Linux"],
  },
  {
    name: "Engineering practices",
    items: [
      "Software architecture",
      "Architectural Decision Records",
      "Data-driven design",
      "Data structures & algorithms",
      "Integration testing",
      "Performance engineering",
      "Technical documentation",
    ],
  },
];

export interface Achievement {
  awards: string[];
  event: string;
  date: string;
  project?: string;
}

export const achievements: Achievement[] = [
  {
    awards: ["Students' Vote Winner", "Top 14 of 700+ teams"],
    event: "AWS World Sports Innovation Cup 2026",
    date: "May 2026",
    project: "3d-football-analytics",
  },
  {
    awards: ["2nd Place"],
    event: "TEQYARD KI SportHack",
    date: "Nov 2025",
    project: "bearcast",
  },
  {
    awards: ["1st Place"],
    event: "ESE Hackathon",
    date: "Jun 2024",
  },
];

export const education = [
  {
    institution: "Technische Universität Braunschweig",
    degree: "B.Sc. Business Information Systems (Wirtschaftsinformatik)",
    period: "Oct 2026 – expected 2028",
    notes: [
      "Previously studied Computer Science at TU Braunschweig (Apr 2021 – 2026).",
      "Team project in Performance Engineering, winter semester 2024/25.",
    ],
  },
];
