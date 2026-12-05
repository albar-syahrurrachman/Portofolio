import fs from "node:fs";
import path from "node:path";
import React from "react";
import { setRequestLocale } from "next-intl/server";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ServicesSection from "@/components/sections/services";
import ProcessSection from "@/components/sections/process";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import { PROFILE } from "@/data/profile";

function publicAssetExists(publicRelativePath: string): boolean {
  const normalized = publicRelativePath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", normalized));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const hasProfilePhoto = publicAssetExists(PROFILE.photo.path);
  const cvAvailable = {
    id: publicAssetExists(PROFILE.cv.paths.id),
    en: publicAssetExists(PROFILE.cv.paths.en),
  };

  return (
    <SmoothScroll>
      <main
        id="main-content"
        tabIndex={-1}
        className={cn("min-h-screen bg-background focus:outline-none")}
      >
        <div className="bg-background">
          <HeroSection cvAvailable={cvAvailable} />
        </div>
        <div className="bg-surface border-y border-border/60">
          <AboutSection hasProfilePhoto={hasProfilePhoto} />
        </div>
        <div className="bg-background">
          <ServicesSection />
        </div>
        <div className="bg-surface border-y border-border/60">
          <ProcessSection />
        </div>
        <div className="bg-background">
          <SkillsSection />
        </div>
        <div className="bg-surface border-y border-border/60">
          <ExperienceSection />
        </div>
        <div className="bg-background">
          <ProjectsSection />
        </div>
        <div className="bg-surface border-t border-border/60">
          <ContactSection />
        </div>
      </main>
    </SmoothScroll>
  );
}
