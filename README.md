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
