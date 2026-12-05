"use client";

import React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, GraduationCap, Briefcase, MapPin, Languages } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

interface AboutSectionProps {
  hasProfilePhoto?: boolean;
}

const AboutSection = ({ hasProfilePhoto = false }: AboutSectionProps) => {
  const t = useTranslations("about");
  const locale = useLocale() as Locale;
  const [imgError, setImgError] = React.useState(false);

  const showPhoto = hasProfilePhoto && !imgError;

  return (
    <SectionWrapper id="about" className="w-full max-w-5xl mx-auto py-20 px-6">
      <SectionHeader
        id="about"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />

      {/* Dua kolom di desktop: teks di kiri, foto berbingkai di kanan; sejajar tinggi */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mb-10">
        <div className="md:col-span-7 flex">
          <div className="w-full p-6 md:p-8 rounded-2xl border border-border bg-card flex flex-col justify-between shadow-sm">
            <div>
              <span className="inline-block text-xs font-mono uppercase tracking-wider text-accent mb-4">
                {t("eyebrow")}
              </span>
              <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
                <p>
                  {t("bio1Prefix")}{" "}
                  <span className="text-foreground font-semibold">
                    {PROFILE.name}
                  </span>
                  . {t("bio1Suffix")}
                </p>
                <p>{t("bio2")}</p>
                <p>{t("bio3")}</p>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-border/70 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-surface/80 px-3.5 py-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {t("locationLabel")}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-surface/80 px-3.5 py-2.5">
                <Languages className="w-4 h-4 text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {t("languagesLabel")}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                    {PROFILE.languages[locale].join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex">
          {/* TODO: Pastikan foto profil tersedia di public/images/albar.jpg */}
          {showPhoto ? (
            <div className="w-full rounded-2xl border border-border bg-card p-3 shadow-sm flex flex-col justify-between">
              <div className="relative w-full flex-1 min-h-[320px] rounded-xl overflow-hidden bg-surface border border-border/60">
                <Image
                  src={PROFILE.photo.path}
                  alt={t("photoAlt")}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover object-top"
                  onError={() => setImgError(true)}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent dark:from-black/55"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {PROFILE.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground bg-surface border border-border rounded-md px-2 py-1 shrink-0">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  ID / EN
                </span>
              </div>
            </div>
          ) : (
            <div className="w-full min-h-[360px] rounded-2xl border border-border bg-card flex flex-col items-center justify-center p-6 text-center shadow-sm">
              <div className="relative w-32 h-32 mb-4 flex items-center justify-center">
                <Image
                  src="/logo/monogram-light.png"
                  alt={t("photoAlt")}
                  width={128}
                  height={128}
                  className="dark:hidden object-contain"
                />
                <Image
                  src="/logo/monogram-dark.png"
                  alt={t("photoAlt")}
                  width={128}
                  height={128}
                  className="hidden dark:block object-contain"
                />
              </div>
              <span className="text-xs font-mono text-muted-foreground border border-dashed border-border rounded-md px-3 py-1.5">
                {t("photoPlaceholder")}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Tiga kartu ringkasan seragam */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border hover:border-accent/50 transition-colors duration-200 h-full">
          <CardContent className="pt-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-base text-foreground mb-2">
              {t("cards.coreStack.title")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("cards.coreStack.description")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors duration-200 h-full">
          <CardContent className="pt-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-base text-foreground mb-2">
              {t("cards.education.title")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("cards.education.description")}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors duration-200 h-full">
          <CardContent className="pt-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-base text-foreground mb-2">
              {t("cards.projectsFocus.title")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("cards.projectsFocus.description")}
            </p>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
