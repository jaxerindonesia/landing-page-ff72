import { Headphones, Leaf, ShieldCheck, Ticket, Truck } from "lucide-react";
import { CtaButton } from "@/components/shared/CtaButton";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { OliveBranch, ProductLineup, card, container } from "@/components/shared/ui";
import type { CtaLink, Offer, SpecialOfferContent, Testimonial } from "@/modules/landing/types";
import { cn, formatRupiah } from "@/lib/utils";
import { QuickCheckout } from "./QuickCheckout";

const voucherIcons = { ticket: Ticket, truck: Truck };
const trustIcons = { original: ShieldCheck, natural: Leaf, shipping: Truck, support: Headphones };

/** Referensi 5: harga + voucher + checkout ringkas + bantuan + trust */
export function SpecialOfferSection({
  content,
  offer,
  cta,
  estimate,
  review,
  whatsappHref,
}: {
  content: SpecialOfferContent;
  offer: Offer;
  cta: CtaLink;
  estimate: number | null;
  review?: Testimonial;
  whatsappHref: string;
}) {
  return (
    <section id="penawaran" className="relative overflow-hidden bg-gradient-to-b from-[#e6efdf] via-[#f3f6ee] to-paper py-10 md:py-20">
      <OliveBranch className="-left-8 top-0 w-24 md:w-40" flip />
      <OliveBranch className="-right-8 top-0 w-24 md:w-40" />
      <div className={cn(container, "max-w-[760px]")}>
        <h2 className="text-center font-serif text-[2.2rem] font-bold italic leading-tight text-forest-deep md:text-6xl">{content.title}</h2>
        <p className="mt-2 text-center text-[13px] text-muted md:text-base">{content.sub}</p>

        <ProductLineup ids={["ghee", "mct", "jaroliva", "ketone", "cocofenol"]} size="lg" className="mx-auto mt-6 max-w-xl" />

        {offer.price !== null && offer.normalPrice !== null && (
          <div className="mt-6 grid grid-cols-2 items-end gap-3 text-center">
            <div>
              <p className="text-[12px] text-muted md:text-sm">{content.normalLabel}</p>
              <s className="font-serif text-2xl font-bold text-sale md:text-4xl">{formatRupiah(offer.normalPrice)}</s>
            </div>
            <div>
              <p className="text-[12px] text-muted md:text-sm">{content.promoLabel}</p>
              <p className="rounded-xl bg-gradient-to-b from-[#2f6d45] to-[#173f28] px-2 py-1.5 font-serif text-2xl font-bold text-white md:text-4xl">
                {formatRupiah(offer.price)}
              </p>
            </div>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          {content.vouchers.map((v) => {
            const Icon = voucherIcons[v.icon];
            return (
              <div key={v.title} className="flex items-center justify-center gap-2 rounded-xl bg-mint-soft px-3 py-2.5 ring-1 ring-forest/10">
                <Icon aria-hidden className="size-6 shrink-0 text-forest" strokeWidth={1.6} />
                <span className="text-[12px] font-semibold leading-tight text-forest-deep md:text-sm">
                  {v.title}
                  <span className="block font-normal">{v.body}</span>
                </span>
              </div>
            );
          })}
        </div>
        {estimate !== null && (
          <p className="mt-2 text-center text-[12px] text-muted">
            {content.estimateLabel}: <strong className="text-forest-deep">{formatRupiah(estimate)}</strong>
          </p>
        )}

        <CtaButton {...cta} location="special_offer" size="lg" fullWidth className="mt-4" />

        <div className="mt-5">
          <QuickCheckout content={content.checkout} offerSlug={offer.slug} />
        </div>

        {/* Bantuan WhatsApp */}
        <div className={cn(card, "mt-3 flex flex-col items-center gap-3 p-4 sm:flex-row")}>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white">
            <WhatsAppGlyph className="size-6" />
          </span>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-[13px] font-semibold text-ink">{content.help.title}</p>
            <p className="text-[11.5px] text-muted">{content.help.body}</p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-forest/40 px-4 text-[12px] font-semibold text-forest"
          >
            <WhatsAppGlyph className="size-4" /> {content.help.button}
          </a>
        </div>

        {review && <ReviewCard t={review} compact className="mt-3" />}

        <ul className="mt-5 grid grid-cols-4 gap-2 text-center">
          {content.trust.map((t) => {
            const Icon = trustIcons[t.icon];
            return (
              <li key={t.label} className="flex flex-col items-center gap-1.5">
                <Icon aria-hidden className="size-6 text-forest" strokeWidth={1.5} />
                <span className="text-[10px] leading-tight text-ink/80 md:text-xs">{t.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
