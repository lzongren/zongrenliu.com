export type SiteLink = {
  label: string;
  href: string;
};

export type ConfiguredLink = {
  label: string;
  href?: string;
};

export type WorkTheme = {
  title: string;
  description: string;
};

export const siteConfig = {
  name: "Zongren Liu",
  origin: "https://zongrenliu.com",
  defaultTitle: "Zongren Liu",
  titleTemplate: "%s | Zongren Liu",
  positioning:
    "Building and evaluating reliable AI agents and developer systems.",
  description:
    "I work on agent infrastructure, AI-assisted software engineering, and evaluation of open-weight models on realistic developer tasks.",
  author: {
    name: "Zongren Liu",
  },
  socialLinks: [] as SiteLink[],
  contactLinks: [] as SiteLink[],
  profileLinks: [
    { label: "GitHub" },
    { label: "LinkedIn" },
    { label: "Google Scholar" },
    { label: "Email" },
  ] as ConfiguredLink[],
  biography: [
    "I build and evaluate AI systems for software developers, with a focus on agent reliability, tool use, context management, and practical AI infrastructure.",
    "My current research examines how open-weight models perform on realistic engineering tasks: whether they can complete working changes, use tools correctly, operate within local hardware constraints, recover from failures, and recognize when human intervention is needed.",
  ],
  currentProject: {
    title: "The 64GB Frontier",
    href: "/research/the-64gb-frontier/",
    prefix: "My current project, ",
    suffix:
      ", evaluates open-weight coding models running locally on a 64GB M1 Max.",
  },
  currentInterests: [
    "AI-assisted software engineering",
    "Local-first systems",
    "Developer-realistic evaluation of open-weight models",
    "Reliable tool use and context handling",
    "Practical AI infrastructure",
  ],
  workThemes: [
    {
      title: "Reliable AI agents",
      description:
        "Designing and evaluating agent behavior where tool use, context, and human intervention matter.",
    },
    {
      title: "Developer systems",
      description:
        "Building practical workflows for AI-assisted software engineering and open-source engineering.",
    },
    {
      title: "Open-weight evaluation",
      description:
        "Testing local and open models with developer-realistic tasks instead of only benchmark abstractions.",
    },
    {
      title: "Local-first infrastructure",
      description:
        "Exploring reproducible AI systems that run close to the developer and expose their constraints.",
    },
  ] satisfies WorkTheme[],
  knowsAbout: [
    "Reliable AI agents",
    "Developer tools",
    "AI-assisted software engineering",
    "Open-weight model evaluation",
    "Local-first AI systems",
    "AI infrastructure",
    "Practical systems research",
    "Open-source engineering",
    "Technical writing",
  ],
  reservedContent: {
    biography: "",
    selectedExperience: [] as string[],
    publications: [] as string[],
    talks: [] as string[],
  },
  internalTodos: [
    "Add confirmed biography details.",
    "Add verified contact and social URLs.",
    "Add real project entries with repository or documentation links.",
    "Add published articles when they are ready.",
    "Add published research results and citation metadata for The 64GB Frontier when available.",
  ],
} as const;

export const productionImage = "/og/default.png";
