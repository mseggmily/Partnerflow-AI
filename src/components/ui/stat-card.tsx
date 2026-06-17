import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  changeSuffix?: string;
  invertTrend?: boolean;
  icon: LucideIcon;
}

export function StatCard({
  title,
  value,
  change,
  changeLabel = "vs last month",
  changeSuffix = "%",
  invertTrend = false,
  icon: Icon,
}: StatCardProps) {
  const rawPositive = change !== undefined && change >= 0;
  const isPositive = invertTrend ? !rawPositive : rawPositive;

  return (
    <div className="glass-card p-5 transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <p className="dl-section-label mb-0">{title}</p>
          <p className="font-serif text-[1.5rem] leading-none text-foreground">
            {value}
          </p>
          {change !== undefined && (
            <div className="flex flex-wrap items-center gap-1 text-xs">
              {isPositive ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-red-400" />
              )}
              <span
                className={cn(
                  "font-semibold tabular-nums",
                  isPositive ? "text-emerald-400" : "text-red-400"
                )}
              >
                {rawPositive ? "+" : ""}
                {change}
                {changeSuffix}
              </span>
              <span className="text-muted-foreground">{changeLabel}</span>
            </div>
          )}
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-primary/20 bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
