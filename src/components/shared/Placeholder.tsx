import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Placeholder berlabel untuk foto/aset yang belum tersedia.
 * Cari "Placeholder" di codebase untuk menemukan semua slot yang perlu diganti.
 */
export function Placeholder({
  label,
  hint,
  className,
  tone = "mint",
  subtle,
}: {
  label: string;
  hint?: string;
  className?: string;
  tone?: "mint" | "sky" | "dark";
  /** true = latar lembut + label kecil di pojok (tidak menimpa konten di atasnya) */
  subtle?: boolean;
}) {
  const tones = {
    mint: "bg-mint-soft text-forest border-forest/25",
    sky: "bg-sky text-sky-deep border-sky-deep/25",
    dark: "bg-forest-deep/80 text-mint border-mint/30",
  };
  if (subtle) {
    return (
      <div role="img" aria-label={`Placeholder: ${label}`} className={cn("h-full w-full bg-gradient-to-br from-[#dfeadb] via-[#e9f0e4] to-[#d3e2cd]", className)}>
        <span className="absolute right-2 top-2 max-w-[80%] rounded bg-white/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-forest/70">
          {label}
        </span>
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed p-3 text-center md:p-6",
        tones[tone],
        className,
      )}
    >
      <ImageIcon aria-hidden className="size-6 opacity-60" />
      <p className="eyebrow">Placeholder</p>
      <p className="max-w-[24ch] text-xs font-medium md:text-sm">{label}</p>
      {hint && <p className="hidden max-w-[30ch] text-xs opacity-70 md:block">{hint}</p>}
    </div>
  );
}
