/**
 * Testimoni.
 * isDummy: true  → data mockup dari brief (BUKAN pelanggan asli). Wajib diganti
 * dengan testimoni asli yang sudah mendapat izin publikasi sebelum go-live.
 */

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  topic: string;
  quote: string;
  photo?: string;
  isDummy: boolean;
}

// TODO: ganti dengan testimoni asli berizin publikasi
export const testimonials: Testimonial[] = [
  {
    id: "ratna",
    name: "Ratna Wulandari",
    age: 48,
    topic: "Asam Urat",
    quote:
      "Beli FF72 karena asam urat saya suka kambuh, apalagi kalau habis makan sembarangan. Penasaran mau coba fat fasting 3 hari setelah konsultasi ke dokter. Semoga cocok yaa 🙏",
    isDummy: true,
  },
  {
    id: "hendra",
    name: "Hendra Wijaya",
    age: 52,
    topic: "Kolesterol",
    quote:
      "Kemarin habis cek darah ternyata kolesterol lumayan tinggi. Udah lama kepoin FF72 di IG, akhirnya memberanikan diri beli satu set. Sekalian mau benerin pola makan juga.",
    isDummy: true,
  },
  {
    id: "dewi",
    name: "Dewi Handayani",
    age: 45,
    topic: "Riwayat Tumor",
    quote:
      "Sejak hasil pemeriksaan kemarin ada tumor, jadi lebih perhatian sama apa yang masuk ke tubuh. Tertarik sama FF72, tapi mau diskusi dulu sama dokter sambil tetap lanjut pengobatan.",
    isDummy: true,
  },
  {
    id: "rina",
    name: "Rina Puspitasari",
    age: 38,
    topic: "Berat Badan",
    quote:
      "Makin ke sini berat badan makin naik, perut juga makin buncit 😅 Susah banget ngatur makan. Akhirnya tertarik cobain FF72, semoga bisa jadi awal buat ubah kebiasaan makan.",
    isDummy: true,
  },
  {
    id: "agus",
    name: "Agus Setiawan",
    age: 56,
    topic: "Healthy Lifestyle",
    quote:
      "Awalnya cuma iseng nonton live Jaxlab, lama-lama penasaran juga sama fat fasting. Akhirnya checkout satu set biar nggak bingung beli produknya satu-satu. Paketnya udah sampai, lengkap semua. Semoga cocok!",
    isDummy: true,
  },
];

export interface VideoTestimonial {
  id: string;
  title: string;
  /** YouTube ID (lite embed). null = belum diupload */
  youtubeId: string | null;
  /** Video lokal di /public (opsional) */
  src?: string;
  poster?: string;
}

/**
 * Hasil kompres dari assets-raw/TESTIMONI 2026/*.mov → MP4 720p H.264 (3–8 MB per file).
 * Poster = frame dari masing-masing video.
 */
const V = "/assets/videos";
export const videoTestimonials: VideoTestimonial[] = [
  { id: "t1", title: "Testimoni 1", youtubeId: null, src: `${V}/testimoni-1.mp4`, poster: `${V}/testimoni-1.webp` },
  { id: "t2", title: "Testimoni 2", youtubeId: null, src: `${V}/testimoni-2.mp4`, poster: `${V}/testimoni-2.webp` },
  { id: "zahir1", title: "Pak Zahir #1", youtubeId: null, src: `${V}/pak-zahir-1.mp4`, poster: `${V}/pak-zahir-1.webp` },
  { id: "zahir2", title: "Pak Zahir #2", youtubeId: null, src: `${V}/pak-zahir-2.mp4`, poster: `${V}/pak-zahir-2.webp` },
  { id: "zahir3", title: "Pak Zahir #3", youtubeId: null, src: `${V}/pak-zahir-3.mp4`, poster: `${V}/pak-zahir-3.webp` },
];

export function getTestimonialsByTopic(topics: string[]): Testimonial[] {
  return testimonials.filter((t) => topics.includes(t.topic));
}
