import type { Metadata } from "next";
import type { CheckoutConfig } from "./types";

export const pageMetadata: Metadata = {
  title: "Checkout",
  description: "Selesaikan pesanan FF72 Complete Set atau paket Jaxlab pilihanmu.",
  robots: { index: false, follow: false },
};

export const checkoutConfig: CheckoutConfig = {
  title: "Checkout",
  backLabel: "Kembali",
  summaryTitle: "Ringkasan pesanan",
  quantityLabel: "Jumlah",
  labels: {
    normal: "Harga normal",
    promo: "Harga promo",
    savings: "Kamu hemat",
    subtotal: "Subtotal",
    shipping: "Biaya pengiriman",
    voucher: "Voucher extra 15%",
    shippingVoucher: "Voucher free ongkir",
    total: "Total pembayaran",
    free: "Gratis",
  },
  voucherTitle: "Klaim voucher kamu",
  claimLabel: "Klaim",
  claimedLabel: "Diklaim",
  formTitle: "Data pengiriman",
  fields: [
    { name: "fullName", label: "Nama lengkap", placeholder: "Nama sesuai penerima", autoComplete: "name" },
    { name: "whatsapp", label: "Nomor WhatsApp", placeholder: "08xxxxxxxxxx", type: "tel", inputMode: "tel", autoComplete: "tel" },
    { name: "province", label: "Provinsi", placeholder: "Pilih provinsi", type: "select", half: true },
    { name: "city", label: "Kota/Kabupaten", placeholder: "Kota/Kabupaten", autoComplete: "address-level2", half: true },
    { name: "district", label: "Kecamatan", placeholder: "Kecamatan", half: true },
    { name: "postalCode", label: "Kode pos", placeholder: "5 digit", inputMode: "numeric", autoComplete: "postal-code", half: true },
    { name: "address", label: "Alamat lengkap", placeholder: "Nama jalan, nomor rumah, RT/RW, patokan", type: "textarea", autoComplete: "street-address" },
    { name: "notes", label: "Catatan pengiriman", placeholder: "Contoh: titip di pos satpam", type: "textarea", optional: true },
  ],
  provinces: [
    "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", "Bengkulu",
    "Sumatera Selatan", "Kepulauan Bangka Belitung", "Lampung", "Banten", "DKI Jakarta", "Jawa Barat",
    "Jawa Tengah", "DI Yogyakarta", "Jawa Timur", "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur",
    "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara",
    "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan",
    "Sulawesi Tenggara", "Maluku", "Maluku Utara", "Papua", "Papua Barat", "Papua Barat Daya",
    "Papua Tengah", "Papua Pegunungan", "Papua Selatan",
  ],
  paymentTitle: "Metode pembayaran",
  methods: [
    {
      id: "qris",
      name: "QRIS",
      caption: "Scan dengan m-banking atau e-wallet apa pun",
      steps: [
        "Buka aplikasi m-banking / e-wallet (GoPay, OVO, DANA, ShopeePay, dll).",
        "Pilih menu Scan QR / QRIS, lalu scan kode QR.",
        "Pastikan nominal sesuai total pembayaran, lalu konfirmasi.",
      ],
    },
    {
      id: "bank_transfer",
      name: "Transfer Bank",
      caption: "Transfer manual ke rekening resmi Jaxlab",
      steps: [
        "Transfer sesuai total pembayaran ke salah satu rekening di bawah.",
        "Simpan bukti transfer.",
        "Konfirmasi ke admin via WhatsApp setelah transfer.",
      ],
    },
  ],
  submitLabel: "Beli Sekarang / Lanjutkan Pembayaran",
  priceMissing: {
    title: "Harga paket ini belum tersedia di website",
    body: "Silakan lanjutkan pemesanan paket ini melalui admin WhatsApp kami.",
    cta: "Pesan via WhatsApp",
  },
  payStep: {
    title: "Selesaikan pembayaran",
    body: "Pesananmu sudah tercatat. Lakukan pembayaran sesuai instruksi berikut.",
    confirmLabel: "Saya Sudah Bayar",
    sandboxNote: "Mode sandbox: belum terhubung ke payment gateway — tidak ada dana yang ditarik.",
    editLabel: "Ubah data / metode",
  },
  trustNotes: ["Pembayaran aman", "Dikirim ke seluruh Indonesia", "Admin siap membantu via WhatsApp"],
};
