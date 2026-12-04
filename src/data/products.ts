/**
 * Data produk & penawaran (bundle) Jaxlab.
 * Sumber: brief + informasi yang tercetak di kemasan produk (assets-raw/Website Asset/Product).
 * Jangan menambah klaim di luar sumber tersebut.
 */

export type ProductId = "jaroliva" | "cocofenol" | "mct" | "ketone" | "ghee";

export interface Product {
  id: ProductId;
  name: string;
  /** Teks kecil di kemasan, mis. "250 ml" */
  label: string;
  image: string;
  /** Foto natural ingredient / lifestyle (null = placeholder) */
  ingredientImage: string | null;
  ingredientCaption: string;
  /** Highlight utama dari brief */
  highlight: string;
  description: string;
  keyIngredients: string[];
  /** Info yang tercetak di kemasan */
  packFacts: string[];
  /** Takaran — DRAFT, wajib dikonfirmasi dengan panduan resmi FF72 */
  dose: string;
}

export const products: Record<ProductId, Product> = {
  jaroliva: {
    id: "jaroliva",
    name: "Jaroliva Extra Virgin Olive Oil",
    label: "Premium Organic · 250 ml",
    image: "/assets/products/jaroliva-evoo.webp",
    ingredientImage: "/assets/origin/jaroliva-olive-still-life.webp",
    ingredientCaption: "Zaitun dari Tunisia, diekstraksi dingin pertama.",
    highlight: "Minyak zaitun extra virgin dengan polifenol dan lemak tak jenuh.",
    description:
      "Minyak zaitun extra virgin pilihan Dr. Razin, diproduksi di Tunisia dengan metode first cold extraction.",
    keyIngredients: ["Minyak zaitun extra virgin", "Polifenol", "Lemak tak jenuh"],
    packFacts: ["First cold extraction", "Product of Tunisia", "Dr Razin's Selection"],
    dose: "1 sdm",
  },
  cocofenol: {
    id: "cocofenol",
    name: "Cocofenol",
    label: "Virgin Coconut Oil + rempah · 250 ml",
    image: "/assets/products/cocofenol.webp",
    ingredientImage: null,
    ingredientCaption: "Kelapa, cengkeh, bunga lawang, adas, kayu manis.",
    highlight:
      "Perpaduan Virgin Coconut Oil dengan rempah pilihan: cengkeh, bunga lawang, adas, dan kayu manis.",
    description:
      "Virgin coconut oil dengan ekstrak campuran rempah — rasa hangat khas rempah Nusantara.",
    keyIngredients: ["Virgin Coconut Oil", "Cengkeh", "Bunga lawang", "Adas", "Kayu manis"],
    packFacts: ["Virgin coconut oil with extract spices blend"],
    dose: "1 sdm",
  },
  mct: {
    id: "mct",
    name: "Max C8 MCT Oil",
    label: "100% Minyak Kelapa MCT · 50 ml",
    image: "/assets/products/max-c8-mct-oil.webp",
    ingredientImage: null,
    ingredientCaption: "Medium Chain Triglycerides C8 dari kelapa.",
    highlight: "Kandungan Medium Chain Triglycerides C8 sebagai sumber energi.",
    description: "MCT oil C8 dalam kemasan spray yang praktis dibawa ke mana saja.",
    keyIngredients: ["Medium Chain Triglycerides (C8)"],
    packFacts: ["100% minyak kelapa MCT", "Kemasan spray 50 ml"],
    dose: "4 spray / 1 sdm",
  },
  ketone: {
    id: "ketone",
    name: "Ketone Immuno",
    label: "Coconut Oil · Fat for Fuel · 100 ml",
    image: "/assets/products/ketone-immuno.webp",
    ingredientImage: null,
    ingredientCaption: "Coconut oil dengan essential oil & rempah.",
    highlight: "Formula berbasis coconut oil — kandungan polifenol sesuai informasi resmi produk.",
    // TODO: lengkapi formula & kandungan polifenol dari informasi resmi produk Ketone Immuno
    description: "Formula coconut oil dengan essential oil dan rempah. Kocok dahulu sebelum digunakan.",
    keyIngredients: ["Coconut oil", "Essential oil & rempah"],
    packFacts: ["Fat for fuel", "Shake well"],
    dose: "1 sdt",
  },
  ghee: {
    id: "ghee",
    name: "Grass-Fed Ghee",
    label: "Original · 200 ml",
    image: "/assets/products/grass-fed-ghee.webp",
    ingredientImage: null,
    ingredientCaption: "Mentega dari sapi grass-fed New Zealand.",
    highlight: "Clarified butter sebagai salah satu sumber lemak.",
    description: "Ghee (clarified butter) yang dibuat dari 100% mentega sapi grass-fed New Zealand.",
    keyIngredients: ["Clarified butter (ghee)"],
    packFacts: ["Made from 100% New Zealand grass-fed butter", "Paleo & keto friendly"],
    dose: "1 sdm",
  },
};

export const productOrder: ProductId[] = ["jaroliva", "cocofenol", "mct", "ketone", "ghee"];

export interface Offer {
  slug: string;
  /** Nama kebutuhan, mis. "Kolesterol" */
  need: string;
  name: string;
  headline: string;
  productIds: ProductId[];
  image: string;
  /** null = belum ada di brief */
  normalPrice: number | null;
  price: number | null;
  featured?: boolean;
  points: string[];
}

export const offers: Offer[] = [
  {
    slug: "ff72-complete-set",
    need: "Berat Badan",
    name: "FF72 Complete Set",
    headline: "Lima produk, satu protokol 72 jam — lengkap dalam satu box.",
    productIds: ["jaroliva", "cocofenol", "mct", "ketone", "ghee"],
    image: "/assets/products/ff72-complete-set.webp",
    normalPrice: 3_200_000,
    price: 2_970_000,
    featured: true,
    points: [
      "Lima produk inti FF72 dalam satu box",
      "Tidak perlu beli produk satu per satu",
      "Hemat lebih banyak dengan complete set",
      "Voucher extra 15% + free ongkir khusus website",
    ],
  },
  {
    slug: "set-diabetes",
    need: "Diabetes",
    name: "Paket Gula Darah",
    headline: "Untuk kamu yang sedang menata pola makan & asupan energi harian.",
    productIds: ["jaroliva", "mct", "ketone"],
    image: "/assets/products/ff72-box.webp",
    normalPrice: null, // TODO: harga normal bundling dari tim Jaxlab
    price: null, // TODO: harga promo bundling dari tim Jaxlab
    points: ["Jaroliva EVOO, Max C8 MCT Oil, Ketone Immuno", "Pendukung pola makan rendah gula"],
  },
  {
    slug: "set-kolesterol",
    need: "Kolesterol",
    name: "Paket Kolesterol",
    headline: "Pilihan sumber lemak yang lebih baik untuk rutinitas harianmu.",
    productIds: ["jaroliva", "cocofenol"],
    image: "/assets/products/ff72-box.webp",
    normalPrice: null, // TODO
    price: null, // TODO
    points: ["Jaroliva EVOO & Cocofenol", "Mudah ditambahkan ke menu sehari-hari"],
  },
  {
    slug: "set-fatty-liver",
    need: "Fatty Liver",
    name: "Paket Fatty Liver",
    headline: "Empat produk untuk mendampingi perbaikan pola makan & metabolisme.",
    productIds: ["jaroliva", "mct", "cocofenol", "ketone"],
    image: "/assets/products/ff72-box.webp",
    normalPrice: null, // TODO
    price: null, // TODO
    points: ["Jaroliva EVOO, Max C8 MCT Oil, Cocofenol, Ketone Immuno"],
  },
  {
    slug: "set-asam-urat",
    need: "Asam Urat",
    name: "Paket Asam Urat",
    headline: "Tiga produk pendamping saat kamu mulai lebih selektif soal makanan.",
    productIds: ["jaroliva", "cocofenol", "ketone"],
    image: "/assets/products/ff72-box.webp",
    normalPrice: null, // TODO
    price: null, // TODO
    points: ["Jaroliva EVOO, Cocofenol, Ketone Immuno"],
  },
  {
    slug: "set-gerd",
    need: "GERD / Asam Lambung",
    name: "Paket Lambung",
    headline: "Dua produk sederhana untuk rutinitas makan yang lebih teratur.",
    productIds: ["jaroliva", "ketone"],
    image: "/assets/products/ff72-box.webp",
    normalPrice: null, // TODO
    price: null, // TODO
    points: ["Jaroliva EVOO & Ketone Immuno"],
  },
  {
    slug: "set-pencernaan",
    need: "Sembelit & Pencernaan",
    name: "Paket Pencernaan",
    headline: "Cocofenol untuk melengkapi rutinitas pencernaanmu.",
    productIds: ["cocofenol"],
    image: "/assets/products/cocofenol.webp",
    normalPrice: null, // TODO
    price: null, // TODO
    points: ["Cocofenol — VCO dengan rempah pilihan"],
  },
];

export const DEFAULT_OFFER_SLUG = "ff72-complete-set";

export function getOffer(slug: string | null | undefined): Offer {
  return offers.find((o) => o.slug === slug) ?? offers[0];
}
