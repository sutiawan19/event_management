"use client";

import { useState, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Users, LayoutGrid, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockPrograms } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import type { Program } from "@/types";

function getProgramBadge(program: Program): "Open" | "Closing Soon" | "Coming Soon" | "Closed" {
  if (program.status === "Coming Soon") return "Coming Soon";
  if (program.status === "Closed") return "Closed";
  const regEnd = program.timeline.find((t) => t.phase === "Pendaftaran")?.endDate;
  if (regEnd) {
    const daysLeft = Math.ceil(
      (new Date(regEnd).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    );
    if (daysLeft <= 7 && daysLeft > 0) return "Closing Soon";
  }
  return "Open";
}

function StatusBadge({ badge }: { badge: ReturnType<typeof getProgramBadge> }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border",
        badge === "Open" && "border-zinc-200 bg-white text-zinc-700",
        badge === "Closing Soon" && "border-zinc-900 bg-zinc-900 text-white",
        badge === "Coming Soon" && "border-zinc-200 bg-zinc-100 text-zinc-500",
        badge === "Closed" && "border-zinc-200 bg-zinc-100 text-zinc-400"
      )}
    >
      {badge === "Open" && <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 animate-pulse" />}
      {badge === "Closing Soon" && <AlertCircle className="h-3 w-3" />}
      {badge === "Open" ? "Buka" : badge === "Closing Soon" ? "Segera Tutup" : badge === "Coming Soon" ? "Segera" : "Tutup"}
    </span>
  );
}

function ProgramCard({ program }: { program: Program }) {
  const badge = getProgramBadge(program);
  const regDeadline = program.timeline.find((t) => t.phase === "Pendaftaran")?.endDate;
  const totalQuota = program.divisions.reduce((s, d) => s + d.quota, 0);
  const remaining = program.divisions.reduce((s, d) => s + d.remainingQuota, 0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col rounded-xl border border-zinc-200 bg-white overflow-hidden transition-shadow hover:shadow-lg hover:shadow-zinc-900/5 spotlight-card"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              rgba(24, 24, 27, 0.03),
              transparent 80%
            )
          `,
        }}
      />
      {/* Top */}
      <div className="relative p-5 pb-4 flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <StatusBadge badge={badge} />
          <span className="text-[11px] text-zinc-400 font-medium uppercase tracking-wider shrink-0">
            {program.category}
          </span>
        </div>

        <h3 className="text-sm font-semibold text-zinc-900 leading-snug mb-2 group-hover:text-zinc-700 transition-colors">
          {program.name}
        </h3>
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
          {program.shortDescription}
        </p>
      </div>

      {/* Divider */}
      <div className="relative mx-5 h-px bg-zinc-100" />

      {/* Meta row */}
      <div className="relative px-5 py-3.5 grid grid-cols-3 gap-2">
        {/* Deadline */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-zinc-400 group-hover:text-zinc-600 transition-colors">
            <Clock className="h-3 w-3" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Deadline</span>
          </div>
          <span className="text-xs font-semibold text-zinc-800">
            {regDeadline ? formatDate(regDeadline) : "—"}
          </span>
        </div>

        {/* Divisions */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-zinc-400 group-hover:text-zinc-600 transition-colors">
            <LayoutGrid className="h-3 w-3" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Divisi</span>
          </div>
          <span className="text-xs font-semibold text-zinc-800">
            {program.divisions.length} divisi
          </span>
        </div>

        {/* Remaining */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-zinc-400 group-hover:text-zinc-600 transition-colors">
            <Users className="h-3 w-3" />
            <span className="text-[10px] font-medium uppercase tracking-wider">Sisa</span>
          </div>
          <span className="text-xs font-semibold text-zinc-800">
            {remaining} slot
          </span>
        </div>
      </div>

      {/* CTA */}
      <div className="relative px-5 pb-5">
        <Link
          href={`/programs/${program.slug}`}
          className="group/btn flex items-center justify-center gap-2 w-full rounded-xl border border-zinc-200 py-2.5 text-xs font-semibold text-zinc-700 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all duration-300"
        >
          Lihat Detail
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function ProgramsSection() {
  const [filter, setFilter] = useState<"all" | "open" | "soon">("all");
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = mockPrograms.filter((p) => {
    if (filter === "all") return true;
    if (filter === "open") return p.status === "Open";
    if (filter === "soon") return p.status === "Coming Soon";
    return true;
  });

  return (
    <section id="programs" className="bg-zinc-50 py-20 sm:py-28 border-t border-zinc-100 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
              Program Kerja yang Sedang Dibuka
            </h2>
            <p className="mt-2 text-sm text-zinc-500 max-w-md">
              {filtered.length} program tersedia · klik untuk lihat detail dan daftar. Kami merancang form yang cepat dan mudah.
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white p-1.5 self-start sm:self-auto shadow-sm"
          >
            {([
              { key: "all", label: "Semua" },
              { key: "open", label: "Buka" },
              { key: "soon", label: "Segera" },
            ] as { key: typeof filter; label: string }[]).map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "relative rounded-lg px-4 py-2 text-xs font-medium transition-colors",
                  filter === f.key
                    ? "text-zinc-900"
                    : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50"
                )}
              >
                {f.label}
                {filter === f.key && (
                  <motion.div
                    layoutId="program-filter-active"
                    className="absolute inset-0 bg-zinc-100 rounded-lg -z-10 border border-zinc-200"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div
          ref={containerRef}
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 spotlight-grid"
        >
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <ProgramCard program={p} />
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-dashed border-zinc-300 py-20 text-center bg-white"
          >
            <p className="text-sm font-medium text-zinc-500">Tidak ada program dengan filter ini.</p>
            <button
              onClick={() => setFilter("all")}
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              Tampilkan semua
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
