import { cn } from "@/lib/utils";

interface BarChartProps {
  data: { label: string; value: number; sublabel?: string; color?: string }[];
  valueFormatter?: (v: number) => string;
  maxValue?: number;
  horizontal?: boolean;
  barHeight?: string;
}

export function HorizontalBarChart({
  data,
  valueFormatter = (v) => String(v),
  maxValue,
  barHeight = "h-2.5",
}: BarChartProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="space-y-3">
      {data.map((item) => {
        const width = (item.value / max) * 100;
        return (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="truncate font-medium">{item.label}</span>
              <div className="flex shrink-0 items-center gap-2">
                {item.sublabel && (
                  <span className="text-xs text-muted-foreground">
                    {item.sublabel}
                  </span>
                )}
                <span className="font-semibold tabular-nums">
                  {valueFormatter(item.value)}
                </span>
              </div>
            </div>
            <div className={cn("overflow-hidden rounded-full bg-muted", barHeight)}>
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  item.color ?? "bg-primary"
                )}
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function VerticalBarChart({
  data,
  valueFormatter = (v) => String(v),
  maxValue,
}: BarChartProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end justify-between gap-2" style={{ height: 180 }}>
      {data.map((item) => {
        const height = (item.value / max) * 100;
        return (
          <div
            key={item.label}
            className="group flex flex-1 flex-col items-center gap-2"
          >
            <span className="text-xs font-semibold tabular-nums opacity-0 transition-opacity group-hover:opacity-100">
              {valueFormatter(item.value)}
            </span>
            <div className="flex w-full items-end justify-center" style={{ height: 140 }}>
              <div
                className={cn(
                  "w-full max-w-[48px] rounded-t-md transition-all group-hover:opacity-90",
                  item.color ?? "bg-primary"
                )}
                style={{ height: `${height}%` }}
                title={`${item.label}: ${valueFormatter(item.value)}`}
              />
            </div>
            <span className="max-w-[64px] truncate text-center text-[10px] font-medium text-muted-foreground">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function DonutChart({
  segments,
  size = 120,
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
}) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  let cumulative = 0;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  const strokeMap: Record<string, string> = {
    "bg-emerald-500": "text-emerald-500",
    "bg-amber-500": "text-amber-500",
    "bg-blue-500": "text-blue-500",
    "bg-violet-500": "text-violet-500",
  };

  return (
    <div className="flex items-center gap-6">
      <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className="text-muted/30"
        />
        {segments.map((seg) => {
          const pct = seg.value / total;
          const dash = pct * circumference;
          const offset = cumulative * circumference;
          cumulative += pct;
          return (
            <circle
              key={seg.label}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              className={strokeMap[seg.color] ?? "text-primary"}
            />
          );
        })}
      </svg>
      <div className="space-y-2">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2 text-sm">
            <div className={cn("h-2.5 w-2.5 rounded-full", seg.color)} />
            <span className="text-muted-foreground">{seg.label}</span>
            <span className="font-medium tabular-nums">
              {Math.round((seg.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FunnelChart({
  stages,
}: {
  stages: { stage: string; count: number; color: string }[];
}) {
  const max = Math.max(...stages.map((s) => s.count), 1);

  return (
    <div className="space-y-2">
      {stages.map((stage, i) => {
        const widthPct = 40 + (stage.count / max) * 60;
        const convRate =
          i > 0 && stages[i - 1].count > 0
            ? Math.round((stage.count / stages[i - 1].count) * 100)
            : null;

        return (
          <div key={stage.stage} className="flex items-center gap-3">
            <div className="w-24 shrink-0 text-right">
              <p className="text-xs font-medium">{stage.stage}</p>
              {convRate !== null && (
                <p className="text-[10px] text-muted-foreground">{convRate}% conv.</p>
              )}
            </div>
            <div className="flex-1">
              <div
                className={cn(
                  "mx-auto flex h-9 items-center justify-center rounded-md text-xs font-semibold text-white transition-all",
                  stage.color
                )}
                style={{ width: `${widthPct}%` }}
              >
                {stage.count}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
