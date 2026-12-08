import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { waLink, waMessages } from "@/lib/whatsapp";

export function ConsultationCTA() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <div className="rounded-3xl border border-line bg-gradient-to-br from-brand/25 to-card p-8 text-center sm:p-14">
          <h2 className="h2">Siap mendiskusikan kebutuhan bisnis Anda?</h2>
          <p className="lead mx-auto mt-3 max-w-xl">Ceritakan kebutuhan Anda, kami bantu temukan solusi teknologi dan strategi yang tepat.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-4 w-4" /> Konsultasi via WhatsApp</a>
            <Link href="/contact" className="btn">Isi Formulir</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
