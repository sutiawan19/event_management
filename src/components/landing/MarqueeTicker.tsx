"use client";

const items = [
  "Festival Budaya UKM",
  "Kompetisi Inovasi",
  "Pelatihan Kepemimpinan",
  "Divisi Acara",
  "Publikasi & Desain",
  "Sponsorship & Humas",
  "Logistik",
  "Teknis & IT",
  "Pengembangan Diri",
  "Seni Pertunjukan",
  "Community Service",
  "Workshop Kreatif",
];

export default function MarqueeTicker() {
  return (
    <div className="relative overflow-hidden border-t border-b border-zinc-100 bg-zinc-50 py-3.5">
      {/* Fades */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-zinc-50 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-zinc-50 to-transparent z-10" />

      <div
        className="flex whitespace-nowrap"
        style={{
          animation: "marquee-scroll 35s linear infinite",
          width: "max-content",
        }}
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2.5 mx-5 text-[11px] font-semibold uppercase tracking-widest text-zinc-400"
          >
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            {item}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
