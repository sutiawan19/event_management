import Link from "next/link";
import { Users, ArrowUpRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Program } from "@/types";

// Accent colors per category — subtle, monochrome-friendly
const categoryAccent: Record<string, { bg: string; dot: string }> = {
  "Seni & Budaya": { bg: "bg-amber-50", dot: "bg-amber-400" },
  "Inovasi & Teknologi": { bg: "bg-blue-50", dot: "bg-blue-400" },
  "Pengembangan Diri": { bg: "bg-violet-50", dot: "bg-violet-400" },
};

function StatusPill({ status }: { status: Program["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border",
        status === "Open" &&
          "bg-green-50 text-green-700 border-green-200",
        status === "Closed" &&
          "bg-zinc-100 text-zinc-500 border-zinc-200",
        status === "Coming Soon" &&
          "bg-amber-50 text-amber-700 border-amber-200"
      )}
    >
      {status === "Open" && (
        <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
      )}
      {status === "Coming Soon" && (
        <Clock className="h-2.5 w-2.5" />
      )}
      {status === "Open"
        ? "Buka"
        : status === "Coming Soon"
        ? "Segera"
        : "Tutup"}
    </span>
  );
}

export function ProgramCard({ program }: { program: Program }) {
  const accent = categoryAccent[program.category] ?? {
    bg: "bg-zinc-50",
    dot: "bg-zinc-400",
  };
  const totalQuota = program.divisions.reduce((s, d) => s + d.quota, 0);
  const remaining = program.divisions.reduce(
    (s, d) => s + d.remainingQuota,
    0
  );
  const fillPct = totalQuota
    ? Math.round(((totalQuota - remaining) / totalQuota) * 100)
    : 0;

  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group relative flex flex-col rounded-2xl border border-zinc-200 bg-white hover:border-zinc-300 transition-all duration-200 overflow-hidden hover:shadow-md"
    >
      {/* Coloured banner area */}
      <div className={cn("relative h-32 flex items-center justify-center", accent.bg)}>
        {/* Category watermark */}
        <span className="text-[80px] font-black text-white/40 select-none leading-none tracking-tighter">
          {program.category.split(" ")[0].charAt(0)}
        </span>

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="rounded-lg bg-white/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-zinc-700 border border-white/80">
            {program.category}
          </span>
          <StatusPill status={program.status} />
        </div>

        {/* Division count pill */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-full bg-white/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-zinc-600 border border-white/80">
            {program.divisions.length} Divisi
          </span>
        </div>

        {/* Arrow icon top-right on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 shadow">
            <ArrowUpRight className="h-3.5 w-3.5 text-white" />
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <h3 className="font-semibold text-zinc-900 text-sm leading-snug group-hover:text-zinc-700 transition-colors">
            {program.name}
          </h3>
          <p className="mt-1.5 text-xs text-zinc-500 leading-relaxed line-clamp-2">
            {program.shortDescription}
          </p>
        </div>

        {/* Quota bar */}
        <div className="mt-auto space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-zinc-400">
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{program.participantCount} peserta</span>
            </div>
            <span>{fillPct}% terisi</span>
          </div>
          <div className="h-1 rounded-full bg-zinc-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-zinc-800 transition-all"
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
