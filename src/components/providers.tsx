"use client";

import { MotionConfig } from "motion/react";
import Preloader from "./preloader";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/toaster";
import { TooltipProvider } from "./ui/tooltip";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
    >
      <MotionConfig reducedMotion="user">
        <Preloader>
          <TooltipProvider>
            {children}
          </TooltipProvider>
          <Toaster />
        </Preloader>
      </MotionConfig>
    </ThemeProvider>
  );
};
