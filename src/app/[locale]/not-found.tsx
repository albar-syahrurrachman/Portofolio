"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  const t = useTranslations("notFound");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center z-10 relative">
      <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground mb-3">
        {t("code")}
      </span>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
        {t("title")}
      </h1>
      <p className="text-muted-foreground max-w-md mb-8 text-base">
        {t("description")}
      </p>
      <Link href="/">
        <Button size="lg" className="px-6">
          {t("backHome")}
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
