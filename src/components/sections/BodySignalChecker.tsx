"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Infografis interaktif: pengunjung memilih sinyal tubuh yang dirasakan. */
export function BodySignalChecker({
  title,
  hint,
  conditions,
  resultText,
  children,
}: {
  title: string;
  hint: string;
  conditions: string[];
  resultText: string;
  children?: React.ReactNode;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (c: string) => setSelected((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));
  const pct = Math.round((selected.length / conditions.length) * 100);

  return (
    <div className="p-5 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-serif text-xl font-bold text-forest-deep md:text-2xl">{title}</p>
          <p className="mt-1 text-xs text-muted">{hint}</p>
        </div>
        <p className="shrink-0 font-serif text-4xl font-bold text-[#3f7d4f] tabular-nums" aria-live="polite">
          {selected.length}
          <span className="text-lg text-muted">/{conditions.length}</span>
        </p>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-mint-soft" aria-hidden>
        <div className="h-full rounded-full bg-[#3f7d4f] transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {conditions.map((c) => {
          const on = selected.includes(c);
          return (
            <li key={c}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(c)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition-colors",
                  on ? "border-forest bg-forest text-white" : "border-forest/15 bg-paper text-ink hover:border-forest/50",
                )}
              >
                {on && <Check aria-hidden className="size-3.5" />}
                {c}
              </button>
            </li>
          );
        })}
      </ul>
      {selected.length > 0 && (
        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink">
            <strong>{selected.length}</strong> {resultText}
          </p>
          {children}
        </div>
      )}
    </div>
  );
}
