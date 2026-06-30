"use client";

import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <section className="bg-white py-24 sm:py-32 border-t border-zinc-100 overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          onMouseMove={handleMouseMove}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2rem] border border-zinc-200 bg-zinc-50 px-6 py-20 sm:px-16 sm:py-24 text-center overflow-hidden group"
        >
          {/* Animated Mesh Grid background */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.3] mix-blend-multiply"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%23d4d4d8' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E")`,
              maskImage: "radial-gradient(circle at center, black, transparent 80%)",
            }}
          />

          {/* Interactive Spotlight following mouse inside the card */}
          <motion.div
            className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  600px circle at ${mouseX}px ${mouseY}px,
                  rgba(24, 24, 27, 0.05),
                  transparent 80%
                )
              `,
            }}
          />

          <div className="relative z-10">
            {/* Eyebrow badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 mb-8 shadow-sm"
            >
              <Sparkles className="h-3 w-3 text-zinc-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Mulai Sekarang
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-zinc-900 tracking-tight leading-[1.1] mb-6"
            >
              Siap Menjadi Bagian dari
              <br />
              Program Kerja Berikutnya?
            </motion.h2>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-zinc-500 max-w-lg mx-auto leading-relaxed mb-12"
            >
              Temukan pengalaman baru, bangun relasi, dan berkontribusi dalam
              kegiatan organisasi yang bermakna.
            </motion.p>

            {/* CTAs with magnetic-like scale effect on hover */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="#programs"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-8 py-4 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-900/20"
                >
                  Lihat Proker Aktif
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/status"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-zinc-200 bg-white px-8 py-4 text-sm font-semibold text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 transition-colors shadow-sm hover:shadow-md"
                >
                  Cek Status Saya
                </Link>
              </motion.div>
            </motion.div>

            {/* Trust note */}
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-10 text-xs font-medium text-zinc-400"
            >
              Tidak perlu akun · Gratis · Data aman
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
