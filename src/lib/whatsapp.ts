import { site } from "@/data/site";

export const waMessages = {
  general: "Halo NB Projects, saya ingin berkonsultasi mengenai kebutuhan bisnis dan pengembangan aplikasi.",
  app: "Halo NB Projects, saya ingin membahas pembuatan aplikasi custom.",
  consulting: "Halo NB Projects, saya ingin berkonsultasi mengenai konsultasi bisnis dan optimalisasi operasional.",
  service: (name: string) => `Halo NB Projects, saya ingin berkonsultasi mengenai layanan ${name}.`,
};

/** Link WhatsApp click-to-chat: https://wa.me/<nomor>?text=<pesan> */
export function waLink(message: string = waMessages.general): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
