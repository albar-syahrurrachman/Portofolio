# Personal Portfolio Website

Multilingual interactive developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and MDX.

<p>
  <img src="https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-TODO-lightgrey?style=flat-square" alt="License" />
</p>

## Key Features

- **Internationalization (`next-intl`):** Localized routing (`[locale]`) with English (`en.json`) and Indonesian (`id.json`) message dictionaries.
- **Smooth Animations & Scrolling:** Powered by GSAP (`@gsap/react`), Framer Motion (`motion`), Lenis smooth scroll, and Splide carousels.
- **MDX Content Support:** Renders rich project/blog content using `next-mdx-remote` and `gray-matter`.
- **Theme Switching & Accessible UI:** Dark/light theme support (`next-themes`) and Radix UI primitives.
- **Contact Form & SEO:** Validated contact API (`zod` + `resend`), dynamic `robots.ts`, and `sitemap.ts`.

## Tech Stack

- **Framework:** Next.js `16.2.2`, React `19.2.4`, TypeScript `^5`
- **Styling & UI:** Tailwind CSS, Sass, Radix UI, Lucide Icons, React Icons
- **Animation & Content:** GSAP, Motion, Lenis, `next-intl`, `next-mdx-remote`
- **Email & Validation:** Resend, Zod

## Screenshots

![Portfolio Web Preview](docs/screenshots/web-landing.png)

## Installation & Running

1. Clone the repository:
   ```bash
   git clone https://github.com/albar-syahrurrachman/portofolio.git
   cd portofolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```text
portofolio/
├── messages/        # i18n translation files (en.json, id.json)
├── public/          # Static assets
├── src/
│   ├── app/         # Next.js App Router ([locale], api, robots, sitemap)
│   ├── components/  # Reusable UI & animated sections
│   ├── content/     # MDX content
│   ├── data/        # Structured portfolio data
│   └── i18n/        # next-intl configuration
├── .env.example
└── package.json
```

## License

**TODO:** Add a `LICENSE` file (e.g., MIT).
