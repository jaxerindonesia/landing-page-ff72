import { CtaButton } from "@/components/shared/CtaButton";
import { Photo } from "@/components/shared/Photo";
import { VideoEmbed } from "@/components/shared/VideoEmbed";
import { BenefitRow, OliveBranch, ProductLineup, Title, card, container } from "@/components/shared/ui";
import type { CtaLink, IntroFF72Content } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

/** Referensi 2 atas: "Kenali FF72" + talent + lineup berlabel */
export function IntroFF72Section({ content, cta }: { content: IntroFF72Content; cta: CtaLink }) {
  return (
    <section id="ff72" className="relative overflow-hidden bg-gradient-to-b from-[#eef5ea] to-paper">
      <div className="absolute right-0 top-0 h-[300px] w-[55%] md:h-[460px] md:w-[50%]">
        <Photo {...content.talentImage} sizes="50vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#eef5ea] via-[#eef5ea]/30 to-transparent" />
      </div>

      <div className={cn(container, "relative pb-12 pt-8 md:pb-20 md:pt-16")}>
        <div className="max-w-[55%] md:max-w-[46%]">
          <Title title={content.title} align="left" className="text-[2.2rem] md:text-6xl" />
          <p className="mt-2 text-[13px] leading-relaxed text-ink/80 md:text-lg">{content.lead}</p>
          <BenefitRow items={content.benefits} className="mt-5" />
        </div>

        <ProductLineup ids={content.lineup} labels size="md" className="mt-8 md:mx-auto md:mt-14 md:max-w-2xl" />

        <dl className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-4">
          {content.qa.map((item) => (
            <div key={item.q} className={cn(card, "p-4 md:p-5")}>
              <dt className="font-serif text-lg font-bold text-forest-deep">{item.q}</dt>
              <dd className="mt-1 text-[13px] leading-relaxed text-muted md:text-sm">{item.a}</dd>
            </div>
          ))}
        </dl>

        {/* Pengembang protokol + video edukasi */}
        <div className={cn(card, "relative mt-4 grid overflow-hidden md:mt-6 md:grid-cols-[1fr_1.2fr_1fr]")}>
          <OliveBranch className="-right-4 -top-6 w-16 opacity-60" />
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[260px]">
            <Photo {...content.doctor.photo} sizes="(min-width: 768px) 25vw, 100vw" className="object-[50%_18%]" />
          </div>
          <div className="flex flex-col justify-center p-5 md:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3f7d4f]">{content.doctor.role}</p>
            <p className="mt-1 font-serif text-2xl font-bold text-forest-deep">{content.doctor.name}</p>
            {/* TODO: bio terverifikasi */}
            <p className="mt-2 text-[13px] text-muted">{content.doctor.bio}</p>
          </div>
          <div className="p-4 md:p-5">
            <VideoEmbed title={content.video.title} youtubeId={content.video.youtubeId} poster={content.video.poster} aspect="landscape" className="rounded-xl md:h-full" />
          </div>
        </div>

        <CtaButton {...cta} location="intro_ff72" size="lg" fullWidth className="mx-auto mt-8 max-w-md" />
      </div>
    </section>
  );
}
