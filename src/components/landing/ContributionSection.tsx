"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  mockMembers,
  mockPopularPrograms,
  mockFavoriteDivisions,
} from "@/lib/mock-data";
import { ArrowUpRight } from "lucide-react";

const achievementLabel: Record<string, string> = {
  "Beginner Committee": "Beginner",
  "Active Committee": "Active",
  "Senior Committee": "Senior",
  Coordinator: "Coordinator",
  Chairman: "Chairman",
};

function RankNumber({ rank }: { rank: number }) {
  return (
    <div
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
        rank === 1
          ? "bg-zinc-900 text-white"
          : rank === 2
          ? "bg-zinc-700 text-white"
          : rank === 3
          ? "bg-zinc-500 text-white"
          : "bg-zinc-100 text-zinc-500"
      }`}
    >
      {rank}
    </div>
  );
}

function AnimatedBar({ widthPct, delay }: { widthPct: number; delay: number }) {
  return (
    <div className="h-1.5 rounded-full bg-zinc-100 overflow-hidden w-full max-w-[120px] ml-auto">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${widthPct}%` }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ type: "spring", bounce: 0, duration: 1, delay }}
        className="h-full rounded-full bg-zinc-800"
      />
    </div>
  );
}

function SectionCard({
  title,
  subtitle,
  children,
  delay = 0,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative rounded-2xl border border-zinc-200 bg-white overflow-hidden transition-all hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-900/5"
    >
      <div className="px-6 pt-6 pb-4 border-b border-zinc-100">
        <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
        <p className="text-[11px] text-zinc-400 mt-0.5">{subtitle}</p>
      </div>
      <div className="p-6 space-y-4">{children}</div>
    </motion.div>
  );
}

export default function ContributionSection() {
  return (
    <section className="bg-zinc-50 py-24 sm:py-32 border-t border-zinc-100 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-3 py-1 mb-4 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                Komunitas
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Hall of Contribution
            </h2>
            <p className="mt-3 text-sm text-zinc-500 max-w-sm">
              Apresiasi untuk anggota dan program yang paling aktif berkontribusi.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/contribution"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all group"
            >
              Lihat Papan Peringkat Lengkap
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* 2×2 dashboard grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Most Active Members */}
          <SectionCard
            title="Anggota Paling Aktif"
            subtitle="Berdasarkan total program yang diikuti"
            delay={0.1}
          >
            {mockMembers.slice(0, 4).map((m, i) => (
              <motion.div 
                key={m.id} 
                className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-zinc-50 transition-colors"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              >
                <RankNumber rank={i + 1} />
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm text-xs font-bold text-zinc-700">
                  {m.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-zinc-900 truncate">{m.name}</p>
                  <p className="text-xs text-zinc-400">{m.programsJoined} program</p>
                </div>
                {m.achievements[m.achievements.length - 1] && (
                  <span className="shrink-0 text-[10px] font-semibold text-zinc-600 bg-zinc-100 border border-zinc-200 rounded-lg px-2.5 py-1">
                    {achievementLabel[m.achievements[m.achievements.length - 1]] ?? "Member"}
                  </span>
                )}
              </motion.div>
            ))}
          </SectionCard>

          {/* Most Popular Programs */}
          <SectionCard
            title="Program Terpopuler"
            subtitle="Berdasarkan jumlah peserta bergabung"
            delay={0.2}
          >
            {mockPopularPrograms.map((p, i) => (
              <motion.div 
                key={p.id} 
                className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-zinc-50 transition-colors"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              >
                <RankNumber rank={i + 1} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-zinc-900 truncate">{p.name}</p>
                  <p className="text-xs text-zinc-400">
                    {p.participantCount} peserta · {p.divisions.length} divisi
                  </p>
                </div>
                <div className="shrink-0 text-right min-w-[80px]">
                  <AnimatedBar 
                    widthPct={(p.participantCount / mockPopularPrograms[0].participantCount) * 100}
                    delay={0.5 + i * 0.1}
                  />
                </div>
              </motion.div>
            ))}
          </SectionCard>

          {/* Favorite Divisions */}
          <SectionCard
            title="Divisi Paling Diminati"
            subtitle="Total pendaftar sepanjang waktu"
            delay={0.3}
          >
            {mockFavoriteDivisions.slice(0, 4).map((d, i) => (
              <motion.div 
                key={d.name} 
                className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-zinc-50 transition-colors"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
              >
                <RankNumber rank={i + 1} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold text-zinc-900">{d.name}</span>
                    <span className="text-xs text-zinc-500 font-mono tabular-nums bg-zinc-100 px-1.5 rounded">{d.count}</span>
                  </div>
                  <AnimatedBar 
                    widthPct={(d.count / mockFavoriteDivisions[0].count) * 100}
                    delay={0.6 + i * 0.1}
                  />
                </div>
              </motion.div>
            ))}
          </SectionCard>

          {/* Top Contributors — certificates */}
          <SectionCard
            title="Top Contributors"
            subtitle="Berdasarkan sertifikat yang diterima"
            delay={0.4}
          >
            {mockMembers
              .slice()
              .sort((a, b) => b.certificatesEarned - a.certificatesEarned)
              .slice(0, 4)
              .map((m, i) => (
                <motion.div 
                  key={m.id} 
                  className="flex items-center gap-3 p-2 -mx-2 rounded-xl hover:bg-zinc-50 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                >
                  <RankNumber rank={i + 1} />
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm text-xs font-bold text-zinc-700">
                    {m.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-zinc-900 truncate">{m.name}</p>
                    <p className="text-xs text-zinc-400">
                      {m.certificatesEarned} sertifikat · NIM {m.nim}
                    </p>
                  </div>
                </motion.div>
              ))}
          </SectionCard>
        </div>
      </div>
    </section>
  );
}
