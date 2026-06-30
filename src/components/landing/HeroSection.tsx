"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Search, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockStats } from "@/lib/mock-data";

// ── Word-by-word blur reveal
function BlurRevealText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.07,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ── Animated counter
function Counter({ target, suffix = "", delay = 0 }: { target: number; suffix?: string; delay?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = Date.now() + delay * 1000;
    const tick = () => {
      const now = Date.now();
      if (now < start) { requestAnimationFrame(tick); return; }
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, delay]);

  return (
    <div ref={ref} className="tabular-nums">
      {val.toLocaleString("id-ID")}{suffix}
    </div>
  );
}

const statsData = [
  { value: mockStats.activePrograms, suffix: "", label: "Program Aktif" },
  { value: mockStats.totalParticipants, suffix: "+", label: "Total Peserta" },
  { value: mockStats.certificatesIssued, suffix: "+", label: "Sertifikat" },
  { value: 12, suffix: "", label: "Program Total" },
];

type Tab = "proker" | "status";

export default function HeroSection() {
  const [tab, setTab] = useState<Tab>("proker");
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    const url =
      tab === "proker"
        ? `/#programs?q=${encodeURIComponent(query)}`
        : `/status?q=${encodeURIComponent(query)}`;
    window.location.href = url;
  }

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center bg-white overflow-hidden pt-12 pb-16">

      {/* ── Breathing dot grid bg ── */}
      <div
        className="dot-breathe pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, #d4d4d8 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 80%)",
        }}
      />

      {/* ── Soft ambient blur blobs ── */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-zinc-100 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-zinc-200 blur-3xl opacity-40" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center z-10">

        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white/90 backdrop-blur-sm px-4 py-1.5 mb-10 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-900" />
          </span>
          <span className="text-xs font-medium text-zinc-600">
            Platform rekrutmen UKM · Gratis untuk semua
          </span>
        </motion.div>

        {/* ── Headline with blur reveal ── */}
        <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold text-zinc-900 tracking-tight leading-[1.06] mb-3">
          <BlurRevealText text="Temukan Program Kerja" delay={0.1} />
          <br />
          <BlurRevealText text="dan Pantau Statusnya" delay={0.35} />
          <br />
          <motion.span
            initial={{ opacity: 0, filter: "blur(12px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="text-zinc-400 inline-block"
          >
            dalam Satu Tempat.
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85 }}
          className="text-base text-zinc-500 max-w-lg mx-auto leading-relaxed mb-10"
        >
          Lihat proker yang sedang dibuka, daftar jadi panitia, dan pantau
          status penerimaan — tanpa perlu tanya-tanya ke grup WA.
        </motion.p>

        {/* ── Animated search component ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mx-auto max-w-2xl mb-6"
        >
          <motion.div
            animate={{
              boxShadow: focused
                ? "0 0 0 3px rgba(9,9,11,0.08), 0 4px 24px rgba(9,9,11,0.1)"
                : "0 1px 4px rgba(9,9,11,0.06)",
            }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-zinc-200 bg-white overflow-hidden"
          >
            {/* Tabs */}
            <div className="flex border-b border-zinc-100 relative">
              {([
                { key: "proker" as Tab, label: "Cari Proker" },
                { key: "status" as Tab, label: "Cek Status" },
              ]).map((t) => (
                <button
                  key={t.key}
                  onClick={() => { setTab(t.key); setQuery(""); inputRef.current?.focus(); }}
                  className={cn(
                    "relative flex-1 py-3.5 text-sm font-medium transition-colors",
                    tab === t.key ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-600"
                  )}
                >
                  {t.label}
                  {tab === t.key && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-6 right-6 h-0.5 bg-zinc-900 rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Input row */}
            <form onSubmit={handleSearch} className="flex items-center gap-2 p-3">
              <motion.div
                animate={{ color: focused ? "#09090b" : "#a1a1aa" }}
                className="ml-2 shrink-0"
              >
                <Search className="h-4.5 w-4.5" />
              </motion.div>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={
                  tab === "proker"
                    ? "Cari nama program kerja..."
                    : "Kode pendaftaran, nama, atau nomor WA..."
                }
                className="flex-1 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
                autoComplete="off"
              />

              <AnimatePresence>
                {query && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    type="button"
                    onClick={() => setQuery("")}
                    className="shrink-0 p-1 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </motion.button>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="shrink-0 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
              >
                {tab === "proker" ? "Cari" : "Cek"}
              </motion.button>
            </form>
          </motion.div>

          {/* Quick actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.4 }}
            className="flex items-center justify-center gap-4 mt-4"
          >
            {[
              { href: "#programs", label: "Lihat Proker Aktif" },
              { href: "/status", label: "Cek Status Saya" },
            ].map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="group inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                {a.label}
              </Link>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Stats cards ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mx-auto max-w-2xl"
        >
          {statsData.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.25 + i * 0.08 }}
              whileHover={{ y: -2, boxShadow: "0 4px 16px rgba(9,9,11,0.08)" }}
              className="rounded-xl border border-zinc-200 bg-white/90 backdrop-blur-sm p-4 text-center cursor-default transition-colors hover:border-zinc-300"
            >
              <div className="text-2xl font-bold text-zinc-900 leading-none mb-1">
                <Counter target={s.value} suffix={s.suffix} delay={1.3 + i * 0.1} />
              </div>
              <div className="text-xs text-zinc-400 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
