# CLAUDE.md — FF72 Jaxlab Sales Landing Page

**Selalu balas dalam Bahasa Indonesia.**

> Taruh file ini di root project. Claude Code otomatis membaca file ini di setiap sesi.

## 1. Konteks Proyek

Membangun **sales landing page** untuk **Jaxlab** yang berfokus pada penjualan **FF72 (Fat Fasting 72) Complete Set** beserta beberapa pilihan **bundle produk**.

Konsep: **long-form sales page** dengan pendekatan **visual storytelling**. Halaman ini BUKAN company profile — tujuan utamanya adalah **konversi (pembelian)**. Setiap section harus menggiring pengunjung ke CTA **"Beli Sekarang"**.

Isi halaman wajib mencakup:
- Edukasi kesehatan (masalah → penyebab → solusi)
- Pengenalan produk FF72
- Tutorial penggunaan FF72
- Video testimoni
- Customer feedback (testimoni tertulis/screenshot)
- Penawaran produk + bundle, dilengkapi CTA "Beli Sekarang"

## 2. Sumber Acuan (WAJIB DIBACA SEBELUM CODING)

Brief lengkap (konsep, referensi visual, copywriting, digital assets):
https://docs.google.com/document/d/1idd_NYPh9o4W5T3GfniJ4CBGZ49QlePTaxH2eeP5YaQ/edit?usp=sharing

Urutan membaca:
1. Coba buka link di atas. Jika hanya terbaca "loading shell" Google Docs, coba juga versi export:
   `https://docs.google.com/document/d/1idd_NYPh9o4W5T3GfniJ4CBGZ49QlePTaxH2eeP5YaQ/export?format=txt`
2. Jika tetap gagal, **BERHENTI dan minta saya** meng-export dokumen ke `docs/brief.md` (atau `docs/brief.pdf`). Jangan menebak isi brief.
3. Asset (logo, foto produk, gambar, video) akan saya taruh di `public/assets/`. Daftar video YouTube/link lain ada di brief.

**Aturan copywriting:** gunakan teks dari brief apa adanya. Jika ada bagian yang kosong, buat placeholder bertanda `{/* TODO: copy dari brief */}` — jangan mengarang klaim kesehatan, harga, atau testimoni.

## 3. Tech Stack

- **Next.js** (App Router, versi stabil terbaru) + **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (Button, Card, Accordion, Badge, Dialog, Tabs, Carousel, Separator, dll. sesuai kebutuhan)
- **lucide-react** untuk ikon
- **framer-motion** untuk animasi scroll-reveal ringan (opsional, jangan berlebihan)
- `next/image` untuk semua gambar, `next/font` untuk font
- Package manager: npm (kecuali saya minta lain)

## 4. Struktur Folder

```
src/
  app/
    layout.tsx          # font, root layout
    page.tsx            # TIPIS: hanya render modul landing + export metadata
    globals.css
  modules/              # satu folder per halaman/modul (pola "module-page")
    landing/            # modul landing page FF72
      actions.ts        # logic & handler (CTA, WhatsApp link, tracking, server actions)
      page.config.tsx   # SEMUA konten & konfigurasi halaman
      page.tsx          # komponen halaman: merangkai section sesuai config
      types.ts          # semua type/interface modul ini
  components/
    ui/                 # komponen shadcn
    sections/           # satu file per section landing page (presentational)
    shared/             # CtaButton, SectionHeading, VideoEmbed, StickyCta, dll
  lib/
    utils.ts
public/
  assets/               # gambar, logo, video dari brief
docs/
  brief.md              # brief hasil export
```

> **JANGAN** membuat folder bernama `pages/` di root atau `src/pages/` — Next.js akan menganggapnya Pages Router dan setiap file di dalamnya (termasuk `actions.ts`, `types.ts`) jadi route sehingga build error. Pola "module-page" ditempatkan di `src/modules/`.

### Aturan per file di setiap modul

**`types.ts`**
- Semua type/interface modul: `PageConfig`, `SectionKey`, `HeroContent`, `Bundle`, `Testimonial`, `VideoItem`, `FaqItem`, `TutorialStep`, `CtaLink`, dll.
- Hanya berisi type — tidak ada logic, tidak ada import komponen.

**`page.config.tsx`**
- Satu-satunya sumber konten: copywriting, harga, bundle, link CTA, testimoni, video, FAQ, tutorial, metadata SEO, dan **urutan section** (`sections: SectionKey[]`).
- Ekspor `pageConfig` bertipe `PageConfig` (dari `types.ts`) dan `pageMetadata` bertipe `Metadata` dari Next.js.
- Boleh berisi JSX ringan (mis. ikon lucide per benefit) — karena itu ekstensinya `.tsx`.
- Tidak boleh berisi logic/state. Tim marketing cukup mengubah file ini untuk ganti copy.

**`actions.ts`**
- Semua logic/handler modul: `buildWhatsAppUrl(bundle)`, `getCtaHref(bundle)`, `trackCtaClick(name)` (Meta Pixel / GA4), helper scroll ke `#penawaran`, dll.
- Jika butuh Server Action (mis. simpan lead/form), letakkan di file terpisah `actions.server.ts` dengan `"use server"` di baris pertama — karena file `"use server"` hanya boleh mengekspor async function.
- Komponen tidak boleh menyusun link/tracking sendiri; selalu panggil fungsi dari `actions.ts`.

**`page.tsx`**
- Server Component yang membaca `pageConfig` lalu merender section dari `src/components/sections/` sesuai urutan `pageConfig.sections`.
- Mengoper data ke section lewat props (section tidak meng-import config langsung).
- Ekspor default komponen `LandingPage`.

**`src/app/page.tsx`** cukup:
```tsx
import LandingPage from "@/modules/landing/page";
export { pageMetadata as metadata } from "@/modules/landing/page.config";
export default LandingPage;
```

**Penting:** tidak ada teks, harga, link, atau data testimoni yang di-hardcode di komponen — semuanya dari `page.config.tsx`. Jika nanti ada halaman baru (mis. halaman per-bundle, thank-you page), buat modul baru dengan 4 file yang sama di `src/modules/<nama-modul>/`.

## 5. Struktur Section (default — ikuti urutan di brief jika berbeda)

1. **Announcement bar** — promo/urgency singkat (opsional)
2. **Navbar** — logo Jaxlab + tombol "Beli Sekarang" (sticky)
3. **Hero** — headline kuat, sub-headline, visual produk FF72, CTA utama, trust badge (mis. BPOM/halal jika ada di brief)
4. **Problem / Pain points** — storytelling masalah yang dialami target audiens
5. **Edukasi kesehatan** — penjelasan penyebab & konsep (infografis/ilustrasi, bukan dinding teks)
6. **Solusi: Pengenalan FF72** — apa itu FF72, isi Complete Set, kandungan, manfaat utama
7. **Cara kerja / program 72 jam** — timeline atau step visual
8. **Tutorial penggunaan FF72** — step-by-step bernomor + video tutorial
9. **Video testimoni** — grid/carousel video (lazy load)
10. **Customer feedback** — kartu testimoni / screenshot chat, rating
11. **Penawaran & Bundle** — kartu harga (Complete Set + pilihan bundle), highlight "Paling Laris", harga coret, bonus, CTA per kartu
12. **Garansi / jaminan** (jika ada di brief)
13. **FAQ** — shadcn Accordion
14. **Final CTA** — penutup dengan urgency
15. **Footer** — kontak, sosial media, disclaimer kesehatan
16. **Sticky CTA mobile** — tombol "Beli Sekarang" fixed di bawah layar pada mobile

Setiap 1–2 section harus ada CTA "Beli Sekarang" yang mengarah ke section penawaran (`#penawaran`) atau langsung ke link pembelian dari `page.config.tsx`.

## 6. Panduan Desain

- Ikuti **referensi visual di brief** (warna, font, gaya foto, layout). Ekstrak warna brand ke CSS variables shadcn di `globals.css` (`--primary`, `--accent`, dll).
- **Mobile-first** — mayoritas traffic dari iklan sosial media di HP. Uji di lebar 375px, 768px, 1280px.
- Visual storytelling: selang-seling layout (gambar kiri/kanan), gunakan ilustrasi, angka besar, ikon, dan whitespace. Hindari blok teks panjang.
- Animasi halus (fade/slide-up saat scroll), hormati `prefers-reduced-motion`.
- Hierarki tipografi jelas; CTA kontras tinggi dan mudah ditekan (min tinggi 44px).

## 7. Video

- Buat komponen `VideoEmbed` yang menampilkan **thumbnail dulu** dan baru memuat iframe YouTube saat diklik (lite embed) supaya halaman tetap cepat.
- Video lokal: `<video>` dengan `preload="none"` + poster.

## 8. CTA & Tracking

- Link "Beli Sekarang" (WhatsApp / marketplace / checkout) diambil dari `page.config.tsx` dan disusun lewat `actions.ts`. Jika belum ada di brief, pakai placeholder `#` dan tandai TODO.
- Untuk WhatsApp, buat helper yang menyusun pesan otomatis per bundle (mis. "Halo, saya mau order FF72 Complete Set").
- Siapkan slot untuk Meta Pixel / GA4 / GTM via env variable (`NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GA_ID`) — jangan hardcode ID. Tambahkan event `InitiateCheckout` / `click_cta` saat CTA diklik.

## 9. SEO & Performa

- Metadata lengkap di `layout.tsx`: title, description, Open Graph, Twitter card, favicon.
- Satu `<h1>` saja (di Hero), heading berurutan.
- Semua gambar via `next/image` dengan `alt` deskriptif; gambar hero pakai `priority`.
- Target Lighthouse mobile ≥ 90 untuk Performance, Accessibility, SEO.

## 10. Kepatuhan Konten Kesehatan

- Jangan menulis klaim medis berlebihan ("menyembuhkan", "pasti turun X kg", dll) kecuali tertulis persis di brief.
- Tambahkan disclaimer di footer: hasil dapat berbeda pada setiap orang; konsultasikan dengan tenaga kesehatan bila memiliki kondisi medis, sedang hamil/menyusui.

## 11. Alur Kerja

1. **Baca brief** (bagian 2). Ringkas isinya ke saya: daftar section, warna, font, asset, dan hal yang masih kurang.
2. **Ajukan pertanyaan** jika ada yang tidak jelas sebelum menulis kode.
3. Project sudah di-setup (Next.js + Tailwind + shadcn). Buat modul `src/modules/landing/` berisi `types.ts` → `page.config.tsx` → `actions.ts` → `page.tsx` (urutan ini), lalu sambungkan ke `src/app/page.tsx`.
4. Bangun **section per section**, berhenti setelah beberapa section agar saya bisa review.
5. Setelah semua selesai: jalankan `npm run lint` dan `npm run build`, perbaiki semua error.
6. Berikan ringkasan akhir: apa yang sudah jadi, daftar TODO (copy/asset/link yang belum ada), dan cara menjalankan.

## 12. Perintah

```bash
npm run dev     # development
npm run lint    # cek lint
npm run build   # cek build production
```

## 13. Larangan

- Jangan menambah library berat tanpa alasan (mis. UI kit lain selain shadcn).
- Jangan menghapus/menimpa file di `public/assets/` dan `docs/`.
- Jangan mengarang harga, testimoni, nama pelanggan, atau angka statistik.