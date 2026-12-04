import Image from "next/image";
import { Placeholder } from "./Placeholder";
import { cn } from "@/lib/utils";

/** next/image (fill) atau Placeholder berlabel jika src null. Parent harus `relative` + punya ukuran. */
export function Photo({
  src,
  alt,
  placeholder,
  sizes = "100vw",
  className,
  priority,
  contain,
  tone,
}: {
  src: string | null;
  alt: string;
  placeholder?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  contain?: boolean;
  tone?: "mint" | "sky" | "dark";
}) {
  if (!src) {
    return <Placeholder label={placeholder ?? alt} className={cn("absolute inset-0", className)} tone={tone} subtle />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn(contain ? "object-contain" : "object-cover", className)}
    />
  );
}

export const container = "mx-auto w-full max-w-[1240px] px-5 md:px-10";
