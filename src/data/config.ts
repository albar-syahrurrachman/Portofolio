const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://albar-portofolio.netlify.app";

const config = {
  title: "Albar Syahrurrachman | Full-Stack & Mobile Developer",
  description: {
    long: "Full-Stack & Mobile Developer yang merancang dan membangun sistem perangkat lunak end-to-end — menghubungkan backend yang tangguh dengan aplikasi mobile yang responsif untuk menyelesaikan masalah operasional nyata.",
    short:
      "Portofolio profesional Albar Syahrurrachman, Full-Stack & Mobile Developer.",
  },
  keywords: [
    "Albar Syahrurrachman",
    "Albar",
    "Full-Stack Developer",
    "Mobile Developer",
    "Laravel",
    "Flutter",
    "Kotlin",
    "PHP",
  ],
  author: "Albar Syahrurrachman",
  email: "TODO_EMAIL@example.com", // TODO: Ganti dengan alamat email asli Anda
  whatsapp: "", // TODO: Isi nomor WhatsApp format internasional tanpa +, misal 6281234567890
  site: SITE_URL,

  get ogImg() {
    return `${this.site}/logo/og-image.png`;
  },
  social: {
    twitter: "",
    linkedin: "", // TODO: Isi dengan URL LinkedIn Anda
    instagram: "", // TODO: Isi dengan URL Instagram Anda
    facebook: "",
    github: "", // TODO: Isi dengan URL GitHub Anda
  },
};

export { config, SITE_URL };
