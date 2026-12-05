"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import LanguageSwitcher from "../language-switcher";
import { Button } from "../ui/button";
import { config } from "@/data/config";

type SectionId =
  | "hero"
  | "about"
  | "services"
  | "process"
  | "skills"
  | "experience"
  | "projects"
  | "contact";

const NAV_ITEMS: {
  key: "about" | "services" | "skills" | "experience" | "projects";
  id: SectionId;
}[] = [
  { key: "about", id: "about" },
  { key: "services", id: "services" },
  { key: "skills", id: "skills" },
  { key: "experience", id: "experience" },
  { key: "projects", id: "projects" },
];

const Header = () => {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll-spy using IntersectionObserver on home page sections
  useEffect(() => {
    if (!isHome) return;

    const sectionIds: SectionId[] = [
      "hero",
      "about",
      "services",
      "process",
      "skills",
      "experience",
      "projects",
      "contact",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isHome]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    setMobileMenuOpen(false);
    if (!isHome) return;

    const target = document.getElementById(sectionId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${sectionId}`);
      setActiveSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo + Name */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <Image
              src="/logo/monogram-light.png"
              alt={config.author}
              width={32}
              height={32}
              priority
              className="dark:hidden object-contain"
            />
            <Image
              src="/logo/monogram-dark.png"
              alt={config.author}
              width={32}
              height={32}
              priority
              className="hidden dark:block object-contain"
            />
          </div>
          <span className="font-semibold text-sm tracking-tight text-foreground group-hover:text-accent transition-colors">
            {config.author}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-accent bg-accent/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
                aria-current={isActive ? "location" : undefined}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Controls + Contact CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
          <FunnyThemeToggle />
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
          >
            <Button
              size="sm"
              className={cn(
                "ml-1 bg-primary text-primary-foreground hover:bg-primary/90",
                isHome && activeSection === "contact" && "ring-2 ring-ring ring-offset-2 ring-offset-background"
              )}
            >
              {t("contact")}
            </Button>
          </Link>
        </div>

        {/* Mobile Controls + Hamburger */}
        <div className="flex md:hidden items-center gap-1.5">
          <LanguageSwitcher />
          <FunnyThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={mobileMenuOpen}
            className="w-9 h-9"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                isHome && activeSection === "hero"
                  ? "text-accent bg-accent/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              )}
            >
              {t("home")}
            </Link>
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={cn(
                    "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "text-accent bg-accent/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <div className="pt-2 mt-1 border-t border-border">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="block"
              >
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {t("contact")}
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
