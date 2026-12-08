import { Code2, Layers, Workflow, Briefcase, Rocket, Puzzle, type LucideIcon } from "lucide-react";

export interface Service {
  title: string;
  description: string;
  benefits: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  { title: "Custom Application Development", icon: Code2, description: "Aplikasi web custom yang dirancang sesuai alur kerja bisnis Anda.", benefits: ["Sesuai kebutuhan nyata", "Mudah dikembangkan"] },
  { title: "Business Management Systems", icon: Layers, description: "ERP, CRM, inventory, dan sistem informasi perusahaan.", benefits: ["Data terpusat", "Operasional lebih terkontrol"] },
  { title: "Business Process Optimization", icon: Workflow, description: "Analisis dan penyederhanaan proses bisnis agar lebih efisien.", benefits: ["Kurangi pekerjaan berulang", "Alur kerja lebih jelas"] },
  { title: "Business Consulting", icon: Briefcase, description: "Konsultasi manajemen dan evaluasi operasional perusahaan.", benefits: ["Keputusan berbasis analisis", "Pendampingan langsung"] },
  { title: "Digital Transformation", icon: Rocket, description: "Pendampingan digitalisasi bisnis secara bertahap dan terukur.", benefits: ["Transisi lebih mulus", "Prioritas yang tepat"] },
  { title: "Custom Business Solutions", icon: Puzzle, description: "Solusi khusus untuk kebutuhan yang tidak tercakup aplikasi umum.", benefits: ["Fleksibel", "Fokus pada masalah Anda"] },
];

export const processSteps = [
  { title: "Consultation", text: "Memahami kebutuhan dan tujuan bisnis." },
  { title: "Analysis", text: "Menganalisis proses dan masalah yang ada." },
  { title: "Planning", text: "Menyusun rencana solusi dan prioritas." },
  { title: "Development", text: "Membangun solusi secara bertahap." },
  { title: "Implementation", text: "Penerapan dan pelatihan penggunaan." },
  { title: "Support", text: "Pendampingan dan pengembangan lanjutan." },
];

export const needs = [
  "Pembuatan aplikasi custom",
  "Konsultasi bisnis",
  "Optimalisasi operasional",
  "Digitalisasi bisnis",
  "Lainnya",
];
