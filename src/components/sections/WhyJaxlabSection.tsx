import Image from "next/image";
import { Award, FlaskConical, Headphones, Leaf, ShieldCheck, Users } from "lucide-react";
import { Photo } from "@/components/shared/Photo";
import { Title, card, container } from "@/components/shared/ui";
import type { WhyJaxlabContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

const icons = [Award, Leaf, FlaskConical, Headphones, Users, ShieldCheck];

export function WhyJaxlabSection({ content }: { content: WhyJaxlabContent }) {
  return (
    <section className="bg-paper py-12 md:py-20">
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>

        <div className="mt-7 grid gap-3 md:mt-10 md:grid-cols-[1fr_1.2fr] md:gap-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-auto">
            <Photo {...content.image} sizes="(min-width:768px) 45vw, 100vw" />
          </div>
          <ul className="grid grid-cols-2 gap-2.5 md:gap-3">
            {content.points.map((p, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={p.title} className={cn(card, "p-3.5 md:p-4")}>
                  <Icon aria-hidden className="size-5 text-[#3f7d4f]" strokeWidth={1.6} />
                  <h3 className="mt-1.5 text-[13px] font-semibold text-ink md:text-sm">{p.title}</h3>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-muted md:text-[13px]">{p.body}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={cn(card, "mt-4 p-4 md:mt-6 md:p-6")}>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{content.certsTitle}</p>
          {/* TODO: verifikasi sertifikasi per produk sebelum go-live */}
          <ul className="mt-4 grid grid-cols-6 items-center gap-3 md:gap-8">
            {content.certs.map((c) =>
              c.src ? (
                <li key={c.alt} className="relative h-10 md:h-16">
                  <Image src={c.src} alt={c.alt} fill sizes="90px" className="object-contain" />
                </li>
              ) : null,
            )}
          </ul>
          <div className="mt-5 flex items-center justify-center gap-3 border-t border-line pt-4">
            {content.community.logo.src && (
              <div className="relative h-7 w-28 shrink-0">
                <Image src={content.community.logo.src} alt={content.community.logo.alt} fill sizes="112px" className="object-contain" />
              </div>
            )}
            <p className="text-[11.5px] text-muted">{content.community.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
