import { Counter } from "@/components/shared/Counter";
import { OliveBranch, Title, card, container } from "@/components/shared/ui";
import type { AwarenessContent, RecommendedOffer } from "@/modules/landing/types";
import { cn } from "@/lib/utils";
import { BodySignalChecker } from "./BodySignalChecker";

export function AwarenessSection({
  content,
  offers,
  mainOfferSlug,
}: {
  content: AwarenessContent;
  offers: RecommendedOffer[];
  mainOfferSlug: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-paper to-[#eef5ea] py-12 md:py-20">
      <OliveBranch className="-right-6 -top-4 w-24 md:w-36" />
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-lg text-center text-[13px] leading-relaxed text-muted md:text-base">{content.lead}</p>

        {/* TODO: data kesehatan + sumber resmi */}
        <dl className="mt-7 grid grid-cols-3 gap-2.5 md:gap-5">
          {content.stats.map((s) => (
            <div key={s.label} className={cn(card, "p-3 text-center md:p-6")}>
              <dd className="font-serif text-3xl font-bold text-[#3f7d4f] md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </dd>
              <dt className="mt-2 text-[11px] leading-snug text-ink md:text-sm">{s.label}</dt>
              <p className="mt-1 text-[10px] text-muted">Sumber: {s.source ?? "menyusul"}</p>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-center text-[11px] italic text-muted">{content.statsNote}</p>

        <div className={cn(card, "mt-6 overflow-hidden md:mt-10")}>
          <BodySignalChecker
            title={content.checkerTitle}
            hint={content.checkerHint}
            conditions={content.conditions}
            resultText={content.checkerResult}
            recommend={content.recommend}
            offers={offers}
            mainOfferSlug={mainOfferSlug}
          />
        </div>
      </div>
    </section>
  );
}
