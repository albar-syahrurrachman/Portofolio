export type SkillCategoryKey =
  | "backend"
  | "mobile"
  | "frontend"
  | "infrastructure";

export interface SkillBadgeItem {
  id: string;
  label: string;
  icon: string;
  darkInvert?: boolean;
}

export interface SkillCategoryGroup {
  id: SkillCategoryKey;
  items: SkillBadgeItem[];
}

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: "backend",
    items: [
      {
        id: "laravel",
        label: "Laravel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
      },
      {
        id: "php",
        label: "PHP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        id: "nodejs",
        label: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        id: "express",
        label: "Express.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
        darkInvert: true,
      },
      {
        id: "mysql",
        label: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        id: "postgres",
        label: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
    ],
  },
  {
    id: "mobile",
    items: [
      {
        id: "flutter",
        label: "Flutter",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      },
      {
        id: "kotlin",
        label: "Kotlin / Jetpack Compose",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
      },
    ],
  },
  {
    id: "frontend",
    items: [
      {
        id: "ts",
        label: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        id: "js",
        label: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        id: "react",
        label: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        id: "nextjs",
        label: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        darkInvert: true,
      },
      {
        id: "tailwind",
        label: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
  {
    id: "infrastructure",
    items: [
      {
        id: "git",
        label: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        id: "github",
        label: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        darkInvert: true,
      },
      {
        id: "docker",
        label: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        id: "linux",
        label: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
      },
      {
        id: "vercel",
        label: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
        darkInvert: true,
      },
    ],
  },
];
