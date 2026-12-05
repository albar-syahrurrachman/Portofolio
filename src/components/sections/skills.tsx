"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILL_CATEGORIES } from "@/data/skills";
import { cn } from "@/lib/utils";

const SkillsSection = () => {
  const t = useTranslations("skills");

  return (
    <SectionWrapper id="skills" className="w-full max-w-5xl mx-auto py-20 px-6">
      <SectionHeader
        id="skills"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4"
          >
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {t(`categories.${category.id}`)}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {category.items.map((skill) => (
                <div
                  key={skill.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground hover:border-accent transition-colors duration-200"
                >
                  <Image
                    src={skill.icon}
                    alt={skill.label}
                    width={18}
                    height={18}
                    className={cn(
                      "w-[18px] h-[18px] object-contain shrink-0",
                      skill.darkInvert && "dark:invert"
                    )}
                    unoptimized
                  />
                  <span>{skill.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
