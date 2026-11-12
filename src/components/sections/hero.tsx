import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import { Mail, ArrowDown } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-[90vh] md:min-h-screen flex items-center")}>
      <div className="w-full max-w-5xl mx-auto px-6 py-24 md:py-32">
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 flex flex-col items-start justify-center">
              <BlurIn delay={0.2}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 backdrop-blur-sm text-xs font-mono text-muted-foreground mb-6">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                  Tersedia untuk Peluang & Kolaborasi
                </div>
              </BlurIn>

              <BlurIn delay={0.4}>
                <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-foreground mb-4">
                  {config.author}
                </h1>
              </BlurIn>

              <BlurIn delay={0.6}>
                <p className="text-xl sm:text-2xl font-medium text-accent mb-4 font-mono">
                  Full-Stack & Mobile Developer
                </p>
              </BlurIn>

              <BlurIn delay={0.8}>
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
                  Full-Stack & Mobile Developer yang merancang dan membangun sistem perangkat lunak end-to-end — menghubungkan backend yang tangguh dengan aplikasi mobile yang responsif untuk menyelesaikan masalah operasional nyata.
                </p>
              </BlurIn>

              <BlurIn delay={1.0}>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="#contact">
                    <Button size="lg" className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                      <Mail className="w-4 h-4" />
                      Hubungi Saya
                    </Button>
                  </Link>

                  <Link href="#projects">
                    <Button variant="outline" size="lg" className="flex items-center gap-2 border-border hover:border-accent">
                      <ArrowDown className="w-4 h-4" />
                      Lihat Proyek
                    </Button>
                  </Link>

                  <div className="flex items-center gap-2 ml-2">
                    {config.social.github && (
                      <Link href={config.social.github} target="_blank" aria-label="GitHub">
                        <Button variant="ghost" size="icon">
                          <SiGithub className="w-5 h-5 text-foreground" />
                        </Button>
                      </Link>
                    )}
                    {config.social.linkedin && (
                      <Link href={config.social.linkedin} target="_blank" aria-label="LinkedIn">
                        <Button variant="ghost" size="icon">
                          <SiLinkedin className="w-5 h-5 text-foreground" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </BlurIn>
            </div>

            <div className="md:col-span-4 hidden md:flex items-center justify-center">
              <BlurIn delay={0.8}>
                <div className="relative p-6 rounded-2xl border border-border bg-card/40 backdrop-blur-sm flex items-center justify-center shadow-sm">
                  {/* Logo tema terang */}
                  <Image
                    src="/logo/logo-full-light.png"
                    alt="Logo Albar Syahrurrachman"
                    width={280}
                    height={180}
                    className="dark:hidden object-contain"
                    priority
                  />
                  {/* Logo tema gelap */}
                  <Image
                    src="/logo/logo-full-dark.png"
                    alt="Logo Albar Syahrurrachman"
                    width={280}
                    height={180}
                    className="hidden dark:block object-contain"
                    priority
                  />
                </div>
              </BlurIn>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
