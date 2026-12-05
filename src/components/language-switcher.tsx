"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
}

export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;

    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;

    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const target = hash ? `${pathname}${hash}` : pathname;

    router.replace(target, { locale: nextLocale, scroll: false });
  };

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-card/70 p-0.5 text-xs font-mono",
        className
      )}
    >
      {routing.locales.map((loc, index) => {
        const isActive = locale === loc;
        return (
          <React.Fragment key={loc}>
            {index > 0 && (
              <span className="px-0.5 text-muted-foreground/50 select-none" aria-hidden="true">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => handleLocaleChange(loc)}
              aria-pressed={isActive}
              aria-label={loc.toUpperCase()}
              className={cn(
                "px-2 py-1 rounded-[4px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {loc}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
