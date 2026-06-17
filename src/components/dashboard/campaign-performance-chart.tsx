import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { campaignPerformanceOverview } from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";

export function CampaignPerformanceChart() {
  const maxImpressions = Math.max(
    ...campaignPerformanceOverview.map((w) => w.impressions)
  );
  const maxSpend = Math.max(
    ...campaignPerformanceOverview.map((w) => w.spend)
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Performance Overview</CardTitle>
        <CardDescription>
          Weekly spend, impressions, and conversions across active campaigns
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary" />
            Impressions
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary/35" />
            Spend
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            Conversions
          </div>
        </div>

        <div className="flex h-48 items-end justify-between gap-2 sm:gap-3">
          {campaignPerformanceOverview.map((week) => {
            const impressionHeight = (week.impressions / maxImpressions) * 100;
            const spendHeight = (week.spend / maxSpend) * 100;

            return (
              <div
                key={week.week}
                className="group flex flex-1 flex-col items-center gap-2"
              >
                <div className="relative flex h-40 w-full items-end justify-center gap-1">
                  <div
                    className="w-4 rounded-t-md bg-primary/20 transition-all duration-200 group-hover:bg-primary/30 sm:w-5"
                    style={{ height: `${spendHeight}%` }}
                    title={`Spend: ${formatCurrency(week.spend)}`}
                  />
                  <div
                    className="w-4 rounded-t-md bg-primary transition-all duration-200 group-hover:bg-primary/85 sm:w-5"
                    style={{ height: `${impressionHeight}%` }}
                    title={`Impressions: ${formatNumber(week.impressions)}`}
                  />
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[10px] font-medium text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                    {formatNumber(week.conversions)} conv.
                  </div>
                </div>
                <span className="text-[11px] font-medium text-muted-foreground">
                  {week.week}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border/80 pt-5 sm:grid-cols-3">
          <div className="rounded-lg bg-white/5 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Total spend (5 wk)
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums">
              {formatCurrency(
                campaignPerformanceOverview.reduce((s, w) => s + w.spend, 0)
              )}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Total impressions
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums">
              {formatNumber(
                campaignPerformanceOverview.reduce((s, w) => s + w.impressions, 0)
              )}
            </p>
          </div>
          <div className="rounded-lg bg-white/5 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Total conversions
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-emerald-400">
              {formatNumber(
                campaignPerformanceOverview.reduce((s, w) => s + w.conversions, 0)
              )}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
