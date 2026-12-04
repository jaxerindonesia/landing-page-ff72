import { CtaButton } from "@/components/shared/CtaButton";
import { Photo } from "@/components/shared/Photo";
import Image from "next/image";
import { Title, card, container } from "@/components/shared/ui";
import type { ChallengesContent, CtaLink } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

/** Referensi 1 bawah: 3 kartu foto + banner "FF72 Set Lengkap" */
export function ChallengesSection({ content, cta }: { content: ChallengesContent; cta: CtaLink }) {
  return (
    <section className="bg-paper py-10 md:py-20">
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] leading-relaxed text-muted md:text-base">{content.lead}</p>

        <ul className="mt-6 grid grid-cols-3 gap-2.5 md:mt-10 md:gap-5">
          {content.items.map((it) => (
            <li key={it.label} className="relative aspect-[3/4] overflow-hidden rounded-2xl md:aspect-[4/3]">
              <Photo {...it.image} sizes="33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-2.5 text-center text-[12px] font-semibold leading-snug text-white md:p-5 md:text-lg">
                {it.label}
              </p>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {content.more.map((m) => (
            <li key={m} className="rounded-full bg-mint-soft px-3 py-1 text-[11px] font-medium text-forest md:text-xs">
              {m}
            </li>
          ))}
        </ul>

        {/* Banner FF72 Set Lengkap */}
        <div className={cn(card, "mt-8 flex items-center gap-3 p-3 md:mt-12 md:gap-6 md:p-5")}>
          <div className="relative h-16 w-20 shrink-0 md:h-24 md:w-32">
            <Image src="/assets/products/ff72-complete-set.webp" alt="FF72 Complete Set" fill sizes="128px" className="object-contain" />
          </div>
          <p className="flex-1 font-serif text-lg font-bold italic leading-tight text-forest-deep md:text-3xl">{content.bannerTitle}</p>
          <CtaButton {...cta} location="challenges_banner" size="md" className="px-4 text-xs md:px-7 md:text-sm" />
        </div>
      </div>
    </section>
  );
}
