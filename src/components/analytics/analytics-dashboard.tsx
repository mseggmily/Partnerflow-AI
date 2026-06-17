"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  HorizontalBarChart,
  DonutChart,
  FunnelChart,
} from "@/components/analytics/chart-primitives";
import { PageHeader, StatGrid } from "@/components/layout/page-header";
import { useQuickActions } from "@/components/layout/quick-action-provider";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from "@/components/ui/data-table";
import {
  analyticsOverview,
  campaignRoi,
  creatorPerformance,
  deliverableCompletion,
  engagementByPlatform,
  getPipelineFunnelCounts,
  paymentStatus,
  revenueByCampaign,
  spendByCampaign,
  topPerformingNiches,
} from "@/lib/analytics-data";
import { formatCurrency } from "@/lib/utils";
import {
  BarChart3,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Users,
} from "lucide-react";

export function AnalyticsDashboard() {
  const { trigger } = useQuickActions();
  const funnel = getPipelineFunnelCounts();
  const totalPayments = paymentStatus.items.reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Analytics"
        description="Campaign ROI, creator performance, spend, revenue, and pipeline conversion across your partnerships program."
      >
        <Button size="sm" variant="outline" onClick={() => trigger("review-roi")}>
          Weekly ROI snapshot
        </Button>
      </PageHeader>

      <StatGrid>
        <StatCard
          title="Total Spend"
          value={formatCurrency(analyticsOverview.totalSpend)}
          change={analyticsOverview.spendChange}
          icon={DollarSign}
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(analyticsOverview.totalRevenue)}
          change={analyticsOverview.revenueChange}
          icon={TrendingUp}
        />
        <StatCard
          title="Avg. Campaign ROI"
          value={`${analyticsOverview.avgRoi}x`}
          change={analyticsOverview.roiChange}
          changeSuffix="x"
          changeLabel="vs last quarter"
          icon={BarChart3}
        />
        <StatCard
          title="Deliverable Completion"
          value={`${analyticsOverview.deliverableCompletion}%`}
          change={analyticsOverview.completionChange}
          icon={CheckCircle2}
        />
      </StatGrid>

      {/* ROI + Spend/Revenue row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Campaign ROI</CardTitle>
            <CardDescription>Return on creator spend by campaign</CardDescription>
          </CardHeader>
          <CardContent>
            <HorizontalBarChart
              data={campaignRoi.map((c) => ({
                label: c.name,
                value: c.roi,
                sublabel: c.brand,
                color:
                  c.roi >= 4
                    ? "bg-emerald-500"
                    : c.roi >= 3
                      ? "bg-primary"
                      : "bg-amber-500",
              }))}
              valueFormatter={(v) => `${v}x`}
              maxValue={6}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spend vs. Revenue by Campaign</CardTitle>
            <CardDescription>Top 5 campaigns compared</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {spendByCampaign.slice(0, 5).map((c) => {
              const rev = revenueByCampaign.find((r) => r.name === c.name);
              const maxVal = Math.max(c.value, rev?.value ?? 0, 1);
              return (
                <div key={c.name} className="space-y-1.5">
                  <p className="text-sm font-medium">{c.name}</p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-14 text-xs text-muted-foreground">Spend</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary/70"
                          style={{ width: `${(c.value / maxVal) * 100}%` }}
                        />
                      </div>
                      <span className="w-16 text-right text-xs font-medium tabular-nums">
                        {formatCurrency(c.value)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-14 text-xs text-muted-foreground">Revenue</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${((rev?.value ?? 0) / maxVal) * 100}%` }}
                        />
                      </div>
                      <span className="w-16 text-right text-xs font-medium tabular-nums text-emerald-600">
                        {formatCurrency(rev?.value ?? 0)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Spend + Revenue dedicated */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Spend by Campaign</CardTitle>
            <CardDescription>Creator spend allocation</CardDescription>
          </CardHeader>
          <CardContent>
            <HorizontalBarChart
              data={spendByCampaign.map((c) => ({
                label: c.name,
                value: c.value,
                sublabel: `${Math.round((c.value / c.budget) * 100)}% of budget`,
              }))}
              valueFormatter={formatCurrency}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by Campaign</CardTitle>
            <CardDescription>Attributed revenue from creator partnerships</CardDescription>
          </CardHeader>
          <CardContent>
            <HorizontalBarChart
              data={revenueByCampaign.map((c) => ({
                label: c.name,
                value: c.value,
                sublabel: `${c.roi}x ROI`,
                color: "bg-emerald-500",
              }))}
              valueFormatter={formatCurrency}
            />
          </CardContent>
        </Card>
      </div>

      {/* Creator performance + Engagement */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Creator Performance</CardTitle>
            <CardDescription>Top creators by attributed revenue and ROI</CardDescription>
          </CardHeader>
          <CardContent className="p-0 pb-1">
            <DataTable>
              <DataTableHead>
                <tr>
                  <DataTableHeaderCell>Creator</DataTableHeaderCell>
                  <DataTableHeaderCell>Platform</DataTableHeaderCell>
                  <DataTableHeaderCell className="text-center">
                    Campaigns
                  </DataTableHeaderCell>
                  <DataTableHeaderCell className="text-right">
                    Engagement
                  </DataTableHeaderCell>
                  <DataTableHeaderCell className="text-right">ROI</DataTableHeaderCell>
                  <DataTableHeaderCell className="text-right">
                    Revenue
                  </DataTableHeaderCell>
                </tr>
              </DataTableHead>
              <DataTableBody>
                {creatorPerformance.map((creator) => (
                  <DataTableRow key={creator.name}>
                    <DataTableCell>
                      <p className="font-medium">{creator.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Score {creator.score}
                      </p>
                    </DataTableCell>
                    <DataTableCell className="text-muted-foreground">
                      {creator.platform}
                    </DataTableCell>
                    <DataTableCell className="text-center tabular-nums">
                      {creator.campaigns}
                    </DataTableCell>
                    <DataTableCell className="text-right tabular-nums text-emerald-600">
                      {creator.engagement}%
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums">
                      {creator.avgRoi}x
                    </DataTableCell>
                    <DataTableCell className="text-right font-semibold tabular-nums">
                      {formatCurrency(creator.revenue)}
                    </DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTable>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engagement Quality by Platform</CardTitle>
            <CardDescription>Avg. engagement rate + audience quality</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {engagementByPlatform.map((p) => (
              <div key={p.platform} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{p.platform}</span>
                  <div className="flex gap-3 text-xs">
                    <span className="text-emerald-600">{p.engagement}% eng.</span>
                    <span className="text-muted-foreground">{p.quality}/100 quality</span>
                  </div>
                </div>
                <div className="flex h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="bg-emerald-500"
                    style={{ width: `${(p.engagement / 10) * 100}%` }}
                  />
                  <div
                    className="bg-violet-400"
                    style={{ width: `${p.quality}%`, opacity: 0.6 }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {p.creators} creators active
                </p>
              </div>
            ))}
            <div className="flex gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                Engagement
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-violet-400" />
                Quality
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Niches + Deliverables + Payments + Funnel */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Niches</CardTitle>
            <CardDescription>ROI and spend by creator segment</CardDescription>
          </CardHeader>
          <CardContent>
            <HorizontalBarChart
              data={topPerformingNiches.map((n) => ({
                label: n.niche,
                value: n.roi,
                sublabel: `${n.creators} creators · ${formatCurrency(n.spend)}`,
                color: n.roi >= 4.5 ? "bg-emerald-500" : "bg-primary",
              }))}
              valueFormatter={(v) => `${v}x`}
              maxValue={6}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Deliverable Completion Rate</CardTitle>
            <CardDescription>Content delivery progress by campaign</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {deliverableCompletion.map((d) => (
              <div key={d.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{d.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {d.completed}/{d.total}
                    </span>
                    <Badge
                      variant={
                        d.rate >= 90
                          ? "success"
                          : d.rate >= 70
                            ? "secondary"
                            : "warning"
                      }
                    >
                      {d.rate}%
                    </Badge>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={
                      d.rate >= 90
                        ? "h-full rounded-full bg-emerald-500"
                        : d.rate >= 70
                          ? "h-full rounded-full bg-primary"
                          : "h-full rounded-full bg-amber-500"
                    }
                    style={{ width: `${d.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Payment Status</CardTitle>
            <CardDescription>
              {formatCurrency(totalPayments)} total across all campaigns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart
              segments={paymentStatus.items.map((i) => ({
                label: i.status,
                value: i.amount,
                color: i.color,
              }))}
            />
            <div className="mt-6 grid grid-cols-2 gap-3">
              {paymentStatus.items.map((item) => (
                <div
                  key={item.status}
                  className="rounded-lg border border-border/60 p-3"
                >
                  <p className="text-xs text-muted-foreground">{item.status}</p>
                  <p className="text-lg font-semibold">
                    {formatCurrency(item.amount)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.count} payments
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <CardTitle>Creator Conversion Funnel</CardTitle>
            </div>
            <CardDescription>
              Pipeline stage conversion from sourced to paid
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FunnelChart stages={funnel} />
            <div className="mt-4 rounded-lg bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
              Overall conversion (Sourced → Paid):{" "}
              <strong className="text-foreground">
                {funnel[0].count > 0
                  ? Math.round((funnel[funnel.length - 1].count / funnel[0].count) * 100)
                  : 0}
                %
              </strong>
              · Biggest drop-off: Negotiating → Approved
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
