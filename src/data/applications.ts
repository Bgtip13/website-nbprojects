/**
 * KATALOG APLIKASI
 * Tambah aplikasi baru cukup dengan menambah satu objek di array `applications`.
 *
 * TANGKAPAN LAYAR (preview pop-up)
 * Simpan gambar di public/images/screenshots/<slug>/ lalu daftarkan di `screenshots.web` dan `screenshots.mobile`.
 * - Web   : rasio disarankan 16:10 (mis. 1600x1000)
 * - Mobile: rasio disarankan 9:19.5 (mis. 750x1624)
 * Format bebas (.png / .jpg / .webp / .svg). File .svg yang ada sekarang hanyalah PLACEHOLDER.
 *
 * `url` disimpan untuk nanti. Saat ini kartu TIDAK membuka link aplikasi, hanya membuka pop-up preview.
 */
import type { Localized } from "@/i18n/dictionary";

export interface Application {
  slug: string;
  name: string;
  description: Localized;
  category: Localized;
  logo: string;
  url: string;
  screenshots: { web: string[]; mobile: string[] };
}

const shots = (slug: string) => ({
  web: [1, 2, 3].map((n) => `/images/screenshots/${slug}/web-${n}.svg`),
  mobile: [1, 2, 3].map((n) => `/images/screenshots/${slug}/mobile-${n}.svg`),
});

export const applications: Application[] = [
  {
    slug: "hardcore",
    name: "HaRDcore",
    category: { id: "HR & Payroll", en: "HR & Payroll" },
    description: {
      id: "Aplikasi untuk HR dan payroll lengkap dengan aturan BPJS Kesehatan & BPJS Ketenagakerjaan serta aturan perpajakan yang update otomatis mengikuti regulasi dan bisa custom.",
      en: "HR and payroll application complete with BPJS Kesehatan & BPJS Ketenagakerjaan rules and tax regulations that update automatically with the latest rules, and can be customized.",
    },
    logo: "/images/applications/hardcore.png",
    url: "",
    screenshots: shots("hardcore"),
  },
  {
    slug: "nberp",
    name: "NBerp",
    category: { id: "ERP", en: "ERP" },
    description: {
      id: "Aplikasi ERP untuk bisnis menengah-besar. Lengkap dengan alur penjualan yang terstruktur, pembelian, stok persediaan, kas & bank, sistem akuntansi keuangan, dan kontrol pengiriman.",
      en: "ERP application for medium to large businesses. Complete with structured sales flow, purchasing, inventory, cash & bank, financial accounting, and delivery control.",
    },
    logo: "/images/applications/nberp.png",
    url: "",
    screenshots: shots("nberp"),
  },
  {
    slug: "kasirflex",
    name: "KasirFlex",
    category: { id: "Kasir / POS", en: "Point of Sale" },
    description: {
      id: "Aplikasi kasir paling worth it untuk kamu yang ga mau ribet database dan jualan sesuai patokan kerjamu sendiri.",
      en: "The most worth-it cashier app for those who don't want database hassle and want to sell on their own terms.",
    },
    logo: "/images/applications/kasirflex.png",
    url: "",
    screenshots: shots("kasirflex"),
  },
  {
    slug: "kasumkm",
    name: "kasUMKM",
    category: { id: "Akuntansi UMKM", en: "SME Accounting" },
    description: {
      id: "Aplikasi ERP lengkap dengan sistem akuntansi. Kalau kamu udah sibuk jualan, ini rekomendasimu untuk tahu laba rugi dan laporan keuangan lain secara instan.",
      en: "Complete ERP with an accounting system. If you're busy selling, this is your go-to for instant profit & loss and other financial reports.",
    },
    logo: "/images/applications/kasumkm.png",
    url: "",
    screenshots: shots("kasumkm"),
  },
  {
    slug: "otoflow",
    name: "OtoFlow",
    category: { id: "Bengkel", en: "Auto Workshop" },
    description: {
      id: "Aplikasi ERP lengkap untuk bengkel, dengan sistem servis yang kompleks, penjualan sparepart, sistem komisi, dan manajemen stok.",
      en: "Complete ERP for auto workshops, with a comprehensive service system, spare part sales, commission system, and stock management.",
    },
    logo: "/images/applications/otoflow.png",
    url: "",
    screenshots: shots("otoflow"),
  },
  {
    slug: "kasrt",
    name: "KasRT",
    category: { id: "Komunitas / RT", en: "Neighborhood" },
    description: {
      id: "Aplikasi Kas RT lengkap dengan reminder, undangan, dan pembayaran via QRIS.",
      en: "Neighborhood (RT) cash app complete with reminders, invitations, and QRIS payments.",
    },
    logo: "/images/applications/kasrt.png",
    url: "",
    screenshots: shots("kasrt"),
  },
];
