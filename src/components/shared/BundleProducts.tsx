import Image from "next/image";
import type { Product } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

export type BundleProductItem = Pick<Product, "id" | "name" | "image">;

/** Susunan botol produk di atas alas — dipakai di kartu bundling & rekomendasi */
export function BundleProducts({
  products,
  className,
  size = "md",
}: {
  products: BundleProductItem[];
  className?: string;
  size?: "sm" | "md";
}) {
  const bottle = size === "sm" ? "h-20 w-7 md:h-24 md:w-8" : "h-28 w-9 md:h-40 md:w-12";
  const jar = size === "sm" ? "h-12 w-10 md:h-14 md:w-12" : "h-16 w-14 md:h-24 md:w-20";
  return (
    <div className={cn("relative flex items-end justify-center gap-1", className)}>
      {products.map((p) => (
        <div key={p.id} className={cn("relative z-10", p.id === "ghee" ? jar : bottle)}>
          <Image src={p.image} alt={p.name} fill sizes="80px" className="object-contain object-bottom drop-shadow-[0_6px_8px_rgba(0,0,0,0.2)]" />
        </div>
      ))}
      <span className="absolute -bottom-2 left-1/2 h-4 w-[90%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-[#efe9de] to-[#d9cfbf]" />
    </div>
  );
}
