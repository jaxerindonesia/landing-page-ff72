"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronRight, CircleHelp, Layers, Leaf, ListChecks, Menu, MessageSquareQuote, Package, X, type LucideIcon } from "lucide-react";
import type { CtaLink, NavbarContent } from "@/modules/landing/types";
import { trackCtaClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";

/** Ikon dekoratif per anchor menu; anchor lain memakai ikon default */
const icons: Record<string, LucideIcon> = {
  "#ff72": Leaf,
  "#cara-kerja": ListChecks,
  "#produk": Package,
  "#testimoni": MessageSquareQuote,
  "#paket": Layers,
  "#faq": CircleHelp,
};

export function MobileNav({ navbar, cta }: { navbar: NavbarContent; cta: CtaLink }) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="flex size-11 items-center justify-center text-forest-deep"
      >
        <Menu className="size-6" />
      </button>

      {mounted && createPortal(<>
      {/* Overlay — di-portal ke body karena header memakai backdrop-blur (mengurung elemen fixed) */}
      <div
        onClick={close}
        aria-hidden
        className={cn(
          "fixed inset-0 z-[60] bg-forest-deep/50 lg:hidden backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Drawer */}
      <aside
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        inert={!open}
        className={cn(
          "fixed inset-y-0 left-0 z-[60] flex lg:hidden w-[82%] max-w-80 flex-col bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-forest/10 px-5">
          <div className="relative h-7 w-28">
            {navbar.logo.src && <Image src={navbar.logo.src} alt={navbar.logo.alt} fill sizes="112px" className="object-contain object-left" />}
          </div>
          <button type="button" onClick={close} aria-label="Tutup menu" className="flex size-11 items-center justify-center rounded-full text-forest-deep hover:bg-mint-soft">
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navigasi mobile">
          <ul className="space-y-1">
            {navbar.links.map((l) => {
              const Icon = icons[l.href] ?? Leaf;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={close}
                    className="group flex min-h-12 items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-ink transition-colors hover:bg-mint-soft hover:text-forest-deep"
                  >
                    <span className="flex size-9 items-center justify-center rounded-lg bg-mint-soft text-forest group-hover:bg-white">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="flex-1">{l.label}</span>
                    <ChevronRight className="size-4 text-ink/30 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-forest/10 p-5">
          <Link
            href={cta.href}
            onClick={() => {
              trackCtaClick("mobile_nav", cta.offerSlug);
              close();
            }}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#2f6d45] to-[#173f28] text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(18,48,31,0.7)]"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </aside>
      </>, document.body)}
    </div>
  );
}
