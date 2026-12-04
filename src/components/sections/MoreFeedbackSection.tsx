import { Quote } from "lucide-react";
import { CtaButton } from "@/components/shared/CtaButton";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { Avatar, Title, card, container } from "@/components/shared/ui";
import type { CtaLink, MoreFeedbackContent, Testimonial } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

export function MoreFeedbackSection({
  content,
  cta,
  featured,
  others,
}: {
  content: MoreFeedbackContent;
  cta: CtaLink;
  featured: Testimonial | undefined;
  others: Testimonial[];
}) {
  return (
    <section id="testimoni-lainnya" className="bg-gradient-to-b from-sky/60 to-paper py-12 md:py-20">
      <div className={container}>
        <Title title={content.title} />
        {featured && (
          <figure className={cn(card, "relative mt-7 p-5 text-center md:mt-10 md:p-10")}>
            <Quote aria-hidden className="mx-auto size-8 fill-[#3f7d4f] text-[#3f7d4f]" />
            <blockquote className="mx-auto mt-3 max-w-2xl font-serif text-lg italic leading-relaxed text-forest-deep md:text-2xl">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center justify-center gap-3 text-sm">
              <Avatar name={featured.name} className="size-10 text-sm" />
              <span className="text-left">
                <strong className="block text-ink">{featured.name}</strong>
                <span className="text-xs text-muted">
                  {featured.age} tahun · {featured.topic}
                  {featured.isDummy && <span className="ml-2 font-bold uppercase text-sale">Contoh</span>}
                </span>
              </span>
            </figcaption>
          </figure>
        )}
        <div className="mt-3 grid gap-3 md:mt-5 md:grid-cols-2 md:gap-5">
          {others.map((t) => (
            <ReviewCard key={t.id} t={t} />
          ))}
        </div>
        <CtaButton {...cta} location="more_feedback" size="lg" fullWidth className="mx-auto mt-6 max-w-md" />
      </div>
    </section>
  );
}
