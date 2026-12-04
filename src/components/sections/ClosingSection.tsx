import { CtaButton } from "@/components/shared/CtaButton";
import { Photo } from "@/components/shared/Photo";
import { OliveBranch, ProductLineup, card, container } from "@/components/shared/ui";
import type { ClosingContent, CtaLink, Offer } from "@/modules/landing/types";
import { cn, formatRupiah } from "@/lib/utils";

export function ClosingSection({ content, offer, cta }: { content: ClosingContent; offer: Offer; cta: CtaLink }) {
  const [h1, h2, h3] = content.headlines;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-paper to-[#e6efdf] py-12 md:py-20">
      <OliveBranch className="-right-6 bottom-0 w-24 md:w-40" />
      <div className={cn(container, "max-w-[860px] text-center")}>
        <h2 className="font-serif text-[1.8rem] font-bold leading-tight text-forest-deep md:text-5xl">{h1}</h2>
        <p className="mt-3 font-serif text-2xl italic text-[#3f7d4f] md:text-4xl">{h2}</p>

        <div className={cn(card, "relative mt-7 overflow-hidden")}>
          <div className="relative aspect-[16/10]">
            <Photo {...content.image} sizes="860px" />
          </div>
          <div className="p-5 md:p-8">
            <ProductLineup ids={["ghee", "mct", "jaroliva", "ketone", "cocofenol"]} size="sm" className="mx-auto -mt-20 max-w-xs md:-mt-28 md:max-w-sm" />
            <p className="mt-4 text-base font-semibold text-ink md:text-lg">{h3}</p>
            <p className="mt-1 text-[13px] text-muted">{content.body}</p>
            {offer.price !== null && offer.normalPrice !== null && (
              <p className="mt-4 flex items-end justify-center gap-3">
                <span className="font-serif text-4xl font-bold text-forest-deep md:text-5xl">{formatRupiah(offer.price)}</span>
                <s className="pb-1 text-sm text-muted">{formatRupiah(offer.normalPrice)}</s>
              </p>
            )}
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {content.voucherChips.map((v) => (
                <li key={v} className="rounded-full border border-dashed border-forest/40 bg-mint-soft px-3 py-1 text-[11px] font-semibold text-forest">
                  {v}
                </li>
              ))}
            </ul>
            <CtaButton {...cta} location="closing" size="lg" fullWidth className="mx-auto mt-5 max-w-md" />
          </div>
        </div>
      </div>
    </section>
  );
}
