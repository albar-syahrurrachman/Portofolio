"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  const year = new Date().getFullYear();
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");

  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-4 border-t border-border px-6 py-8 sm:flex-row sm:justify-between max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <div className="relative w-7 h-7 flex items-center justify-center">
          <Image
            src="/logo/monogram-light.png"
            alt={tFooter("logoAlt")}
            width={28}
            height={28}
            className="dark:hidden object-contain"
          />
          <Image
            src="/logo/monogram-dark.png"
            alt={tFooter("logoAlt")}
            width={28}
            height={28}
            className="hidden dark:block object-contain"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          © {year} {config.author}. {tFooter("rightsReserved")}
        </p>
      </div>
      <SocialMediaButtons />
      <nav className="flex gap-2 sm:gap-4 z-10">
        {footer.map((link, index) => {
          const { key, href } = link;
          return (
            <Link
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              href={href}
              key={`l_${index}`}
            >
              <Button variant={"link"} size="sm" className="text-xs h-auto p-1">
                {tNav(key)}
              </Button>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}

export default Footer;
