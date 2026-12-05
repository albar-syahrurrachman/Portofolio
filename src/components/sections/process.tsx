"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CheckCircle2, Code2, MessageSquare } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Button } from "../ui/button";

const PROCESS_STEPS = [
  { key: "discussion", Icon: MessageSquare },
  { key: "development", Icon: Code2 },
  { key: "delivery", Icon: CheckCircle2 },
] as const;

const ProcessSection = () => {
  const t = useTranslations("process");

  return (
    <SectionWrapper id="process" className="w-full max-w-5xl mx-auto py-20 px-6">
      <SectionHeader
        id="process"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />

      {/* Horizontal stepper di desktop, vertikal di mobile */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Garis penghubung horizontal pada desktop */}
        <div
          className="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-border"
          aria-hidden="true"
        />

        {PROCESS_STEPS.map(({ key, Icon }, index) => (
          <div
            key={key}
            className="relative flex flex-col rounded-xl border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center relative z-10">
                <Icon className="w-5 h-5" />
              </div>
              <span className="font-mono text-xs font-semibold text-accent border border-accent/25 bg-accent/10 rounded-full px-2.5 py-0.5">
                {t(`steps.${key}.step`)}
              </span>
            </div>

            <h3 className="font-semibold text-base text-foreground mb-2">
              {t(`steps.${key}.title`)}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {t(`steps.${key}.description`)}
            </p>

            {/* Garis konektor vertikal di mobile antar langkah */}
            {index < PROCESS_STEPS.length - 1 && (
              <div
                className="md:hidden absolute -bottom-6 left-10 w-px h-6 bg-border"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="#contact">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            {t("ctaDiscuss")}
          </Button>
        </Link>
      </div>
    </SectionWrapper>
  );
};

export default ProcessSection;
