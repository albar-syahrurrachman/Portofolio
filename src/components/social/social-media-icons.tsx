"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub className="w-5 h-5 text-foreground" />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin className="w-5 h-5 text-foreground" />,
  },
  {
    name: "Twitter",
    href: config.social.twitter,
    icon: <SiX className="w-5 h-5 text-foreground" />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: <SiInstagram className="w-5 h-5 text-foreground" />,
  },
].filter((b) => Boolean(b.href));

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex items-center gap-1 z-10">
      {show &&
        BUTTONS.map((button) => (
          <Link
            href={button.href}
            key={button.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={button.name}
          >
            <Button variant="ghost" size="icon" className="w-9 h-9">
              {button.icon}
            </Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
