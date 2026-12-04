import Image from "next/image";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { container } from "@/components/shared/Photo";
import type { FooterContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

export function SiteFooter({ content, whatsappHref }: { content: FooterContent; whatsappHref: string }) {
  return (
    <footer className="bg-cream pb-28 pt-16 md:pb-12">
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-4">
          {content.logo.src && (
            <div className="relative h-8 w-32">
              <Image src={content.logo.src} alt={content.logo.alt} fill sizes="128px" className="object-contain object-left" />
            </div>
          )}
          <p className="display mt-5 text-2xl text-forest-deep">{content.tagline}</p>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow text-muted">{content.contactTitle}</p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-2 text-sm text-ink hover:text-forest">
            <WhatsAppGlyph className="size-4 text-[#25d366]" /> {content.whatsappLabel}
          </a>
          <ul className="mt-3 space-y-2 text-sm">
            {content.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-forest">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted">{content.disclaimerTitle}</p>
          <p className="mt-4 text-xs leading-relaxed text-muted">{content.disclaimer}</p>
        </div>
      </div>
      <p className={cn(container, "mt-12 border-t border-line pt-6 text-xs text-muted")}>{content.copyright}</p>
    </footer>
  );
}
