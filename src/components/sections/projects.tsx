"use client";

import React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, ExternalLink, Smartphone, Code2, MonitorSmartphone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PROJECTS, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Button } from "../ui/button";

const ProjectsSection = () => {
  const t = useTranslations("projects");

  return (
    <SectionWrapper id="projects" className="max-w-6xl mx-auto py-20 px-6">
      <SectionHeader
        id="projects"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const t = useTranslations("projects");
  const locale = useLocale() as Locale;
  const item = project.content[locale];

  const hasDemo = Boolean(project.links.demo?.trim());
  const hasApk = Boolean(project.links.apk?.trim());
  const hasRepo = Boolean(project.links.repo?.trim());

  return (
    <article className="rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-accent/60">
      <div>
        {/* Gambar / Mockup Device */}
        <div className="relative aspect-[16/10] w-full bg-surface border-b border-border flex flex-col items-center justify-center p-4 overflow-hidden">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <div className="w-11 h-11 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground">
                <MonitorSmartphone className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-muted-foreground px-2">
                {t("mockupTodo", { slug: project.slug })}
              </span>
            </div>
          )}
        </div>

        <div className="p-6">
          <span className="inline-block text-xs font-mono uppercase tracking-wider text-accent border border-accent/25 bg-accent/10 rounded-full px-2.5 py-0.5 mb-3">
            {item.category}
          </span>

          <h3 className="text-xl font-bold text-foreground mb-2">
            {item.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {item.summary}
          </p>

          {/* 3-5 Badge Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2 py-0.5 rounded-md border border-border bg-surface text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Card: Tombol Studi Kasus & Link Opsional */}
      <div className="px-6 pb-6 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
        <Link href={`/projects/${project.slug}`} className="flex-1 min-w-[140px]">
          <Button
            variant="default"
            size="sm"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-1.5"
          >
            <span>{t("openCaseStudy")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Button>
        </Link>

        {(hasDemo || hasApk || hasRepo) && (
          <div className="flex items-center gap-1">
            {hasDemo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("links.demo")} - ${item.title}`}
              >
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            )}
            {hasApk && (
              <a
                href={project.links.apk}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("links.apk")} - ${item.title}`}
              >
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Smartphone className="w-4 h-4" />
                </Button>
              </a>
            )}
            {hasRepo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("links.repo")} - ${item.title}`}
              >
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Code2 className="w-4 h-4" />
                </Button>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectsSection;
