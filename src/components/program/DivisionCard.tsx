import Link from "next/link";
import { Users, ChevronRight } from "lucide-react";
import type { Division } from "@/types";

export function DivisionCard({
  division,
  programSlug,
}: {
  division: Division;
  programSlug: string;
}) {
  const quotaPercent =
    ((division.quota - division.remainingQuota) / division.quota) * 100;
  const isFull = division.remainingQuota === 0;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-zinc-900 text-sm">
            {division.name}
          </h3>
          <p className="mt-1 text-xs text-zinc-500 leading-relaxed line-clamp-2">
            {division.responsibilities}
          </p>
        </div>
        {isFull && (
          <span className="shrink-0 text-xs bg-zinc-100 text-zinc-500 border border-zinc-200 px-2 py-0.5 rounded-full">
            Penuh
          </span>
        )}
      </div>

      {/* Quota bar */}
      <div>
        <div className="flex justify-between text-xs text-zinc-500 mb-1.5">
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            <span>Kuota</span>
          </div>
          <span>
            <span className="font-medium text-zinc-900">
              {division.remainingQuota}
            </span>{" "}
            / {division.quota} tersisa
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-zinc-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-zinc-900 transition-all"
            style={{ width: `${quotaPercent}%` }}
          />
        </div>
      </div>

      {/* Apply button */}
      <Link
        href={
          isFull
            ? "#"
            : `/register/${programSlug}?division=${division.id}`
        }
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
          isFull
            ? "cursor-not-allowed bg-zinc-100 text-zinc-400"
            : "bg-zinc-900 text-white hover:bg-zinc-800"
        }`}
        aria-disabled={isFull}
      >
        {isFull ? "Kuota Penuh" : "Daftar Sekarang"}
        {!isFull && <ChevronRight className="h-4 w-4" />}
      </Link>
    </div>
  );
}
