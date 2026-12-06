import type { Locale } from "@/i18n/routing";

export type ProjectSlug = "trolia" | "koperasi-gas" | "woosh";

export interface LocalizedProjectContent {
  category: string;
  title: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  role: string;
  features: string[];
  challenges: string;
  impact: string;
}

export interface ProjectLinks {
  demo?: string;
  apk?: string;
  repo?: string;
}

export interface Project {
  slug: ProjectSlug;
  techStack: string[];
  coverImage?: string; // TODO: Path ke gambar di public/projects/<slug>/cover.png
  architectureDiagram?: string; // TODO: Path opsional diagram arsitektur di public/projects/<slug>/architecture.png
  screenshots: string[]; // TODO: Daftar path screenshot di public/projects/<slug>/
  links: ProjectLinks;
  content: Record<Locale, LocalizedProjectContent>;
}

export const PROJECTS: Project[] = [
  {
    slug: "trolia",
    techStack: ["Laravel", "Flutter", "MySQL", "REST API"],
    coverImage: undefined, // TODO: Tambahkan public/projects/trolia/cover.png
    architectureDiagram: undefined, // TODO: Opsional — tambahkan public/projects/trolia/architecture.png jika tersedia
    screenshots: [], // TODO: Tambahkan screenshot ke public/projects/trolia/
    links: {
      demo: undefined, // TODO: Isi URL demo jika tersedia
      apk: undefined, // TODO: Isi URL unduh APK jika tersedia
      repo: undefined, // TODO: Isi URL repositori GitHub jika tersedia (mis. https://github.com/albar-syahrurrachman/<nama-repo>)
    },
    content: {
      id: {
        category: "Marketplace & Pengantaran",
        title: "Trolia",
        summary:
          "Marketplace dan sistem pengantaran gas serta air minum berbasis backend Laravel dan aplikasi mobile Flutter.",
        overview:
          "Trolia merupakan platform marketplace yang dirancang untuk mempermudah pemesanan dan pengantaran kebutuhan harian berupa gas dan air minum, menghubungkan aplikasi mobile pelanggan dengan backend terstruktur.",
        problem:
          "Proses pemesanan gas dan air minum secara konvensional sering kali tidak tercatat dengan rapi dan menyulitkan pelacakan pesanan antara pelanggan dan penyedia.",
        solution:
          "Membangun sistem end-to-end dengan backend Laravel untuk pengelolaan pesanan dan RESTful API, serta aplikasi mobile lintas platform menggunakan Flutter.",
        architecture:
          "TODO: Jelaskan arsitektur sistem Trolia (alur client Flutter, REST API Laravel, dan database MySQL).",
        role: "TODO: Lengkapi peran spesifik Anda dalam proyek Trolia (misal: Perancang arsitektur API, pengembang aplikasi mobile, atau pengembang penuh).",
        features: [
          "TODO: Tambahkan daftar fitur utama Trolia yang sudah terimplementasi.",
        ],
        challenges:
          "TODO: Jelaskan tantangan teknis yang Anda hadapi saat membangun Trolia dan cara mengatasinya.",
        impact:
          "TODO: Tambahkan hasil atau dampak nyata proyek Trolia tanpa mengarang angka.",
      },
      en: {
        category: "Marketplace & Delivery",
        title: "Trolia",
        summary:
          "A gas and drinking water delivery marketplace built with a Laravel backend and a Flutter mobile application.",
        overview:
          "Trolia is a marketplace platform designed to streamline ordering and delivery of daily essentials such as gas and drinking water, connecting a mobile client with a structured backend.",
        problem:
          "Conventional gas and water ordering often lacks structured record-keeping and clear order tracking between customers and distributors.",
        solution:
          "Built an end-to-end system featuring a Laravel backend for order management and RESTful APIs paired with a cross-platform Flutter mobile application.",
        architecture:
          "TODO: Describe the Trolia system architecture (Flutter client flow, Laravel REST API, and MySQL database).",
        role: "TODO: Specify your exact role in the Trolia project.",
        features: [
          "TODO: List the key implemented features of Trolia.",
        ],
        challenges:
          "TODO: Describe the technical challenges faced in Trolia and how you resolved them.",
        impact:
          "TODO: Add verified project outcomes or impact for Trolia.",
      },
    },
  },
  {
    slug: "koperasi-gas",
    techStack: ["PHP Native", "Flutter", "MySQL", "REST API"],
    coverImage: undefined, // TODO: Tambahkan public/projects/koperasi-gas/cover.png
    architectureDiagram: undefined, // TODO: Opsional — tambahkan public/projects/koperasi-gas/architecture.png jika tersedia
    screenshots: [], // TODO: Tambahkan screenshot ke public/projects/koperasi-gas/
    links: {
      demo: undefined,
      apk: undefined,
      repo: undefined,
    },
    content: {
      id: {
        category: "Sistem Informasi & Fintech",
        title: "Koperasi GAS",
        summary:
          "Aplikasi simpan pinjam digital untuk manajemen transaksi anggota berbasis PHP native dan Flutter.",
        overview:
          "Koperasi GAS adalah aplikasi simpan pinjam digital yang dibangun untuk mengelola data anggota serta pencatatan transaksi simpanan dan pinjaman secara terstruktur.",
        problem:
          "Pengelolaan transaksi simpan pinjam secara manual rentan terhadap kesalahan pencatatan dan memperlambat akses informasi saldo bagi anggota koperasi.",
        solution:
          "Mengembangkan layanan backend menggunakan PHP native dan MySQL untuk pengolahan data transaksi anggota, terintegrasi dengan aplikasi mobile Flutter.",
        architecture:
          "TODO: Jelaskan arsitektur sistem Koperasi GAS (integrasi aplikasi Flutter dengan backend PHP native dan database MySQL).",
        role: "TODO: Lengkapi peran spesifik Anda dalam proyek Koperasi GAS.",
        features: [
          "TODO: Tambahkan daftar fitur utama Koperasi GAS yang sudah terimplementasi.",
        ],
        challenges:
          "TODO: Jelaskan tantangan teknis yang Anda hadapi saat membangun Koperasi GAS dan cara mengatasinya.",
        impact:
          "TODO: Tambahkan hasil atau dampak nyata proyek Koperasi GAS tanpa mengarang angka.",
      },
      en: {
        category: "Information System & Fintech",
        title: "Koperasi GAS",
        summary:
          "A digital savings and loan application for managing cooperative member transactions using native PHP and Flutter.",
        overview:
          "Koperasi GAS is a digital savings and loan platform created to manage cooperative member records and track savings and loan transactions cleanly.",
        problem:
          "Manual tracking of savings and loan records is prone to bookkeeping errors and slows down balance visibility for cooperative members.",
        solution:
          "Built a native PHP and MySQL backend to process member transactions, paired with a Flutter mobile application.",
        architecture:
          "TODO: Describe the Koperasi GAS system architecture (Flutter app integration with native PHP backend and MySQL database).",
        role: "TODO: Specify your exact role in the Koperasi GAS project.",
        features: [
          "TODO: List the key implemented features of Koperasi GAS.",
        ],
        challenges:
          "TODO: Describe the technical challenges faced in Koperasi GAS and how you resolved them.",
        impact:
          "TODO: Add verified project outcomes or impact for Koperasi GAS.",
      },
    },
  },
  {
    slug: "woosh",
    techStack: ["Kotlin", "Jetpack Compose", "PHP", "MySQL"],
    coverImage: undefined, // TODO: Tambahkan public/projects/woosh/cover.png
    architectureDiagram: undefined, // TODO: Opsional — tambahkan public/projects/woosh/architecture.png jika tersedia
    screenshots: [], // TODO: Tambahkan screenshot ke public/projects/woosh/
    links: {
      demo: undefined,
      apk: undefined,
      repo: undefined,
    },
    content: {
      id: {
        category: "Aplikasi Mobile",
        title: "Woosh",
        summary:
          "Aplikasi mobile reservasi tiket kereta menggunakan Kotlin (Jetpack Compose) dan backend PHP.",
        overview:
          "Woosh adalah aplikasi mobile Android untuk reservasi tiket kereta yang dikembangkan dengan antarmuka deklaratif modern dan layanan backend PHP.",
        problem:
          "Membutuhkan alur pemesanan tiket kereta yang sederhana, responsif, dan terhubung dengan data jadwal dari backend.",
        solution:
          "Membangun aplikasi Android native menggunakan Kotlin dan Jetpack Compose serta menghubungkannya dengan backend PHP untuk manajemen data reservasi.",
        architecture:
          "TODO: Jelaskan arsitektur sistem Woosh (struktur aplikasi Kotlin/Jetpack Compose dan komunikasi dengan backend PHP).",
        role: "TODO: Lengkapi peran spesifik Anda dalam proyek Woosh.",
        features: [
          "TODO: Tambahkan daftar fitur utama Woosh yang sudah terimplementasi.",
        ],
        challenges:
          "TODO: Jelaskan tantangan teknis yang Anda hadapi saat membangun Woosh dan cara mengatasinya.",
        impact:
          "TODO: Tambahkan hasil atau dampak nyata proyek Woosh tanpa mengarang angka.",
      },
      en: {
        category: "Mobile Application",
        title: "Woosh",
        summary:
          "A mobile train ticket reservation application built with Kotlin (Jetpack Compose) and a PHP backend.",
        overview:
          "Woosh is a native Android train ticket booking application developed with a modern declarative UI and a PHP backend service.",
        problem:
          "Needed a straightforward, responsive train reservation workflow connected to backend schedule data.",
        solution:
          "Built a native Android application using Kotlin and Jetpack Compose integrated with a PHP backend for reservation data management.",
        architecture:
          "TODO: Describe the Woosh system architecture (Kotlin/Jetpack Compose app structure and communication with the PHP backend).",
        role: "TODO: Specify your exact role in the Woosh project.",
        features: [
          "TODO: List the key implemented features of Woosh.",
        ],
        challenges:
          "TODO: Describe the technical challenges faced in Woosh and how you resolved them.",
        impact:
          "TODO: Add verified project outcomes or impact for Woosh.",
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
