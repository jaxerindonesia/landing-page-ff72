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
              {credits.people.map((p) => (
                <li key={p.name}>
                  <span className="inline-flex items-center gap-2">
                    {p.name}
                    {p.linkedin && (
                      <a href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn ${p.name}`} className="text-[#0A66C2] hover:opacity-75">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
                          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                        </svg>
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub ${p.name}`} className="text-ink hover:opacity-75">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
                          <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z" />
                        </svg>
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
