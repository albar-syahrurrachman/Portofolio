"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, Copy, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import ContactForm from "../ContactForm";
import { PROFILE, getWhatsAppUrl } from "@/data/profile";
import type { Locale } from "@/i18n/routing";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  const t = useTranslations("contact");
  const tHero = useTranslations("hero");
  const locale = useLocale() as Locale;
  const { toast } = useToast();
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      toast({
        title: tHero("emailCopiedTitle"),
        description: tHero("emailCopiedDesc", { email: PROFILE.email }),
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Abaikan jika akses clipboard ditolak browser
    }
  };

  const hasWhatsapp = Boolean(PROFILE.whatsapp.number?.trim());
  const hasLinkedin = Boolean(PROFILE.social.linkedin?.trim());
  const hasGithub = Boolean(PROFILE.social.github?.trim());

  const whatsappHref = hasWhatsapp ? getWhatsAppUrl(locale) : "";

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
            <div className="flex items-center justify-between gap-2 p-3 rounded-lg border border-border bg-surface hover:border-accent transition-colors group">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 min-w-0 flex-1"
              >
                <div className="w-9 h-9 rounded-md bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground">
                    {t("emailLabelDirect")}
                  </p>
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleCopyEmail}
                aria-label={copiedEmail ? t("emailCopied") : t("copyEmail")}
                title={copiedEmail ? t("emailCopied") : t("copyEmail")}
                className="h-8 w-8 shrink-0 text-muted-foreground hover:text-accent"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-accent" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* WhatsApp (tombol Chat WhatsApp tanpa menampilkan nomor sebagai teks) */}
            {hasWhatsapp ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("whatsappCta")}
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
                      {t("whatsappCta")}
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
                href={PROFILE.social.linkedin}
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
                      {PROFILE.name}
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
                href={PROFILE.social.github}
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
                      {PROFILE.social.github.replace(/^https?:\/\/(www\.)?github\.com\//, "@")}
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
                href={`mailto:${PROFILE.email}`}
                className="font-medium text-foreground underline underline-offset-4 hover:text-accent transition-colors"
              >
                {PROFILE.email}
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
