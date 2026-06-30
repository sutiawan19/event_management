import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TimelineSection } from "@/components/program/TimelineSection";
import { DivisionCard } from "@/components/program/DivisionCard";
import { mockPrograms } from "@/lib/mock-data";

export async function generateStaticParams() {
  return mockPrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/programs/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const program = mockPrograms.find((p) => p.slug === slug);
  if (!program) return { title: "Program Tidak Ditemukan" };
  return {
    title: program.name,
    description: program.shortDescription,
  };
}

const roleLabels: Record<string, string> = {
  Chairman: "Ketua",
  "Vice Chairman": "Wakil Ketua",
  Secretary: "Sekretaris",
  Treasurer: "Bendahara",
};

export default async function ProgramDetailPage(
  props: PageProps<"/programs/[slug]">
) {
  const { slug } = await props.params;
  const program = mockPrograms.find((p) => p.slug === slug);
  if (!program) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Banner */}
        <div className="relative h-56 sm:h-72 bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
          <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(to_right,#fff_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 pb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali
              </Link>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                    {program.category}
                  </span>
                  <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {program.name}
                  </h1>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border ${
                      program.status === "Open"
                        ? "bg-green-900/50 text-green-300 border-green-700"
                        : program.status === "Coming Soon"
                        ? "bg-yellow-900/50 text-yellow-300 border-yellow-700"
                        : "bg-zinc-700 text-zinc-400 border-zinc-600"
                    }`}
                  >
                    {program.status === "Open" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                    )}
                    {program.status === "Open"
                      ? "Pendaftaran Buka"
                      : program.status === "Coming Soon"
                      ? "Segera Dibuka"
                      : "Pendaftaran Tutup"}
                  </span>
                  <div className="flex items-center gap-1 text-zinc-400 text-xs">
                    <Users className="h-3.5 w-3.5" />
                    <span>{program.participantCount} peserta</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Overview */}
              <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-4">
                  Tentang Program
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {program.description}
                </p>

                {/* Benefits */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-zinc-900 mb-3">
                    Manfaat Bergabung
                  </h3>
                  <ul className="space-y-2">
                    {program.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-600">
                        <CheckCircle2 className="h-4 w-4 text-zinc-400 mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-zinc-900 mb-3">
                    Persyaratan
                  </h3>
                  <ul className="space-y-1.5">
                    {program.requirements.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-600">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-300 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Org Structure */}
              <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-4">
                  Struktur Organisasi
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {program.orgStructure.map((member) => (
                    <div
                      key={member.nim}
                      className="rounded-xl border border-zinc-200 bg-white p-4 text-center"
                    >
                      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-700">
                        {member.name.charAt(0)}
                      </div>
                      <p className="text-xs font-semibold text-zinc-900 truncate">
                        {member.name}
                      </p>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {roleLabels[member.role] ?? member.role}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Divisions */}
              <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-2">
                  Rekrutmen Divisi
                </h2>
                <p className="text-sm text-zinc-500 mb-5">
                  Pilih divisi yang sesuai dengan minat dan kemampuanmu.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {program.divisions.map((div) => (
                    <DivisionCard
                      key={div.id}
                      division={div}
                      programSlug={program.slug}
                    />
                  ))}
                </div>
              </section>

              {/* Gallery */}
              {program.gallery.length > 0 && (
                <section>
                  <h2 className="text-lg font-semibold text-zinc-900 mb-4">
                    Dokumentasi Sebelumnya
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {program.gallery.map((photo) => (
                      <div
                        key={photo.id}
                        className="aspect-video rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 overflow-hidden flex items-center justify-center border border-zinc-200"
                      >
                        <span className="text-2xl opacity-30">📸</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* FAQ */}
              {program.faq.length > 0 && (
                <section>
                  <h2 className="text-lg font-semibold text-zinc-900 mb-4">
                    FAQ
                  </h2>
                  <div className="space-y-3">
                    {program.faq.map((f) => (
                      <details
                        key={f.id}
                        className="rounded-xl border border-zinc-200 bg-white group"
                      >
                        <summary className="flex cursor-pointer items-center justify-between p-4 text-sm font-medium text-zinc-900 list-none">
                          {f.question}
                          <ChevronDown className="h-4 w-4 text-zinc-400 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="px-4 pb-4 text-sm text-zinc-500 leading-relaxed border-t border-zinc-100 pt-3">
                          {f.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 space-y-4">
                {/* Timeline */}
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <TimelineSection timeline={program.timeline} />
                </div>

                {/* WhatsApp */}
                {program.whatsappGroup && (
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                    <h3 className="text-sm font-semibold text-zinc-900 mb-2">
                      Grup WhatsApp
                    </h3>
                    <p className="text-xs text-zinc-500 mb-3">
                      Bergabung ke grup untuk update terbaru program ini.
                    </p>
                    <a
                      href={program.whatsappGroup}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-xl bg-zinc-900 py-2.5 text-center text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                    >
                      Gabung Grup
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
