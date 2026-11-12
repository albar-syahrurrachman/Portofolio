import React from "react";
import Image from "next/image";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS, Skill } from "@/data/constants";

const SkillsSection = () => {
  const skillList: Skill[] = Object.values(SKILLS);

  return (
    <SectionWrapper id="skills" className="w-full max-w-6xl mx-auto py-20 px-6">
      <SectionHeader
        id="skills"
        title="Keahlian & Tech Stack"
        desc="Teknologi dan tools yang saya gunakan dalam pengembangan perangkat lunak."
        className="mb-12"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {skillList.map((skill) => (
          <div
            key={skill.id}
            className="flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-200 text-center group"
          >
            <div className="w-12 h-12 flex items-center justify-center mb-3 transition-transform group-hover:scale-110">
              <Image
                src={skill.icon}
                alt={skill.label}
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
                unoptimized
              />
            </div>
            <span className="font-semibold text-sm text-foreground">
              {skill.label}
            </span>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {skill.shortDescription}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
