"use client";

import { cn } from "@/lib/utils";
import { FadeInUp } from "@/components/ui/MotionWrappers";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  overline?: string;
  className?: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  overline,
  className,
  align = "center",
  light = false,
}: SectionTitleProps) {
  return (
    <FadeInUp
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {overline && (
        <p
          className={cn(
            "text-xs font-heading font-medium uppercase tracking-widest mb-4",
            light ? "text-zinc-500" : "text-text-secondary"
          )}
        >
          {overline}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4",
          light ? "text-black" : "text-text-primary"
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "h-px w-12 mb-4",
          light ? "bg-zinc-300" : "bg-white/20",
          align === "center" && "mx-auto"
        )}
      />
      {subtitle && (
        <p
          className={cn(
            "text-lg max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-zinc-600" : "text-text-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
    </FadeInUp>
  );
}
