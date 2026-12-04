import { Accordion } from "@/components/shared/Accordion";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { Title, container } from "@/components/shared/ui";
import type { FaqContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

export function FaqSection({ content, whatsappHref }: { content: FaqContent; whatsappHref: string }) {
  return (
    <section id="faq" className="bg-paper py-12 md:py-20">
      <div className={cn(container, "max-w-[800px]")}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>
        <div className="mt-7">
          <Accordion items={content.items} />
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-6 flex min-h-12 w-fit items-center gap-2 rounded-full border border-forest/40 bg-white px-6 text-sm font-semibold text-forest"
        >
          <WhatsAppGlyph className="size-5" /> {content.contactLabel}
        </a>
      </div>
    </section>
  );
}
