import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/** Header minimal untuk halaman checkout & payment success */
export function CheckoutShell({ children, backLabel }: { children: ReactNode; backLabel?: string }) {
  return (
    <div className="min-h-dvh bg-cream">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 md:px-8">
          {backLabel ? (
            <Link href="/" className="flex min-h-11 items-center gap-2 text-sm text-forest">
              <ArrowLeft className="size-4" /> {backLabel}
            </Link>
          ) : (
            <span />
          )}
          <Link href="/" className="relative h-7 w-28" aria-label="Jaxlab">
            <Image src="/assets/logos/jaxlab.webp" alt="Jaxlab" fill sizes="112px" className="object-contain" />
          </Link>
          <span className="w-16" />
        </div>
      </header>
      <main className="mx-auto max-w-[1120px] px-4 py-8 md:px-8 md:py-12">{children}</main>
    </div>
  );
}
