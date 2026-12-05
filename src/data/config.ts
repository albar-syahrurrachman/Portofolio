import { PROFILE, SITE_URL } from "./profile";

const config = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: {
    long: "Full-Stack & Mobile Developer yang merancang dan membangun sistem perangkat lunak end-to-end — menghubungkan backend yang tangguh dengan aplikasi mobile yang responsif untuk menyelesaikan masalah operasional nyata.",
    short: `Portofolio profesional ${PROFILE.name}, ${PROFILE.role}.`,
  },
  keywords: [
    PROFILE.name,
    "Albar",
    "Full-Stack Developer",
    "Mobile Developer",
    "Laravel",
    "Flutter",
    "Kotlin",
    "PHP",
  ],
  author: PROFILE.name,
  email: PROFILE.email,
  whatsapp: PROFILE.whatsapp.number,
  site: SITE_URL,

  get ogImg() {
    return `${this.site}/logo/og-image.png`;
  },
  social: {
    twitter: "",
    linkedin: PROFILE.social.linkedin,
    instagram: "",
    facebook: "",
    github: PROFILE.social.github,
  },
};

export { config, SITE_URL };
