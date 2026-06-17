import { outreachPipeline } from "@/lib/pipeline-data";
import { formatCurrency } from "@/lib/utils";

export function DashboardSideWidgets() {
  const totalValue = outreachPipeline.reduce((s, d) => s + d.estimatedRate, 0);
  const byStage = {
    pending: outreachPipeline.filter((d) =>
      ["sourced", "contacted", "negotiating"].includes(d.stage)
    ).length,
    won: outreachPipeline.filter((d) => ["paid", "completed"].includes(d.stage))
      .length,
    stuck: outreachPipeline.filter((d) => d.stage === "negotiating").length,
    active: outreachPipeline.filter((d) =>
      ["approved", "posted"].includes(d.stage)
    ).length,
  };
  const total = outreachPipeline.length;

  const bars = [
    { label: "Pending Deals", pct: (byStage.pending / total) * 100, color: "bg-amber-400" },
    { label: "Active Deals", pct: (byStage.active / total) * 100, color: "bg-blue-500" },
    { label: "Deals Won", pct: (byStage.won / total) * 100, color: "bg-emerald-400" },
    { label: "Stuck Deals", pct: (byStage.stuck / total) * 100, color: "bg-red-400" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="widget-glow relative overflow-hidden rounded-3xl p-5">
        <div className="relative z-[1]">
          <p className="text-sm font-semibold text-white">Deal Type</p>
          <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight text-white">
            {formatCurrency(totalValue)}
          </p>
          <div className="mt-4 flex gap-1">
            {["2026", "2025", "2024"].map((year, i) => (
              <button
                key={year}
                type="button"
                className={
                  i === 0
                    ? "rounded-lg bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-950"
                    : "rounded-lg px-2.5 py-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-300"
                }
              >
                {year}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            {bars.map((bar) => (
              <div key={bar.label}>
                <div className="mb-1.5 flex justify-between text-[11px]">
                  <span className="text-zinc-500">{bar.label}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full ${bar.color}`}
                    style={{ width: `${Math.max(bar.pct, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="widget-glow relative overflow-hidden rounded-3xl p-5">
        <div className="relative z-[1]">
          <p className="text-sm font-semibold text-white">Profit Forecast</p>
          <p className="mt-2 text-3xl font-bold tabular-nums text-emerald-400">
            3.6%
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-zinc-500">
            Increase in ROI ratio by end of month is forecasted based on active
            campaign performance.
          </p>
          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-[11px] text-zinc-500">
              <span>Progress to goal</span>
              <span>72%</span>
            </div>
            <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
              <div className="w-[45%] bg-emerald-400" />
              <div className="w-[27%] bg-teal-500" />
              <div className="w-[28%] bg-violet-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
