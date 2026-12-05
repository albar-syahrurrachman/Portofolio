"use client";

import { useTranslations } from "next-intl";
import { EXPERIENCE, SkillNames, SKILLS, type Experience } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ExperienceSection = () => {
  const t = useTranslations("experience");

  return (
    <SectionWrapper
      id="experience"
      className="flex flex-col items-center justify-center py-20 z-10"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title={t("title")}
          desc={t("desc")}
          className="mb-12 mt-0"
        />

        <div className="flex flex-col gap-6 relative">
          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) => {
  const t = useTranslations("experience");
  const hasDates = experience.startDate || experience.endDate;
  const points = t.raw(`items.${experience.id}.points`) as string[];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "bg-card text-card-foreground border-border",
          "hover:border-accent transition-colors duration-300",
          "shadow-sm"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">
                {t(`items.${experience.id}.title`)}
              </CardTitle>
              <div className="text-sm font-medium text-muted-foreground">
                {t(`items.${experience.id}.company`)}
                {` • ${t(`items.${experience.id}.location`)}`}
              </div>
            </div>
            {hasDates && (
              <div className="text-xs font-mono text-muted-foreground bg-muted/50 px-2.5 py-1 rounded-md w-fit">
                {experience.startDate}{" "}
                {experience.endDate && `— ${experience.endDate}`}
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground leading-relaxed">
            {points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              if (!skill) return null;
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-2 text-xs font-normal bg-secondary/50 hover:bg-secondary transition-colors border-border/60"
                >
                  <Image
                    src={skill.icon}
                    alt={skill.label}
                    width={14}
                    height={14}
                    unoptimized
                    className="w-3.5 h-3.5 object-contain opacity-80"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
