"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Kupon digital dengan tombol Klaim + animasi stempel saat berhasil */
export function VoucherCoupon({
  code,
  title,
  description,
  claimed,
  onClaim,
  claimLabel,
  claimedLabel,
}: {
  code: string;
  title: string;
  description: string;
  claimed: boolean;
  onClaim: () => void;
  claimLabel: string;
  claimedLabel: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-stretch overflow-hidden border transition-colors",
        claimed ? "border-forest bg-mint-soft" : "border-forest/25 bg-white",
      )}
    >
      <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-forest px-2 text-center text-white">
        <span className="display text-xl leading-none">{title.split(" ")[0]}</span>
        <span className="mt-1 text-[9px] uppercase tracking-widest text-mint">voucher</span>
      </div>
      <span className="absolute left-[4.6rem] top-[-8px] size-4 rounded-full bg-paper" />
      <span className="absolute bottom-[-8px] left-[4.6rem] size-4 rounded-full bg-paper" />
      <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-3.5">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-muted">{description}</p>
        <p className="mt-1 font-mono text-[11px] tracking-wider text-sage">{code}</p>
      </div>
      <div className="flex items-center pr-3">
        {claimed ? (
          <span className="stamp inline-flex items-center gap-1 border-2 border-forest px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">
            <Check aria-hidden className="size-3.5" /> {claimedLabel}
          </span>
        ) : (
          <button
            type="button"
            onClick={onClaim}
            className="min-h-11 rounded-full bg-forest px-5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
          >
            {claimLabel}
          </button>
        )}
      </div>
    </div>
  );
}
