/**
 * KONFIGURASI UTAMA NB PROJECTS
 * Ubah nomor WhatsApp, email, social media, dan info perusahaan di file ini saja.
 */
export const site = {
  name: "NB Projects",
  domain: "nbprojectslab.my.id",
  url: "https://nbprojectslab.my.id",
  tagline: "Your Business, Our Digital Solutions.",
  headline: "Building Better Businesses Through Technology & Strategy.",
  description:
    "NB Projects adalah partner teknologi dan konsultasi bisnis: custom software development, business consulting, dan transformasi digital untuk UMKM dan perusahaan.",
  logo: "/images/logo.png",
  contact: {
    /** Format internasional tanpa "+" dan tanpa 0 di depan. 0856... => 62856... */
    whatsapp: "6285643250908",
    whatsappDisplay: "0856 4325 0908",
    email: "nbprojects17@gmail.com",
    instagram: "nb__projects",
    /** Isi URL LinkedIn jika sudah ada, contoh: "https://linkedin.com/company/xxxx". Kosong = disembunyikan. */
    linkedin: "",
  },
  /** Alamat belum diberikan. Kosongkan sampai Anda mengisinya. */
  address: "",
};

/** Label menu diambil dari kamus (src/i18n/dictionary.ts -> nav). */
export const navLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/applications", key: "applications" },
  { href: "/contact", key: "contact" },
] as const;
