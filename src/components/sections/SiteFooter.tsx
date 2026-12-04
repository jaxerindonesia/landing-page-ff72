import { FooterLogoCredits } from "@/components/shared/FooterLogoCredits";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { container } from "@/components/shared/Photo";
import type { FooterContent, SocialPlatform } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

const SOCIAL_PATHS: Record<SocialPlatform, string> = {
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 2.2c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 10.3 2.6 10.7 2.6 12s0 1.7.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.4a4.2 4.2 0 110 8.4 4.2 4.2 0 010-8.4zm0 6.9a2.7 2.7 0 100-5.4 2.7 2.7 0 000 5.4zm5.3-7.1a1 1 0 11-2 0 1 1 0 012 0z",
  tiktok:
    "M16.6 2h-3.3v13.2a2.9 2.9 0 11-2.9-2.9c.3 0 .6 0 .8.1V9a6.2 6.2 0 105.4 6.2V8.6a7.9 7.9 0 004.4 1.4V6.7a4.4 4.4 0 01-4.4-4.4V2z",
  youtube:
    "M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z",
};

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
      <path d={SOCIAL_PATHS[platform]} />
    </svg>
  );
}

export function SiteFooter({ content, whatsappHref }: { content: FooterContent; whatsappHref: string }) {
  return (
    <footer className="bg-cream pb-28 pt-16 md:pb-12">
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-4">
          <FooterLogoCredits logo={content.logo} credits={content.credits} />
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
          <p className="eyebrow mt-8 text-muted">{content.socialTitle}</p>
          <ul className="mt-4 flex gap-3">
            {content.socials.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.platform} ${s.label}`}
                  title={s.label}
                  className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-forest-deep transition-colors hover:bg-forest hover:text-white"
                >
                  <SocialIcon platform={s.platform} />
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
