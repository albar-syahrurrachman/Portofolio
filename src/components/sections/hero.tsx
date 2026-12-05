"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Download, Mail, MessageSquare } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import { cn } from "@/lib/utils";

const HeroSection = () => {
  const t = useTranslations("hero");
  const locale = useLocale();
  // TODO: Tambahkan file public/cv/cv-id.pdf dan public/cv/cv-en.pdf
  const cvHref = `/cv/cv-${locale}.pdf`;

  const hasGithub = Boolean(config.social.github?.trim());
  const hasLinkedin = Boolean(config.social.linkedin?.trim());
  const hasEmail = Boolean(config.email?.trim());

  return (
    <SectionWrapper
      id="hero"
      className={cn("relative w-full min-h-[85vh] flex items-center")}
    >
      <div className="w-full max-w-5xl mx-auto px-6 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center"
        >
          <div className="md:col-span-8 flex flex-col items-start justify-center">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card text-xs font-medium text-muted-foreground mb-6">
              <span
                className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"
                aria-hidden="true"
              />
              <span>{t("availability")}</span>
            </div>

            <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-3">
              {config.author}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-accent mb-4 font-mono">
              {t("role")}
            </p>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              {t("valueProposition")}
            </p>

            {/* Dua tombol dengan bobot visual setara */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link href="#contact">
                <Button
                  size="lg"
                  className="min-w-[168px] flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <MessageSquare className="w-4 h-4" />
                  {t("ctaDiscuss")}
                </Button>
              </Link>

              <a
                href={cvHref}
                download={`CV-Albar-Syahrurrachman-${locale.toUpperCase()}.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                title={t("cvTodo")}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="min-w-[168px] flex items-center justify-center gap-2 border-border hover:border-accent"
                >
                  <Download className="w-4 h-4" />
                  {t("ctaCv")}
                </Button>
              </a>
            </div>

            {/* Baris link ikon: GitHub, LinkedIn, Email */}
            <div className="flex items-center gap-2">
              {hasGithub ? (
                <Link
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("githubLabel")}
                >
                  <Button variant="ghost" size="icon">
                    <SiGithub className="w-5 h-5 text-foreground" />
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  disabled
                  aria-label={`${t("githubLabel")} (TODO)`}
                  title="TODO: Isi URL GitHub di src/data/config.ts"
                >
                  <SiGithub className="w-5 h-5 text-muted-foreground" />
                </Button>
              )}

              {hasLinkedin ? (
                <Link
                  href={config.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("linkedinLabel")}
                >
                  <Button variant="ghost" size="icon">
                    <SiLinkedin className="w-5 h-5 text-foreground" />
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  disabled
                  aria-label={`${t("linkedinLabel")} (TODO)`}
                  title="TODO: Isi URL LinkedIn di src/data/config.ts"
                >
                  <SiLinkedin className="w-5 h-5 text-muted-foreground" />
                </Button>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${config.email}`}
                  aria-label={t("emailLabel")}
                >
                  <Button variant="ghost" size="icon">
                    <Mail className="w-5 h-5 text-foreground" />
                  </Button>
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-4 hidden md:flex items-center justify-center">
            <div className="relative p-6 rounded-2xl border border-border bg-card flex items-center justify-center shadow-sm">
              <Image
                src="/logo/logo-full-light.png"
                alt={t("logoAlt")}
                width={260}
                height={170}
                className="dark:hidden object-contain"
                priority
              />
              <Image
                src="/logo/logo-full-dark.png"
                alt={t("logoAlt")}
                width={260}
                height={170}
                className="hidden dark:block object-contain"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
