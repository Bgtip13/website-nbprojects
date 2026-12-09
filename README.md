# NB Projects Website

Company profile + Application Portal. Next.js (App Router), React, TypeScript, Tailwind CSS 3, Lucide React.

## Menjalankan
```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## Yang perlu Anda isi / ganti
| Item | File |
|---|---|
| WhatsApp, email, Instagram, LinkedIn, alamat | `src/data/site.ts` |
| Menambah aplikasi (cukup tambah objek baru) | `src/data/applications.ts` |
| Logo aplikasi (sementara logo NB) | `public/images/applications/` lalu ubah `logo` |
| URL aplikasi (sekarang `example.com` = placeholder) | `src/data/applications.ts` |
| Portfolio (sekarang CONTOH) | `src/data/portfolio.ts` |
| Layanan | `src/data/services.ts` |
| Pesan WhatsApp otomatis | `src/lib/whatsapp.ts` |
| Logo & favicon | `public/images/logo.svg`, `src/app/icon.svg` |

Belum ada: gambar Open Graph (tambahkan `src/app/opengraph-image.png` 1200x630), alamat kantor, LinkedIn, data portfolio nyata.

## Catatan
- Status aplikasi: `active` (tombol buka), `development` dan `coming-soon` (tombol nonaktif, tidak ke URL).
- Tanpa database, tanpa admin, tanpa backend. Formulir kontak memakai WhatsApp click-to-chat.
- Domain: nbprojectslab.my.id (di-set di `site.url`).

## Pembaruan

- **Dua bahasa (ID/EN)**: semua teks ada di `src/i18n/dictionary.ts`. Pilihan bahasa di navbar, tersimpan di browser (default: Indonesia).
- **Logo & favicon**: `public/images/logo.png`, `src/app/icon.png`, `src/app/apple-icon.png`.
- **Aplikasi**: data di `src/data/applications.ts`, logo di `public/images/applications/`. Kartu aplikasi membuka pop-up preview (Web/Mobile), tidak menuju link aplikasi.
- **Screenshot preview**: ganti file placeholder di `public/images/screenshots/<slug>/` (`web-1..3`, `mobile-1..3`). Jika memakai .png/.jpg, sesuaikan ekstensi di fungsi `shots()` pada `src/data/applications.ts`.
- **Portfolio** dihapus.

## Animasi (UI/UX)

- Sistem animasi ada di bagian **MOTION SYSTEM** pada `src/app/globals.css` (easing & durasi terpusat di `:root`).
- Komponen: `src/components/motion/` (Splash, RouteProgress, Reveal, BackToTop) dan `src/app/template.tsx` (transisi halaman).
- Bungkus elemen dengan `<Reveal>` untuk animasi muncul saat scroll; `<Reveal stagger>` untuk grid kartu.
- Semua animasi otomatis nonaktif bila pengguna mengaktifkan "reduce motion" di perangkatnya.
