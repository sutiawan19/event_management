import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import type { TimelineItem } from "@/types";

export function TimelineSection({ timeline }: { timeline: TimelineItem[] }) {
  const now = new Date();

  function getPhaseStatus(item: TimelineItem) {
    const start = new Date(item.startDate);
    const end = new Date(item.endDate);
    if (now < start) return "upcoming";
    if (now > end) return "done";
    return "active";
  }

  return (
    <div>
      <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-6">
        Timeline Program
      </h3>
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-3.5 top-0 bottom-0 w-px bg-zinc-200" />
        <ol className="space-y-6 relative">
          {timeline.map((item) => {
            const status = getPhaseStatus(item);
            return (
              <li key={item.phase} className="flex gap-4 pl-10 relative">
                {/* Dot */}
                <div
                  className={cn(
                    "absolute left-0 top-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2",
                    status === "active" &&
                      "border-zinc-900 bg-zinc-900",
                    status === "done" &&
                      "border-zinc-300 bg-zinc-300",
                    status === "upcoming" &&
                      "border-zinc-200 bg-white"
                  )}
                >
                  {status === "active" && (
                    <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                  )}
                  {status === "done" && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                  {status === "upcoming" && (
                    <span className="h-2 w-2 rounded-full bg-zinc-200" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        status === "active" ? "text-zinc-900" : "text-zinc-600"
                      )}
                    >
                      {item.phase}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {formatDate(item.startDate)}
                      {item.startDate !== item.endDate &&
                        ` – ${formatDate(item.endDate)}`}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500 leading-relaxed">
                    {item.description}
                  </p>
                  {status === "active" && (
                    <span className="mt-1 inline-block text-xs font-medium text-zinc-900 bg-zinc-100 px-2 py-0.5 rounded-full">
                      Sedang Berlangsung
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
