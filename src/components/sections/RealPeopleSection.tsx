import { CtaButton } from "@/components/shared/CtaButton";
import { Photo } from "@/components/shared/Photo";
import { VideoEmbed } from "@/components/shared/VideoEmbed";
import { Title, container } from "@/components/shared/ui";
import type { CtaLink, RealPeopleContent, VideoTestimonial } from "@/modules/landing/types";

/** SECTION 09 brief: galeri dokumentasi (masonry ringan) */
export function RealPeopleSection({ content, cta, videos }: { content: RealPeopleContent; cta: CtaLink; videos: VideoTestimonial[] }) {
  return (
    <section className="bg-gradient-to-b from-paper to-[#eef5ea] py-12 md:py-20">
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>

        <div className="mt-7 columns-2 gap-2.5 md:mt-10 md:columns-3 md:gap-4">
          {content.gallery.map((g, i) => (
            <figure key={g.caption} className="relative mb-2.5 break-inside-avoid overflow-hidden rounded-2xl md:mb-4">
              <div className={i === 1 ? "relative aspect-[3/4]" : "relative aspect-[4/3]"}>
                <Photo {...g} sizes="(min-width:768px) 33vw, 50vw" />
              </div>
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-forest-deep md:text-xs">
                {g.caption}
              </figcaption>
            </figure>
          ))}
          {videos.map((v) => (
            <div key={v.id} className="mb-2.5 break-inside-avoid md:mb-4">
              <VideoEmbed title={v.title} youtubeId={v.youtubeId} src={v.src} poster={v.poster} className="aspect-[4/5] rounded-2xl" compact />
            </div>
          ))}
        </div>

        <CtaButton {...cta} location="real_people" size="lg" fullWidth className="mx-auto mt-6 max-w-md" />
      </div>
    </section>
  );
}
