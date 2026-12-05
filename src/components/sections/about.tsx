"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, GraduationCap, Briefcase } from "lucide-react";
import { config } from "@/data/config";

const AboutSection = () => {
  const t = useTranslations("about");

  return (
    <SectionWrapper id="about" className="w-full max-w-5xl mx-auto py-20 px-6">
      <SectionHeader
        id="about"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />

      {/* Dua kolom di desktop: teks di kiri, foto di kanan; satu kolom di mobile */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-12">
        <div className="md:col-span-7 p-6 md:p-8 rounded-2xl border border-border bg-card text-muted-foreground leading-relaxed space-y-4">
          <p>
            {t("bio1Prefix")}{" "}
            <span className="text-foreground font-semibold">
              {config.author}
            </span>
            . {t("bio1Suffix")}
          </p>
          <p>{t("bio2")}</p>
        </div>

        <div className="md:col-span-5 flex justify-center">
          {/* TODO: Ganti placeholder monogram dengan foto profesional di public/images/profile.jpg */}
          <div className="w-full max-w-[300px] aspect-[4/5] rounded-2xl border border-border bg-card flex flex-col items-center justify-center p-6 text-center shadow-sm">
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
              {t("photoTodo")}
            </span>
          </div>
        </div>
      </div>

      {/* Tiga kartu ringkasan seragam */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card border-border h-full">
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

        <Card className="bg-card border-border h-full">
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

        <Card className="bg-card border-border h-full">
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
