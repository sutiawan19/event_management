"use client";

import { useState, Suspense } from "react";
import type { Metadata } from "next";
import { Search, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { mockApplicants } from "@/lib/mock-data";
import { cn, formatDate } from "@/lib/utils";
import type { Applicant } from "@/types";

function StatusBadge({ status }: { status: Applicant["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border",
        status === "Pending" &&
          "bg-yellow-50 text-yellow-700 border-yellow-200",
        status === "Accepted" &&
          "bg-green-50 text-green-700 border-green-200",
        status === "Rejected" &&
          "bg-red-50 text-red-700 border-red-200"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Pending" && "bg-yellow-500 animate-pulse",
          status === "Accepted" && "bg-green-500",
          status === "Rejected" && "bg-red-500"
        )}
      />
      {status === "Pending"
        ? "Menunggu Review"
        : status === "Accepted"
        ? "Diterima"
        : "Tidak Diterima"}
    </span>
  );
}

function ResultCard({ applicant }: { applicant: Applicant }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h3 className="font-semibold text-zinc-900">{applicant.fullName}</h3>
            <p className="text-xs text-zinc-400 mt-0.5 font-mono">
              NIM: {applicant.nim}
            </p>
          </div>
          <StatusBadge status={applicant.status} />
        </div>

        <div className="mt-4 space-y-2">
          {[
            { label: "Program", value: applicant.programName },
            { label: "Divisi", value: applicant.divisionName },
            {
              label: "Kode Pendaftaran",
              value: applicant.registrationCode,
              mono: true,
            },
            {
              label: "Tanggal Daftar",
              value: formatDate(applicant.appliedAt),
            },
          ].map((item) => (
            <div key={item.label} className="flex gap-3 text-sm">
              <span className="w-36 shrink-0 text-xs text-zinc-400">
                {item.label}
              </span>
              <span
                className={cn(
                  "text-xs font-medium text-zinc-900",
                  item.mono && "font-mono"
                )}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Accepted CTA */}
      {applicant.status === "Accepted" && (
        <div className="border-t border-zinc-100 px-5 py-4 bg-green-50">
          <p className="text-xs text-green-700 mb-3 font-medium">
            🎉 Selamat! Kamu diterima. Bergabunglah ke grup WhatsApp program
            untuk informasi selanjutnya.
          </p>
          <a
            href="https://chat.whatsapp.com/mock-link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-4 py-2 text-xs font-medium text-white hover:bg-green-800 transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Gabung Grup WhatsApp
          </a>
        </div>
      )}

      {/* Rejected message */}
      {applicant.status === "Rejected" && (
        <div className="border-t border-zinc-100 px-5 py-4 bg-zinc-50">
          <p className="text-xs text-zinc-500 leading-relaxed">
            Terima kasih telah mendaftar. Sayangnya kamu belum bisa bergabung di
            program ini. Tetap semangat dan coba lagi di program berikutnya!
          </p>
        </div>
      )}
    </div>
  );
}

function StatusTrackingContent() {
  const [searchType, setSearchType] = useState<"code" | "name" | "whatsapp">(
    "code"
  );
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Applicant[]>([]);
  const [searched, setSearched] = useState(false);

  const searchTypes = [
    { key: "code" as const, label: "Kode Pendaftaran", placeholder: "Masukkan kode, cth: FBU2025-A1B2" },
    { key: "name" as const, label: "Nama", placeholder: "Masukkan nama lengkap" },
    { key: "whatsapp" as const, label: "WhatsApp", placeholder: "Masukkan nomor WhatsApp" },
  ];

  function handleSearch() {
    if (!query.trim()) return;
    const q = query.trim().toLowerCase();
    const found = mockApplicants.filter((a) => {
      if (searchType === "code")
        return a.registrationCode.toLowerCase().includes(q);
      if (searchType === "name") return a.fullName.toLowerCase().includes(q);
      if (searchType === "whatsapp") return a.whatsapp.includes(q);
      return false;
    });
    setResults(found);
    setSearched(true);
  }

  const activePlaceholder =
    searchTypes.find((t) => t.key === searchType)?.placeholder ?? "";

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      {/* Header */}
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Lacak Pendaftaran
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
          Cek Status Pendaftaran
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Cari menggunakan kode pendaftaran, nama, atau nomor WhatsApp.
        </p>
      </div>

      {/* Search card */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 mb-6">
        {/* Type selector */}
        <div className="flex rounded-xl border border-zinc-200 overflow-hidden mb-4">
          {searchTypes.map((t) => (
            <button
              key={t.key}
              onClick={() => {
                setSearchType(t.key);
                setQuery("");
                setSearched(false);
                setResults([]);
              }}
              className={cn(
                "flex-1 py-2 text-xs font-medium transition-colors",
                searchType === t.key
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder={activePlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:bg-white transition-all"
          />
          <button
            onClick={handleSearch}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:block">Cari</span>
          </button>
        </div>

        {/* Hint */}
        <p className="mt-3 text-xs text-zinc-400">
          Coba cari:{" "}
          <button
            onClick={() => {
              setSearchType("code");
              setQuery("FBU2025");
              setTimeout(handleSearch, 0);
            }}
            className="font-mono text-zinc-600 hover:text-zinc-900 underline underline-offset-2"
          >
            FBU2025
          </button>{" "}
          atau{" "}
          <button
            onClick={() => {
              setSearchType("name");
              setQuery("Ahmad");
              setTimeout(handleSearch, 0);
            }}
            className="text-zinc-600 hover:text-zinc-900 underline underline-offset-2"
          >
            Ahmad
          </button>
        </p>
      </div>

      {/* Results */}
      {searched && (
        <div>
          {results.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-10 text-center">
              <p className="text-sm text-zinc-500">
                Tidak ditemukan hasil untuk{" "}
                <span className="font-medium text-zinc-900">"{query}"</span>.
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Pastikan kamu mencari dengan data yang benar.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-zinc-400 mb-3">
                {results.length} hasil ditemukan
              </p>
              {results.map((a) => (
                <ResultCard key={a.id} applicant={a} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function StatusPage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen" />}>
          <StatusTrackingContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
