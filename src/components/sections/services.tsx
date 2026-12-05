"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { CreditCard, Globe, Server, Smartphone } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent } from "@/components/ui/card";

const SERVICE_ITEMS = [
  { key: "web", Icon: Globe },
  { key: "mobile", Icon: Smartphone },
  { key: "backend", Icon: Server },
  { key: "integration", Icon: CreditCard },
] as const;

const ServicesSection = () => {
  const t = useTranslations("services");

  return (
    <SectionWrapper id="services" className="w-full max-w-5xl mx-auto py-20 px-6">
      <SectionHeader
        id="services"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICE_ITEMS.map(({ key, Icon }) => (
          <Card
            key={key}
            className="bg-card border-border h-full hover:border-accent/60 transition-colors duration-200"
          >
            <CardContent className="pt-6">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-2">
                {t(`items.${key}.title`)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(`items.${key}.description`)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ServicesSection;
