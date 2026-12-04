import { ArrowDown, ArrowRight } from "lucide-react";
import { Title, card, container } from "@/components/shared/ui";
import type { CausesContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

export function CausesSection({ content }: { content: CausesContent }) {
  return (
    <section className="bg-paper py-12 md:py-20">
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>

        <ol className="mt-7 grid grid-cols-2 gap-2.5 md:mt-10 md:grid-cols-4 md:gap-4">
          {content.factors.map((f, i) => (
            <li key={f.title} className={cn(card, "p-4 md:p-5")}>
              <span className="font-serif text-2xl font-bold italic text-[#3f7d4f]/70">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 text-sm font-semibold text-ink md:text-base">{f.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-muted md:text-[13px]">{f.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky to-[#eef5ea] p-5 md:mt-12 md:p-8">
          <p className="text-center font-serif text-lg font-bold text-forest-deep md:text-2xl">{content.chainTitle}</p>
          <ol className="mt-5 flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-3">
            {content.chain.map((step, i) => (
              <li key={step} className="flex flex-col items-center gap-2 md:flex-row md:gap-3">
                <span className="rounded-full bg-white px-4 py-2 text-center text-[13px] font-semibold text-forest-deep shadow-sm md:text-sm">{step}</span>
                {i < content.chain.length - 1 && (
                  <>
                    <ArrowDown aria-hidden className="size-4 text-sky-deep md:hidden" />
                    <ArrowRight aria-hidden className="hidden size-4 text-sky-deep md:block" />
                  </>
                )}
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[12.5px] leading-relaxed text-ink/75 md:text-sm">{content.chainNote}</p>
        </div>
      </div>
    </section>
  );
}
