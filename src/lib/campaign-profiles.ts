import type {
  Campaign,
  CampaignStatus,
  CreatorPlatform,
  PerformanceStatus,
} from "./mock-data";
import { campaigns, creators } from "./mock-data";

export interface CampaignAssignedCreator {
  creatorId: string;
  name: string;
  handle: string;
  role: string;
  platform: CreatorPlatform;
  avatarColor: string;
  deliverablesCompleted: number;
  deliverablesTotal: number;
  spend: number;
  status: "active" | "completed" | "pending";
}

export interface CampaignDeliverable {
  id: string;
  title: string;
  creatorName: string;
  creatorId: string;
  type: string;
  dueDate: string;
  status: "approved" | "pending" | "revision" | "overdue";
  submittedDate?: string;
}

export interface CampaignPayment {
  id: string;
  recipient: string;
  description: string;
  amount: number;
  status: "paid" | "pending" | "processing" | "scheduled";
  date: string;
}

export interface CampaignPerformanceMetrics {
  impressions: number;
  reach: number;
  engagementRate: number;
  conversions: number;
  cpa: number;
  ctr: number;
  contentPiecesLive: number;
}

export interface CampaignAIInsight {
  id: string;
  title: string;
  description: string;
  type: "opportunity" | "alert" | "recommendation";
  impact: "High" | "Medium" | "Low";
}

export interface CampaignProfileData {
  campaign: Campaign;
  brief: string;
  objectives: string[];
  assignedCreators: CampaignAssignedCreator[];
  deliverables: CampaignDeliverable[];
  performance: CampaignPerformanceMetrics;
  payments: CampaignPayment[];
  aiInsights: CampaignAIInsight[];
}

const detailedProfiles: Partial<
  Record<
    string,
    Omit<CampaignProfileData, "campaign">
  >
> = {
  "cp-001": {
    brief:
      "Launch Lumina Beauty's Summer Glow SPF line through a coordinated creator push across Instagram and TikTok. Hero creators produce UGC-style Reels and Stories; supporting creators drive mid-funnel consideration. Target demo: women 22–38, US-based, skincare enthusiasts. KPI targets: 4M impressions, 2.8% engagement, $150K attributed revenue.",
    objectives: [
      "Generate 4M+ impressions across Instagram & TikTok",
      "Achieve 2.8%+ average engagement rate on hero content",
      "Drive $150K+ in attributed DTC revenue",
      "Secure 12 creator partnerships with 90%+ deliverable completion",
    ],
    assignedCreators: [
      {
        creatorId: "cr-001",
        name: "Maya Chen",
        handle: "@mayacreates",
        role: "Hero creator",
        platform: "Instagram",
        avatarColor: "bg-violet-500",
        deliverablesCompleted: 2,
        deliverablesTotal: 3,
        spend: 12500,
        status: "active",
      },
      {
        creatorId: "cr-006",
        name: "Priya Patel",
        handle: "@priyaeats",
        role: "Supporting creator",
        platform: "Instagram",
        avatarColor: "bg-orange-500",
        deliverablesCompleted: 1,
        deliverablesTotal: 3,
        spend: 9500,
        status: "active",
      },
      {
        creatorId: "cr-008",
        name: "Chris Wu",
        handle: "@chriswutravels",
        role: "Supporting creator",
        platform: "X",
        avatarColor: "bg-cyan-500",
        deliverablesCompleted: 2,
        deliverablesTotal: 2,
        spend: 7200,
        status: "completed",
      },
      {
        creatorId: "cr-009",
        name: "Elena Vasquez",
        handle: "@elenavstyle",
        role: "Hero creator",
        platform: "Instagram",
        avatarColor: "bg-rose-500",
        deliverablesCompleted: 3,
        deliverablesTotal: 4,
        spend: 15600,
        status: "active",
      },
    ],
    deliverables: [
      {
        id: "cd-001",
        title: "Summer Glow SPF — Hero Reel",
        creatorName: "Maya Chen",
        creatorId: "cr-001",
        type: "Instagram Reel",
        dueDate: "2026-06-20",
        status: "pending",
      },
      {
        id: "cd-002",
        title: "Launch day Story set (3 frames)",
        creatorName: "Maya Chen",
        creatorId: "cr-001",
        type: "Instagram Stories",
        dueDate: "2026-06-18",
        status: "revision",
        submittedDate: "2026-06-15",
      },
      {
        id: "cd-003",
        title: "Get-ready-with-me integration",
        creatorName: "Elena Vasquez",
        creatorId: "cr-009",
        type: "Instagram Reel",
        dueDate: "2026-06-22",
        status: "approved",
        submittedDate: "2026-06-19",
      },
      {
        id: "cd-004",
        title: "Morning routine skincare feature",
        creatorName: "Priya Patel",
        creatorId: "cr-006",
        type: "Instagram Reel",
        dueDate: "2026-06-25",
        status: "pending",
      },
      {
        id: "cd-005",
        title: "Travel essentials thread",
        creatorName: "Chris Wu",
        creatorId: "cr-008",
        type: "X Thread",
        dueDate: "2026-06-10",
        status: "approved",
        submittedDate: "2026-06-09",
      },
    ],
    performance: {
      impressions: 2840000,
      reach: 1920000,
      engagementRate: 3.1,
      conversions: 4280,
      cpa: 12.22,
      ctr: 2.4,
      contentPiecesLive: 22,
    },
    payments: [
      {
        id: "cpay-001",
        recipient: "Maya Chen",
        description: "Hero creator — 50% upfront",
        amount: 6250,
        status: "paid",
        date: "2026-05-05",
      },
      {
        id: "cpay-002",
        recipient: "Elena Vasquez",
        description: "Hero creator — milestone 1",
        amount: 7800,
        status: "paid",
        date: "2026-05-12",
      },
      {
        id: "cpay-003",
        recipient: "Maya Chen",
        description: "Completion payment",
        amount: 6250,
        status: "pending",
        date: "2026-07-31",
      },
      {
        id: "cpay-004",
        recipient: "Priya Patel",
        description: "Supporting creator — upfront",
        amount: 4750,
        status: "processing",
        date: "2026-06-01",
      },
    ],
    aiInsights: [
      {
        id: "cai-001",
        title: "Shift budget to top performers",
        description:
          "Maya Chen and Elena Vasquez deliver 2.1× the engagement of campaign average. Reallocating $8K from underperforming micro-creators could lift ROI by 0.4x.",
        type: "recommendation",
        impact: "High",
      },
      {
        id: "cai-002",
        title: "Deliverable bottleneck detected",
        description:
          "3 Reels pending review past 48hr SLA. Approving Maya Chen's revision would unblock launch-day Story set.",
        type: "alert",
        impact: "Medium",
      },
      {
        id: "cai-003",
        title: "Expand to TikTok micro-influencers",
        description:
          "Campaign is 62% budget-spent with 6 weeks remaining. 8 TikTok micro-creators in beauty niche show 3.4% engagement at 40% lower CPM.",
        type: "opportunity",
        impact: "High",
      },
    ],
  },
  "cp-002": {
    brief:
      "Q2 performance campaign driving FitFlow app installs and annual subscriptions through fitness creators on TikTok and Instagram. Focus on workout demo content with tracked deep links. Target: 25–34 fitness enthusiasts, US/CA. CPA target: $15 per install, 4x ROI on annual subs.",
    objectives: [
      "Drive 18K+ app installs via creator deep links",
      "Maintain CPA below $15 per install",
      "Achieve 4x+ ROI on subscription revenue",
      "Activate 18 creators with 3 deliverables each",
    ],
    assignedCreators: [
      {
        creatorId: "cr-002",
        name: "Jordan Blake",
        handle: "@jblakefit",
        role: "Hero creator",
        platform: "TikTok",
        avatarColor: "bg-emerald-500",
        deliverablesCompleted: 3,
        deliverablesTotal: 3,
        spend: 28000,
        status: "completed",
      },
      {
        creatorId: "cr-007",
        name: "Nina Ortiz",
        handle: "@ninaortiz",
        role: "Supporting creator",
        platform: "TikTok",
        avatarColor: "bg-pink-500",
        deliverablesCompleted: 2,
        deliverablesTotal: 3,
        spend: 9600,
        status: "active",
      },
      {
        creatorId: "cr-012",
        name: "Kai Tanaka",
        handle: "@kaitanaka",
        role: "Hero creator",
        platform: "TikTok",
        avatarColor: "bg-yellow-500",
        deliverablesCompleted: 2,
        deliverablesTotal: 3,
        spend: 22000,
        status: "active",
      },
    ],
    deliverables: [
      {
        id: "cd-006",
        title: "60-sec app walkthrough + CTA",
        creatorName: "Jordan Blake",
        creatorId: "cr-002",
        type: "TikTok Video",
        dueDate: "2026-06-10",
        status: "approved",
        submittedDate: "2026-06-08",
      },
      {
        id: "cd-007",
        title: "HIIT workout + app integration",
        creatorName: "Nina Ortiz",
        creatorId: "cr-007",
        type: "TikTok Video",
        dueDate: "2026-06-20",
        status: "pending",
      },
      {
        id: "cd-008",
        title: "Comedy skit — gym fails with FitFlow",
        creatorName: "Kai Tanaka",
        creatorId: "cr-012",
        type: "TikTok Video",
        dueDate: "2026-06-18",
        status: "revision",
        submittedDate: "2026-06-16",
      },
    ],
    performance: {
      impressions: 8200000,
      reach: 5100000,
      engagementRate: 5.8,
      conversions: 22400,
      cpa: 3.5,
      ctr: 3.9,
      contentPiecesLive: 41,
    },
    payments: [
      {
        id: "cpay-005",
        recipient: "Jordan Blake",
        description: "Hero creator — full payment",
        amount: 28000,
        status: "paid",
        date: "2026-06-12",
      },
      {
        id: "cpay-006",
        recipient: "Kai Tanaka",
        description: "Hero creator — milestone 1",
        amount: 11000,
        status: "paid",
        date: "2026-05-20",
      },
      {
        id: "cpay-007",
        recipient: "Nina Ortiz",
        description: "Supporting creator — upfront",
        amount: 4800,
        status: "paid",
        date: "2026-05-08",
      },
      {
        id: "cpay-008",
        recipient: "Kai Tanaka",
        description: "Completion bonus",
        amount: 11000,
        status: "scheduled",
        date: "2026-06-30",
      },
    ],
    aiInsights: [
      {
        id: "cai-004",
        title: "Campaign exceeding all KPIs",
        description:
          "FitFlow Q2 is tracking 4.1x ROI with CPA at $3.50 — 77% below target. Recommend extending budget by $20K to capture momentum before Q2 close.",
        type: "opportunity",
        impact: "High",
      },
      {
        id: "cai-005",
        title: "Jordan Blake content is top converter",
        description:
          "Jordan's walkthrough video drove 38% of total installs. Use as creative template for remaining creator briefs.",
        type: "recommendation",
        impact: "High",
      },
    ],
  },
};

function generateBrief(campaign: Campaign): string {
  return `${campaign.name} is a ${campaign.status} partnership campaign for ${campaign.brand} focused on ${campaign.goal.toLowerCase()}. Running ${campaign.startDate} through ${campaign.endDate} with a ${campaign.budget.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} budget. Currently ${campaign.assignedCreators} creators assigned with ${campaign.deliverablesCompleted}/${campaign.deliverablesTotal} deliverables complete.`;
}

function generateObjectives(campaign: Campaign): string[] {
  if (campaign.status === "draft") {
    return [
      "Finalize creator roster and outreach",
      "Define deliverable specs and approval workflow",
      "Set KPI targets and tracking parameters",
    ];
  }
  return [
    `Achieve ${campaign.roi > 0 ? `${campaign.roi}x+` : "target"} ROI on creator spend`,
    `Complete ${campaign.deliverablesTotal} deliverables across ${campaign.assignedCreators} creators`,
    `Stay within ${campaign.budget.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} budget`,
  ];
}

function generateAssignedCreators(campaign: Campaign): CampaignAssignedCreator[] {
  if (campaign.assignedCreators === 0) return [];

  const matched = creators
    .filter((c) => c.status === "active" || c.status === "prospect")
    .slice(0, Math.min(campaign.assignedCreators, 4));

  return matched.map((creator, i) => ({
    creatorId: creator.id,
    name: creator.name,
    handle: creator.handle,
    role: i === 0 ? "Hero creator" : "Supporting creator",
    platform: creator.platform,
    avatarColor: creator.avatarColor,
    deliverablesCompleted: Math.min(i + 1, 3),
    deliverablesTotal: 3,
    spend: Math.round(campaign.spent / Math.max(matched.length, 1)),
    status: campaign.status === "completed" ? "completed" as const : "active" as const,
  }));
}

function generateDeliverables(campaign: Campaign): CampaignDeliverable[] {
  if (campaign.deliverablesTotal === 0) return [];

  const assigned = generateAssignedCreators(campaign);
  const types: Record<CreatorPlatform, string> = {
    Instagram: "Instagram Reel",
    TikTok: "TikTok Video",
    YouTube: "YouTube Integration",
    X: "X Post",
    LinkedIn: "LinkedIn Article",
  };

  return assigned.slice(0, 3).map((creator, i) => ({
    id: `cd-gen-${campaign.id}-${i}`,
    title: `${campaign.brand} brand integration ${i + 1}`,
    creatorName: creator.name,
    creatorId: creator.creatorId,
    type: types[creator.platform],
    dueDate: campaign.endDate,
    status: i === 0 ? "approved" as const : i === 1 ? "pending" as const : "revision" as const,
    submittedDate: i === 0 ? campaign.startDate : undefined,
  }));
}

function generatePerformance(campaign: Campaign): CampaignPerformanceMetrics {
  if (campaign.spent === 0) {
    return {
      impressions: 0,
      reach: 0,
      engagementRate: 0,
      conversions: 0,
      cpa: 0,
      ctr: 0,
      contentPiecesLive: 0,
    };
  }

  const factor = campaign.spent / 50000;
  return {
    impressions: Math.round(1200000 * factor),
    reach: Math.round(800000 * factor),
    engagementRate: Number((2.5 + campaign.roi * 0.5).toFixed(1)),
    conversions: Math.round(2000 * factor * campaign.roi),
    cpa: Number((campaign.spent / Math.max(2000 * factor * campaign.roi, 1)).toFixed(2)),
    ctr: Number((1.8 + campaign.roi * 0.3).toFixed(1)),
    contentPiecesLive: campaign.deliverablesCompleted,
  };
}

function generatePayments(campaign: Campaign): CampaignPayment[] {
  if (campaign.spent === 0) return [];

  const assigned = generateAssignedCreators(campaign);
  return assigned.slice(0, 2).map((creator, i) => ({
    id: `cpay-gen-${campaign.id}-${i}`,
    recipient: creator.name,
    description: i === 0 ? "Creator upfront — 50%" : "Milestone payment",
    amount: creator.spend,
    status: campaign.status === "completed" ? "paid" as const : i === 0 ? "paid" as const : "pending" as const,
    date: campaign.startDate,
  }));
}

function generateAIInsights(campaign: Campaign): CampaignAIInsight[] {
  if (campaign.status === "draft") {
    return [
      {
        id: `cai-gen-${campaign.id}-1`,
        title: "Creator roster not yet assigned",
        description:
          "AI identified 12 high-fit B2B creators for this campaign. Run creator matching to populate roster before launch.",
        type: "recommendation",
        impact: "High",
      },
    ];
  }

  const insights: CampaignAIInsight[] = [];

  if (campaign.performanceStatus === "exceeding") {
    insights.push({
      id: `cai-gen-${campaign.id}-1`,
      title: "Campaign exceeding targets",
      description: `ROI at ${campaign.roi}x is above forecast. Consider budget extension to maximize Q2 returns.`,
      type: "opportunity",
      impact: "High",
    });
  }

  if (campaign.performanceStatus === "at_risk" || campaign.performanceStatus === "underperforming") {
    insights.push({
      id: `cai-gen-${campaign.id}-2`,
      title: "Performance below target",
      description:
        "Engagement and conversion rates trailing benchmark. Recommend creative refresh or creator swap for remaining deliverables.",
      type: "alert",
      impact: "High",
    });
  }

  if (campaign.spent / campaign.budget > 0.6 && campaign.status === "active") {
    insights.push({
      id: `cai-gen-${campaign.id}-3`,
      title: "Budget pacing alert",
      description: `${Math.round((campaign.spent / campaign.budget) * 100)}% of budget spent with time remaining. Review allocation to avoid overspend.`,
      type: "alert",
      impact: "Medium",
    });
  }

  if (insights.length === 0) {
    insights.push({
      id: `cai-gen-${campaign.id}-1`,
      title: "On track for KPI targets",
      description: "Campaign metrics align with forecast. Continue monitoring deliverable completion rates.",
      type: "recommendation",
      impact: "Low",
    });
  }

  return insights;
}

export function getCampaignById(id: string): Campaign | undefined {
  return campaigns.find((c) => c.id === id);
}

export function getCampaignProfile(id: string): CampaignProfileData | undefined {
  const campaign = getCampaignById(id);
  if (!campaign) return undefined;

  const detailed = detailedProfiles[id];

  return {
    campaign,
    brief: detailed?.brief ?? generateBrief(campaign),
    objectives: detailed?.objectives ?? generateObjectives(campaign),
    assignedCreators:
      detailed?.assignedCreators ?? generateAssignedCreators(campaign),
    deliverables: detailed?.deliverables ?? generateDeliverables(campaign),
    performance: detailed?.performance ?? generatePerformance(campaign),
    payments: detailed?.payments ?? generatePayments(campaign),
    aiInsights: detailed?.aiInsights ?? generateAIInsights(campaign),
  };
}

export const performanceStatusConfig: Record<
  PerformanceStatus,
  { label: string; variant: "success" | "warning" | "destructive" | "secondary" | "muted" }
> = {
  exceeding: { label: "Exceeding", variant: "success" },
  on_track: { label: "On Track", variant: "success" },
  at_risk: { label: "At Risk", variant: "warning" },
  underperforming: { label: "Underperforming", variant: "destructive" },
  pending: { label: "Not Started", variant: "muted" },
};

export const campaignStatusConfig: Record<
  CampaignStatus,
  { label: string; variant: "success" | "warning" | "muted" | "secondary" }
> = {
  active: { label: "Active", variant: "success" },
  draft: { label: "Draft", variant: "secondary" },
  paused: { label: "Paused", variant: "warning" },
  completed: { label: "Completed", variant: "muted" },
};
