"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#programs", label: "Program Aktif" },
  { href: "/contribution", label: "Kontribusi" },
  { href: "/status", label: "Cek Status" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 group-hover:bg-zinc-700 transition-colors">
            <Layers className="h-3.5 w-3.5 text-white" strokeWidth={1.8} />
          </div>
          <span className="text-sm font-semibold text-zinc-900 tracking-tight">
            ProkerHub
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-sm transition-colors",
                pathname === link.href
                  ? "bg-zinc-100 text-zinc-900 font-medium"
                  : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile: just show status link */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/status"
            className="rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white"
          >
            Cek Status
          </Link>
        </div>
      </div>
    </header>
  );
}
