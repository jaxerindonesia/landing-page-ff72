"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Lite video embed: thumbnail dulu, iframe YouTube baru dimuat saat diklik.
 * Jika youtubeId & src kosong → tampil sebagai placeholder berlabel.
 */
export function VideoEmbed({
  title,
  youtubeId,
  src,
  poster,
  className,
  aspect = "portrait",
  compact,
}: {
  title: string;
  youtubeId?: string | null;
  src?: string;
  poster?: string;
  className?: string;
  aspect?: "portrait" | "landscape";
  compact?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const ratio = aspect === "portrait" ? "aspect-[9/16]" : "aspect-video";
  const available = Boolean(youtubeId || src);
  const thumb = poster ?? (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined);

  if (playing && youtubeId) {
    return (
      <div className={cn("relative overflow-hidden bg-black", ratio, className)}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (playing && src) {
    return (
      <video
        className={cn("w-full bg-black object-cover", ratio, className)}
        src={src}
        poster={poster}
        controls
        autoPlay
        playsInline
        preload="none"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => available && setPlaying(true)}
      aria-label={available ? `Putar video: ${title}` : `${title} (video belum tersedia)`}
      className={cn(
        "group relative block w-full overflow-hidden bg-forest-deep text-left",
        ratio,
        !available && "cursor-default",
        className,
      )}
    >
      {thumb && (
        <Image
          src={thumb}
          alt=""
          fill
          sizes="(min-width: 768px) 25vw, 70vw"
          className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/10 to-transparent" />
      <span className={cn("absolute left-1/2 top-1/2 flex", compact ? "size-8 md:size-11" : "size-14", " -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-forest transition-transform group-hover:scale-110")}>
        <Play aria-hidden className="ml-0.5 size-5 fill-current" />
      </span>
      <span className={cn("absolute inset-x-0 bottom-0 text-white", compact ? "p-2" : "p-4")}>
        <span className={cn("block font-semibold leading-snug", compact ? "text-[10px] leading-tight md:text-sm" : "text-sm")}>{title}</span>
        {!available && !compact && (
          <span className={cn("mt-1 block uppercase tracking-wider text-mint", compact ? "text-[8px] md:text-[10px]" : "text-[11px]")}>
            Placeholder · video menyusul
          </span>
        )}
      </span>
    </button>
  );
}
