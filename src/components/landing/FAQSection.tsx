"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    id: "1",
    question: "Apa itu ProkerHub dan siapa yang bisa pakai?",
    answer:
      "ProkerHub adalah platform digital untuk rekrutmen program kerja UKM. Siapapun yang mahasiswa aktif bisa mendaftar ke program yang tersedia. Admin UKM bisa mendaftar untuk mengelola program, divisi, dan peserta mereka.",
  },
  {
    id: "2",
    question: "Bagaimana cara daftar ke program?",
    answer:
      "Buka halaman program yang kamu mau, pilih divisi yang sesuai, klik 'Daftar Sekarang', lalu isi formulir tiga langkah. Setelah submit, kamu akan dapat kode pendaftaran unik. Simpan kode itu baik-baik.",
  },
  {
    id: "3",
    question: "Di mana saya bisa lihat status pendaftaran?",
    answer:
      "Pergi ke halaman 'Cek Status' dan masukkan kode pendaftaran, nama, atau nomor WhatsApp. Status kamu (Menunggu, Diterima, atau Ditolak) akan langsung muncul — tidak perlu nunggu pengumuman.",
  },
  {
    id: "4",
    question: "Boleh tidak mendaftar lebih dari satu program?",
    answer:
      "Boleh, selama jadwalnya tidak bertabrakan. Tapi pastikan kamu benar-benar siap komitmen di setiap program yang didaftar. Kualitas partisipasi jauh lebih penting dari kuantitas.",
  },
  {
    id: "5",
    question: "Kapan dan bagaimana sertifikat bisa diambil?",
    answer:
      "Setelah program selesai, admin akan menerbitkan sertifikat. Kamu bisa mengunduh sertifikat digitalmu di halaman 'Riwayat & Sertifikat'. Setiap sertifikat dilengkapi QR code untuk verifikasi keaslian.",
  },
  {
    id: "6",
    question: "Apakah ada biaya untuk mendaftar?",
    answer:
      "Tidak ada biaya sama sekali. Mendaftar ke program kerja UKM via ProkerHub sepenuhnya gratis untuk mahasiswa.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-zinc-100 last:border-0">
      <button
        onClick={onToggle}
        className="group flex w-full items-start justify-between py-5 text-left gap-4"
        aria-expanded={isOpen}
        id={`faq-btn-${faq.id}`}
      >
        <span
          className={cn(
            "text-sm font-medium leading-snug transition-colors",
            isOpen ? "text-zinc-900" : "text-zinc-700 group-hover:text-zinc-900"
          )}
        >
          {faq.question}
        </span>
        <div
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all mt-0.5",
            isOpen
              ? "border-zinc-900 bg-zinc-900"
              : "border-zinc-200 bg-white group-hover:border-zinc-300"
          )}
        >
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              isOpen ? "rotate-180 text-white" : "text-zinc-500"
            )}
          />
        </div>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200",
          isOpen ? "max-h-48 pb-5" : "max-h-0"
        )}
      >
        <p className="text-sm text-zinc-500 leading-relaxed">{faq.answer}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("1");

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-zinc-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: sticky header */}
          <div className="lg:col-span-2 lg:sticky lg:top-28 self-start">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight mb-4">
              Ada yang ingin kamu tanyakan?
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed mb-6">
              Kalau jawabannya belum ada di sini, kamu bisa langsung hubungi
              admin program yang bersangkutan.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: "< 5 mnt", label: "Waktu daftar" },
                { val: "100%", label: "Gratis" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-center"
                >
                  <div className="text-xl font-bold text-zinc-900">{s.val}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-3">
            <div className="divide-y-0">
              {faqs.map((faq) => (
                <FAQItem
                  key={faq.id}
                  faq={faq}
                  isOpen={openId === faq.id}
                  onToggle={() =>
                    setOpenId(openId === faq.id ? null : faq.id)
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
