"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackCtaClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";

type Variant = "primary" | "mint" | "light" | "outline";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-[#2f6d45] to-[#173f28] text-white shadow-[0_8px_18px_-8px_rgba(18,48,31,0.7)] hover:from-[#2a6340] hover:to-[#12301f]",
  mint: "bg-mint text-forest-deep hover:bg-[#a9dcae]",
  light: "bg-white text-forest-deep hover:bg-cream",
  outline: "border border-forest/40 bg-white text-forest hover:bg-forest hover:text-white",
};

export interface CtaButtonProps {
  href: string;
  label: string;
  /** Nama lokasi CTA untuk tracking, mis. "hero" */
  location: string;
  offerSlug?: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function CtaButton({
  href,
  label,
  location,
  offerSlug,
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: CtaButtonProps) {
  return (
    <Link
      href={href}
      onClick={() => trackCtaClick(location, offerSlug)}
      {...(/^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
        size === "lg" && "min-h-14 px-8 text-base md:text-lg",
        size === "md" && "min-h-12 px-6 text-sm",
        size === "sm" && "min-h-10 px-4 text-xs",
        fullWidth && "w-full",
        variants[variant],
        className,
      )}
    >
      {label}
      <ArrowRight aria-hidden className={cn("transition-transform group-hover:translate-x-1", size === "lg" ? "size-5" : "size-4")} />
    </Link>
  );
}
