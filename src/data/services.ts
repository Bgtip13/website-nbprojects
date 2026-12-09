import { Code2, Layers, Workflow, Briefcase, Rocket, Puzzle, type LucideIcon } from "lucide-react";
import type { Localized } from "@/i18n/dictionary";

export interface Service {
  title: Localized;
  description: Localized;
  benefits: Localized[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    icon: Code2,
    title: { id: "Pengembangan Aplikasi Custom", en: "Custom Application Development" },
    description: { id: "Aplikasi web custom yang dirancang sesuai alur kerja bisnis Anda.", en: "Custom web applications designed around your business workflow." },
    benefits: [{ id: "Sesuai kebutuhan nyata", en: "Built for real needs" }, { id: "Mudah dikembangkan", en: "Easy to extend" }],
  },
  {
    icon: Layers,
    title: { id: "Sistem Manajemen Bisnis", en: "Business Management Systems" },
    description: { id: "ERP, CRM, inventory, dan sistem informasi perusahaan.", en: "ERP, CRM, inventory, and company information systems." },
    benefits: [{ id: "Data terpusat", en: "Centralized data" }, { id: "Operasional lebih terkontrol", en: "Better operational control" }],
  },
  {
    icon: Workflow,
    title: { id: "Optimalisasi Proses Bisnis", en: "Business Process Optimization" },
    description: { id: "Analisis dan penyederhanaan proses bisnis agar lebih efisien.", en: "Analyzing and simplifying business processes for better efficiency." },
    benefits: [{ id: "Kurangi pekerjaan berulang", en: "Less repetitive work" }, { id: "Alur kerja lebih jelas", en: "Clearer workflows" }],
  },
  {
    icon: Briefcase,
    title: { id: "Konsultasi Bisnis", en: "Business Consulting" },
    description: { id: "Konsultasi manajemen dan evaluasi operasional perusahaan.", en: "Management consulting and operational evaluation." },
    benefits: [{ id: "Keputusan berbasis analisis", en: "Analysis-driven decisions" }, { id: "Pendampingan langsung", en: "Hands-on guidance" }],
  },
  {
    icon: Rocket,
    title: { id: "Transformasi Digital", en: "Digital Transformation" },
    description: { id: "Pendampingan digitalisasi bisnis secara bertahap dan terukur.", en: "Step-by-step, measurable guidance for digitalizing your business." },
    benefits: [{ id: "Transisi lebih mulus", en: "Smoother transition" }, { id: "Prioritas yang tepat", en: "The right priorities" }],
  },
  {
    icon: Puzzle,
    title: { id: "Solusi Bisnis Khusus", en: "Custom Business Solutions" },
    description: { id: "Solusi khusus untuk kebutuhan yang tidak tercakup aplikasi umum.", en: "Tailored solutions for needs that off-the-shelf apps don't cover." },
    benefits: [{ id: "Fleksibel", en: "Flexible" }, { id: "Fokus pada masalah Anda", en: "Focused on your problem" }],
  },
];
