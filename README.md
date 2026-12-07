# Personal Portfolio Website

Personal portfolio website, bilingual (ID/EN) with dark mode.

<p>
  <img src="https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-TODO-lightgrey?style=flat-square" alt="License" />
</p>

## Key Features

- **Bilingual Support (ID/EN):** Localized routing (`[locale]`) powered by `next-intl` with Indonesian (`id.json`) and English (`en.json`) dictionaries.
- **Dark & Light Mode:** Theme switching implemented with `next-themes` and Tailwind CSS.
- **Smooth Animations & Scrolling:** Interactive motion and scroll transitions using GSAP (`@gsap/react`), Motion (`motion`), Lenis, and Splide carousels.
- **MDX Project & Content Rendering:** Structured project showcases and MDX content rendered via `next-mdx-remote` and `gray-matter`.
- **Contact API & SEO:** Validated contact form endpoint (`zod` + `resend`) alongside dynamic `robots.ts` and `sitemap.ts`.

## Tech Stack

- **Framework:** Next.js `16.2.2`, React `19.2.4`, TypeScript `^5`
- **Styling & UI:** Tailwind CSS `^3.4`, Sass, Radix UI, Lucide Icons, React Icons
- **Animation & Content:** GSAP, Motion, Lenis, `next-intl`, `next-mdx-remote`
- **Email & Validation:** Resend, Zod

## Screenshots

![Portfolio Web Preview](docs/screenshots/web-landing.png)

> **TODO:** Add dark mode and project detail screenshots in `docs/screenshots/*.png`.

## Getting Started

### Prerequisites

- Node.js `>= 20` and npm

### Installation & Running

1. Clone the repository:
   ```bash
   git clone https://github.com/albar-syahrurrachman/Portofolio.git
   cd Portofolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Update `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, and optional analytics variables in `.env.local`.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build and run for production:
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```text
portofolio/
├── docs/
│   └── screenshots/     # Documentation screenshots
├── messages/            # i18n translation files (en.json, id.json)
├── public/              # Static assets
├── src/
│   ├── app/             # Next.js App Router ([locale], api, robots, sitemap)
│   ├── components/      # Reusable UI & animated sections
│   ├── content/         # MDX content
│   ├── data/            # Structured portfolio data
│   └── i18n/            # next-intl configuration
├── .env.example
└── package.json
```

## Author

- **Albar Syahrurrachman**
- Portfolio: https://albar-portofolio.netlify.app
- LinkedIn: https://www.linkedin.com/in/albar-syahrurrachman-3a4474454

## License

TODO: add a license
