"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { mockPrograms } from "@/lib/mock-data";
import { generateCode, cn } from "@/lib/utils";
import type { Division } from "@/types";

// ---- Step Indicator ----
function StepIndicator({
  currentStep,
  steps,
}: {
  currentStep: number;
  steps: string[];
}) {
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, i) => {
        const isDone = i < currentStep;
        const isActive = i === currentStep;
        return (
          <div key={step} className="flex items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all",
                isDone &&
                  "border-zinc-900 bg-zinc-900 text-white",
                isActive &&
                  "border-zinc-900 bg-white text-zinc-900",
                !isDone && !isActive &&
                  "border-zinc-200 bg-white text-zinc-400"
              )}
            >
              {isDone ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span
              className={cn(
                "ml-2 hidden sm:block text-xs font-medium",
                isActive ? "text-zinc-900" : "text-zinc-400"
              )}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "mx-3 h-px w-8 sm:w-12 transition-colors",
                  isDone ? "bg-zinc-900" : "bg-zinc-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---- Personal Info Step ----
function PersonalInfoStep({
  data,
  onChange,
}: {
  data: { fullName: string; nim: string; whatsapp: string };
  onChange: (d: typeof data) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5" htmlFor="fullName">
          Nama Lengkap <span className="text-red-400">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          placeholder="Masukkan nama lengkap"
          value={data.fullName}
          onChange={(e) => onChange({ ...data, fullName: e.target.value })}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5" htmlFor="nim">
          NIM (Nomor Induk Mahasiswa) <span className="text-red-400">*</span>
        </label>
        <input
          id="nim"
          type="text"
          placeholder="Contoh: 22010001"
          value={data.nim}
          onChange={(e) => onChange({ ...data, nim: e.target.value })}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-colors font-mono"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5" htmlFor="whatsapp">
          Nomor WhatsApp <span className="text-red-400">*</span>
        </label>
        <input
          id="whatsapp"
          type="tel"
          placeholder="Contoh: 08123456789"
          value={data.whatsapp}
          onChange={(e) => onChange({ ...data, whatsapp: e.target.value })}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-colors"
        />
        <p className="mt-1.5 text-xs text-zinc-400">
          Nomor ini akan digunakan untuk menghubungi kamu mengenai status pendaftaran.
        </p>
      </div>
    </div>
  );
}

// ---- Division Questions Step ----
function DivisionQuestionsStep({
  division,
  answers,
  onChange,
}: {
  division: Division;
  answers: Record<string, string>;
  onChange: (a: Record<string, string>) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-0.5">
          Divisi Pilihan
        </p>
        <p className="text-sm font-semibold text-zinc-900">{division.name}</p>
        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
          {division.responsibilities}
        </p>
      </div>

      {division.questions.map((q) => (
        <div key={q.id}>
          <label
            className="block text-xs font-medium text-zinc-700 mb-1.5"
            htmlFor={`q-${q.id}`}
          >
            {q.label}{" "}
            {q.required && <span className="text-red-400">*</span>}
          </label>
          {q.type === "textarea" ? (
            <textarea
              id={`q-${q.id}`}
              rows={4}
              placeholder="Tulis jawabanmu di sini..."
              value={answers[q.id] ?? ""}
              onChange={(e) => onChange({ ...answers, [q.id]: e.target.value })}
              className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-colors resize-none"
            />
          ) : (
            <input
              id={`q-${q.id}`}
              type="text"
              placeholder="Jawaban singkat..."
              value={answers[q.id] ?? ""}
              onChange={(e) => onChange({ ...answers, [q.id]: e.target.value })}
              className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none transition-colors"
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ---- Review Step ----
function ReviewStep({
  personal,
  division,
  answers,
}: {
  personal: { fullName: string; nim: string; whatsapp: string };
  division: Division;
  answers: Record<string, string>;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-100 bg-zinc-50">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Data Pribadi
          </p>
        </div>
        <div className="divide-y divide-zinc-100">
          {[
            { label: "Nama Lengkap", value: personal.fullName },
            { label: "NIM", value: personal.nim },
            { label: "WhatsApp", value: personal.whatsapp },
          ].map((item) => (
            <div key={item.label} className="flex px-4 py-3">
              <span className="w-36 text-xs text-zinc-500 shrink-0">{item.label}</span>
              <span className="text-xs font-medium text-zinc-900">{item.value || "-"}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-100 bg-zinc-50">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Divisi — {division.name}
          </p>
        </div>
        <div className="divide-y divide-zinc-100">
          {division.questions.map((q) => (
            <div key={q.id} className="px-4 py-3">
              <p className="text-xs text-zinc-500 mb-1">{q.label}</p>
              <p className="text-xs font-medium text-zinc-900 leading-relaxed">
                {answers[q.id] || (
                  <span className="text-zinc-400 italic">Tidak diisi</span>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- Success Page ----
function SuccessPage({
  code,
  programName,
  divisionName,
}: {
  code: string;
  programName: string;
  divisionName: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-zinc-900 mb-5">
        <CheckCircle2 className="h-8 w-8 text-white" />
      </div>
      <h2 className="text-xl font-bold text-zinc-900 mb-2">
        Pendaftaran Berhasil!
      </h2>
      <p className="text-sm text-zinc-500 mb-8 max-w-sm mx-auto">
        Pendaftaranmu ke <strong className="text-zinc-800">{programName}</strong>{" "}
        — Divisi <strong className="text-zinc-800">{divisionName}</strong> telah
        diterima. Simpan kode pendaftaran berikut.
      </p>

      {/* Code */}
      <div className="inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-4 mb-6">
        <span className="font-mono text-xl font-bold text-zinc-900 tracking-widest">
          {code}
        </span>
        <button
          onClick={copy}
          className="rounded-lg p-1.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200 transition-colors"
          aria-label="Salin kode"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-600" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Status badge */}
      <div className="flex justify-center mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700 border border-yellow-200">
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse" />
          Status: Menunggu Review
        </span>
      </div>

      {/* Next steps */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 text-left mb-6 max-w-sm mx-auto">
        <h3 className="text-sm font-semibold text-zinc-900 mb-3">
          Langkah Selanjutnya
        </h3>
        <ol className="space-y-2">
          {[
            "Simpan kode pendaftaranmu",
            "Tunggu email/WA konfirmasi dari panitia",
            "Ikuti proses seleksi sesuai jadwal",
            "Pantau status di halaman 'Cek Status'",
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-600">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[10px] font-bold text-zinc-600">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/status"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 transition-colors"
        >
          Cek Status
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}

// ---- Main Component ----
const STEPS = ["Data Pribadi", "Pertanyaan Divisi", "Review"];

export default function RegisterPageClient({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const divisionId = searchParams.get("division") ?? "";

  const program = mockPrograms.find((p) => p.slug === slug);
  const division = program?.divisions.find((d) => d.id === divisionId);

  const [step, setStep] = useState(0);
  const [personal, setPersonal] = useState({
    fullName: "",
    nim: "",
    whatsapp: "",
  });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [regCode, setRegCode] = useState("");

  // Auto-select first division if none provided
  const activeDivision = division ?? program?.divisions[0];

  if (!program || !activeDivision) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-500 mb-4">Program atau divisi tidak ditemukan.</p>
          <Link href="/" className="text-sm text-zinc-900 underline">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  function isStepValid() {
    if (step === 0) {
      return (
        personal.fullName.trim() &&
        personal.nim.trim() &&
        personal.whatsapp.trim()
      );
    }
    if (step === 1) {
      return activeDivision!.questions
        .filter((q) => q.required)
        .every((q) => answers[q.id]?.trim());
    }
    return true;
  }

  function handleSubmit() {
    const code = `${program!.id.toUpperCase()}${new Date().getFullYear()}-${generateCode().slice(0, 4)}`;
    setRegCode(code);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-16 px-4">
          <div className="w-full max-w-lg">
            <SuccessPage
              code={regCode}
              programName={program.name}
              divisionName={activeDivision.name}
            />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <Navbar />
      <main className="flex-1 py-10 px-4">
        <div className="mx-auto max-w-2xl">
          {/* Back */}
          <Link
            href={`/programs/${slug}`}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {program.name}
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-xl font-bold text-zinc-900">
              Formulir Pendaftaran
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              {program.name} — Divisi {activeDivision.name}
            </p>
          </div>

          {/* Step indicator */}
          <div className="mb-8">
            <StepIndicator currentStep={step} steps={STEPS} />
          </div>

          {/* Form card */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
            <h2 className="text-sm font-semibold text-zinc-900 mb-5">
              {STEPS[step]}
            </h2>

            {step === 0 && (
              <PersonalInfoStep data={personal} onChange={setPersonal} />
            )}
            {step === 1 && (
              <DivisionQuestionsStep
                division={activeDivision}
                answers={answers}
                onChange={setAnswers}
              />
            )}
            {step === 2 && (
              <ReviewStep
                personal={personal}
                division={activeDivision}
                answers={answers}
              />
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between pt-5 border-t border-zinc-100">
              <button
                onClick={() => setStep((s) => s - 1)}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-4 py-2 text-sm text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-4 w-4" />
                Sebelumnya
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!isStepValid()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Lanjut
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                >
                  <Check className="h-4 w-4" />
                  Kirim Pendaftaran
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
