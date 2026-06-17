import type { Creator, CreatorPlatform, FakeFollowerRisk } from "./mock-data";
import { creators } from "./mock-data";
import { calculateCreatorScore } from "./creator-scoring";

export interface CreatorCampaignHistory {
  id: string;
  campaignName: string;
  brand: string;
  role: string;
  status: "completed" | "active" | "cancelled";
  spend: number;
  roi: number;
  startDate: string;
  endDate: string;
}

export interface CreatorDeliverable {
  id: string;
  title: string;
  campaign: string;
  type: string;
  status: "approved" | "pending" | "revision" | "overdue";
  dueDate: string;
  submittedDate?: string;
}

export interface CreatorPayment {
  id: string;
  description: string;
  campaign: string;
  amount: number;
  status: "paid" | "pending" | "processing";
  date: string;
}

export interface EngagementQuality {
  commentRate: number;
  saveRate: number;
  shareRate: number;
  watchTimePercent?: number;
  storyCompletionRate?: number;
  overallGrade: "A" | "B" | "C" | "D";
  benchmark: string;
}

export interface PlatformStats {
  postsLast30Days: number;
  avgLikes: number;
  avgComments: number;
  growthRate30d: number;
  topContentFormat: string;
  audienceGender: string;
  audienceAge: string;
  topGeo: string;
}

export interface RecommendedCampaignFit {
  campaignId: string;
  campaignName: string;
  brand: string;
  fitScore: number;
  reason: string;
}

export interface CreatorProfileData {
  creator: Creator;
  aiSummary: string;
  engagementQuality: EngagementQuality;
  platformStats: PlatformStats;
  campaignHistory: CreatorCampaignHistory[];
  deliverables: CreatorDeliverable[];
  payments: CreatorPayment[];
  recommendedFits: RecommendedCampaignFit[];
}

const platformFormats: Record<CreatorPlatform, string> = {
  Instagram: "Reels & Stories",
  TikTok: "Short-form video",
  YouTube: "Long-form video",
  X: "Threads & posts",
  LinkedIn: "Articles & carousels",
};

function gradeFromScore(score: number): EngagementQuality["overallGrade"] {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "D";
}

function benchmarkFromScore(score: number): string {
  if (score >= 90) return "Top 10% in niche";
  if (score >= 80) return "Top 20% in niche";
  if (score >= 70) return "Above average in niche";
  return "Below niche average";
}

function generateAiSummary(creator: Creator): string {
  const riskNote =
    creator.fakeFollowerRisk === "high"
      ? "Audience audit flagged elevated bot activity — verify before large commitments."
      : creator.fakeFollowerRisk === "medium"
        ? "Minor audience anomalies detected; recommend spot-checking before hero placements."
        : "Audience authenticity is strong with consistent organic growth patterns.";

  return `${creator.name} is a ${creator.niche.toLowerCase()} creator on ${creator.platform} with ${creator.engagementRate}% engagement and a creator score of ${calculateCreatorScore(creator).totalScore}/100. ${riskNote} Best suited for ${creator.niche.includes("B2B") ? "enterprise thought-leadership and pipeline-influence campaigns" : "brand awareness and conversion-focused activations"} at ${creator.rate.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} per deliverable. Historical ROI averages ${creator.avgRoi}x across ${creator.pastCampaigns} partnerships.`;
}

function generatePlatformStats(creator: Creator): PlatformStats {
  const engagementMultiplier = creator.engagementRate / 5;
  return {
    postsLast30Days: Math.round(8 + creator.creatorScore / 15),
    avgLikes: Math.round(creator.averageViews * 0.12 * engagementMultiplier),
    avgComments: Math.round(creator.averageViews * 0.018 * engagementMultiplier),
    growthRate30d: Number((1.2 + creator.creatorScore / 50).toFixed(1)),
    topContentFormat: platformFormats[creator.platform],
    audienceGender:
      creator.niche.includes("Beauty") || creator.niche.includes("Fashion")
        ? "72% female"
        : creator.niche.includes("Gaming") || creator.niche.includes("Tech")
          ? "58% male"
          : "54% female / 46% male",
    audienceAge: "Primary: 25–34 (48%)",
    topGeo: creator.location.split(",")[1]?.trim() ?? "United States",
  };
}

function generateEngagementQuality(creator: Creator): EngagementQuality {
  const scoreResult = calculateCreatorScore(creator);
  const engagementComponent = scoreResult.components.find(
    (c) => c.id === "engagement"
  );
  const base = creator.engagementRate / 8;
  return {
    commentRate: Number((base * 1.2).toFixed(2)),
    saveRate: Number((base * 0.9).toFixed(2)),
    shareRate: Number((base * 0.6).toFixed(2)),
    watchTimePercent:
      creator.platform === "YouTube" || creator.platform === "TikTok"
        ? Math.round(55 + engagementComponent!.rawScore / 3)
        : undefined,
    storyCompletionRate:
      creator.platform === "Instagram"
        ? Math.round(62 + engagementComponent!.rawScore / 4)
        : undefined,
    overallGrade: gradeFromScore(engagementComponent?.rawScore ?? creator.creatorScore),
    benchmark: benchmarkFromScore(engagementComponent?.rawScore ?? creator.creatorScore),
  };
}

const detailedProfiles: Partial<
  Record<
    string,
    Pick<
      CreatorProfileData,
      | "campaignHistory"
      | "deliverables"
      | "payments"
      | "recommendedFits"
      | "aiSummary"
    >
  >
> = {
  "cr-001": {
    aiSummary:
      "Maya Chen is a top-tier beauty creator with exceptional audience quality (91/100) and consistent 4.8% engagement on Instagram. Her audience skews 25–34 female with strong purchase intent in skincare — ideal for product launch and UGC campaigns. Low fake-follower risk and a proven 4.2x ROI make her a reliable partner for Lumina Beauty and similar DTC brands. Recommend prioritizing for hero placements and long-term ambassador programs.",
    campaignHistory: [
      {
        id: "ch-001",
        campaignName: "Summer Glow Launch",
        brand: "Lumina Beauty",
        role: "Hero creator",
        status: "active",
        spend: 12500,
        roi: 4.6,
        startDate: "2026-05-01",
        endDate: "2026-07-31",
      },
      {
        id: "ch-002",
        campaignName: "Holiday Gift Guide",
        brand: "Lumina Beauty",
        role: "Featured creator",
        status: "completed",
        spend: 9800,
        roi: 5.2,
        startDate: "2025-11-01",
        endDate: "2025-12-31",
      },
      {
        id: "ch-003",
        campaignName: "Spring Skincare Reset",
        brand: "Glossier",
        role: "Content partner",
        status: "completed",
        spend: 8200,
        roi: 3.8,
        startDate: "2025-03-01",
        endDate: "2025-04-30",
      },
    ],
    deliverables: [
      {
        id: "dv-001",
        title: "Product review Reel — Summer Glow SPF",
        campaign: "Summer Glow Launch",
        type: "Instagram Reel",
        status: "pending",
        dueDate: "2026-06-20",
      },
      {
        id: "dv-002",
        title: "Story set (3 frames) — launch day",
        campaign: "Summer Glow Launch",
        type: "Instagram Stories",
        status: "revision",
        dueDate: "2026-06-18",
        submittedDate: "2026-06-15",
      },
      {
        id: "dv-003",
        title: "Holiday unboxing video",
        campaign: "Holiday Gift Guide",
        type: "Instagram Reel",
        status: "approved",
        dueDate: "2025-12-15",
        submittedDate: "2025-12-12",
      },
    ],
    payments: [
      {
        id: "pay-001",
        description: "Summer Glow — 50% upfront",
        campaign: "Summer Glow Launch",
        amount: 6250,
        status: "paid",
        date: "2026-05-05",
      },
      {
        id: "pay-002",
        description: "Holiday Gift Guide — final payment",
        campaign: "Holiday Gift Guide",
        amount: 9800,
        status: "paid",
        date: "2026-01-05",
      },
      {
        id: "pay-003",
        description: "Summer Glow — completion bonus",
        campaign: "Summer Glow Launch",
        amount: 3125,
        status: "pending",
        date: "2026-07-31",
      },
    ],
    recommendedFits: [
      {
        campaignId: "cp-001",
        campaignName: "Summer Glow Launch",
        brand: "Lumina Beauty",
        fitScore: 98,
        reason: "Active partner with proven conversion on same product line.",
      },
      {
        campaignId: "cp-003",
        campaignName: "CloudStack Enterprise",
        brand: "CloudStack",
        fitScore: 42,
        reason: "Audience mismatch — beauty-focused demo vs. B2B buyers.",
      },
      {
        campaignId: "cp-002",
        campaignName: "FitFlow Q2 Push",
        brand: "FitFlow App",
        fitScore: 61,
        reason: "Wellness crossover potential; secondary fit for cross-promo.",
      },
    ],
  },
  "cr-002": {
    aiSummary:
      "Jordan Blake is a high-reach TikTok fitness creator (1.2M) with outstanding 6.2% engagement and a 92/100 creator score. Content drives strong app-install behavior — past FitFlow campaigns delivered 4.8x ROI. Audience is 68% female, ages 22–34, US-based. Ideal for fitness apps, athleisure, and supplement brands. Recommend hero role in performance campaigns with CPA-based bonus structures.",
    campaignHistory: [
      {
        id: "ch-004",
        campaignName: "FitFlow Q2 Push",
        brand: "FitFlow App",
        role: "Hero creator",
        status: "active",
        spend: 28000,
        roi: 4.9,
        startDate: "2026-04-01",
        endDate: "2026-06-30",
      },
      {
        id: "ch-005",
        campaignName: "New Year Reset",
        brand: "FitFlow App",
        role: "Lead creator",
        status: "completed",
        spend: 22000,
        roi: 5.1,
        startDate: "2025-12-15",
        endDate: "2026-01-31",
      },
    ],
    deliverables: [
      {
        id: "dv-004",
        title: "60-sec app walkthrough + CTA",
        campaign: "FitFlow Q2 Push",
        type: "TikTok Video",
        status: "approved",
        dueDate: "2026-06-10",
        submittedDate: "2026-06-08",
      },
      {
        id: "dv-005",
        title: "3-part workout series",
        campaign: "FitFlow Q2 Push",
        type: "TikTok Series",
        status: "pending",
        dueDate: "2026-06-25",
      },
    ],
    payments: [
      {
        id: "pay-004",
        description: "FitFlow Q2 — milestone 1",
        campaign: "FitFlow Q2 Push",
        amount: 14000,
        status: "paid",
        date: "2026-04-10",
      },
      {
        id: "pay-005",
        description: "FitFlow Q2 — milestone 2",
        campaign: "FitFlow Q2 Push",
        amount: 14000,
        status: "processing",
        date: "2026-06-30",
      },
    ],
    recommendedFits: [
      {
        campaignId: "cp-002",
        campaignName: "FitFlow Q2 Push",
        brand: "FitFlow App",
        fitScore: 99,
        reason: "Active hero creator with highest ROI in campaign roster.",
      },
      {
        campaignId: "cp-001",
        campaignName: "Summer Glow Launch",
        brand: "Lumina Beauty",
        fitScore: 55,
        reason: "Wellness crossover; secondary fit for wellness-beauty angle.",
      },
    ],
  },
};

function generateCampaignHistory(creator: Creator): CreatorCampaignHistory[] {
  if (creator.pastCampaigns === 0) return [];

  const brands = ["Lumina Beauty", "FitFlow App", "CloudStack", "PixelPlay"];
  const campaigns = [
    "Summer Glow Launch",
    "FitFlow Q2 Push",
    "Brand Awareness Q1",
    "Product Launch Series",
  ];

  return Array.from({ length: Math.min(creator.pastCampaigns, 3) }, (_, i) => ({
    id: `ch-gen-${creator.id}-${i}`,
    campaignName: campaigns[i % campaigns.length],
    brand: brands[i % brands.length],
    role: i === 0 ? "Content partner" : "Featured creator",
    status: i === 0 && creator.status === "active" ? ("active" as const) : ("completed" as const),
    spend: Math.round(creator.rate * (1.5 + i * 0.3)),
    roi: Number((creator.avgRoi + (i * 0.1 - 0.1)).toFixed(1)),
    startDate: `2025-${String(10 - i).padStart(2, "0")}-01`,
    endDate: `2025-${String(11 - i).padStart(2, "0")}-30`,
  }));
}

function generateDeliverables(creator: Creator): CreatorDeliverable[] {
  if (creator.status === "archived" || creator.pastCampaigns === 0) return [];

  const types: Record<CreatorPlatform, string> = {
    Instagram: "Instagram Reel",
    TikTok: "TikTok Video",
    YouTube: "YouTube Integration",
    X: "X Thread",
    LinkedIn: "LinkedIn Post",
  };

  return [
    {
      id: `dv-gen-${creator.id}-1`,
      title: `${creator.niche.split(" ")[0]} brand integration`,
      campaign: "Summer Glow Launch",
      type: types[creator.platform],
      status: creator.status === "prospect" ? "pending" : "approved",
      dueDate: "2026-06-22",
      submittedDate: creator.status === "active" ? "2026-06-14" : undefined,
    },
    {
      id: `dv-gen-${creator.id}-2`,
      title: "Follow-up content piece",
      campaign: "FitFlow Q2 Push",
      type: types[creator.platform],
      status: "pending",
      dueDate: "2026-06-28",
    },
  ];
}

function generatePayments(creator: Creator): CreatorPayment[] {
  if (creator.pastCampaigns === 0) return [];

  return [
    {
      id: `pay-gen-${creator.id}-1`,
      description: "Campaign upfront — 50%",
      campaign: "Summer Glow Launch",
      amount: Math.round(creator.rate * 1.2),
      status: "paid",
      date: "2026-05-01",
    },
    {
      id: `pay-gen-${creator.id}-2`,
      description: "Completion payment",
      campaign: "Summer Glow Launch",
      amount: Math.round(creator.rate * 1.2),
      status: creator.status === "prospect" ? "pending" : "processing",
      date: "2026-07-15",
    },
  ];
}

function generateRecommendedFits(creator: Creator): RecommendedCampaignFit[] {
  const fits: RecommendedCampaignFit[] = [
    {
      campaignId: "cp-001",
      campaignName: "Summer Glow Launch",
      brand: "Lumina Beauty",
      fitScore: creator.niche.includes("Beauty") || creator.niche.includes("Lifestyle") ? 92 : 45,
      reason:
        creator.niche.includes("Beauty")
          ? "Strong niche alignment with beauty/skincare audience."
          : "Limited audience overlap with beauty-focused campaign.",
    },
    {
      campaignId: "cp-002",
      campaignName: "FitFlow Q2 Push",
      brand: "FitFlow App",
      fitScore: creator.niche.includes("Fitness") || creator.niche.includes("Wellness") ? 95 : 52,
      reason:
        creator.niche.includes("Fitness")
          ? "Proven fitness audience with high app-install intent."
          : "Moderate wellness crossover potential.",
    },
    {
      campaignId: "cp-003",
      campaignName: "CloudStack Enterprise",
      brand: "CloudStack",
      fitScore: creator.niche.includes("B2B") || creator.niche.includes("SaaS") || creator.niche.includes("DevOps") ? 94 : 38,
      reason:
        creator.platform === "LinkedIn" || creator.niche.includes("B2B")
          ? "Decision-maker audience ideal for B2B SaaS campaigns."
          : "B2B buyer concentration too low for enterprise campaign.",
    },
  ];

  return fits.sort((a, b) => b.fitScore - a.fitScore);
}

export function getCreatorById(id: string): Creator | undefined {
  return creators.find((c) => c.id === id);
}

export function getCreatorProfile(id: string): CreatorProfileData | undefined {
  const creator = getCreatorById(id);
  if (!creator) return undefined;

  const detailed = detailedProfiles[id];

  return {
    creator,
    aiSummary: detailed?.aiSummary ?? generateAiSummary(creator),
    engagementQuality: generateEngagementQuality(creator),
    platformStats: generatePlatformStats(creator),
    campaignHistory:
      detailed?.campaignHistory ?? generateCampaignHistory(creator),
    deliverables: detailed?.deliverables ?? generateDeliverables(creator),
    payments: detailed?.payments ?? generatePayments(creator),
    recommendedFits:
      detailed?.recommendedFits ?? generateRecommendedFits(creator),
  };
}

export function getRiskAnalysis(risk: FakeFollowerRisk) {
  const config = {
    low: {
      score: "2–8%",
      label: "Authentic audience",
      description:
        "Follower audit shows consistent growth velocity, real engagement patterns, and low bot indicators.",
      color: "text-emerald-600",
      barWidth: 12,
    },
    medium: {
      score: "12–22%",
      label: "Minor anomalies",
      description:
        "Some inactive or suspicious accounts detected. Recommend manual review before large budget allocation.",
      color: "text-amber-600",
      barWidth: 35,
    },
    high: {
      score: "28%+",
      label: "Elevated risk",
      description:
        "Significant bot activity or purchased followers detected. Not recommended for performance campaigns without re-audit.",
      color: "text-red-600",
      barWidth: 62,
    },
  };
  return config[risk];
}
