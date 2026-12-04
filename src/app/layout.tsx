import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { TrackingScripts } from "@/components/shared/TrackingScripts";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FF72 Fat Fasting 72 Complete Set — Jaxlab | Bantu Tubuh Sehat Alami",
    template: "%s — Jaxlab",
  },
  description:
    "FF72 (Fat Fasting 72) Complete Set dari Jaxlab: protokol fat fasting 72 jam dengan lima produk — Jaroliva EVOO, Cocofenol, Max C8 MCT Oil, Ketone Immuno, Grass-Fed Ghee.",
  applicationName: "Jaxlab",
  keywords: ["FF72", "Fat Fasting 72", "Jaxlab", "fat fasting", "Jaroliva", "Cocofenol", "MCT oil", "ghee"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Jaxlab",
    title: "FF72 Fat Fasting 72 Complete Set — Jaxlab",
    description: "Bantu Tubuh Sehat Alami. Protokol fat fasting 72 jam dengan lima produk Jaxlab.",
    images: [{ url: "/assets/products/ff72-complete-set.webp", width: 2000, height: 2167, alt: "FF72 Complete Set Jaxlab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FF72 Fat Fasting 72 Complete Set — Jaxlab",
    description: "Bantu Tubuh Sehat Alami bersama Jaxlab.",
    images: ["/assets/products/ff72-complete-set.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1d4a35",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="min-h-dvh">
        {children}
        <TrackingScripts />
      </body>
    </html>
  );
}
