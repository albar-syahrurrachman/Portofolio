export enum SkillNames {
  LARAVEL = "laravel",
  FLUTTER = "flutter",
  KOTLIN = "kotlin",
  PHP = "php",
  MYSQL = "mysql",
  TS = "ts",
  JS = "js",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  GIT = "git",
  GITHUB = "github",
  DOCKER = "docker",
  LINUX = "linux",
  VERCEL = "vercel",
}

export type Skill = {
  id: number;
  name: SkillNames;
  label: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.LARAVEL]: {
    id: 1,
    name: SkillNames.LARAVEL,
    label: "Laravel",
    color: "#ff2d20",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  },
  [SkillNames.FLUTTER]: {
    id: 2,
    name: SkillNames.FLUTTER,
    label: "Flutter",
    color: "#02569b",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  },
  [SkillNames.KOTLIN]: {
    id: 3,
    name: SkillNames.KOTLIN,
    label: "Kotlin",
    color: "#7f52ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  },
  [SkillNames.PHP]: {
    id: 4,
    name: SkillNames.PHP,
    label: "PHP",
    color: "#777bb4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  [SkillNames.MYSQL]: {
    id: 5,
    name: SkillNames.MYSQL,
    label: "MySQL",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  [SkillNames.TS]: {
    id: 6,
    name: SkillNames.TS,
    label: "TypeScript",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.JS]: {
    id: 7,
    name: SkillNames.JS,
    label: "JavaScript",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.REACT]: {
    id: 8,
    name: SkillNames.REACT,
    label: "React",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 9,
    name: SkillNames.NEXTJS,
    label: "Next.js",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 10,
    name: SkillNames.TAILWIND,
    label: "Tailwind CSS",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.NODEJS]: {
    id: 11,
    name: SkillNames.NODEJS,
    label: "Node.js",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 12,
    name: SkillNames.EXPRESS,
    label: "Express.js",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 13,
    name: SkillNames.POSTGRES,
    label: "PostgreSQL",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.GIT]: {
    id: 14,
    name: SkillNames.GIT,
    label: "Git",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 15,
    name: SkillNames.GITHUB,
    label: "GitHub",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 16,
    name: SkillNames.DOCKER,
    label: "Docker",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.LINUX]: {
    id: 17,
    name: SkillNames.LINUX,
    label: "Linux",
    color: "#fcc624",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 18,
    name: SkillNames.VERCEL,
    label: "Vercel",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
};

export type ExperienceId = "independent";

export type Experience = {
  id: ExperienceId;
  startDate: string;
  endDate: string;
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: "independent",
    startDate: "",
    endDate: "",
    skills: [
      SkillNames.LARAVEL,
      SkillNames.FLUTTER,
      SkillNames.KOTLIN,
      SkillNames.PHP,
      SkillNames.MYSQL,
    ],
  },
];
