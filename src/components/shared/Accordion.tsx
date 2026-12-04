import { ChevronDown } from "lucide-react";
import { card } from "./ui";
import { cn } from "@/lib/utils";

/** Accordion ringan berbasis <details> (aksesibel, tanpa JS). Setiap item berupa kartu. */
export function Accordion({
  items,
  defaultClosed,
  bare,
}: {
  items: { q: string; a: string }[];
  defaultClosed?: boolean;
  /** true = tanpa kartu (untuk dipakai di dalam kartu lain) */
  bare?: boolean;
}) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <details key={item.q} className={cn("group", !bare && card)} open={!defaultClosed && i === 0}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-left md:px-5 [&::-webkit-details-marker]:hidden">
            <span className="text-[14px] font-semibold text-forest-deep md:text-base">{item.q}</span>
            <ChevronDown aria-hidden className="size-5 shrink-0 text-forest transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <p className="px-4 pb-4 text-[13px] leading-relaxed text-muted md:px-5 md:text-[15px]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
