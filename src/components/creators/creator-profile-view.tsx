"use client";

import {
  AlertTriangle,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Eye,
  Globe,
  MapPin,
  Sparkles,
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
import { PlatformBadge } from "@/components/creators/platform-badge";
import { FakeFollowerRiskBadge } from "@/components/creators/risk-badge";
import { CreatorScoreBreakdown } from "@/components/creators/creator-score-breakdown";
import {
  CreatorScoreBadge,
  CreatorTierBadge,
  QualityScoreBadge,
} from "@/components/creators/score-badges";
import { CreatorStatusPill } from "@/components/creators/status-pill";
import type { CreatorProfileData } from "@/lib/creator-profiles";
import { getRiskAnalysis } from "@/lib/creator-profiles";
import { calculateCreatorScore } from "@/lib/creator-scoring";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

const deliverableStatusVariant = {
  approved: "success",
  pending: "warning",
  revision: "secondary",
  overdue: "destructive",
} as const;

const paymentStatusVariant = {
  paid: "success",
  pending: "warning",
  processing: "secondary",
} as const;

const campaignStatusVariant = {
  completed: "muted",
  active: "success",
  cancelled: "destructive",
} as const;

const gradeColors = {
  A: "text-emerald-400 bg-emerald-500/15 ring-emerald-500/30",
  B: "text-violet-400 bg-violet-500/15 ring-violet-500/30",
  C: "text-amber-400 bg-amber-500/15 ring-amber-500/30",
  D: "text-red-400 bg-red-500/15 ring-red-500/30",
};

export function CreatorProfileView({ profile }: { profile: CreatorProfileData }) {
  const { creator, aiSummary, engagementQuality, platformStats } = profile;
  const scoreResult = calculateCreatorScore(creator);
  const riskAnalysis = getRiskAnalysis(creator.fakeFollowerRisk);

  const totalPaid = profile.payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + p.amount, 0);

  const pendingDeliverables = profile.deliverables.filter(
    (d) => d.status === "pending" || d.status === "revision" || d.status === "overdue"
  ).length;

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <Card className="overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent" />
        <CardContent className="relative px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <Avatar
                name={creator.name}
                color={creator.avatarColor}
                size="lg"
                className="h-20 w-20 text-xl ring-4 ring-background"
              />
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold tracking-tight">
                    {creator.name}
                  </h1>
                  <CreatorStatusPill status={creator.status} />
                </div>
                <p className="text-muted-foreground">{creator.handle}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <PlatformBadge platform={creator.platform} />
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {creator.location}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    · {creator.niche}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 lg:gap-8">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Creator Score</p>
                <div className="mt-1 flex flex-col items-center gap-1">
                  <CreatorScoreBadge score={scoreResult.totalScore} size="md" />
                  <CreatorTierBadge tier={scoreResult.tier} />
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Rate</p>
                <p className="mt-1 text-lg font-semibold">
                  {formatCurrency(creator.rate)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Avg. ROI</p>
                <p className="mt-1 text-lg font-semibold text-emerald-600">
                  {creator.avgRoi}x
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Campaigns</p>
                <p className="mt-1 text-lg font-semibold">
                  {creator.pastCampaigns}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Audience Size", value: formatNumber(creator.audienceSize), icon: Users },
              { label: "Engagement Rate", value: `${creator.engagementRate}%`, icon: TrendingUp, accent: true },
              { label: "Avg. Views", value: formatNumber(creator.averageViews), icon: Eye },
              { label: "Last Contact", value: creator.lastContact, icon: Calendar },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/20 px-4 py-3"
              >
                <stat.icon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className={cn("text-sm font-semibold", stat.accent && "text-emerald-600")}>
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Left column — main CRM records */}
        <div className="space-y-6 xl:col-span-2">
          {/* AI Summary */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/[0.04] to-transparent">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-base">AI-Generated Summary</CardTitle>
                  <CardDescription>
                    PartnerFlow Copilot analysis · Updated today
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-foreground/90">
                {aiSummary}
              </p>
            </CardContent>
          </Card>

          <CreatorScoreBreakdown creator={creator} />

          {/* Creator summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Creator Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {creator.bio}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${creator.email}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    {creator.email}
                  </a>
                </div>
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="text-xs text-muted-foreground">Total paid to date</p>
                  <p className="text-sm font-semibold">{formatCurrency(totalPaid)}</p>
                </div>
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="text-xs text-muted-foreground">Pending deliverables</p>
                  <p className="text-sm font-semibold">{pendingDeliverables}</p>
                </div>
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="text-xs text-muted-foreground">Partnership status</p>
                  <div className="mt-0.5">
                    <CreatorStatusPill status={creator.status} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Campaign history */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Campaign History</CardTitle>
              <CardDescription>
                Past and active brand partnerships
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {profile.campaignHistory.length === 0 ? (
                <p className="px-6 py-8 text-center text-sm text-muted-foreground">
                  No campaign history yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">Campaign</th>
                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">Role</th>
                        <th className="px-6 py-3 text-left font-medium text-muted-foreground">Period</th>
                        <th className="px-6 py-3 text-right font-medium text-muted-foreground">Spend</th>
                        <th className="px-6 py-3 text-right font-medium text-muted-foreground">ROI</th>
                        <th className="px-6 py-3 text-center font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.campaignHistory.map((campaign) => (
                        <tr key={campaign.id} className="border-b border-border/60 last:border-0">
                          <td className="px-6 py-4">
                            <p className="font-medium">{campaign.campaignName}</p>
                            <p className="text-xs text-muted-foreground">{campaign.brand}</p>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">{campaign.role}</td>
                          <td className="px-6 py-4 text-xs text-muted-foreground whitespace-nowrap">
                            {campaign.startDate} → {campaign.endDate}
                          </td>
                          <td className="px-6 py-4 text-right font-medium">
                            {formatCurrency(campaign.spend)}
                          </td>
                          <td className="px-6 py-4 text-right font-medium text-emerald-600">
                            {campaign.roi}x
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Badge variant={campaignStatusVariant[campaign.status]}>
                              {campaign.status}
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

          {/* Deliverables + Payments side by side on large screens */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Past Deliverables</CardTitle>
                <CardDescription>Content assets and submission status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {profile.deliverables.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No deliverables on record.</p>
                ) : (
                  profile.deliverables.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-border/60 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-medium leading-snug">{item.title}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {item.campaign} · {item.type}
                          </p>
                        </div>
                        <Badge variant={deliverableStatusVariant[item.status]}>
                          {item.status}
                        </Badge>
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Due {item.dueDate}
                        </span>
                        {item.submittedDate && (
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                            Submitted {item.submittedDate}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Payment History</CardTitle>
                <CardDescription>Invoices and payout records</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {profile.payments.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No payments on record.</p>
                ) : (
                  profile.payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between rounded-lg border border-border/60 p-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{payment.description}</p>
                          <p className="text-xs text-muted-foreground">
                            {payment.campaign} · {payment.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">
                          {formatCurrency(payment.amount)}
                        </p>
                        <Badge
                          variant={paymentStatusVariant[payment.status]}
                          className="mt-1"
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right column — analytics & fit */}
        <div className="space-y-6">
          {/* Platform stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Platform Stats</CardTitle>
              <CardDescription>Last 30 days on {creator.platform}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Posts", value: platformStats.postsLast30Days },
                  { label: "Avg. likes", value: formatNumber(platformStats.avgLikes) },
                  { label: "Avg. comments", value: formatNumber(platformStats.avgComments) },
                  { label: "30d growth", value: `+${platformStats.growthRate30d}%` },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg bg-muted/30 p-3">
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="mt-0.5 text-sm font-semibold">{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Top format</span>
                  <span className="font-medium">{platformStats.topContentFormat}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Gender split</span>
                  <span className="font-medium">{platformStats.audienceGender}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Primary age</span>
                  <span className="font-medium">{platformStats.audienceAge}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Globe className="h-3.5 w-3.5" />
                    Top geo
                  </span>
                  <span className="font-medium">{platformStats.topGeo}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audience quality */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Audience Quality</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-semibold">
                    {creator.audienceQualityScore}
                    <span className="text-lg text-muted-foreground">/100</span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {engagementQuality.benchmark}
                  </p>
                </div>
                <QualityScoreBadge score={creator.audienceQualityScore} />
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${creator.audienceQualityScore}%` }}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Score reflects audience authenticity, demographic match to brand ICP,
                and historical conversion performance.
              </p>
            </CardContent>
          </Card>

          {/* Fake follower risk */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Fake Follower Risk</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <FakeFollowerRiskBadge risk={creator.fakeFollowerRisk} />
                <span className={cn("text-sm font-semibold", riskAnalysis.color)}>
                  {riskAnalysis.label}
                </span>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                  <span>Estimated inauthentic accounts</span>
                  <span>{riskAnalysis.score}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      creator.fakeFollowerRisk === "low"
                        ? "bg-emerald-500"
                        : creator.fakeFollowerRisk === "medium"
                          ? "bg-amber-500"
                          : "bg-red-500"
                    )}
                    style={{ width: `${riskAnalysis.barWidth}%` }}
                  />
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {riskAnalysis.description}
              </p>
              {creator.fakeFollowerRisk !== "low" && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p className="text-xs text-amber-300">
                    Recommend re-audit before committing budgets above{" "}
                    {formatCurrency(creator.rate * 2)}.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Engagement quality */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Engagement Quality</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ring-1 ring-inset",
                    gradeColors[engagementQuality.overallGrade]
                  )}
                >
                  {engagementQuality.overallGrade}
                </span>
                <p className="text-right text-xs text-muted-foreground">
                  {engagementQuality.benchmark}
                </p>
              </div>
              {[
                { label: "Comment rate", value: `${engagementQuality.commentRate}%` },
                { label: "Save rate", value: `${engagementQuality.saveRate}%` },
                { label: "Share rate", value: `${engagementQuality.shareRate}%` },
                ...(engagementQuality.watchTimePercent
                  ? [{ label: "Avg. watch time", value: `${engagementQuality.watchTimePercent}%` }]
                  : []),
                ...(engagementQuality.storyCompletionRate
                  ? [{ label: "Story completion", value: `${engagementQuality.storyCompletionRate}%` }]
                  : []),
              ].map((metric) => (
                <div key={metric.label} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{metric.label}</span>
                  <span className="font-medium">{metric.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recommended campaign fit */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <CardTitle className="text-base">Recommended Campaign Fit</CardTitle>
              </div>
              <CardDescription>AI-scored alignment with active campaigns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {profile.recommendedFits.map((fit) => (
                <div
                  key={fit.campaignId}
                  className={cn(
                    "rounded-lg border p-3",
                    fit.fitScore >= 80
                      ? "border-emerald-500/30 bg-emerald-500/10"
                      : fit.fitScore >= 50
                        ? "border-border/60"
                        : "border-border/60 opacity-75"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{fit.campaignName}</p>
                      <p className="text-xs text-muted-foreground">{fit.brand}</p>
                    </div>
                    <Badge variant={fit.fitScore >= 80 ? "success" : fit.fitScore >= 50 ? "secondary" : "muted"}>
                      {fit.fitScore}% fit
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {fit.reason}
                  </p>
                  {fit.fitScore >= 80 && (
                    <div className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-600">
                      <Sparkles className="h-3 w-3" />
                      Strong match — recommend outreach
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
