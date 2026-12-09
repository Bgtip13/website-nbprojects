"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { dictionaries, type Dict, type Lang, type Localized } from "./dictionary";

const STORAGE_KEY = "nb-lang";

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  /** Ambil teks dari objek { id, en } sesuai bahasa aktif. */
  l: (v: Localized) => string;
}

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  const mounted = useRef(false);
  useEffect(() => {
    document.documentElement.lang = lang;
    if (!mounted.current) { mounted.current = true; return; }
    // Animasi halus saat bahasa diganti (tanpa me-reset isi form)
    const main = document.getElementById("main");
    if (!main) return;
    main.classList.remove("lang-swap");
    void main.offsetWidth;
    main.classList.add("lang-swap");
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch {}
  }, []);

  const l = useCallback((v: Localized) => v[lang], [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang], l }}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang harus dipakai di dalam <LanguageProvider>");
  return ctx;
}
