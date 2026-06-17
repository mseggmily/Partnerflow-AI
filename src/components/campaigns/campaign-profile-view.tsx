"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Lightbulb,
  Megaphone,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PerformanceStatusBadge } from "@/components/campaigns/performance-badge";
import type { CampaignProfileData } from "@/lib/campaign-profiles";
import { campaignStatusConfig } from "@/lib/campaign-profiles";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

const deliverableVariant = {
  approved: "success",
  pending: "warning",
  revision: "secondary",
  overdue: "destructive",
} as const;

const paymentVariant = {
  paid: "success",
  pending: "warning",
  processing: "secondary",
  scheduled: "muted",
} as const;

const insightConfig = {
  opportunity: { icon: Lightbulb, accent: "border-violet-500/30 bg-violet-500/10" },
  alert: { icon: AlertTriangle, accent: "border-amber-500/30 bg-amber-500/10" },
  recommendation: { icon: Target, accent: "border-blue-500/30 bg-blue-500/10" },
};

export function CampaignProfileView({ profile }: { profile: CampaignProfileData }) {
  const { campaign, performance } = profile;
  const statusConfig = campaignStatusConfig[campaign.status];
  const budgetUsed = Math.round((campaign.spent / Math.max(campaign.budget, 1)) * 100);
  const deliverablePct = Math.round(
    (campaign.deliverablesCompleted / Math.max(campaign.deliverablesTotal, 1)) * 100
  );

  const totalPaid = profile.payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + p.amount, 0);
  const totalPending = profile.payments
    .filter((p) => p.status === "pending" || p.status === "processing" || p.status === "scheduled")
    .reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent" />
        <CardContent className="relative px-6 pb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="-mt-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">{campaign.name}</h1>
                <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
                <PerformanceStatusBadge status={campaign.performanceStatus} />
              </div>
              <p className="mt-1 text-muted-foreground">{campaign.brand}</p>
              <p className="mt-2 text-sm text-muted-foreground">{campaign.goal}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {campaign.startDate} → {campaign.endDate}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {campaign.assignedCreators} creators
                </span>
                <span className="flex items-center gap-1">
                  <Megaphone className="h-3.5 w-3.5" />
                  {campaign.deliverablesCompleted}/{campaign.deliverablesTotal} deliverables
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              {[
                { label: "Budget", value: formatCurrency(campaign.budget) },
                { label: "Spend", value: formatCurrency(campaign.spent) },
                { label: "Revenue", value: campaign.revenue > 0 ? formatCurrency(campaign.revenue) : "—", accent: true },
                { label: "ROI", value: campaign.roi > 0 ? `${campaign.roi}x` : "—", accent: true },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className={cn("text-lg font-semibold", stat.accent && "text-emerald-600")}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                <span>Budget utilization</span>
                <span>{budgetUsed}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(budgetUsed, 100)}%` }} />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                <span>Deliverable completion</span>
                <span>{deliverablePct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min(deliverablePct, 100)}%` }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          {/* Brief */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Campaign Brief</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{profile.brief}</p>
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Objectives
                </p>
                <ul className="space-y-2">
                  {profile.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Creator list */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Assigned Creators</CardTitle>
              <CardDescription>{profile.assignedCreators.length} creators on this campaign</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {profile.assignedCreators.length === 0 ? (
                <p className="px-6 py-8 text-center text-sm text-muted-foreground">
                  No creators assigned yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">Creator</th>
                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">Role</th>
                        <th className="px-6 py-3 text-center font-medium text-muted-foreground">Deliverables</th>
                        <th className="px-6 py-3 text-right font-medium text-muted-foreground">Spend</th>
                        <th className="px-6 py-3 text-center font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.assignedCreators.map((creator) => (
                        <tr key={creator.creatorId} className="border-b border-border/60 last:border-0">
                          <td className="px-6 py-4">
                            <Link
                              href={`/creators/${creator.creatorId}`}
                              className="flex items-center gap-3 hover:opacity-80"
                            >
                              <Avatar name={creator.name} color={creator.avatarColor} size="sm" />
                              <div>
                                <p className="font-medium">{creator.name}</p>
                                <p className="text-xs text-muted-foreground">{creator.handle}</p>
                              </div>
                            </Link>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">{creator.role}</td>
                          <td className="px-6 py-4 text-center tabular-nums">
                            {creator.deliverablesCompleted}/{creator.deliverablesTotal}
                          </td>
                          <td className="px-6 py-4 text-right font-medium tabular-nums">
                            {formatCurrency(creator.spend)}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Badge variant={creator.status === "completed" ? "muted" : creator.status === "active" ? "success" : "warning"}>
                              {creator.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Deliverable tracker */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Deliverable Tracker</CardTitle>
              <CardDescription>Content assets and approval status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {profile.deliverables.length === 0 ? (
                <p className="text-sm text-muted-foreground">No deliverables yet.</p>
              ) : (
                profile.deliverables.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-3 rounded-lg border border-border/60 p-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.creatorName} · {item.type}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Due {item.dueDate}
                        </span>
                        {item.submittedDate && (
                          <span className="flex items-center gap-1 text-emerald-600">
                            <CheckCircle2 className="h-3 w-3" />
                            Submitted {item.submittedDate}
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge variant={deliverableVariant[item.status]}>{item.status}</Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Payment status */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Payment Status</CardTitle>
                  <CardDescription>Creator payouts and invoices</CardDescription>
                </div>
                <div className="text-right text-xs">
                  <p className="text-muted-foreground">Paid: <span className="font-semibold text-foreground">{formatCurrency(totalPaid)}</span></p>
                  <p className="text-muted-foreground">Outstanding: <span className="font-semibold text-amber-600">{formatCurrency(totalPending)}</span></p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {profile.payments.length === 0 ? (
                <p className="text-sm text-muted-foreground">No payments recorded.</p>
              ) : (
                profile.payments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between rounded-lg border border-border/60 p-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{payment.recipient}</p>
                        <p className="text-xs text-muted-foreground">{payment.description} · {payment.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{formatCurrency(payment.amount)}</p>
                      <Badge variant={paymentVariant[payment.status]} className="mt-1">{payment.status}</Badge>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Performance metrics */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <CardTitle className="text-base">Performance Metrics</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {performance.impressions === 0 ? (
                <p className="text-sm text-muted-foreground">Metrics available once campaign launches.</p>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Impressions", value: formatNumber(performance.impressions) },
                      { label: "Reach", value: formatNumber(performance.reach) },
                      { label: "Engagement", value: `${performance.engagementRate}%` },
                      { label: "Conversions", value: formatNumber(performance.conversions) },
                      { label: "CPA", value: `$${performance.cpa.toFixed(2)}` },
                      { label: "CTR", value: `${performance.ctr}%` },
                    ].map((m) => (
                      <div key={m.label} className="rounded-lg bg-muted/30 p-3">
                        <p className="text-xs text-muted-foreground">{m.label}</p>
                        <p className="mt-0.5 text-sm font-semibold">{m.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Content live</span>
                      <span className="font-medium">{performance.contentPiecesLive} pieces</span>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* AI insights */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/[0.04] to-transparent">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-base">AI Campaign Insights</CardTitle>
                  <CardDescription>PartnerFlow Copilot recommendations</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {profile.aiInsights.map((insight) => {
                const config = insightConfig[insight.type];
                const Icon = config.icon;
                return (
                  <div key={insight.id} className={cn("rounded-lg border p-3", config.accent)}>
                    <div className="mb-2 flex items-center justify-between">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <Badge variant={insight.impact === "High" ? "default" : "secondary"}>
                        {insight.impact}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium">{insight.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {insight.description}
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
