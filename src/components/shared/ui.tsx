import Image from "next/image";
import { Flame, Leaf, Zap } from "lucide-react";
import { products, type ProductId } from "@/data/products";
import type { Benefit, SplitTitle } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

/** Kartu putih rounded ala referensi */
export const card = "rounded-2xl bg-white shadow-[0_10px_30px_-14px_rgba(18,48,31,0.28)] ring-1 ring-forest/[0.06]";

export const container = "mx-auto w-full max-w-[1120px] px-4 md:px-8";

/** Judul serif bold dengan bagian italic hijau */
export function Title({
  title,
  as: Tag = "h2",
  className,
  align = "center",
}: {
  title: SplitTitle;
  as?: "h1" | "h2" | "h3";
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <Tag
      className={cn(
        "font-serif font-bold leading-[1.08] tracking-[-0.01em] text-forest-deep text-balance",
        align === "center" ? "text-center" : "text-left",
        className ?? "text-[1.9rem] md:text-5xl",
      )}
    >
      {title.lead}{" "}
      <em className="font-semibold italic text-[#3f7d4f]">{title.highlight}</em>
      {title.tail ? ` ${title.tail}` : null}
    </Tag>
  );
}

const benefitIcons = { metabolism: Flame, energy: Zap, nutrition: Leaf };

export function BenefitRow({ items, className, tone = "dark" }: { items: Benefit[]; className?: string; tone?: "dark" | "light" }) {
  return (
    <ul className={cn("flex items-start gap-4 md:gap-6", className)}>
      {items.map((b, i) => {
        const Icon = benefitIcons[b.icon];
        return (
          <li key={b.label} className={cn("flex w-[4.6rem] flex-col items-center gap-1.5 text-center md:w-24", i > 0 && "")}>
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-full border md:size-12",
                tone === "dark" ? "border-forest/30 bg-white/70 text-forest" : "border-white/40 text-white",
              )}
            >
              <Icon aria-hidden className="size-5" strokeWidth={1.6} />
            </span>
            <span className={cn("text-[11px] font-medium leading-tight md:text-xs", tone === "dark" ? "text-ink/80" : "text-white/90")}>
              {b.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Dekorasi ranting zaitun (SVG ringan) untuk pojok section */
export function OliveBranch({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 160 220"
      aria-hidden
      className={cn("pointer-events-none absolute text-[#6f9f6a]", flip && "-scale-x-100", className)}
      fill="currentColor"
    >
      <path d="M150 5 C 120 60, 90 120, 20 215" stroke="#7a6a48" strokeWidth="2.5" fill="none" />
      {[
        [138, 30, -35],
        [126, 55, 30],
        [112, 82, -40],
        [100, 105, 25],
        [86, 130, -38],
        [72, 152, 28],
        [56, 175, -35],
        [42, 195, 25],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="22" ry="6.5" transform={`rotate(${r} ${x} ${y})`} opacity={0.55 + (i % 3) * 0.12} />
      ))}
      <ellipse cx="104" cy="122" rx="7" ry="9" fill="#5c7a2e" />
      <ellipse cx="66" cy="168" rx="6.5" ry="8.5" fill="#6d8a33" />
    </svg>
  );
}

/** Deretan produk berdiri di atas "podium" krem */
export function ProductLineup({
  ids,
  labels,
  className,
  size = "md",
}: {
  ids: ProductId[];
  labels?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const heights = {
    sm: { tall: "h-24 md:h-32", short: "h-14 md:h-20" },
    md: { tall: "h-36 md:h-52", short: "h-20 md:h-28" },
    lg: { tall: "h-44 md:h-64", short: "h-24 md:h-36" },
  }[size];
  const isShort = (id: ProductId) => id === "ghee" || id === "cocofenol";
  return (
    <div className={cn("relative", className)}>
      <div className="relative z-10 flex items-end justify-center gap-2 px-2 md:gap-4">
        {ids.map((id) => {
          const p = products[id];
          return (
            <figure key={id} className="flex flex-col items-center">
              {labels && (
                <figcaption className="mb-1 max-w-[5rem] text-center text-[10px] font-semibold leading-tight text-ink md:mb-2 md:text-xs">
                  {p.name.replace(" Extra Virgin Olive Oil", " EVOO").replace("Max C8 ", "")}
                  <span className="mx-auto mt-1 block h-3 w-px bg-ink/30" />
                </figcaption>
              )}
              <div className={cn("relative w-12 md:w-20", isShort(id) && id === "ghee" ? "w-16 md:w-28" : "", isShort(id) && id === "ghee" ? heights.short : heights.tall)}>
                <Image src={p.image} alt={p.name} fill sizes="120px" className="object-contain object-bottom drop-shadow-[0_8px_10px_rgba(0,0,0,0.18)]" />
              </div>
            </figure>
          );
        })}
      </div>
      {/* podium batu krem */}
      <div className="relative -mt-3 h-8 rounded-[50%] bg-gradient-to-b from-[#efe9de] to-[#d9cfbf] shadow-[0_14px_20px_-12px_rgba(0,0,0,0.35)] md:h-12" />
    </div>
  );
}

/** Avatar inisial (pengganti foto pelanggan yang belum ada) */
export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
  return (
    <span
      aria-hidden
      className={cn("flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-mint to-sage font-serif text-xl font-bold text-forest-deep", className)}
    >
      {initials}
    </span>
  );
}
