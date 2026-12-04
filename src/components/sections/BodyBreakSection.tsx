import { Photo } from "@/components/shared/Photo";
import { container } from "@/components/shared/ui";
import type { BodyBreakContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

/** Transisi masalah → solusi: foto zaitun full-bleed, tone tenang */
export function BodyBreakSection({ content }: { content: BodyBreakContent }) {
  return (
    <section className="relative isolate flex min-h-[460px] items-end overflow-hidden md:min-h-[620px]">
      <div className="absolute inset-0 -z-10">
        <Photo {...content.image} sizes="100vw" className="object-[center_30%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent" />
      </div>
      <div className={cn(container, "pb-10 pt-32 text-center md:pb-16")}>
        <h2 className="mx-auto max-w-3xl font-serif text-[2rem] font-bold leading-tight text-white md:text-6xl">{content.title}</h2>
        <p className="mt-2 font-serif text-xl italic text-mint md:text-3xl">{content.titleEn}</p>
        <div className="mx-auto mt-5 max-w-xl space-y-2 text-[13px] leading-relaxed text-white/85 md:text-base">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
