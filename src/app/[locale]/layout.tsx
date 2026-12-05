import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";

import "../globals.css";
import { config } from "@/data/config";
import { routing } from "@/i18n/routing";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import AppOverlays from "@/components/app-overlays";
import { Providers } from "@/components/providers";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    metadataBase: new URL(config.site),
    title: t("title"),
    description: t("descriptionLong"),
    keywords: config.keywords,
    authors: [{ name: config.author }],
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    alternates: {
      canonical: `${config.site}/${locale}`,
      languages: {
        id: `${config.site}/id`,
        en: `${config.site}/en`,
        "x-default": `${config.site}/id`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("descriptionShort"),
      url: `${config.site}/${locale}`,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      images: [
        {
          url: config.ogImg,
          width: 1200,
          height: 630,
          alt: t("ogAlt"),
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("descriptionShort"),
      images: [config.ogImg],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tMeta = await getTranslations({ locale, namespace: "metadata" });

  const sameAs = [
    config.social.github,
    config.social.linkedin,
    config.social.instagram,
    config.social.twitter,
  ].filter((url): url is string => Boolean(url && url.trim().length > 0));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.author,
    jobTitle: "Full-Stack & Mobile Developer",
    description: tMeta("descriptionShort"),
    email: config.email,
    url: `${config.site}/${locale}`,
    image: config.ogImg,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ciamis",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Terbuka (Bandung)",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html
      lang={locale}
      className={[inter.variable, jetbrainsMono.variable, "font-sans"].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {process.env.UMAMI_DOMAIN && process.env.UMAMI_SITE_ID && (
          <Script
            defer
            src={process.env.UMAMI_DOMAIN}
            data-website-id={process.env.UMAMI_SITE_ID}
          />
        )}
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {tCommon("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>
            <Header />
            {children}
            <Footer />
            <AppOverlays />
          </Providers>
        </NextIntlClientProvider>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
