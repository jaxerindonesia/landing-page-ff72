import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { Avatar, card } from "./ui";
import { cn } from "@/lib/utils";

/** Kartu review ala referensi: foto/avatar kiri, bintang + nama + kutipan kanan */
export function ReviewCard({ t, className, compact }: { t: Testimonial; className?: string; compact?: boolean }) {
  return (
    <figure className={cn(card, "flex gap-3 p-3 md:gap-4 md:p-4", className)}>
      {t.photo ? null : <Avatar name={t.name} className={compact ? "size-14" : "size-16 md:size-20"} />}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Quote aria-hidden className="size-5 shrink-0 fill-[#3f7d4f] text-[#3f7d4f]" />
          <div className="flex text-[#e0a93b]" aria-label="5 dari 5 bintang">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} aria-hidden className="size-3 fill-current" />
            ))}
          </div>
          {t.isDummy && (
            <span className="ml-auto rounded bg-sale/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sale" title="Data dummy — ganti dengan testimoni asli">
              Contoh
            </span>
          )}
        </div>
        <figcaption className="mt-1 font-serif text-[15px] font-bold text-forest-deep">
          {t.name.split(" ")[0]} {t.name.split(" ")[1]?.[0]}., {t.age} th
          <span className="ml-1.5 font-sans text-[11px] font-normal text-muted">· {t.topic}</span>
        </figcaption>
        <blockquote className="mt-1 text-[12.5px] leading-relaxed text-ink/85 md:text-sm">{t.quote}</blockquote>
      </div>
    </figure>
  );
}
