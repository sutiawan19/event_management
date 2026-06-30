"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { mockPrograms } from "@/lib/mock-data";
import { ProgramCard } from "./ProgramCard";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const filters = [
  { key: "Semua", label: "Semua" },
  { key: "Open", label: "Buka" },
  { key: "Coming Soon", label: "Segera" },
  { key: "Closed", label: "Tutup" },
];

export default function ActiveProgramsSection() {
  const [active, setActive] = useState("Semua");

  const filtered =
    active === "Semua"
      ? mockPrograms
      : mockPrograms.filter((p) => p.status === active);

  return (
    <section id="programs" className="py-20 sm:py-28 bg-white border-t border-zinc-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                Program Kerja
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                Temukan program yang pas untukmu.
              </h2>
              <p className="mt-2 text-sm text-zinc-500 max-w-md leading-relaxed">
                Setiap program punya divisi berbeda. Pilih yang sesuai minat dan
                keahlianmu — tidak ada jawaban yang salah.
              </p>
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-1.5 flex-shrink-0 flex-wrap">
              <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400 mr-0.5" />
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActive(f.key)}
                  className={cn(
                    "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all",
                    active === f.key
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-700"
                  )}
                >
                  {f.label}
                  {f.key !== "Semua" && (
                    <span className="ml-1.5 opacity-60">
                      {mockPrograms.filter((p) => p.status === f.key).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 py-20 text-center">
            <p className="text-sm font-medium text-zinc-400">
              Tidak ada program dengan status ini.
            </p>
            <button
              onClick={() => setActive("Semua")}
              className="mt-3 text-xs text-zinc-600 underline underline-offset-2 hover:text-zinc-900"
            >
              Tampilkan semua
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ProgramCard program={program} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Footer row */}
        <div className="mt-8 flex items-center justify-between pt-6 border-t border-zinc-100">
          <p className="text-xs text-zinc-400">
            {filtered.length} dari {mockPrograms.length} program ditampilkan
          </p>
          <Link
            href="/contribution"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            Lihat riwayat & arsip
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
