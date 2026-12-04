"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { BundleProducts } from "@/components/shared/BundleProducts";
import { CtaButton } from "@/components/shared/CtaButton";
import { getExtraProductNames, joinNames, recommendOfferSlugs } from "@/modules/landing/actions";
import type { AwarenessContent, RecommendedOffer, SignalCondition } from "@/modules/landing/types";
import { cn, formatRupiah } from "@/lib/utils";

/** Infografis interaktif: pengunjung memilih sinyal tubuh → rekomendasi paket. */
export function BodySignalChecker({
  title,
  hint,
  conditions,
  resultText,
  recommend,
  offers,
  mainOfferSlug,
}: {
  title: string;
  hint: string;
  conditions: SignalCondition[];
  resultText: string;
  recommend: AwarenessContent["recommend"];
  offers: RecommendedOffer[];
  mainOfferSlug: string;
}) {
  // Disimpan sesuai urutan dipilih → paket alternatif mengikuti urutan pilihan
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (label: string) =>
    setSelected((s) => (s.includes(label) ? s.filter((x) => x !== label) : [...s, label]));
  const pct = Math.round((selected.length / conditions.length) * 100);

  const selectedSlugs = selected
    .map((label) => conditions.find((c) => c.label === label)?.offerSlug)
    .filter((s): s is string => Boolean(s));
  const rec = recommendOfferSlugs(selectedSlugs, mainOfferSlug);
  const find = (slug: string) => offers.find((o) => o.slug === slug);
  const primary = rec ? find(rec.primary) : undefined;
  const alternatives = rec ? rec.alternatives.map(find).filter((o): o is RecommendedOffer => Boolean(o)) : [];
  // Rekomendasi utama paket spesifik → tawarkan upgrade ke Complete Set
  const upgrade = primary && primary.slug !== mainOfferSlug ? alternatives.find((o) => o.slug === mainOfferSlug) : undefined;
  const others = alternatives.filter((o) => o !== upgrade);

  return (
    <div className="p-5 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-serif text-xl font-bold text-forest-deep md:text-2xl">{title}</p>
          <p className="mt-1 text-xs text-muted">{hint}</p>
        </div>
        <p className="shrink-0 font-serif text-4xl font-bold text-[#3f7d4f] tabular-nums" aria-live="polite">
          {selected.length}
          <span className="text-lg text-muted">/{conditions.length}</span>
        </p>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-mint-soft" aria-hidden>
        <div className="h-full rounded-full bg-[#3f7d4f] transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {conditions.map(({ label }) => {
          const on = selected.includes(label);
          return (
            <li key={label}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(label)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition-colors",
                  on ? "border-forest bg-forest text-white" : "border-forest/15 bg-paper text-ink hover:border-forest/50",
                )}
              >
                {on && <Check aria-hidden className="size-3.5" />}
                {label}
              </button>
            </li>
          );
        })}
      </ul>

      {primary && (
        <div className="mt-6 border-t border-line pt-5" aria-live="polite">
          <p className="text-sm text-ink">
            <strong>{selected.length}</strong> {resultText}
          </p>
          <p className="mt-4 font-serif text-lg font-bold text-forest-deep">
            {recommend.title}
          </p>

          <OfferCard offer={primary} recommend={recommend} featured />

          {primary && upgrade && (
            <div className="mt-4 rounded-2xl border border-dashed border-forest/40 bg-mint-soft/60 p-1">
              <p className="px-3 pt-2 text-sm font-semibold text-forest-deep">{recommend.upgradeTitle}</p>
              <p className="px-3 pb-1 text-[12px] leading-snug text-ink">
                {recommend.upgradeText
                  .replace("{bundle}", primary.name)
                  .replace("{extra}", joinNames(getExtraProductNames(primary, upgrade)))}
              </p>
              <OfferCard offer={upgrade} recommend={recommend} />
            </div>
          )}

          {others.length > 0 && (
            <>
              <p className="eyebrow mt-5 text-muted">{recommend.alsoTitle}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {others.map((o) => (
                  <OfferCard key={o.slug} offer={o} recommend={recommend} />
                ))}
              </div>
            </>
          )}
          <p className="mt-4 text-[11px] italic leading-relaxed text-muted">{recommend.note}</p>
        </div>
      )}
    </div>
  );
}

function OfferCard({
  offer,
  recommend,
  featured,
}: {
  offer: RecommendedOffer;
  recommend: AwarenessContent["recommend"];
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border bg-white sm:flex-row sm:items-center sm:gap-4",
        featured ? "mt-3 border-forest/40 p-4 shadow-[0_10px_30px_-18px_rgba(18,48,31,0.6)] md:p-5" : "border-line p-3",
      )}
    >
      <div className={cn("relative shrink-0 rounded-xl bg-gradient-to-b from-[#f3f6ee] to-[#e7eedf]", featured ? "h-32 w-full sm:w-48 md:h-40 md:w-52" : "h-28 w-full sm:w-44")}>
        <BundleProducts products={offer.products} size="sm" className="absolute inset-x-1 bottom-3" />
      </div>
      <div className="min-w-0 flex-1">
        {featured && (
          <span className="inline-block rounded-full bg-mint px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest-deep">
            {recommend.primaryBadge}
          </span>
        )}
        <p className={cn("font-serif font-bold text-forest-deep", featured ? "mt-1 text-lg md:text-xl" : "text-sm")}>{offer.name}</p>
        <p className="mt-0.5 text-[11px] leading-snug text-muted md:text-xs">{offer.productNames.join(" + ")}</p>
        <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", featured ? "mt-3" : "mt-2")}>
          {offer.price !== null ? (
            <p className="text-sm">
              {offer.normalPrice !== null && <s className="mr-1.5 text-xs text-muted">{formatRupiah(offer.normalPrice)}</s>}
              <strong className="text-forest-deep">{formatRupiah(offer.price)}</strong>
            </p>
          ) : (
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">{recommend.priceTbd}</p>
          )}
          <CtaButton
            href={offer.href}
            label={recommend.ctaLabel}
            offerSlug={offer.slug}
            location="awareness_recommendation"
            size="sm"
            variant={featured ? "primary" : "outline"}
          />
        </div>
      </div>
    </div>
  );
}
