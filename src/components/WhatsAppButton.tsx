import { MessageCircle } from "lucide-react";
import { waLink, waMessages } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp NB Projects"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-105">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
