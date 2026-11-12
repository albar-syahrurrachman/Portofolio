export enum SkillNames {
  LARAVEL = "laravel",
  FLUTTER = "flutter",
  KOTLIN = "kotlin",
  PHP = "php",
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  MYSQL = "mysql",
  GIT = "git",
  GITHUB = "github",
  DOCKER = "docker",
  LINUX = "linux",
  VERCEL = "vercel",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.LARAVEL]: {
    id: 1,
    name: "laravel",
    label: "Laravel",
    shortDescription: "Framework backend PHP untuk perancangan RESTful API dan arsitektur data terstruktur.",
    color: "#ff2d20",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  },
  [SkillNames.FLUTTER]: {
    id: 2,
    name: "flutter",
    label: "Flutter",
    shortDescription: "Kerangka kerja lintas platform untuk pengembangan aplikasi mobile modern.",
    color: "#02569b",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  },
  [SkillNames.KOTLIN]: {
    id: 3,
    name: "kotlin",
    label: "Kotlin",
    shortDescription: "Bahasa pengembangan aplikasi Android native modern dengan Jetpack Compose.",
    color: "#7f52ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  },
  [SkillNames.PHP]: {
    id: 4,
    name: "php",
    label: "PHP",
    shortDescription: "Bahasa pemrograman server-side untuk pemrosesan logika bisnis dan sistem web.",
    color: "#777bb4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  [SkillNames.MYSQL]: {
    id: 5,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Sistem basis data relasional untuk penyimpanan transaksi dan struktur data aplikasi.",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  [SkillNames.TS]: {
    id: 6,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Pengembangan frontend berbasis tipe statis untuk keandalan kode.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.JS]: {
    id: 7,
    name: "js",
    label: "JavaScript",
    shortDescription: "Bahasa pemrograman standar untuk antarmuka web dinamis.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.REACT]: {
    id: 8,
    name: "react",
    label: "React",
    shortDescription: "Pustaka antarmuka pengguna berbasis komponen modular.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 9,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "Framework React untuk aplikasi web berperforma tinggi.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.TAILWIND]: {
    id: 10,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Kerangka styling utility-first untuk desain antarmuka yang efisien dan konsisten.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  [SkillNames.NODEJS]: {
    id: 11,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Lingkungan runtime server-side berbasis mesin V8.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  [SkillNames.EXPRESS]: {
    id: 12,
    name: "express",
    label: "Express.js",
    shortDescription: "Kerangka web minimalis untuk layanan API berbasis Node.js.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 13,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Basis data relasional tingkat lanjut untuk integritas data yang ketat.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.GIT]: {
    id: 14,
    name: "git",
    label: "Git",
    shortDescription: "Sistem kontrol versi untuk pelacakan dan kolaborasi kode sumber.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 15,
    name: "github",
    label: "GitHub",
    shortDescription: "Platform repositori kode sumber dan alur kolaborasi pengembang.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 16,
    name: "docker",
    label: "Docker",
    shortDescription: "Teknologi kontainerisasi untuk standardisasi lingkungan aplikasi.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.LINUX]: {
    id: 17,
    name: "linux",
    label: "Linux",
    shortDescription: "Sistem operasi server standar untuk deployment dan infrastruktur.",
    color: "#fcc624",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 18,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Platform deployment edge dan hosting frontend modern.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  location?: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "",
    endDate: "",
    title: "Pengembang Perangkat Lunak",
    company: "Proyek Mandiri & Pengembangan Aplikasi",
    location: "Indonesia",
    description: [
      "Mengembangkan Trolia — marketplace dan sistem pengantaran gas dan air minum (Laravel + Flutter).",
      "Membangun Koperasi GAS — aplikasi simpan pinjam digital untuk manajemen transaksi anggota (PHP native + Flutter).",
      "Mengembangkan Woosh — aplikasi mobile reservasi tiket kereta (Kotlin/Jetpack Compose + backend PHP).",
    ],
    skills: [
      SkillNames.LARAVEL,
      SkillNames.FLUTTER,
      SkillNames.KOTLIN,
      SkillNames.PHP,
      SkillNames.MYSQL,
    ],
  },
];

export const themeDisclaimers = {
  light: ["Mode terang aktif."],
  dark: ["Mode gelap aktif."],
};
