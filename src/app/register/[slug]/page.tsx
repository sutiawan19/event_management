import { Suspense } from "react";
import type { Metadata } from "next";
import RegisterClient from "@/components/registration/RegisterClient";
import { mockPrograms } from "@/lib/mock-data";

export async function generateStaticParams() {
  return mockPrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/register/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const program = mockPrograms.find((p) => p.slug === slug);
  return {
    title: program ? `Daftar — ${program.name}` : "Pendaftaran",
    description: program?.shortDescription,
  };
}

export default async function RegisterPage(
  props: PageProps<"/register/[slug]">
) {
  const { slug } = await props.params;

  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-50" />}>
      <RegisterClient slug={slug} />
    </Suspense>
  );
}
