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

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SmoothScroll>
      <main
        id="main-content"
        tabIndex={-1}
        className={cn("min-h-screen bg-background focus:outline-none")}
      >
        <div className="bg-background">
          <HeroSection />
        </div>
        <div className="bg-surface border-y border-border/60">
          <AboutSection />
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
