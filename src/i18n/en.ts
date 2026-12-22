/* English UI dictionary — the shape source for UiDictionary.
   Project/service/contact content lives in src/data/*.ts (LocalizedText). */

const en = {
  common: {
    skipToContent: "Skip to content",
    brandLabel: "Amirali Tahmasebi — atatiii",
    backToTop: "Back to top",
    loading: "Loading…",
    close: "Close",
    opensInNewTab: "(opens in a new tab)",
    copyright: "Amirali Tahmasebi · atatiii",
    builtWith: "Built with React, TypeScript & Tailwind CSS",
    statusOnline: "System online",
  },

  nav: {
    label: "Main navigation",
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
  },

  toggles: {
    theme: {
      label: "Color theme",
      light: "Light mode",
      dark: "Dark mode",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    sound: {
      label: "Sound effects",
      on: "Sound on",
      off: "Sound off",
      enable: "Enable sound effects",
      disable: "Mute sound effects",
    },
    language: {
      label: "Select language",
      switchToOther: "Switch to Persian",
    },
  },

  home: {
    eyebrow: "Amirali Tahmasebi · Portfolio",
    titleLines: ["Python", "Automation", "Developer"],
    ctaPrimary: "View my projects",
    ctaSecondary: "Get in touch",
    servicesLabel: "Services",
    servicesTitle: "What I build",
    servicesDescription: "Practical software for the tasks that shouldn't need to be done by hand.",
    featuredLabel: "Projects",
    featuredTitle: "Selected work",
    featuredDescription:
      "A closer look at the problems I've worked on and the tools I've built to solve them.",
    viewAll: "View all projects",
  },

  projects: {
    label: "Projects",
    title: "Selected work",
    description:
      "A closer look at the problems I've worked on and the tools I've built to solve them.",
    filtersLabel: "Filter projects by category",
    filters: {
      all: "All",
      fullstack: "Full-Stack",
      automation: "Automation",
      creative: "Creative",
    },
    resultCount: (count: number): string => `${count} ${count === 1 ? "project" : "projects"}`,
    empty: "No projects in this category yet.",
    privateSource: "Private source",
    publicRepo: "View repository",
    liveDemo: "Live demo",
    viewCaseStudy: "View case study",
    noScreenshot: "Screenshot coming soon",
  },

  projectDetail: {
    backToProjects: "Back to projects",
    overview: "Overview",
    year: "Year",
    category: "Category",
    stack: "Stack",
    source: "Source",
    private: "Private",
    public: "Public",
    visitRepo: "View on GitHub",
    visitLive: "Open live demo",
    nextProject: "Next project",
    previousProject: "Previous project",
    screenshotHint: "Click to enlarge",
    lightboxClose: "Close image preview",
    notFoundTitle: "Project not found",
    notFoundBody: "There's no project at this address.",
  },

  about: {
    label: "About",
    title: "About me",
    intro:
      "I focus on practical, maintainable automation: Telegram bots, WooCommerce tooling, and Persian RTL internal dashboards built around real daily workflows.",
    approachTitle: "How I work",
    approach: [
      "Clarify the workflow before writing code.",
      "Ship in small, testable slices.",
      "Keep tools local-first, lean, and maintainable.",
    ],
    servicesTitle: "What I build",
    stackLabel: "Tech stack",
    stackTitle: "My toolkit",
    stackDescription:
      "The technologies I use to build bots, connect services, and automate workflows.",
    featured: "Core",
  },

  contact: {
    label: "Contact",
    emailLabel: "Email",
    telegramLabel: "Telegram",
    githubLabel: "GitHub",
    copyEmail: "Copy email",
    copied: "Copied!",
    availabilityLabel: "Availability",
  },

  notFound: {
    code: "404",
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved.",
    cta: "Return home",
    ctaProjects: "Browse projects",
  },

  pageTitles: {
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    notFound: "Page not found",
  },
} as const;

/** Widens literal types to string while preserving structure, tuples and function signatures */
type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => infer R
    ? (...args: A) => Widen<R>
    : { readonly [K in keyof T]: Widen<T[K]> };

export type UiDictionary = Widen<typeof en>;

export const EN: UiDictionary = en;
