import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import ProgramsSection from "@/components/landing/ProgramsSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import ContributionSection from "@/components/landing/ContributionSection";
import CTASection from "@/components/landing/CTABannerSection";

export const metadata: Metadata = {
  title: "ProkerHub — Temukan Program Kerja UKM dalam Satu Tempat",
  description:
    "Platform untuk melihat proker yang sedang dibuka, mendaftar sebagai panitia, dan memantau status penerimaan secara cepat.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        {/* 1. Hero + Search + Stats */}
        <HeroSection />

        {/* 2. Active Programs Grid */}
        <ProgramsSection />

        {/* 3. How It Works — Horizontal Timeline */}
        <HowItWorksSection />

        {/* 4. Hall of Contribution */}
        <ContributionSection />

        {/* 5. CTA */}
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
