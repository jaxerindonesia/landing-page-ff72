"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { FooterContent } from "@/modules/landing/types";

const CLICKS_TO_REVEAL = 3;
const CLICK_WINDOW_MS = 1500;

/** Logo footer; klik 3x berturut-turut untuk menampilkan kredit pembuat website. */
export function FooterLogoCredits({ logo, credits }: Pick<FooterContent, "logo" | "credits">) {
  const [open, setOpen] = useState(false);
  const clicks = useRef<number[]>([]);

  if (!logo.src) return null;

  function handleClick() {
    if (open) {
      setOpen(false);
      clicks.current = [];
      return;
    }
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < CLICK_WINDOW_MS), now];
    if (clicks.current.length >= CLICKS_TO_REVEAL) {
      setOpen(true);
      clicks.current = [];
    }
  }

  return (
    <div>
      <button type="button" onClick={handleClick} aria-label={logo.alt} className="relative block h-8 w-32 cursor-default select-none">
        <Image src={logo.src} alt={logo.alt} fill sizes="128px" className="object-contain object-left" draggable={false} />
      </button>
      <div
        aria-hidden={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-4 rounded-xl border border-line bg-white p-4 text-sm">
            <p className="eyebrow text-muted">{credits.title}</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink">
              {credits.names.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
