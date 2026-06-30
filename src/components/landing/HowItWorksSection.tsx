"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, LayoutGrid, FileText, Bell } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: Search,
    title: "Pilih Program Kerja",
    description: "Jelajahi proker yang sedang buka dan temukan yang sesuai minatmu.",
  },
  {
    number: 2,
    icon: LayoutGrid,
    title: "Pilih Divisi",
    description: "Setiap proker punya beberapa divisi. Pilih yang sesuai keahlianmu.",
  },
  {
    number: 3,
    icon: FileText,
    title: "Isi Data Diri",
    description: "Lengkapi formulir singkat dan jawab pertanyaan seleksi divisi.",
  },
  {
    number: 4,
    icon: Bell,
    title: "Pantau Status",
    description: "Cek status penerimaanmu kapan saja dengan kode pendaftaran.",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section ref={sectionRef} className="bg-white py-24 sm:py-32 border-t border-zinc-100 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 mb-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
              Panduan
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Proses Pendaftaran
          </h2>
          <p className="mt-3 text-base text-zinc-500 max-w-md mx-auto">
            Empat langkah sederhana — selesai dalam hitungan menit tanpa ribet.
          </p>
        </motion.div>

        {/* Horizontal steps with animated line */}
        <div className="relative max-w-5xl mx-auto">
          {/* Background subtle line */}
          <div className="hidden lg:block absolute top-[28px] left-[12.5%] right-[12.5%] h-px bg-zinc-100 z-0" />
          
          {/* Animated line drawing */}
          <div className="hidden lg:block absolute top-[28px] left-[12.5%] right-[12.5%] h-px z-0 overflow-hidden">
             <motion.div 
               className="h-full bg-zinc-900 w-full origin-left"
               style={{ scaleX: pathLength }}
             />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 relative z-10">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="flex flex-col items-center text-center gap-5 relative group"
              >
                {/* Reveal line connecting mobile items */}
                <div className="lg:hidden absolute top-[56px] bottom-[-48px] left-1/2 w-px bg-zinc-100 -translate-x-1/2 z-[-1]" />
                
                {/* Circle icon with animated border & pulse */}
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: i * 0.15 + 0.2 }}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition-all duration-300 group-hover:border-zinc-900 group-hover:shadow-md"
                  >
                    <step.icon className="h-5 w-5 text-zinc-700 group-hover:text-zinc-900 transition-colors" strokeWidth={1.5} />
                  </motion.div>
                  {/* Step number badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: i * 0.15 + 0.4 }}
                    className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-white text-[11px] font-bold shadow border-2 border-white"
                  >
                    {step.number}
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 + 0.3 }}
                >
                  <h3 className="text-base font-semibold text-zinc-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed max-w-[200px] mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
