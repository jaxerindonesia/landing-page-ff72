import Image from "next/image";
import { AlertTriangle, CalendarDays, CalendarClock, Info, Moon, RefreshCw, Sprout, Sun, Sunrise } from "lucide-react";
import { Accordion } from "@/components/shared/Accordion";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { Photo } from "@/components/shared/Photo";
import { BenefitRow, Title, card, container } from "@/components/shared/ui";
import type { HowItWorksContent, Product, ProductId } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

const slotIcons = { sunrise: Sunrise, sun: Sun, moon: Moon };
const stepIcons = { prepare: Sprout, schedule: CalendarClock, repeat: RefreshCw };

/** Referensi 3: jadwal harian dalam kartu + tutorial accordion */
export function HowItWorksSection({
  content,
  products,
  whatsappHref,
}: {
  content: HowItWorksContent;
  products: Record<ProductId, Product>;
  whatsappHref: string;
}) {
  return (
    <section id="cara-kerja" className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] via-paper to-[#eef5ea]">
      <div className="absolute right-0 top-0 h-[260px] w-[52%] md:h-[400px] md:w-[48%]">
        <Photo {...content.talentImage} sizes="50vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#eef5ea] via-[#eef5ea]/30 to-transparent" />
      </div>

      <div className={cn(container, "relative pb-12 pt-8 md:pb-20 md:pt-16")}>
        <div className="max-w-[55%] md:max-w-[46%]">
          <Title title={content.title} align="left" className="text-[2rem] md:text-6xl" />
          <p className="mt-2 text-[13px] text-ink/80 md:text-lg">{content.lead}</p>
          <BenefitRow items={content.benefits} className="mt-5" />
        </div>

        {/* Jadwal harian */}
        <div className="mt-10 rounded-3xl bg-white/60 p-3 ring-1 ring-forest/10 md:mt-16 md:p-6">
          <div className="-mt-7 flex justify-center md:-mt-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-4 py-1.5 text-[12px] font-semibold text-forest-deep shadow-sm md:text-sm">
              <CalendarDays aria-hidden className="size-4" /> {content.scheduleLabel}
            </span>
          </div>
          <ol className="mt-4 space-y-3 md:mt-6">
            {content.slots.map((slot) => {
              const Icon = slotIcons[slot.icon];
              return (
                <li key={slot.time} className={cn(card, "flex items-stretch overflow-hidden")}>
                  <div className="flex w-20 shrink-0 flex-col items-center justify-center gap-1 bg-mint-soft py-4 md:w-32">
                    <Icon aria-hidden className="size-5 text-[#3f7d4f] md:size-7" strokeWidth={1.6} />
                    <span className="font-serif text-xl font-bold text-forest-deep md:text-3xl">{slot.time}</span>
                  </div>
                  <ul className="flex flex-1 items-center justify-around gap-0.5 px-1.5 py-3 md:justify-start md:gap-x-8 md:px-6">
                    {slot.items.map((it, i) => {
                      const p = products[it.productId];
                      return (
                        <li key={it.productId} className="flex items-center gap-0.5 md:gap-3">
                          {i > 0 && <span className="mr-0.5 text-base font-light text-forest/50 md:mr-3">+</span>}
                          <div className="flex flex-col items-center gap-1 md:flex-row md:gap-3">
                          <div className="relative h-12 w-8 md:h-20 md:w-12">
                            <Image src={p.image} alt={p.name} fill sizes="48px" className="object-contain" />
                          </div>
                          <span className="text-center text-[9.5px] leading-tight text-ink md:text-left md:text-sm">
                            <strong className="block font-semibold">{p.name.replace(" Extra Virgin Olive Oil", " EVOO")}</strong>
                            {it.dose}
                          </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#8a6a1d]">
            <AlertTriangle aria-hidden className="size-3.5" /> {content.draftNote}
          </p>
        </div>

        {/* Tutorial penggunaan */}
        <div className="mt-12 flex items-center gap-4">
          <span className="h-px flex-1 bg-forest/20" />
          <Title title={content.tutorialTitle} className="text-[1.8rem] md:text-4xl" />
          <span className="h-px flex-1 bg-forest/20" />
        </div>
        <div className="mt-6 grid grid-cols-[0.75fr_1.25fr] gap-2.5 md:gap-6">
          <div className="relative min-h-full overflow-hidden rounded-2xl">
            <Photo {...content.tutorialImage} sizes="40vw" className="object-[48%_40%]" />
          </div>
          <ul className="space-y-3">
            {content.steps.map((s) => {
              const Icon = stepIcons[s.icon];
              return (
                <li key={s.title} className={cn(card, "flex items-start gap-2 p-2.5 md:gap-3 md:p-4")}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-forest/25 text-[#3f7d4f] md:size-10">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block font-serif text-[15px] font-bold italic text-forest-deep md:text-lg">{s.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted md:text-[13px]">{s.body}</span>
                  </span>
                </li>
              );
            })}
            {/* Info keamanan */}
            <li className={cn(card, "p-1")}>
              <Accordion items={[{ q: content.safety.title, a: `${content.safety.intro} ${content.safety.items.join("; ")}.` }]} defaultClosed bare />
            </li>
          </ul>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 rounded-full bg-mint-soft px-4 py-2.5 text-center text-[12px] italic text-forest-deep md:text-sm">
          <Info aria-hidden className="size-4 shrink-0" /> {content.consultNote}
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-5 flex min-h-14 max-w-md items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#2f6d45] to-[#173f28] px-8 font-semibold text-white shadow-[0_8px_18px_-8px_rgba(18,48,31,0.7)]"
        >
          <WhatsAppGlyph className="size-5" /> {content.consultLabel} →
        </a>
      </div>
    </section>
  );
}
