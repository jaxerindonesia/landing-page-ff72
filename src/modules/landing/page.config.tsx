import type { Metadata } from "next";
import { DEFAULT_OFFER_SLUG } from "@/data/products";
import type { Benefit, PageConfig } from "./types";

/**
 * SATU-SATUNYA sumber konten landing page FF72.
 * Visual mengikuti public/assets/referensi/1–5.png.
 *
 * Aturan: jangan menambah klaim kesehatan, data, harga, sertifikasi, atau testimoni
 * yang belum terverifikasi. Item bertanda TODO wajib dikonfirmasi sebelum go-live.
 */

const MAIN = DEFAULT_OFFER_SLUG; // "ff72-complete-set"

const BENEFITS: Benefit[] = [
  { icon: "metabolism", label: "Dukung Metabolisme" },
  { icon: "energy", label: "Jaga Energi" },
  { icon: "nutrition", label: "Nutrisi Berkualitas" },
];

// TODO: foto talent Indonesia (referensi: wanita tersenyum, latar hijau natural)
const TALENT = { src: "/assets/foto-card/perempuan.webp", alt: "Talent Jaxlab tersenyum", placeholder: "Foto talent (wanita, latar hijau natural)" };

export const pageMetadata: Metadata = {
  title: { absolute: "FF72 Fat Fasting 72 Complete Set — Jaxlab | Bantu Tubuh Sehat Alami" },
  description:
    "Saatnya beri tubuhmu jeda. Kenali FF72 (Fat Fasting 72) — protokol fat fasting 72 jam dengan lima produk Jaxlab. Harga spesial Rp2.970.000 + voucher 15% & free ongkir.",
  alternates: { canonical: "/" },
};

export const pageConfig: PageConfig = {
  brand: { name: "Jaxlab", tagline: "Bantu Tubuh Sehat Alami", campaign: "FF72 — Fat Fasting 72" },

  whatsapp: {
    floatingLabel: "Chat Admin Jaxlab via WhatsApp",
    orderMessage: "Halo Admin Jaxlab, saya mau tanya tentang FF72 Complete Set.",
  },

  stickyCta: { title: "FF72 Set Lengkap", label: "Beli Sekarang", offerSlug: MAIN },

  // TODO: konfirmasi "Free Ongkir ke Seluruh Indonesia"
  announcement: {
    text: "Promo Spesial FF72 Set! Potongan 15% + Free Ongkir ke Seluruh Indonesia",
    href: "#penawaran",
  },

  navbar: {
    logo: { src: "/assets/logos/jaxlab.webp", alt: "Jaxlab" },
    links: [
      { label: "Kenali FF72", href: "#ff72" },
      { label: "Cara Menjalani", href: "#cara-kerja" },
      { label: "Produk", href: "#produk" },
      { label: "Testimoni", href: "#testimoni" },
      { label: "Pilih Set", href: "#paket" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: { label: "Beli Sekarang", offerSlug: MAIN },
  },

  sections: [
    "hero",
    "challenges",
    "awareness",
    "earlyProof",
    "causes",
    "bodyBreak",
    "introFF72",
    "howItWorks",
    "products",
    "realPeople",
    "bundles",
    "moreFeedback",
    "whyJaxlab",
    "specialOffer",
    "faq",
    "closing",
  ],

  // Referensi 1 — Hero
  hero: {
    title: { lead: "Saatnya Beri Tubuhmu", highlight: "Jeda." },
    sub: "Kenali FF72, rangkaian lengkap dari JAXLAB untuk mendukung metabolisme, energi, dan pola hidup sehat yang lebih seimbang.",
    benefits: BENEFITS,
    cta: { label: "BELI SEKARANG", offerSlug: MAIN },
    talentImage: TALENT,
    priceCaption: "Harga spesial",
  },

  // Referensi 1 — Tantangan Gaya Hidup Modern (SECTION 01 brief: emotional hook)
  challenges: {
    title: { lead: "Tantangan", highlight: "Gaya Hidup Modern" },
    lead: "Kebiasaan sehari-hari tanpa disadari bisa membuat metabolisme melambat dan energi cepat menurun.",
    // TODO: foto talent untuk masing-masing kondisi
    items: [
      { label: "Terlalu lama duduk", image: { src: "/assets/foto-card/depanlaptop.webp", alt: "Pria lelah di depan laptop", placeholder: "Foto: lelah di depan laptop" } },
      { label: "Sering konsumsi makanan tinggi gula & lemak", image: { src: "/assets/foto-card/gorengandangula.webp", alt: "Donat dan kentang goreng", placeholder: "Foto: donat & gorengan" } },
      { label: "Jarang terpapar sinar matahari", image: { src: "/assets/foto-card/outdoor.webp", alt: "Wanita menikmati sinar matahari", placeholder: "Foto: aktivitas outdoor" } },
    ],
    more: ["Kolesterol tinggi", "Asam urat", "Diabetes", "GERD", "Sembelit", "Obesitas", "Inflamasi kronis", "Tubuh mudah lelah"],
    bannerTitle: "FF72 Set Lengkap",
    cta: { label: "BELI SEKARANG", offerSlug: MAIN },
  },

  // SECTION 02 brief — Health Problems & Awareness
  awareness: {
    title: { lead: "Tubuhmu Sudah Memberikan", highlight: "Sinyal." },
    lead: "Banyak yang baru sadar setelah hasil cek darah keluar. Perhatikan kesehatanmu sebelum masalahnya makin mengganggu kualitas hidup.",
    // TODO: isi angka + sumber resmi (mis. Survei Kesehatan Indonesia 2023, IDF, WHO). value: null → "—"
    stats: [
      { value: null, suffix: "%", label: "Prevalensi obesitas dewasa di Indonesia", source: null },
      { value: null, suffix: "%", label: "Prevalensi diabetes melitus di Indonesia", source: null },
      { value: null, suffix: "%", label: "Penduduk dengan kolesterol di atas normal", source: null },
    ],
    statsNote: "Data & sumber resmi menyusul.",
    checkerTitle: "Sinyal mana yang sedang kamu rasakan?",
    checkerHint: "Ketuk semua yang relevan.",
    // Pemetaan sinyal → paket (SECTION 10 brief). Bukan diagnosis; hanya rekomendasi paket.
    conditions: [
      { label: "Kolesterol tinggi", offerSlug: "set-kolesterol" },
      { label: "Asam urat", offerSlug: "set-asam-urat" },
      { label: "Gula darah tinggi", offerSlug: "set-diabetes" },
      { label: "GERD / asam lambung", offerSlug: "set-gerd" },
      { label: "Sembelit", offerSlug: "set-pencernaan" },
      { label: "Berat badan berlebih", offerSlug: MAIN },
      { label: "Perut buncit", offerSlug: MAIN },
      { label: "Mudah lelah", offerSlug: MAIN },
      { label: "Sering ngemil manis", offerSlug: MAIN },
      { label: "Kurang tidur", offerSlug: MAIN },
    ],
    checkerResult: "sinyal dipilih. Tubuhmu sedang minta diperhatikan.",
    recommend: {
      title: "Rekomendasi untukmu",
      primaryBadge: "Paling sesuai",
      alsoTitle: "Bisa juga dipertimbangkan",
      ctaLabel: "Beli Sekarang",
      priceTbd: "Harga menyusul",
      upgradeTitle: "Mau lebih lengkap? Ambil FF72 Complete Set",
      upgradeText: "Sudah termasuk semua isi {bundle}, plus {extra} — lengkap untuk protokol FF72 72 jam.",
      note: "Rekomendasi paket berdasarkan pilihanmu, bukan diagnosis medis. Konsultasikan dengan tenaga kesehatan bila memiliki kondisi medis.",
    },
    cta: { label: "Mulai dengan FF72", offerSlug: MAIN },
  },

  // Referensi 2 — Cerita Mereka (SECTION 03 brief)
  earlyProof: {
    title: { lead: "Cerita Mereka", highlight: "tentang FF72" },
    lead: "Pengalaman nyata mereka yang sudah mulai perjalanan sehat dengan FF72.",
    videoIds: ["t1", "t2", "zahir1", "zahir2"],
    testimonialIds: ["ratna", "hendra"],
    moreLabel: "Lihat Testimoni Lainnya",
    moreHref: "#testimoni-lainnya",
    cta: { label: "Mulai Sekarang", offerSlug: MAIN },
  },

  // SECTION 04 brief
  causes: {
    title: { lead: "Semuanya Berawal dari", highlight: "Kebiasaan Kecil" },
    lead: "Bukan satu kali makan, tapi rutinitas yang berulang setiap hari — tanpa kita sadari.",
    factors: [
      { title: "Tinggi gula & kalori", body: "Minuman manis dan camilan padat kalori jadi menu harian." },
      { title: "Pola makan tidak seimbang", body: "Porsi karbohidrat besar, sayur dan lemak baik sedikit." },
      { title: "Makanan ultra-proses", body: "Praktis dan enak, tapi sering tinggi gula, garam, dan minyak olahan." },
      { title: "Kurang olahraga", body: "Duduk berjam-jam di kantor, di kendaraan, lalu di sofa." },
      { title: "Jarang di luar ruangan", body: "Minim sinar matahari pagi dan aktivitas fisik ringan." },
      { title: "Kurang tidur", body: "Jam tidur pendek dan tidak teratur." },
      { title: "Stres", body: "Tekanan kerja dan pikiran yang tidak pernah benar-benar istirahat." },
      { title: "Ngemil berlebihan", body: "Makan bukan karena lapar, tapi karena bosan atau kebiasaan." },
    ],
    chainTitle: "Bagaimana kebiasaan memengaruhi metabolisme",
    chain: ["Kebiasaan sehari-hari", "Penumpukan lemak", "Resistensi insulin & inflamasi", "Gangguan metabolisme"],
    chainNote:
      "Bila berlangsung lama, kebiasaan tersebut dapat berkontribusi pada penumpukan lemak, resistensi insulin, dan inflamasi — yang berkaitan dengan gangguan metabolisme.",
  },

  // SECTION 05 brief
  bodyBreak: {
    title: "Sudah Saatnya Memberikan Tubuhmu Jeda.",
    titleEn: "Your body deserves a fresh start.",
    paragraphs: [
      "Tubuh bekerja tanpa henti mencerna apa pun yang kita berikan. Sesekali, ia butuh jeda.",
      "Memperbaiki pola makan dimulai dari mengenali kebutuhan tubuh — dan memberi perhatian pada kesehatan metabolisme.",
    ],
    image: { src: "/assets/origin/olive-tree-sea.webp", alt: "Ranting pohon zaitun berbuah dengan latar laut biru" },
  },

  // Referensi 2 — Kenali FF72 (SECTION 06 brief)
  introFF72: {
    title: { lead: "Kenali", highlight: "FF72" },
    lead: "Pendekatan fat fasting 72 jam dengan dukungan nutrisi dari lima produk JAXLAB.",
    benefits: BENEFITS,
    talentImage: TALENT,
    lineup: ["ghee", "mct", "jaroliva", "ketone", "cocofenol"],
    // TODO: verifikasi seluruh jawaban dengan Fat Fasting Guideline 2026 & tim medis
    qa: [
      {
        q: "Apa itu Fat Fasting?",
        a: "Pola puasa di mana asupan selama periode tertentu difokuskan pada sumber lemak pilihan, sementara asupan lainnya dibatasi.",
      },
      { q: "Apa itu FF72?", a: "Protokol fat fasting selama 72 jam (3 hari) dengan rangkaian lima produk Jaxlab." },
      {
        q: "Bedanya dengan puasa tanpa kalori?",
        a: "Pada puasa tanpa kalori, tubuh tidak menerima asupan sama sekali. Di FF72, tubuh tetap menerima asupan lemak pilihan pada waktu yang dijadwalkan.",
      },
      {
        q: "Lemak sebagai sumber energi",
        a: "Saat asupan karbohidrat dibatasi, tubuh dapat beralih menggunakan lemak sebagai sumber energi. Konsep inilah yang diangkat dalam FF72.",
      },
    ],
    doctor: {
      name: "dr. Mohd Razin bin Jaafar",
      role: "Pengembang Protokol FF72",
      // TODO: bio terverifikasi
      bio: "Profil lengkap dan kredensial terverifikasi menyusul.",
      photo: { src: "/assets/foto-card/dr-razin.webp", alt: "Foto dr. Mohd Razin bin Jaafar", placeholder: "Foto dr. Mohd Razin" },
    },
    // TODO: video edukasi FF72 (YouTube ID)
    video: { id: "edukasi", title: "Video Edukasi FF72", youtubeId: null, poster: "/assets/photos/podcast-health-battle-2.webp" },
    cta: { label: "Dapatkan FF72 Set Sekarang", offerSlug: MAIN },
  },

  // Referensi 3 — Cara Menjalani FF72 (SECTION 07 brief)
  howItWorks: {
    title: { lead: "Cara Menjalani", highlight: "FF72" },
    lead: "Panduan sederhana penggunaan produk selama 72 jam.",
    benefits: BENEFITS,
    talentImage: TALENT,
    scheduleLabel: "Jadwal Harian FF72 (Selama 72 Jam)",
    // TODO: konfirmasi pembagian produk per waktu & takaran dengan panduan resmi FF72 dan tim medis
    slots: [
      {
        time: "08.00",
        icon: "sunrise",
        items: [
          { productId: "jaroliva", dose: "1 sdm" },
          { productId: "cocofenol", dose: "1 sdm" },
          { productId: "ketone", dose: "1 sdt" },
        ],
      },
      {
        time: "13.00",
        icon: "sun",
        items: [
          { productId: "mct", dose: "4 spray / 1 sdm" },
          { productId: "ghee", dose: "1 sdm" },
        ],
      },
      {
        time: "18.00",
        icon: "moon",
        items: [
          { productId: "jaroliva", dose: "1 sdm" },
          { productId: "cocofenol", dose: "1 sdm" },
          { productId: "ketone", dose: "1 sdt" },
        ],
      },
    ],
    draftNote: "Draft — jadwal & takaran menunggu konfirmasi panduan resmi FF72.",
    tutorialTitle: { lead: "Tutorial", highlight: "Penggunaan" },
    // TODO: foto talent memegang buku panduan FF72
    tutorialImage: { src: "/assets/foto-card/panduan-jaxlab.webp", alt: "Talent membaca panduan FF72", placeholder: "Foto: talent membaca panduan FF72" },
    steps: [
      { icon: "prepare", title: "1. Siapkan tubuh", body: "Atur pola makan, minum cukup air, dan hindari makanan tinggi gula." },
      { icon: "schedule", title: "2. Ikuti jadwal", body: "Konsumsi produk sesuai waktu (08.00, 13.00, 18.00) selama 72 jam." },
      { icon: "repeat", title: "3. Konsisten 72 jam", body: "Jalani selama 3 hari (72 jam) secara konsisten sesuai panduan." },
    ],
    safety: {
      title: "Sebelum memulai fat fasting",
      intro: "Konsultasikan terlebih dahulu dengan dokter atau tenaga kesehatan bila kamu:",
      // TODO: konfirmasi daftar kontraindikasi dengan tim medis
      items: [
        "Sedang hamil atau menyusui",
        "Memiliki diabetes dan menggunakan insulin / obat penurun gula darah",
        "Memiliki gangguan ginjal, hati, atau jantung",
        "Sedang menjalani pengobatan rutin",
        "Memiliki riwayat gangguan makan",
        "Berusia di bawah 18 tahun",
      ],
    },
    consultNote: "Disarankan konsultasi terlebih dahulu sebelum memulai FF72.",
    consultLabel: "Konsultasi via WhatsApp",
  },

  // SECTION 08 brief — Five products
  products: {
    title: { lead: "Lima Produk di Balik", highlight: "FF72" },
    lead: "Lima sumber lemak pilihan, masing-masing dengan perannya sendiri.",
    productIds: ["jaroliva", "cocofenol", "mct", "ketone", "ghee"],
    usagePrefix: "Takaran (draft)",
    cta: { label: "Beli Sekarang", offerSlug: MAIN },
  },

  // SECTION 09 brief
  realPeople: {
    title: { lead: "Real People,", highlight: "Real Experiences" },
    lead: "Dokumentasi perjalanan FF72 bersama komunitas, pelanggan, dan tim Jaxlab.",
    gallery: [
      { src: "/assets/photos/workshop-ff72-bersama.webp", alt: "Peserta workshop FF72 berfoto bersama produk", caption: "Workshop FF72" },
      { src: "/assets/photos/pelanggan-cek-gula-darah.webp", alt: "Pelanggan menunjukkan alat cek gula darah", caption: "Cek kesehatan pelanggan" },
      { src: "/assets/photos/podcast-health-battle-1.webp", alt: "Sesi podcast Health Battle", caption: "Podcast Health Battle" },
      { src: "/assets/photos/komunitas-sharing-session.webp", alt: "Sharing session komunitas FF72", caption: "Sharing session" },
      { src: "/assets/photos/pelanggan-ayah-anak-ff72.webp", alt: "Pelanggan bersama anaknya memegang tas FF72", caption: "Pelanggan FF72" },
      { src: "/assets/photos/produk-di-meja-workshop.webp", alt: "Produk Jaxlab di meja workshop", caption: "FF72 Set saat workshop" },
    ],
    videoIds: ["zahir3"],
    cta: { label: "Mulai Sekarang", offerSlug: MAIN },
  },

  // Referensi 4 — Pilih Set (SECTION 10 brief)
  bundles: {
    title: { lead: "Pilih Set Sesuai", highlight: "Kebutuhanmu" },
    lead: "Temukan paket bundling FF72 yang paling sesuai dengan kebutuhan dan tujuan gaya hidup sehatmu.",
    featuredSlug: MAIN,
    featuredBadge: "Pilihan Populer",
    bundleSlugs: ["set-diabetes", "set-kolesterol", "set-fatty-liver", "set-asam-urat", "set-gerd", "set-pencernaan"],
    testimonialRowAfter: 2,
    testimonialIds: ["hendra", "ratna"],
    pricePendingLabel: "Harga menyusul",
    ctaLabel: "Beli Sekarang",
    disclaimer: "Bundling disusun untuk kebutuhan nutrisi dan pola makan, bukan klaim pengobatan.",
  },

  // SECTION 11 brief
  moreFeedback: {
    title: { lead: "Kata", highlight: "Mereka" },
    featuredId: "agus",
    otherIds: ["rina", "dewi"],
    cta: { label: "Beli Sekarang", offerSlug: MAIN },
  },

  // SECTION 12 brief
  whyJaxlab: {
    title: { lead: "Kenapa Memilih", highlight: "Jaxlab?" },
    lead: "Bantu Tubuh Sehat Alami — dari bahan, proses, hingga pendampingan.",
    // TODO: konfirmasi setiap poin dengan tim Jaxlab
    points: [
      { title: "Kualitas produk", body: "Jaroliva diproduksi di Tunisia dengan metode first cold extraction." },
      { title: "Transparansi bahan", body: "Komposisi tercantum jelas di setiap kemasan." },
      { title: "Pengembangan produk", body: "Protokol FF72 dikembangkan oleh dr. Mohd Razin bin Jaafar." },
      { title: "Didampingi tim", body: "Admin WhatsApp membantu dari pemesanan hingga pengiriman." },
      { title: "Workshop & event", body: "Workshop, podcast, dan sharing session FF72." },
      { title: "Komunitas FF72", body: "Bertukar pengalaman bersama sesama peserta." },
    ],
    image: { src: "/assets/photos/workshop-ff72-peserta.webp", alt: "Workshop FF72 bersama peserta" },
    certsTitle: "Sertifikasi & legalitas",
    // TODO: verifikasi sertifikasi per produk + nomor BPOM
    certs: [
      { src: "/assets/certs/bpom.webp", alt: "Badan POM" },
      { src: "/assets/certs/halal-indonesia.svg", alt: "Halal Indonesia" },
      { src: "/assets/certs/halal-malaysia.webp", alt: "Halal Malaysia" },
      { src: "/assets/certs/halal-tunisia.webp", alt: "Halal Tunisia" },
      { src: "/assets/certs/usda-organic.webp", alt: "USDA Organic" },
      { src: "/assets/certs/ecocert.webp", alt: "Ecocert" },
    ],
    community: {
      logo: { src: "/assets/logos/greenzone.webp", alt: "GreenZone Academy Indonesia" },
      // TODO: konfirmasi hubungan GreenZone dengan komunitas FF72
      text: "Komunitas & edukasi bersama GreenZone Academy Indonesia.",
    },
  },

  // Referensi 5 — Special Offer + checkout ringkas (SECTION 13 brief)
  specialOffer: {
    title: "FF72 Complete Set",
    sub: "Mulai perjalanan FF72-mu dengan paket lengkap dari JAXLAB.",
    offerSlug: MAIN,
    normalLabel: "Harga Normal",
    promoLabel: "Harga Spesial",
    vouchers: [
      { icon: "ticket", title: "Voucher", body: "Diskon 15%" },
      { icon: "truck", title: "Free Ongkir", body: "Seluruh Indonesia" },
    ],
    estimateLabel: "Estimasi setelah voucher 15%",
    cta: { label: "KLAIM VOUCHER & BELI SEKARANG", offerSlug: MAIN },
    checkout: {
      title: "Checkout – FF72 Complete Set",
      secureLabel: "Transaksi Aman & Terpercaya",
      fields: { name: "Nama Lengkap", whatsapp: "No. WhatsApp", address: "Alamat Lengkap" },
      placeholders: {
        name: "Contoh: Rina Putri",
        whatsapp: "Contoh: 0812-3456-7890",
        address: "Tulis alamat lengkap (nama jalan, nomor, RT/RW, kelurahan, kecamatan, kota/kabupaten, provinsi, kode pos)",
      },
      methods: [
        { id: "qris", title: "QRIS", body: "Bayar cepat dan aman dengan QRIS" },
        { id: "bank_transfer", title: "Transfer Bank", body: "Transfer ke rekening resmi JAXLAB" },
      ],
      submitLabel: "Lanjutkan Pembayaran",
    },
    help: {
      title: "Butuh Bantuan atau Ingin Konfirmasi Pesanan?",
      body: "Klik tombol di samping untuk terhubung langsung dengan tim JAXLAB via WhatsApp.",
      button: "Konfirmasi ke Admin Sekarang",
    },
    reviewId: "agus",
    trust: [
      { icon: "original", label: "Produk Original JAXLAB" },
      { icon: "natural", label: "Bahan Berkualitas & Terpercaya" },
      { icon: "shipping", label: "Pengiriman ke Seluruh Indonesia" },
      { icon: "support", label: "Layanan Pelanggan Responsif" },
    ],
  },

  // SECTION 14 brief
  faq: {
    title: { lead: "Pertanyaan yang", highlight: "Sering Ditanyakan" },
    lead: "Masih ada yang ingin ditanyakan? Admin kami siap membantu.",
    // TODO: verifikasi jawaban dengan tim Jaxlab & panduan resmi FF72
    items: [
      { q: "Apa itu FF72?", a: "FF72 (Fat Fasting 72) adalah protokol fat fasting selama 72 jam dengan rangkaian lima produk Jaxlab." },
      {
        q: "Apa perbedaan FF72 dengan intermittent fasting?",
        a: "Intermittent fasting mengatur jendela waktu makan harian. FF72 adalah protokol 72 jam di mana asupan difokuskan pada lemak pilihan dari lima produk Jaxlab, dikonsumsi pada pukul 08.00, 13.00, dan 18.00.",
      },
      { q: "Apa saja isi FF72 Complete Set?", a: "Jaroliva Extra Virgin Olive Oil, Cocofenol, Max C8 MCT Oil, Ketone Immuno, dan Grass-Fed Ghee." },
      {
        q: "Apakah produk dapat dibeli secara terpisah?",
        a: "Tersedia beberapa paket bundling sesuai kebutuhan. Untuk pembelian satuan, silakan hubungi admin via WhatsApp.",
      },
      {
        q: "Apakah FF72 dapat dilakukan oleh semua orang?",
        a: "Tidak. FF72 tidak disarankan untuk ibu hamil atau menyusui, anak di bawah 18 tahun, dan orang dengan kondisi medis tertentu tanpa pendampingan tenaga kesehatan.",
      },
      {
        q: "Apakah perlu berkonsultasi dengan dokter terlebih dahulu?",
        a: "Sangat disarankan, terutama jika kamu memiliki kondisi medis, sedang mengonsumsi obat rutin, hamil, atau menyusui.",
      },
      {
        q: "Bagaimana cara melakukan pemesanan?",
        a: "Klik tombol Beli Sekarang, isi data pengiriman di halaman checkout, pilih metode pembayaran, lalu konfirmasi pembayaran ke admin via WhatsApp.",
      },
      { q: "Apa saja metode pembayaran yang tersedia?", a: "QRIS dan Transfer Bank." },
      {
        q: "Bagaimana cara mendapatkan voucher?",
        a: "Voucher extra diskon 15% dan free ongkir bisa langsung diklaim di halaman checkout dengan menekan tombol Klaim.",
      },
      // TODO: konfirmasi jangkauan pengiriman
      { q: "Apakah produk dapat dikirim ke seluruh Indonesia?", a: "Ya, pesanan dapat dikirim ke seluruh Indonesia." },
    ],
    contactLabel: "Tanya Admin via WhatsApp",
  },

  // SECTION 15 brief
  closing: {
    headlines: [
      "Jangan Tunggu Sampai Kesehatan Menghalangimu Menikmati Hidup.",
      "Mulai Perubahanmu Hari Ini.",
      "Bantu Tubuh Sehat Alami Bersama Jaxlab.",
    ],
    body: "FF72 Complete Set — lima produk, satu protokol 72 jam.",
    // TODO: foto keluarga bahagia / aktivitas outdoor
    image: { src: null, alt: "Keluarga bahagia beraktivitas di luar ruangan", placeholder: "Foto: keluarga bahagia / outdoor" },
    offerSlug: MAIN,
    voucherChips: ["Voucher extra 15%", "Free ongkir"],
    cta: { label: "BELI SEKARANG", offerSlug: MAIN },
  },

  footer: {
    logo: { src: "/assets/logos/jaxlab.webp", alt: "Jaxlab" },
    tagline: "Bantu Tubuh Sehat Alami.",
    contactTitle: "Hubungi kami",
    whatsappLabel: "WhatsApp Admin: +62 813-1536-969",
    links: [{ label: "jaxlabofficial.id", href: "https://jaxlabofficial.id/" }],
    socialTitle: "Ikuti kami",
    socials: [
      { platform: "instagram", label: "@jaxlab.id", href: "https://www.instagram.com/jaxlab.id" },
      { platform: "tiktok", label: "@jaxlabofficial", href: "https://www.tiktok.com/@jaxlabofficial" },
      { platform: "youtube", label: "@jaxlabindonesia", href: "https://www.youtube.com/@jaxlabindonesia" },
    ],
    disclaimerTitle: "Disclaimer kesehatan",
    disclaimer:
      "Produk Jaxlab bukan obat dan tidak dimaksudkan untuk mendiagnosis, mengobati, menyembuhkan, atau mencegah penyakit apa pun. Hasil dapat berbeda pada setiap orang. Konsultasikan dengan dokter atau tenaga kesehatan sebelum memulai FF72, terutama bila kamu memiliki kondisi medis, sedang mengonsumsi obat, hamil, atau menyusui.",
    copyright: "© 2026 Jaxlab. All rights reserved.",
    credits: {
      title: "Website dibuat oleh",
      people: [
        { name: "Famadha Nugraha Setyajati", linkedin: "https://www.linkedin.com/in/famadha-nugraha-setyajati-42aaa6287/" },
        { name: "Muhammad Abu Bakar Ashidiq", github: "https://github.com/ahmadasshidiq" },
        { name: "Surya Dharma Bakti", github: "https://github.com/suryadharmabakti" },
      ],
    },
  },
};
