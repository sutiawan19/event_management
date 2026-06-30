"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { mockStats } from "@/lib/mock-data";

function AnimatedCounter({
  target,
  suffix = "",
  duration = 1400,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: mockStats.totalPrograms,
    suffix: "+",
    label: "Program Dikelola",
    caption: "Dari berbagai kategori dan bidang",
  },
  {
    value: mockStats.activePrograms,
    suffix: "",
    label: "Sedang Buka",
    caption: "Pendaftaran dibuka hari ini",
  },
  {
    value: mockStats.totalParticipants,
    suffix: "+",
    label: "Mahasiswa Bergabung",
    caption: "Dari berbagai jurusan & angkatan",
  },
  {
    value: mockStats.certificatesIssued,
    suffix: "+",
    label: "Sertifikat Terbit",
    caption: "Bisa diverifikasi kapan saja",
  },
];

export default function StatisticsSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-900 py-20 sm:py-24">
      {/* Dot grid — dark version */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 100% at 50% 50%, black 50%, transparent 100%)",
        }}
      />
      {/* Radial glow top */}
      <div
        className="pointer-events-none absolute left-1/2 -top-20 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #ffffff 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section intro */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">
            Dalam Angka
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Dipercaya oleh ratusan mahasiswa
          </h2>
          <p className="mt-3 text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            ProkerHub sudah membantu mengelola rekrutmen dari berbagai program
            kerja UKM di kampus.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-zinc-900 p-8 hover:bg-zinc-800/50 transition-colors"
            >
              <div className="text-4xl sm:text-5xl font-bold text-white tabular-nums leading-none mb-3">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  duration={1100 + i * 150}
                />
              </div>
              <div className="text-sm font-semibold text-zinc-300 mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-zinc-500 leading-relaxed">
                {stat.caption}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
