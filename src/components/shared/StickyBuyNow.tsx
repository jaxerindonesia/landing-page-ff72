"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { trackCtaClick } from "@/lib/tracking";
import { cn, formatRupiah } from "@/lib/utils";

/** Bar "FF72 Set Lengkap — BELI SEKARANG" fixed di bawah layar mobile (referensi 1). */
export function StickyBuyNow({
  href,
  label,
  title,
  price,
  offerSlug,
  image,
}: {
  href: string;
  label: string;
  title: string;
  price: number;
  offerSlug: string;
  image: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-forest/10 bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-2.5">
        <div className="relative h-11 w-16 shrink-0">
          <Image src={image} alt="" fill sizes="64px" className="object-contain" />
        </div>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-serif text-[15px] font-bold italic text-forest-deep">{title}</p>
          <p className="text-[12px] font-semibold text-[#3f7d4f]">{formatRupiah(price)}</p>
        </div>
        <Link
          href={href}
          tabIndex={visible ? 0 : -1}
          onClick={() => trackCtaClick("sticky_mobile", offerSlug)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-gradient-to-b from-[#2f6d45] to-[#173f28] px-4 text-[13px] font-semibold uppercase text-white"
        >
          {label} <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}
