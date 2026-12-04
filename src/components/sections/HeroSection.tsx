import { CtaButton } from "@/components/shared/CtaButton";
import { Photo } from "@/components/shared/Photo";
import { BenefitRow, ProductLineup, Title, container } from "@/components/shared/ui";
import type { CtaLink, HeroContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

const LINEUP = ["ghee", "mct", "jaroliva", "ketone", "cocofenol"] as const;

/** Referensi 1: headline kiri, talent kanan, produk berjajar di depan, CTA lebar.
 *  Selama foto talent belum ada: layout 2 kolom (teks kiri, produk kanan). */
export function HeroSection({ content, cta }: { content: HeroContent; cta: CtaLink }) {
  const hasTalent = Boolean(content.talentImage.src);

  if (!hasTalent) {
    return (
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] via-[#f6f8f1] to-paper">
        <div className={cn(container, "grid items-center gap-8 pb-10 pt-8 md:grid-cols-2 md:gap-10 md:pb-16 md:pt-14")}>
          <div>
            <Title title={content.title} as="h1" align="left" className="text-[2.4rem] md:text-6xl lg:text-7xl" />
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/80 md:mt-5 md:text-lg">{content.sub}</p>
            <BenefitRow items={content.benefits} className="mt-6 md:mt-8" />
            <CtaButton {...cta} location="hero" size="lg" fullWidth className="mt-8 hidden max-w-md md:flex" />
          </div>
          <div className="relative">
            <ProductLineup ids={[...LINEUP]} size="lg" />
          </div>
          <CtaButton {...cta} location="hero" size="lg" fullWidth className="mx-auto max-w-md md:hidden" />
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] via-[#f6f8f1] to-paper">
      <div className="absolute inset-y-0 right-0 w-[62%] md:w-[60%]">
        <Photo {...content.talentImage} priority sizes="(min-width: 768px) 60vw, 62vw" className="object-[52%_15%]" />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#eef5ea] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-paper/90 to-transparent" />
      </div>

      <div className={cn(container, "relative pb-8 pt-8 md:pb-14 md:pt-16")}>
        <div className="max-w-[60%] md:max-w-[46%]">
          <Title title={content.title} as="h1" align="left" className="text-[2.15rem] md:text-6xl lg:text-7xl" />
          <p className="mt-3 text-[13px] leading-relaxed text-ink/80 md:mt-5 md:text-lg">{content.sub}</p>
          <BenefitRow items={content.benefits} className="mt-5 md:mt-8" />
        </div>

        <div className="relative mt-6 md:mx-auto md:mt-2 md:w-[75%]">
          <ProductLineup ids={[...LINEUP]} size="lg" />
        </div>

        <CtaButton {...cta} location="hero" size="lg" fullWidth className="mx-auto mt-6 max-w-md md:mt-10" />
      </div>
    </section>
  );
}
