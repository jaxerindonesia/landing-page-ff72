import { CtaButton } from "@/components/shared/CtaButton";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { VideoEmbed } from "@/components/shared/VideoEmbed";
import { OliveBranch, Title, container } from "@/components/shared/ui";
import type { CtaLink, EarlyProofContent, Testimonial, VideoTestimonial } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

/** Referensi 2: 4 video card sejajar + review card dengan avatar */
export function EarlyProofSection({
  content,
  cta,
  testimonials,
  videos,
}: {
  content: EarlyProofContent;
  cta: CtaLink;
  testimonials: Testimonial[];
  videos: VideoTestimonial[];
}) {
  return (
    <section id="testimoni" className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] to-paper py-12 md:py-20">
      <OliveBranch className="-bottom-6 -left-8 w-24 md:w-40" flip />
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>

        <ul className="no-scrollbar -mx-4 mt-6 flex snap-x gap-2.5 overflow-x-auto px-4 md:mx-0 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:px-0">
          {videos.map((v) => (
            <li key={v.id} className="w-[23%] min-w-[5.5rem] shrink-0 snap-start md:w-auto">
              <VideoEmbed title={v.title} youtubeId={v.youtubeId} src={v.src} poster={v.poster} aspect="portrait" className="aspect-[3/4] rounded-xl" compact />
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-5">
          {testimonials.map((t) => (
            <ReviewCard key={t.id} t={t} />
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <a
            href={content.moreHref}
            className={cn("inline-flex min-h-10 items-center gap-2 rounded-full border border-forest/40 bg-white px-6 text-sm font-semibold text-forest")}
          >
            {content.moreLabel} →
          </a>
          <CtaButton {...cta} location="early_proof" size="lg" fullWidth className="max-w-md" />
        </div>
      </div>
    </section>
  );
}
