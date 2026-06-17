import { AlertTriangle, CheckCircle2, MinusCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { creatorPipelineHealth } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const healthConfig = {
  healthy: {
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-500",
    label: "On track",
  },
  warning: {
    icon: MinusCircle,
    color: "text-amber-600",
    bg: "bg-amber-500",
    label: "Needs attention",
  },
  critical: {
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-500",
    label: "At risk",
  },
};

export function PipelineHealthChart() {
  const maxCount = Math.max(...creatorPipelineHealth.map((s) => s.count));
  const totalDeals = creatorPipelineHealth.reduce((s, st) => s + st.count, 0);
  const warningCount = creatorPipelineHealth.filter(
    (s) => s.health === "warning" || s.health === "critical"
  ).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Creator Pipeline Health</CardTitle>
            <CardDescription>
              Deal volume and stage velocity across your partnership funnel
            </CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold">{totalDeals}</p>
            <p className="text-xs text-muted-foreground">total deals</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {creatorPipelineHealth.map((stage) => {
          const config = healthConfig[stage.health];
          const Icon = config.icon;
          const widthPct = (stage.count / maxCount) * 100;

          return (
            <div key={stage.stage} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Icon className={cn("h-3.5 w-3.5", config.color)} />
                  <span className="font-medium">{stage.stage}</span>
                  <span className="text-xs text-muted-foreground">
                    ~{stage.avgDays}d avg
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">
                    {config.label}
                  </span>
                  <span className="font-semibold tabular-nums">{stage.count}</span>
                </div>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted/80">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500 ease-out",
                    config.bg
                  )}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}

        {warningCount > 0 && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p className="text-xs leading-relaxed text-amber-800">
              <span className="font-medium">{warningCount} stages</span> are
              running slower than benchmark. Content stage avg. 12 days exceeds
              the 7-day target — consider nudging creators with pending drafts.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
