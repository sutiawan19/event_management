import Link from "next/link";
import { Layers } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900">
              <Layers className="h-3.5 w-3.5 text-white" strokeWidth={1.8} />
            </div>
            <span className="text-sm font-semibold text-zinc-900">ProkerHub</span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-6">
            {[
              { href: "/#programs", label: "Proker" },
              { href: "/contribution", label: "Kontribusi" },
              { href: "/status", label: "Status" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-100">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} ProkerHub · Platform rekrutmen program kerja organisasi mahasiswa
          </p>
        </div>
      </div>
    </footer>
  );
}
