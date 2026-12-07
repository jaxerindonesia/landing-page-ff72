import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { MobileNav } from "@/components/shared/MobileNav";
import type { AnnouncementContent, CtaLink, NavbarContent } from "@/modules/landing/types";
import { container } from "@/components/shared/ui";
import { cn } from "@/lib/utils";

export function SiteHeader({
  announcement,
  navbar,
  cta,
}: {
  announcement: AnnouncementContent;
  navbar: NavbarContent;
  cta: CtaLink;
}) {
  return (
    <>
      <a href={announcement.href} className="block bg-gradient-to-r from-[#1d4a35] via-[#2f6d45] to-[#1d4a35] text-white">
        <p className={cn(container, "flex min-h-9 items-center justify-center gap-2 py-1.5 text-center text-[11px] font-medium md:text-[13px]")}>
          {announcement.text}
        </p>
      </a>
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-white/95 backdrop-blur">
        <nav className={cn(container, "relative grid h-14 grid-cols-[1fr_auto_1fr] items-center lg:flex lg:h-[72px] lg:justify-between lg:gap-8")} aria-label="Navigasi utama">
          <MobileNav navbar={navbar} cta={cta} />
          <Link href="/" className="relative block h-7 w-28 shrink-0 md:h-8 md:w-32 lg:order-first" aria-label="Jaxlab — beranda">
            {navbar.logo.src && <Image src={navbar.logo.src} alt={navbar.logo.alt} fill sizes="128px" className="object-contain lg:object-left" priority />}
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {navbar.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-[14px] font-medium text-ink/75 transition-colors hover:bg-mint-soft hover:text-forest-deep"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center justify-end gap-3">
            <Link
              href={cta.href}
              className="hidden min-h-10 items-center rounded-full bg-forest px-5 text-[13px] font-semibold text-white md:inline-flex"
            >
              {cta.label}
            </Link>
            <Link href={cta.href} aria-label="Keranjang — checkout FF72" className="relative flex size-11 items-center justify-center text-forest-deep">
              <ShoppingCart className="size-6" />
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
