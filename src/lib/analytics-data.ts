import { campaigns, topCreatorSegments } from "./mock-data";
import { outreachPipeline } from "./pipeline-data";

export const analyticsOverview = {
  totalSpend: 259600,
  totalRevenue: 1046580,
  avgRoi: 3.8,
  deliverableCompletion: 78,
  activeCreators: 42,
  spendChange: 14.2,
  revenueChange: 22.8,
  roiChange: 0.4,
  completionChange: 5.1,
};

export const campaignRoi = campaigns
  .filter((c) => c.roi > 0)
  .map((c) => ({
    name: c.name,
    brand: c.brand,
    roi: c.roi,
    spent: c.spent,
    revenue: c.revenue,
  }))
  .sort((a, b) => b.roi - a.roi);

export const spendByCampaign = campaigns
  .filter((c) => c.spent > 0)
  .map((c) => ({
    name: c.name,
    value: c.spent,
    budget: c.budget,
  }))
  .sort((a, b) => b.value - a.value);

export const revenueByCampaign = campaigns
  .filter((c) => c.revenue > 0)
  .map((c) => ({
    name: c.name,
    value: c.revenue,
    roi: c.roi,
  }))
  .sort((a, b) => b.value - a.value);

export const creatorPerformance = [
  {
    name: "Jordan Blake",
    platform: "TikTok",
    campaigns: 3,
    avgRoi: 4.9,
    engagement: 6.2,
    score: 92,
    revenue: 142000,
  },
  {
    name: "Maya Chen",
    platform: "Instagram",
    campaigns: 4,
    avgRoi: 4.6,
    engagement: 4.8,
    score: 88,
    revenue: 98000,
  },
  {
    name: "Alex Kim",
    platform: "LinkedIn",
    campaigns: 2,
    avgRoi: 5.4,
    engagement: 5.1,
    score: 90,
    revenue: 45000,
  },
  {
    name: "Kai Tanaka",
    platform: "TikTok",
    campaigns: 2,
    avgRoi: 5.1,
    engagement: 8.4,
    score: 91,
    revenue: 86000,
  },
  {
    name: "Elena Vasquez",
    platform: "Instagram",
    campaigns: 3,
    avgRoi: 3.9,
    engagement: 3.2,
    score: 82,
    revenue: 72000,
  },
  {
    name: "David Okonkwo",
    platform: "LinkedIn",
    campaigns: 2,
    avgRoi: 5.8,
    engagement: 7.2,
    score: 91,
    revenue: 38000,
  },
];

export const engagementByPlatform = [
  { platform: "TikTok", engagement: 6.4, quality: 86, creators: 44 },
  { platform: "Instagram", engagement: 4.9, quality: 88, creators: 58 },
  { platform: "LinkedIn", engagement: 6.0, quality: 93, creators: 31 },
  { platform: "YouTube", engagement: 4.2, quality: 85, creators: 26 },
  { platform: "X", engagement: 3.4, quality: 79, creators: 22 },
];

export const topPerformingNiches = topCreatorSegments
  .map((s) => ({
    niche: s.segment,
    roi: s.avgRoi,
    creators: s.creators,
    spend: s.totalSpend,
    avgScore: s.avgScore,
  }))
  .sort((a, b) => b.roi - a.roi);

export const deliverableCompletion = campaigns
  .filter((c) => c.deliverablesTotal > 0)
  .map((c) => ({
    name: c.name,
    completed: c.deliverablesCompleted,
    total: c.deliverablesTotal,
    rate: Math.round(
      (c.deliverablesCompleted / c.deliverablesTotal) * 100
    ),
  }))
  .sort((a, b) => b.rate - a.rate);

export const paymentStatus = {
  paid: 186400,
  pending: 42800,
  processing: 22400,
  scheduled: 31200,
  items: [
    { status: "Paid", amount: 186400, count: 34, color: "bg-emerald-500" },
    { status: "Pending", amount: 42800, count: 12, color: "bg-amber-500" },
    { status: "Processing", amount: 22400, count: 6, color: "bg-blue-500" },
    { status: "Scheduled", amount: 31200, count: 8, color: "bg-violet-500" },
  ],
};

export const creatorConversionFunnel = [
  { stage: "Sourced", count: 42, color: "bg-slate-400" },
  { stage: "Contacted", count: 28, color: "bg-sky-500" },
  { stage: "Negotiating", count: 19, color: "bg-violet-500" },
  { stage: "Approved", count: 14, color: "bg-indigo-500" },
  { stage: "Posted", count: 11, color: "bg-amber-500" },
  { stage: "Completed", count: 8, color: "bg-emerald-500" },
  { stage: "Paid", count: 6, color: "bg-green-600" },
];

// Derive funnel from pipeline if we want live counts
export function getPipelineFunnelCounts() {
  const stages = [
    "sourced",
    "contacted",
    "negotiating",
    "approved",
    "posted",
    "completed",
    "paid",
  ] as const;
  const labels = [
    "Sourced",
    "Contacted",
    "Negotiating",
    "Approved",
    "Posted",
    "Completed",
    "Paid",
  ];
  const colors = [
    "bg-slate-400",
    "bg-sky-500",
    "bg-violet-500",
    "bg-indigo-500",
    "bg-amber-500",
    "bg-emerald-500",
    "bg-green-600",
  ];

  return stages.map((stage, i) => ({
    stage: labels[i],
    count: outreachPipeline.filter((p) => p.stage === stage).length,
    color: colors[i],
  }));
}

export const monthlyTrend = [
  { month: "Jan", spend: 42000, revenue: 128000, roi: 3.0 },
  { month: "Feb", spend: 38000, revenue: 142000, roi: 3.7 },
  { month: "Mar", spend: 55000, revenue: 168000, roi: 3.1 },
  { month: "Apr", spend: 62000, revenue: 195000, roi: 3.1 },
  { month: "May", spend: 78000, revenue: 248000, roi: 3.2 },
  { month: "Jun", spend: 85000, revenue: 272000, roi: 3.2 },
];
