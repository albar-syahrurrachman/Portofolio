import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  ImageIcon,
  MonitorSmartphone,
  Smartphone,
} from "lucide-react";

import { config } from "@/data/config";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PROJECTS.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const item = project.content[locale as Locale];
  const title = `${item.title} | ${config.author}`;

  return {
    metadataBase: new URL(config.site),
    title,
    description: item.summary,
    alternates: {
      canonical: `${config.site}/${locale}/projects/${slug}`,
      languages: {
        id: `${config.site}/id/projects/${slug}`,
        en: `${config.site}/en/projects/${slug}`,
        "x-default": `${config.site}/id/projects/${slug}`,
      },
    },
    openGraph: {
      title,
      description: item.summary,
      url: `${config.site}/${locale}/projects/${slug}`,
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [
        {
          url: project.coverImage || config.ogImg,
          width: 1200,
          height: 630,
          alt: item.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const project = PROJECTS[currentIndex];
  const item = project.content[typedLocale];
  const t = await getTranslations({ locale, namespace: "projects" });

  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  const hasDemo = Boolean(project.links.demo?.trim());
  const hasApk = Boolean(project.links.apk?.trim());
  const hasRepo = Boolean(project.links.repo?.trim());
  const hasArchitectureDiagram = Boolean(project.architectureDiagram?.trim());

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-background py-12 md:py-20 focus:outline-none">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Link */}
        <div className="mb-8">
          <Link href="/#projects">
            <Button
              variant="ghost"
              size="sm"
              className="pl-0 text-muted-foreground hover:text-foreground gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {t("detail.backToProjects")}
            </Button>
          </Link>
        </div>

        {/* Project Header */}
        <header className="mb-10">
          <span className="inline-block text-xs font-mono uppercase tracking-wider text-accent border border-accent/25 bg-accent/10 rounded-full px-3 py-1 mb-4">
            {item.category}
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            {item.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            {item.summary}
          </p>

          {(hasDemo || hasApk || hasRepo) && (
            <div className="flex flex-wrap gap-3">
              {hasDemo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t("links.demo")}
                  </Button>
                </a>
              )}
              {hasApk && (
                <a
                  href={project.links.apk}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <Smartphone className="w-4 h-4" />
                    {t("links.apk")}
                  </Button>
                </a>
              )}
              {hasRepo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <Code2 className="w-4 h-4" />
                    {t("links.repo")}
                  </Button>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Cover Mockup */}
        <div className="relative aspect-[16/9] w-full rounded-2xl border border-border bg-card overflow-hidden flex items-center justify-center mb-12">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={item.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center gap-3 p-6">
              <div className="w-14 h-14 rounded-xl border border-border bg-surface flex items-center justify-center text-muted-foreground">
                <MonitorSmartphone className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {t("mockupTodo", { slug: project.slug })}
              </span>
            </div>
          )}
        </div>

        {/* Case Study Sections */}
        <div className="space-y-10">
          <CaseStudyBlock
            title={t("detail.overview")}
            text={item.overview}
            headingLevel="h2"
          />

          {/* Kelompok 1: Ringkasan Bisnis */}
          <section
            aria-labelledby="business-overview-heading"
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start gap-4 pb-5 border-b border-border">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="business-overview-heading"
                  className="text-xl sm:text-2xl font-bold text-foreground tracking-tight"
                >
                  {t("detail.businessGroupTitle")}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("detail.businessGroupDesc")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <CaseStudyBlock
                title={t("detail.problem")}
                text={item.problem}
              />
              <CaseStudyBlock
                title={t("detail.solution")}
                text={item.solution}
              />
            </div>

            <CaseStudyBlock title={t("detail.impact")} text={item.impact} />

            {/* Fitur Utama */}
            <section className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {t("detail.features")}
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {item.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
            </section>
          </section>

          {/* Kelompok 2: Detail Teknis */}
          <section
            aria-labelledby="technical-details-heading"
            className="rounded-2xl border border-accent/25 bg-card p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start gap-4 pb-5 border-b border-border">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="technical-details-heading"
                  className="text-xl sm:text-2xl font-bold text-foreground tracking-tight"
                >
                  {t("detail.technicalGroupTitle")}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("detail.technicalGroupDesc")}
                </p>
              </div>
            </div>

            <CaseStudyBlock
              title={t("detail.architecture")}
              text={item.architecture}
              surfaceVariant="surface"
            />

            {/* Slot Opsional Diagram Arsitektur (hanya tampil jika data tersedia) */}
            {hasArchitectureDiagram && (
              <section className="rounded-xl border border-border bg-surface p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {t("detail.architectureDiagram")}
                </h3>
                <div className="relative aspect-[16/9] w-full rounded-lg border border-border bg-card overflow-hidden">
                  <Image
                    src={project.architectureDiagram!}
                    alt={t("detail.architectureDiagramAlt", {
                      title: item.title,
                    })}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </section>
            )}

            {/* Teknologi */}
            <section className="rounded-xl border border-border bg-surface p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {t("detail.techStack")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm font-mono px-3 py-1 rounded-md border border-border bg-card text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <CaseStudyBlock
              title={t("detail.challenges")}
              text={item.challenges}
              surfaceVariant="surface"
            />

            <CaseStudyBlock
              title={t("detail.role")}
              text={item.role}
              surfaceVariant="surface"
            />
          </section>

          {/* Galeri Screenshot */}
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              {t("detail.gallery")}
            </h2>
            {project.screenshots.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.screenshots.map((shot, idx) => (
                  <div
                    key={shot}
                    className="relative aspect-video rounded-lg border border-border overflow-hidden bg-surface"
                  >
                    <Image
                      src={shot}
                      alt={`${item.title} screenshot ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border bg-surface p-8 flex flex-col items-center justify-center text-center gap-2">
                <ImageIcon className="w-6 h-6 text-muted-foreground" />
                <span className="text-xs font-mono text-muted-foreground">
                  {t("detail.galleryTodo", { slug: project.slug })}
                </span>
              </div>
            )}
          </section>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project Navigation"
          className="mt-12 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            {prevProject && (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group block rounded-xl border border-border bg-card p-4 hover:border-accent transition-colors"
              >
                <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 mb-1">
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                  {t("detail.prevProject")}
                </span>
                <span className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {prevProject.content[typedLocale].title}
                </span>
              </Link>
            )}
          </div>

          <div>
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group block rounded-xl border border-border bg-card p-4 hover:border-accent transition-colors sm:text-right"
              >
                <span className="text-xs font-mono text-muted-foreground flex items-center sm:justify-end gap-1.5 mb-1">
                  {t("detail.nextProject")}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {nextProject.content[typedLocale].title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </main>
  );
}

function CaseStudyBlock({
  title,
  text,
  headingLevel = "h3",
  surfaceVariant = "card",
}: {
  title: string;
  text: string;
  headingLevel?: "h2" | "h3";
  surfaceVariant?: "card" | "surface";
}) {
  const Heading = headingLevel;
  const bgClass = surfaceVariant === "surface" ? "bg-surface" : "bg-card";

  return (
    <section className={`rounded-xl border border-border ${bgClass} p-6`}>
      <Heading className="text-lg font-semibold text-foreground mb-3">
        {title}
      </Heading>
      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
        {text}
      </p>
    </section>
  );
}
