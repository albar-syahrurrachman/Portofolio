import { cn } from "@/lib/utils";
import Link from "next/link";
import { ReactNode } from "react";

export const SectionHeader = ({
  id,
  title,
  desc,
  className,
}: {
  id: string;
  title: string | ReactNode;
  desc?: string;
  className?: string;
}) => {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <Link href={`#${id}`} className="inline-block group">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
          {title}
        </h2>
      </Link>
      {desc && (
        <p className="mt-3 mx-auto max-w-2xl font-normal text-sm sm:text-base text-muted-foreground leading-relaxed">
          {desc}
        </p>
      )}
    </div>
  );
};
