"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  GitBranch,
  Bell,
  FileCheck2,
  Users2,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Satu dashboard, semua terkontrol",
    description:
      "Admin bisa melihat seluruh program, pendaftar, dan status rekrutmen dalam satu tampilan — tidak perlu buka banyak spreadsheet lagi.",
  },
  {
    icon: GitBranch,
    title: "Setiap divisi punya aturannya sendiri",
    description:
      "Atur kuota, pertanyaan seleksi, dan persyaratan berbeda untuk tiap divisi dalam satu program. Fleksibel sesuai kebutuhanmu.",
  },
  {
    icon: Bell,
    title: "Pendaftar tahu statusnya kapan saja",
    description:
      "Tidak perlu tunggu pengumuman. Pendaftar cukup cek kode pendaftarannya dan langsung tahu apakah diterima, ditolak, atau masih diproses.",
  },
  {
    icon: FileCheck2,
    title: "Sertifikat beres dalam sekali klik",
    description:
      "Generate sertifikat untuk semua peserta sekaligus. Setiap sertifikat punya QR code unik yang bisa diverifikasi siapapun.",
  },
  {
    icon: Users2,
    title: "Lihat siapa yang paling aktif",
    description:
      "Rekam jejak partisipasi setiap anggota — dari program apa, divisi mana, dan pencapaian apa yang sudah mereka raih.",
  },
  {
    icon: ShieldCheck,
    title: "Setiap pendaftaran punya kode unik",
    description:
      "Sistem kode verifikasi memastikan tidak ada duplikasi dan setiap peserta bisa melacak pendaftarannya dengan aman.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-900 py-20 sm:py-28">
      {/* Dot grid — dark version */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 90% 100% at 50% 50%, black 40%, transparent 100%)",
        }}
      />
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/4 top-0 w-[500px] h-[400px] opacity-[0.05]"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, #ffffff 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute right-1/4 bottom-0 w-[500px] h-[400px] opacity-[0.05]"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, #ffffff 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">
            Kenapa ProkerHub?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Dirancang untuk{" "}
            <span className="text-zinc-400">kebutuhan nyata.</span>
          </h2>
          <p className="mt-4 text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            Bukan sekadar form online biasa. ProkerHub adalah sistem rekrutmen
            lengkap yang dibuat dari kebutuhan nyata organisasi mahasiswa.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden border border-white/[0.06]">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group bg-zinc-900 hover:bg-zinc-800/60 transition-colors p-7"
            >
              {/* Icon */}
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 mb-5 group-hover:border-white/20 group-hover:bg-white/10 transition-all">
                <feature.icon
                  className="h-5 w-5 text-zinc-400 group-hover:text-zinc-200 transition-colors"
                  strokeWidth={1.7}
                />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2.5 leading-snug">
                {feature.title}
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
