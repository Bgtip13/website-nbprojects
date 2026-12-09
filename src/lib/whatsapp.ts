import { site } from "@/data/site";

/** Link WhatsApp click-to-chat: https://wa.me/<nomor>?text=<pesan>. Teks pesan ada di src/i18n/dictionary.ts (wa). */
export function waLink(message = ""): string {
  return `https://wa.me/${site.contact.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
