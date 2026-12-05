"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Mail, MessageCircle, ExternalLink } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  const t = useTranslations("contact");

  const hasWhatsapp = Boolean(config.whatsapp?.trim());
  const hasLinkedin = Boolean(config.social.linkedin?.trim());
  const hasGithub = Boolean(config.social.github?.trim());

  const whatsappHref = hasWhatsapp
    ? `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, "")}`
    : "";

  return (
    <SectionWrapper id="contact" className="py-20 max-w-5xl mx-auto px-6">
      <SectionHeader
        id="contact"
        title={t("title")}
        desc={t("desc")}
        className="mb-12"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info Kontak Langsung */}
        <Card className="lg:col-span-5 bg-card border-border rounded-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold">{t("infoTitle")}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1">
              {t("infoDesc")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Email */}
            <a
              href={`mailto:${config.email}`}
              className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border bg-surface hover:border-accent transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-md bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground">
                    {t("emailLabelDirect")}
                  </p>
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                    {config.email}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-accent transition-colors" />
            </a>

            {/* WhatsApp */}
            {hasWhatsapp ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border bg-surface hover:border-accent transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-md bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">
                      {t("whatsappLabel")}
                    </p>
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                      +{config.whatsapp.replace(/[^0-9]/g, "")}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-accent transition-colors" />
              </a>
            ) : (
              <div
                aria-disabled="true"
                className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-border bg-surface/60 opacity-75"
              >
                <div className="w-9 h-9 rounded-md bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground">
                    {t("whatsappLabel")}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    {t("todoContact")}
                  </p>
                </div>
              </div>
            )}

            {/* LinkedIn */}
            {hasLinkedin ? (
              <a
                href={config.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border bg-surface hover:border-accent transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-md bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <SiLinkedin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">
                      {t("linkedinLabel")}
                    </p>
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                      {config.author}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-accent transition-colors" />
              </a>
            ) : (
              <div
                aria-disabled="true"
                className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-border bg-surface/60 opacity-75"
              >
                <div className="w-9 h-9 rounded-md bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                  <SiLinkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground">
                    {t("linkedinLabel")}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    {t("todoContact")}
                  </p>
                </div>
              </div>
            )}

            {/* GitHub */}
            {hasGithub ? (
              <a
                href={config.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3 rounded-lg border border-border bg-surface hover:border-accent transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-md bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <SiGithub className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">
                      {t("githubLabel")}
                    </p>
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                      {config.social.github.replace(/^https?:\/\/(www\.)?github\.com\//, "@")}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-accent transition-colors" />
              </a>
            ) : (
              <div
                aria-disabled="true"
                className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-border bg-surface/60 opacity-75"
              >
                <div className="w-9 h-9 rounded-md bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                  <SiGithub className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground">
                    {t("githubLabel")}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate">
                    {t("todoContact")}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Kontak */}
        <Card className="lg:col-span-7 bg-card border-border rounded-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold">{t("formTitle")}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1">
              {t("directEmailPrefix")}{" "}
              <a
                href={`mailto:${config.email}`}
                className="font-medium text-foreground underline underline-offset-4 hover:text-accent transition-colors"
              >
                {config.email}
              </a>
              .
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
