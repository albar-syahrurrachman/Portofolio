import type { Locale } from "@/i18n/routing";

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  period: Record<Locale, string>;
  /**
   * Poin tanggung jawab & pencapaian.
   * Catatan: Baris yang diawali "TODO:" otomatis disembunyikan di tampilan publik.
   */
  points: Record<Locale, string[]>;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  campus: string;
  degree: string;
  major: string;
  inProgress: boolean;
  summary: Record<Locale, string>;
}

/** Struktur siap pakai untuk section Testimoni (belum ditampilkan di halaman) */
export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: Record<Locale, string>;
  avatarUrl?: string;
}

/** Struktur siap pakai untuk section Sertifikasi (belum ditampilkan di halaman) */
export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate?: string;
  credentialUrl?: string;
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  email: string;
  whatsapp: {
    number: string;
    initialMessage: Record<Locale, string>;
    buttonLabel: Record<Locale, string>;
  };
  social: {
    github: string;
    linkedin: string;
  };
  siteUrl: string;
  availability: Record<Locale, string>;
  photo: {
    path: string;
    alt: Record<Locale, string>;
  };
  cv: {
    // TODO: Pastikan file CV tersedia di public/cv/cv-id.pdf dan public/cv/cv-en.pdf
    paths: Record<Locale, string>;
    downloadFilename: Record<Locale, string>;
    comingSoonTooltip: Record<Locale, string>;
  };
  languages: Record<Locale, string[]>;
  education: EducationItem;
  experiences: ExperienceItem[];
  // TODO: Isi data testimoni dan sertifikasi jika sudah tersedia (belum ditampilkan di UI)
  testimonials: TestimonialItem[];
  certifications: CertificationItem[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://albar-portofolio.netlify.app";

export const PROFILE: ProfileData = {
  name: "Albar Syahrurrachman",
  role: "Full-Stack & Mobile Developer",
  location: "Ciamis, Jawa Barat, Indonesia",
  email: "albars2020@gmail.com",
  whatsapp: {
    number: "6281990608817",
    initialMessage: {
      id: "Halo Albar, saya tertarik berdiskusi mengenai proyek atau peluang kerja sama.",
      en: "Hello Albar, I would like to discuss a project or collaboration opportunity.",
    },
    buttonLabel: {
      id: "Chat WhatsApp",
      en: "Chat WhatsApp",
    },
  },
  social: {
    github: "https://github.com/albar-syahrurrachman",
    linkedin: "https://www.linkedin.com/in/albar-syahrurrachman-3a4474454",
  },
  siteUrl: SITE_URL,
  availability: {
    id: "Terbuka untuk proyek freelance dan posisi full-time",
    en: "Open to freelance projects and full-time roles",
  },
  photo: {
    path: "/images/albar.jpg",
    alt: {
      id: "Foto profil Albar Syahrurrachman",
      en: "Profile photo of Albar Syahrurrachman",
    },
  },
  cv: {
    paths: {
      id: "/cv/cv-id.pdf",
      en: "/cv/cv-en.pdf",
    },
    downloadFilename: {
      id: "CV-Albar-Syahrurrachman-ID.pdf",
      en: "CV-Albar-Syahrurrachman-EN.pdf",
    },
    comingSoonTooltip: {
      id: "Segera tersedia",
      en: "Coming soon",
    },
  },
  languages: {
    id: ["Indonesia", "Inggris"],
    en: ["Indonesian", "English"],
  },
  education: {
    institution: "Universitas Terbuka",
    campus: "Bandung",
    degree: "S1",
    major: "Sistem Informasi",
    inProgress: true,
    summary: {
      id: "Sistem Informasi (S1), Universitas Terbuka, sedang menempuh",
      en: "Bachelor's in Information Systems, Universitas Terbuka (in progress)",
    },
  },
  experiences: [
    {
      id: "gusti-global-group",
      company: "PT Gusti Global Group",
      position: "IT Support / Software Engineering / Programmer",
      location: "Ciamis, Jawa Barat, Indonesia",
      period: {
        id: "Februari 2026 – Sekarang",
        en: "February 2026 – Present",
      },
      points: {
        id: [
          "TODO: Tambahkan poin tanggung jawab utama pada posisi IT Support / Software Engineering / Programmer di PT Gusti Global Group.",
          "TODO: Tambahkan sistem atau aplikasi internal yang dikembangkan atau dipelihara.",
          "TODO: Tambahkan pencapaian atau kontribusi teknis yang terukur.",
        ],
        en: [
          "TODO: Add key responsibilities for the IT Support / Software Engineering / Programmer role at PT Gusti Global Group.",
          "TODO: Add internal systems or applications developed or maintained.",
          "TODO: Add verified technical contributions or achievements.",
        ],
      },
      skills: ["laravel", "php", "flutter", "mysql"],
    },
  ],
  testimonials: [],
  certifications: [],
};

export function getWhatsAppUrl(locale: Locale): string {
  const cleanNumber = PROFILE.whatsapp.number.replace(/[^0-9]/g, "");
  const text = encodeURIComponent(PROFILE.whatsapp.initialMessage[locale]);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
