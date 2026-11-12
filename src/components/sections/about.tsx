import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, GraduationCap, Briefcase } from "lucide-react";

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="w-full max-w-5xl mx-auto py-20 px-6">
      <SectionHeader
        id="about"
        title="Tentang Saya"
        desc="Latar belakang akademis dan fokus rekayasa perangkat lunak."
        className="mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card className="bg-card/60 border-border">
          <CardContent className="pt-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Code2 className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Stack Utama</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fokus pada pengembangan aplikasi dengan ekosistem Laravel, Flutter, Kotlin, PHP, dan basis data MySQL.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/60 border-border">
          <CardContent className="pt-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Pendidikan Formal</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sistem Informasi, UPBJJ-UT Bandung. Memperdalam pemahaman arsitektur sistem informasi dan rekayasa perangkat lunak.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/60 border-border">
          <CardContent className="pt-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
              <Briefcase className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Pengembangan Proyek</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Pengembangan proyek aplikasi mandiri yang berorientasi pada penyelesaian kebutuhan operasional nyata.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="p-6 md:p-8 rounded-2xl border border-border bg-card/40 backdrop-blur-sm text-muted-foreground leading-relaxed space-y-4">
        <p>
          Nama saya <span className="text-foreground font-semibold">Albar Syahrurrachman</span>. Saya adalah pengembang perangkat lunak yang berfokus pada pengembangan sistem full-stack dan aplikasi mobile.
        </p>
        <p>
          Melalui kombinasi pengembangan backend terstruktur (Laravel, PHP) dan antarmuka aplikasi mobile (Flutter, Kotlin Jetpack Compose), saya merancang dan membangun sistem perangkat lunak end-to-end yang andal, efisien, dan berpusat pada kebutuhan fungsional pengguna.
        </p>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
