import Image from "next/image";
import { Activity, Droplet, Flame, HeartPulse, Leaf, Scale, Sparkles, Star } from "lucide-react";
import { Fragment } from "react";
import { CtaButton } from "@/components/shared/CtaButton";
import { OliveBranch, Title, card, container } from "@/components/shared/ui";
import type { BundlesContent, Offer, Product, Testimonial } from "@/modules/landing/types";
import { cn, formatRupiah } from "@/lib/utils";
import { ReviewCard } from "@/components/shared/ReviewCard";

export interface BundleView {
  offer: Offer;
  href: string;
  products: Product[];
}

const needIcons: Record<string, typeof Leaf> = {
  "set-diabetes": Droplet,
  "set-kolesterol": HeartPulse,
  "set-fatty-liver": Activity,
  "set-asam-urat": Flame,
  "set-gerd": Sparkles,
  "set-pencernaan": Leaf,
};

function BundleProducts({ products, className }: { products: Product[]; className?: string }) {
  return (
    <div className={cn("relative flex items-end justify-center gap-1", className)}>
      {products.map((p) => (
        <div key={p.id} className={cn("relative", p.id === "ghee" ? "h-16 w-14 md:h-24 md:w-20" : "h-28 w-9 md:h-40 md:w-12")}>
          <Image src={p.image} alt={p.name} fill sizes="80px" className="object-contain object-bottom drop-shadow-[0_6px_8px_rgba(0,0,0,0.2)]" />
        </div>
      ))}
      <span className="absolute -bottom-2 left-1/2 h-4 w-[90%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-[#efe9de] to-[#d9cfbf]" />
    </div>
  );
}

/** Referensi 4: kartu Complete Set lebar + grid 2 kolom, testimoni disisipkan */
export function BundlesSection({
  content,
  featured,
  bundles,
  testimonials,
}: {
  content: BundlesContent;
  featured: BundleView;
  bundles: BundleView[];
  testimonials: Testimonial[];
}) {
  const f = featured.offer;
  const wide = (i: number) => i === 2 || (i === bundles.length - 1 && bundles.length % 2 === 0); // Fatty Liver & sisa ganjil lebar

  return (
    <section id="paket" className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] to-paper py-12 md:py-20">
      <OliveBranch className="-left-8 -top-4 w-24 md:w-36" flip />
      <OliveBranch className="-right-8 -top-4 w-24 md:w-36" />
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>

        {/* Featured */}
        <article className={cn(card, "relative mt-7 grid grid-cols-[1.1fr_1fr] items-center gap-2 overflow-hidden p-3 md:mt-10 md:p-6")}>
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-forest px-2.5 py-1 text-[10px] font-semibold text-white md:text-xs">
            <Star aria-hidden className="size-3 fill-current" /> {content.featuredBadge}
          </span>
          <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-b from-[#f3f6ee] to-[#e7eedf]">
            <BundleProducts products={featured.products} className="absolute inset-x-2 bottom-4" />
          </div>
          <div className="pr-1">
            <Scale aria-hidden className="size-6 text-[#3f7d4f]" strokeWidth={1.6} />
            <h3 className="mt-1 font-serif text-lg font-bold italic leading-tight text-forest-deep md:text-3xl">
              {f.need} — {f.name}
            </h3>
            <p className="mt-1 text-[11.5px] text-muted md:text-sm">{f.headline}</p>
            {f.price !== null && (
              <p className="mt-2 font-serif text-lg font-bold text-forest-deep md:text-2xl">
                {formatRupiah(f.price)} {f.normalPrice !== null && <s className="font-sans text-[11px] font-normal text-muted">{formatRupiah(f.normalPrice)}</s>}
              </p>
            )}
            <CtaButton href={featured.href} label={content.ctaLabel} location="bundle_featured" offerSlug={f.slug} size="sm" className="mt-3" />
          </div>
        </article>

        {/* Grid bundle */}
        <div className="mt-3 grid grid-cols-2 gap-3 md:mt-5 md:gap-5">
          {bundles.map((b, i) => {
            const Icon = needIcons[b.offer.slug] ?? Leaf;
            return (
              <Fragment key={b.offer.slug}>
                <article className={cn(card, "relative flex gap-2 overflow-hidden p-3 md:flex-row md:items-center md:p-5", wide(i) ? "col-span-2 items-center" : "flex-col")}>
                  <div className={cn("relative shrink-0 md:h-48 md:w-[46%]", wide(i) ? "h-36 w-[48%]" : "h-32 w-full")}>
                    <BundleProducts products={b.products} className="absolute inset-x-0 bottom-3" />
                  </div>
                  <div className="min-w-0">
                    <span className="flex size-8 items-center justify-center rounded-full border border-forest/25 text-[#3f7d4f]">
                      <Icon aria-hidden className="size-4" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-1 font-serif text-base font-bold italic leading-tight text-forest-deep md:text-2xl">{b.offer.need}</h3>
                    <p className="mt-0.5 text-[10.5px] leading-snug text-muted md:text-[13px]">{b.products.map((p) => p.name.replace(" Extra Virgin Olive Oil", " EVOO")).join(" + ")}.</p>
                    {b.offer.price === null ? (
                      // TODO: harga bundling
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-muted">{content.pricePendingLabel}</p>
                    ) : (
                      <p className="mt-1 font-serif font-bold text-forest-deep">{formatRupiah(b.offer.price)}</p>
                    )}
                    <CtaButton href={b.href} label={content.ctaLabel} location={`bundle_${b.offer.slug}`} offerSlug={b.offer.slug} size="sm" className="mt-2 min-h-9 px-3.5 text-[11px]" />
                  </div>
                </article>
                {i === content.testimonialRowAfter - 1 && testimonials.length > 0 && (
                  <div className="col-span-2 grid gap-3 md:grid-cols-2 md:gap-5">
                    {testimonials.map((t) => (
                      <ReviewCard key={t.id} t={t} compact />
                    ))}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
        <p className="mt-5 text-center text-[11px] italic text-muted">{content.disclaimer}</p>
      </div>
    </section>
  );
}
