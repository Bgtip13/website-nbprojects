"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
import { useLang } from "@/i18n/LanguageProvider";

export function ContactForm() {
  const { t } = useLang();
  const [v, setV] = useState({ name: "", company: "", phone: "", email: "", need: 0, message: "" });
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: k === "need" ? Number(e.target.value) : e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    const c = t.contact;
    const text = [
      c.msgHello(v.name.trim(), v.company.trim()),
      `${c.msgNeed}: ${c.needs[v.need]}`,
      v.message.trim(),
      `WhatsApp: ${v.phone.trim()}`,
      v.email.trim() ? `Email: ${v.email.trim()}` : "",
    ].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="card grid gap-4 hover:translate-y-0">
      <Field label={t.contact.name} id="name"><input id="name" required className="input" value={v.name} onChange={set("name")} autoComplete="name" /></Field>
      <Field label={t.contact.company} id="company"><input id="company" className="input" value={v.company} onChange={set("company")} autoComplete="organization" /></Field>
      <Field label={t.contact.phone} id="phone"><input id="phone" type="tel" required className="input" value={v.phone} onChange={set("phone")} autoComplete="tel" /></Field>
      <Field label={t.contact.email} id="email"><input id="email" type="email" className="input" value={v.email} onChange={set("email")} autoComplete="email" /></Field>
      <Field label={t.contact.need} id="need">
        <select id="need" className="input" value={v.need} onChange={set("need")}>{t.contact.needs.map((n, i) => <option key={n} value={i}>{n}</option>)}</select>
      </Field>
      <Field label={t.contact.message} id="message"><textarea id="message" required rows={4} className="input" value={v.message} onChange={set("message")} /></Field>
      <button type="submit" className="btn btn-primary">{t.contact.submit} <MessageCircle className="h-4 w-4" /></button>
    </form>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-muted">{label}</label>
      {children}
    </div>
  );
}
