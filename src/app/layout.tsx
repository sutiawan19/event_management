import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ProkerHub — Platform Rekrutmen Program Kerja UKM",
    template: "%s | ProkerHub",
  },
  description:
    "Temukan dan bergabung dengan program kerja UKM favoritmu. Daftar, ikuti seleksi, dan bangun pengalamanmu bersama ProkerHub.",
  keywords: ["UKM", "program kerja", "rekrutmen", "mahasiswa", "organisasi"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
