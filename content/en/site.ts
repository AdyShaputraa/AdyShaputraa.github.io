import type { SiteCopy } from "@/content/types";
import { experiments } from "@/content/en/experiments";
import { github } from "@/content/en/github";

export const site = {
  metadata: {
    title: "Ady Shaputra | Fullstack Software Engineer",
    description:
      "Portfolio of Ady Shaputra, fullstack software engineer building enterprise systems: HR, ERP, and railway asset management.",
  },
  nav: {
    mainLabel: "Main navigation",
    skipToContent: "Skip to main content",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    theme: "Theme",
    language: "Language",
    cv: "CV",
    cvTitle: "Download CV (PDF, Bahasa Indonesia)",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    switchLanguage: "Switch language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
  },
  intro: {
    skipHint: "Click, Esc, or press any key to skip",
  },
  about: {
    title: "About me",
    bio: "I am a fullstack software engineer building internal systems for operational needs: HR, ERP, railway asset management, and document management. I work across PHP/CodeIgniter and JavaScript/TypeScript with React/Next.js, connecting APIs, relational databases, and Microsoft Dynamics 365 Business Central. I usually work across requirements analysis, implementation, SIT/UAT, and user support.",
    statsTitle: "At a glance",
    whoami: {
      title: "whoami",
      user: "ady@portfolio: ~",
      lines: [
        { command: "whoami", value: "ady" },
        { command: "focus", value: "enterprise systems, internal tools" },
        { command: "stack", value: "php · typescript · react" },
        { command: "learning", value: "node · docker · ci/cd" },
      ],
    },
    stats: {
      years: {
        label: "years of experience",
        caption: "Since December 2018",
      },
      projects: {
        label: "enterprise projects",
        items: [
          "HCIS",
          "E-Document",
          "Business Central",
          "CMMS Railway",
          "CMMS LRT Jakarta",
        ],
      },
      cmms: {
        label: "CMMS installations",
        items: [
          "LRT Palembang",
          "MRT Jakarta",
          "Balai Perawatan Kereta Api Madiun",
          "SkyTrain APMS",
          "LRT Jakarta",
        ],
      },
    },
    stack: {
      professionalTitle: "Professional",
      groups: [
        {
          label: "Languages & frameworks",
          items: [
            "PHP",
            "CodeIgniter 3",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Bootstrap",
            "Tailwind CSS",
          ],
        },
        {
          label: "Data & APIs",
          items: [
            "RESTful API",
            "TanStack Query",
            "OData",
            "MySQL",
            "Microsoft SQL Server",
          ],
        },
        {
          label: "Enterprise",
          items: ["Dynamics 365 Business Central", "C/AL"],
        },
        {
          label: "Operations & testing",
          items: ["Nginx", "PHP-FPM", "Git", "SIT", "UAT"],
        },
      ],
      levelingTitle: "Currently leveling up",
      levelingNote:
        "Learning and used for experiments, not production experience yet.",
      levelingGroups: [
        {
          label: "Backend",
          items: ["Node.js", "Express.js", "Drizzle ORM"],
        },
        {
          label: "Data & infrastructure",
          items: ["MinIO", "Redis", "Valkey"],
        },
        {
          label: "Messaging & jobs",
          items: ["MQTT", "BullMQ"],
        },
        {
          label: "Quality & delivery",
          items: ["Jest", "SonarQube", "Docker", "PM2", "CI/CD"],
        },
      ],
    },
  },
  home: {
    hero: {
      headline:
        "Specialist in writing code that runs on my laptop, but sulks on everyone else’s.",
      subheadline:
        "Fullstack Software Engineer · {n}+ years building enterprise systems: HR, ERP, and railway asset management.",
      ctaProjects: "View projects",
      ctaCv: "Download CV (Bahasa Indonesia)",
    },
    sections: {
      projects: {
        title: "Selected projects",
        body: "Two projects that best show how I work, plus three internal systems that form the foundation.",
        featuredLabel: "Featured projects",
        gridLabel: "More projects",
        featuresLabel: "Focus",
        stackLabel: "Stack",
        viewProject: "View case",
        scrollHint: "Scroll to explore",
        scrollPrev: "Scroll left",
        scrollNext: "Scroll right",
      },
      experiments,
      github,
      contact: {
        title: "Get in touch",
        body: "Have a role, a project, or a technical question? Send an email, or say hello on GitHub and LinkedIn.",
        prompt: "contact --email",
        emailAction: "Send email",
        copyAction: "Copy email",
        copied: "Copied",
        copyFailed: "Copy failed. Select the address above manually.",
        cvAction: "Download CV (Bahasa Indonesia)",
        linksLabel: "Or say hello on",
        externalHint: "opens in a new tab",
        noscriptHint: "JavaScript is off. You can copy the address above manually.",
        noscriptAction: "Open mail app",
      },
    },
    terminal: {
      user: "ady@portfolio: ~",
      prompt: "ady@portfolio:~$",
      label: "Interactive terminal",
      outputLabel: "Terminal output",
      inputLabel: "Terminal command",
      placeholder: "Type a command, then Enter",
      chipsLabel: "Quick commands",
      noscriptHint:
        "JavaScript is off. The interactive terminal is not running. All information is available in the About, Projects, and Contact sections.",
      identity: {
        name: "Ady Shaputra",
        role: "Fullstack Software Engineer",
        note: "Enterprise systems: HR, ERP, and railway asset management.",
      },
      helpIntro: "Available commands:",
      helpItems: [
        {
          command: "help",
          description: "Show this command list.",
        },
        {
          command: "whoami",
          description: "Name, role, and focus.",
        },
        {
          command: "projects",
          description: "Project list with detail links.",
        },
        {
          command: "contact",
          description: "Email and contact links.",
        },
        {
          command: "cv",
          description: "Download the CV (PDF, Bahasa Indonesia).",
        },
        {
          command: "theme [dark|light]",
          description: "Change the theme. No argument switches between light and dark.",
        },
        {
          command: "lang [id|en]",
          description: "Change the language. No argument switches between Indonesian and English.",
        },
        {
          command: "clear",
          description: "Clear the output.",
        },
      ],
      unknown: "Unknown command: {command}. Type help.",
      projectsIntro: "Projects in this portfolio:",
      projectsHint: "Open a detail page for the overview, role, and tech stack.",
      contactIntro: "Send an email to:",
      contactHint:
        "The Contact section below also has GitHub and LinkedIn links.",
      contactLink: "Open the Contact section",
      cvMessage: "Downloading the CV (PDF, Bahasa Indonesia).",
      cvAction: "Download CV",
      themeUsage: "Use theme dark or theme light.",
      themeApplied: "Theme set to {theme}.",
      themeLabels: {
        light: "light",
        dark: "dark",
      },
      languageUsage: "Use lang id or lang en.",
      languageApplied: "Language set to {language}.",
      languageLabels: {
        id: "Indonesian",
        en: "English",
      },
      clearHint: "Output cleared. Type help to start again.",
    },
  },
  footer: {
    log: "Tested on 1 laptop ✔ (other laptops: unknown)",
    copyright: "© {year} Ady Shaputra",
  },
  project: {
    label: "// project",
    backToProjects: "Back to projects",
    yearLabel: "Year",
    roleLabel: "Role",
    overviewLabel: "Overview",
    responsibilitiesLabel: "Responsibilities",
    featuresLabel: "Key features",
    stackLabel: "Tech stack",
    visualLabel: "Visual",
    visualDescriptions: {
      "work-order-graph":
        "Work order flow with asset and failure report nodes.",
      "component-tree":
        "CMMS interface component tree in an abstract wireframe.",
      "module-grid":
        "HR administration module grid in one system.",
      "document-flow":
        "Document and internal approval flow.",
      "module-tiles":
        "Connected ERP module tiles.",
    },
    nextProjectLabel: "Next project",
    nextProjectCta: "Open project",
  },
} satisfies SiteCopy;
