export type CreatorStatus = "active" | "prospect" | "paused" | "archived";
export type CampaignStatus = "draft" | "active" | "paused" | "completed";
export type PerformanceStatus =
  | "exceeding"
  | "on_track"
  | "at_risk"
  | "underperforming"
  | "pending";
export type PipelineStage =
  | "outreach"
  | "negotiation"
  | "contract"
  | "content"
  | "live"
  | "paid";

export type CreatorPlatform =
  | "Instagram"
  | "TikTok"
  | "YouTube"
  | "X"
  | "LinkedIn";

export type FakeFollowerRisk = "low" | "medium" | "high";

export interface Creator {
  id: string;
  name: string;
  handle: string;
  platform: CreatorPlatform;
  niche: string;
  location: string;
  audienceSize: number;
  engagementRate: number;
  averageViews: number;
  audienceQualityScore: number;
  fakeFollowerRisk: FakeFollowerRisk;
  creatorScore: number;
  rate: number;
  status: CreatorStatus;
  email: string;
  lastContact: string;
  bio: string;
  avatarColor: string;
  pastCampaigns: number;
  avgRoi: number;
}

export interface Campaign {
  id: string;
  name: string;
  brand: string;
  goal: string;
  budget: number;
  startDate: string;
  endDate: string;
  status: CampaignStatus;
  assignedCreators: number;
  deliverablesTotal: number;
  deliverablesCompleted: number;
  spent: number;
  revenue: number;
  roi: number;
  performanceStatus: PerformanceStatus;
}

export interface PipelineDeal {
  id: string;
  creatorName: string;
  creatorHandle: string;
  campaign: string;
  stage: PipelineStage;
  value: number;
  probability: number;
  dueDate: string;
  avatarColor: string;
}

export interface ActivityItem {
  id: string;
  type: "email" | "contract" | "content" | "payment" | "ai";
  title: string;
  description: string;
  timestamp: string;
  creator?: string;
}

export interface AnalyticsMetric {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down" | "neutral";
}

export const creators: Creator[] = [
  {
    id: "cr-001",
    name: "Maya Chen",
    handle: "@mayacreates",
    platform: "Instagram",
    niche: "Beauty & Skincare",
    location: "Los Angeles, CA",
    audienceSize: 482000,
    engagementRate: 4.8,
    averageViews: 62000,
    audienceQualityScore: 91,
    fakeFollowerRisk: "low",
    creatorScore: 88,
    rate: 4500,
    status: "active",
    email: "maya@creators.co",
    lastContact: "2026-06-14",
    bio: "Clean beauty advocate. Partnered with Sephora, Glossier, and Lumina Beauty.",
    avatarColor: "bg-violet-500",
    pastCampaigns: 14,
    avgRoi: 4.2,
  },
  {
    id: "cr-002",
    name: "Jordan Blake",
    handle: "@jblakefit",
    platform: "TikTok",
    niche: "Fitness & Wellness",
    location: "Austin, TX",
    audienceSize: 1200000,
    engagementRate: 6.2,
    averageViews: 340000,
    audienceQualityScore: 87,
    fakeFollowerRisk: "low",
    creatorScore: 92,
    rate: 8500,
    status: "active",
    email: "jordan@fitmail.com",
    lastContact: "2026-06-13",
    bio: "Certified trainer. 1.2M community focused on accessible home workouts.",
    avatarColor: "bg-emerald-500",
    pastCampaigns: 22,
    avgRoi: 4.8,
  },
  {
    id: "cr-003",
    name: "Sofia Rivera",
    handle: "@sofiarivera",
    platform: "YouTube",
    niche: "Tech Reviews",
    location: "San Francisco, CA",
    audienceSize: 890000,
    engagementRate: 3.9,
    averageViews: 185000,
    audienceQualityScore: 84,
    fakeFollowerRisk: "low",
    creatorScore: 85,
    rate: 12000,
    status: "prospect",
    email: "sofia@techtube.io",
    lastContact: "2026-06-10",
    bio: "In-depth gadget reviews and SaaS tool breakdowns for prosumer audience.",
    avatarColor: "bg-blue-500",
    pastCampaigns: 9,
    avgRoi: 3.6,
  },
  {
    id: "cr-004",
    name: "Alex Kim",
    handle: "@alexkimdev",
    platform: "LinkedIn",
    niche: "B2B SaaS",
    location: "New York, NY",
    audienceSize: 156000,
    engagementRate: 5.1,
    averageViews: 42000,
    audienceQualityScore: 94,
    fakeFollowerRisk: "low",
    creatorScore: 90,
    rate: 3200,
    status: "active",
    email: "alex@b2bcreator.com",
    lastContact: "2026-06-15",
    bio: "Former PM turned creator. Audience is 78% decision-makers at mid-market SaaS.",
    avatarColor: "bg-indigo-500",
    pastCampaigns: 11,
    avgRoi: 5.4,
  },
  {
    id: "cr-005",
    name: "Taylor Brooks",
    handle: "@taylorstreams",
    platform: "X",
    niche: "Gaming & Esports",
    location: "Seattle, WA",
    audienceSize: 320000,
    engagementRate: 4.1,
    averageViews: 58000,
    audienceQualityScore: 72,
    fakeFollowerRisk: "medium",
    creatorScore: 76,
    rate: 2800,
    status: "paused",
    email: "taylor@gaming.io",
    lastContact: "2026-05-28",
    bio: "Esports analyst and live-event commentator. Strong Gen Z gaming audience.",
    avatarColor: "bg-purple-500",
    pastCampaigns: 8,
    avgRoi: 2.9,
  },
  {
    id: "cr-006",
    name: "Priya Patel",
    handle: "@priyaeats",
    platform: "Instagram",
    niche: "Food & Lifestyle",
    location: "Chicago, IL",
    audienceSize: 675000,
    engagementRate: 5.6,
    averageViews: 89000,
    audienceQualityScore: 89,
    fakeFollowerRisk: "low",
    creatorScore: 86,
    rate: 5200,
    status: "prospect",
    email: "priya@foodcreators.com",
    lastContact: "2026-06-12",
    bio: "Plant-forward recipes and restaurant guides. Midwest-focused foodie community.",
    avatarColor: "bg-orange-500",
    pastCampaigns: 6,
    avgRoi: 3.8,
  },
  {
    id: "cr-007",
    name: "Nina Ortiz",
    handle: "@ninaortiz",
    platform: "TikTok",
    niche: "Fitness & Wellness",
    location: "Miami, FL",
    audienceSize: 540000,
    engagementRate: 7.8,
    averageViews: 210000,
    audienceQualityScore: 86,
    fakeFollowerRisk: "low",
    creatorScore: 89,
    rate: 4800,
    status: "prospect",
    email: "nina@fitlife.co",
    lastContact: "2026-06-11",
    bio: "HIIT and mobility content. 68% female audience, ages 22–34.",
    avatarColor: "bg-pink-500",
    pastCampaigns: 5,
    avgRoi: 4.1,
  },
  {
    id: "cr-008",
    name: "Chris Wu",
    handle: "@chriswutravels",
    platform: "X",
    niche: "Travel & Adventure",
    location: "Denver, CO",
    audienceSize: 198000,
    engagementRate: 3.4,
    averageViews: 31000,
    audienceQualityScore: 81,
    fakeFollowerRisk: "low",
    creatorScore: 79,
    rate: 2200,
    status: "active",
    email: "chris@wanderlust.io",
    lastContact: "2026-06-09",
    bio: "Budget luxury travel tips. Strong engagement on destination threads.",
    avatarColor: "bg-cyan-500",
    pastCampaigns: 7,
    avgRoi: 3.2,
  },
  {
    id: "cr-009",
    name: "Elena Vasquez",
    handle: "@elenavstyle",
    platform: "Instagram",
    niche: "Fashion & Apparel",
    location: "New York, NY",
    audienceSize: 920000,
    engagementRate: 3.2,
    averageViews: 74000,
    audienceQualityScore: 78,
    fakeFollowerRisk: "medium",
    creatorScore: 82,
    rate: 7800,
    status: "active",
    email: "elena@stylehouse.co",
    lastContact: "2026-06-08",
    bio: "Sustainable fashion and capsule wardrobe content for urban professionals.",
    avatarColor: "bg-rose-500",
    pastCampaigns: 18,
    avgRoi: 3.9,
  },
  {
    id: "cr-010",
    name: "Marcus Webb",
    handle: "@marcuswebbauto",
    platform: "YouTube",
    niche: "Automotive",
    location: "Detroit, MI",
    audienceSize: 620000,
    engagementRate: 4.5,
    averageViews: 142000,
    audienceQualityScore: 85,
    fakeFollowerRisk: "low",
    creatorScore: 84,
    rate: 9500,
    status: "active",
    email: "marcus@autoreview.tv",
    lastContact: "2026-06-07",
    bio: "EV comparisons and long-form test drives. Male-skewing 25–44 demo.",
    avatarColor: "bg-slate-600",
    pastCampaigns: 12,
    avgRoi: 3.4,
  },
  {
    id: "cr-011",
    name: "Rachel Foster",
    handle: "@rachelfosterhr",
    platform: "LinkedIn",
    niche: "HR & Leadership",
    location: "Boston, MA",
    audienceSize: 89000,
    engagementRate: 6.8,
    averageViews: 28000,
    audienceQualityScore: 92,
    fakeFollowerRisk: "low",
    creatorScore: 87,
    rate: 2800,
    status: "prospect",
    email: "rachel@leadershiplab.co",
    lastContact: "2026-06-06",
    bio: "CHRO advisor. Content on people ops, culture, and remote team building.",
    avatarColor: "bg-teal-600",
    pastCampaigns: 4,
    avgRoi: 4.9,
  },
  {
    id: "cr-012",
    name: "Kai Tanaka",
    handle: "@kaitanaka",
    platform: "TikTok",
    niche: "Comedy & Entertainment",
    location: "Los Angeles, CA",
    audienceSize: 2100000,
    engagementRate: 8.4,
    averageViews: 520000,
    audienceQualityScore: 83,
    fakeFollowerRisk: "medium",
    creatorScore: 91,
    rate: 15000,
    status: "active",
    email: "kai@viralcontent.co",
    lastContact: "2026-06-05",
    bio: "Sketch comedy and brand-safe humor. Top 1% TikTok engagement in category.",
    avatarColor: "bg-yellow-500",
    pastCampaigns: 16,
    avgRoi: 5.1,
  },
  {
    id: "cr-013",
    name: "Amira Hassan",
    handle: "@amirahassan",
    platform: "X",
    niche: "News & Commentary",
    location: "Washington, DC",
    audienceSize: 445000,
    engagementRate: 2.8,
    averageViews: 95000,
    audienceQualityScore: 88,
    fakeFollowerRisk: "low",
    creatorScore: 83,
    rate: 3500,
    status: "active",
    email: "amira@mediawatch.co",
    lastContact: "2026-06-04",
    bio: "Policy and media analysis. Highly cited in B2B and nonprofit circles.",
    avatarColor: "bg-red-500",
    pastCampaigns: 10,
    avgRoi: 3.7,
  },
  {
    id: "cr-014",
    name: "Lena Hoff",
    handle: "@lenahoff",
    platform: "YouTube",
    niche: "Education & Productivity",
    location: "Berlin, DE",
    audienceSize: 380000,
    engagementRate: 5.9,
    averageViews: 98000,
    audienceQualityScore: 90,
    fakeFollowerRisk: "low",
    creatorScore: 88,
    rate: 6500,
    status: "prospect",
    email: "lena@studysmart.eu",
    lastContact: "2026-06-03",
    bio: "Study techniques and productivity systems. Global English-speaking student base.",
    avatarColor: "bg-amber-600",
    pastCampaigns: 7,
    avgRoi: 4.0,
  },
  {
    id: "cr-015",
    name: "David Okonkwo",
    handle: "@davidokonkwo",
    platform: "LinkedIn",
    niche: "DevOps & Cloud",
    location: "London, UK",
    audienceSize: 72000,
    engagementRate: 7.2,
    averageViews: 19000,
    audienceQualityScore: 95,
    fakeFollowerRisk: "low",
    creatorScore: 91,
    rate: 2400,
    status: "active",
    email: "david@cloudnative.dev",
    lastContact: "2026-06-02",
    bio: "Staff engineer sharing cloud architecture patterns. Audience is 82% ICs and EMs.",
    avatarColor: "bg-sky-600",
    pastCampaigns: 6,
    avgRoi: 5.8,
  },
  {
    id: "cr-016",
    name: "James Liu",
    handle: "@jamesliucrypto",
    platform: "X",
    niche: "Finance & Web3",
    location: "Singapore",
    audienceSize: 275000,
    engagementRate: 3.1,
    averageViews: 44000,
    audienceQualityScore: 65,
    fakeFollowerRisk: "high",
    creatorScore: 68,
    rate: 4000,
    status: "archived",
    email: "james@blockchaindaily.io",
    lastContact: "2026-04-15",
    bio: "Crypto market analysis. Elevated bot activity detected in follower audit.",
    avatarColor: "bg-zinc-600",
    pastCampaigns: 3,
    avgRoi: 1.8,
  },
  {
    id: "cr-017",
    name: "Dani Moore",
    handle: "@danimoore",
    platform: "Instagram",
    niche: "Travel & Adventure",
    location: "Portland, OR",
    audienceSize: 310000,
    engagementRate: 6.1,
    averageViews: 48000,
    audienceQualityScore: 88,
    fakeFollowerRisk: "low",
    creatorScore: 84,
    rate: 3800,
    status: "active",
    email: "dani@roamfree.co",
    lastContact: "2026-06-01",
    bio: "Solo female travel and eco-tourism. Strong story-view completion rates.",
    avatarColor: "bg-lime-600",
    pastCampaigns: 9,
    avgRoi: 4.3,
  },
  {
    id: "cr-018",
    name: "Riley Chen",
    handle: "@rileychenfinance",
    platform: "TikTok",
    niche: "Personal Finance",
    location: "Toronto, ON",
    audienceSize: 780000,
    engagementRate: 5.4,
    averageViews: 165000,
    audienceQualityScore: 86,
    fakeFollowerRisk: "low",
    creatorScore: 87,
    rate: 6200,
    status: "prospect",
    email: "riley@moneywise.ca",
    lastContact: "2026-05-30",
    bio: "Gen Z financial literacy. Explains investing and budgeting in 60 seconds.",
    avatarColor: "bg-green-600",
    pastCampaigns: 4,
    avgRoi: 4.5,
  },
];

export const campaigns: Campaign[] = [
  {
    id: "cp-001",
    name: "Summer Glow Launch",
    brand: "Lumina Beauty",
    goal: "Brand awareness + product launch",
    budget: 85000,
    startDate: "2026-05-01",
    endDate: "2026-07-31",
    status: "active",
    assignedCreators: 12,
    deliverablesTotal: 36,
    deliverablesCompleted: 22,
    spent: 52300,
    revenue: 167360,
    roi: 3.2,
    performanceStatus: "on_track",
  },
  {
    id: "cp-002",
    name: "FitFlow Q2 Push",
    brand: "FitFlow App",
    goal: "App installs & subscriptions",
    budget: 120000,
    startDate: "2026-04-01",
    endDate: "2026-06-30",
    status: "active",
    assignedCreators: 18,
    deliverablesTotal: 54,
    deliverablesCompleted: 41,
    spent: 78400,
    revenue: 321440,
    roi: 4.1,
    performanceStatus: "exceeding",
  },
  {
    id: "cp-003",
    name: "CloudStack Enterprise",
    brand: "CloudStack",
    goal: "B2B thought leadership & pipeline",
    budget: 45000,
    startDate: "2026-07-01",
    endDate: "2026-09-30",
    status: "draft",
    assignedCreators: 0,
    deliverablesTotal: 0,
    deliverablesCompleted: 0,
    spent: 0,
    revenue: 0,
    roi: 0,
    performanceStatus: "pending",
  },
  {
    id: "cp-004",
    name: "GameNight Series",
    brand: "PixelPlay",
    goal: "Gaming sponsorships & live streams",
    budget: 60000,
    startDate: "2026-03-01",
    endDate: "2026-05-31",
    status: "paused",
    assignedCreators: 8,
    deliverablesTotal: 24,
    deliverablesCompleted: 11,
    spent: 22100,
    revenue: 53040,
    roi: 2.4,
    performanceStatus: "underperforming",
  },
  {
    id: "cp-005",
    name: "Holiday Gift Guide",
    brand: "Lumina Beauty",
    goal: "Holiday sales conversion",
    budget: 95000,
    startDate: "2025-11-01",
    endDate: "2025-12-31",
    status: "completed",
    assignedCreators: 24,
    deliverablesTotal: 72,
    deliverablesCompleted: 72,
    spent: 91200,
    revenue: 528960,
    roi: 5.8,
    performanceStatus: "exceeding",
  },
  {
    id: "cp-006",
    name: "NovaPay Creator Push",
    brand: "NovaPay",
    goal: "Fintech app sign-ups (Gen Z)",
    budget: 72000,
    startDate: "2026-05-15",
    endDate: "2026-08-15",
    status: "active",
    assignedCreators: 10,
    deliverablesTotal: 30,
    deliverablesCompleted: 14,
    spent: 38600,
    revenue: 104820,
    roi: 2.7,
    performanceStatus: "at_risk",
  },
  {
    id: "cp-007",
    name: "EcoHome Spring",
    brand: "EcoHome",
    goal: "Sustainable home product awareness",
    budget: 55000,
    startDate: "2026-06-01",
    endDate: "2026-08-31",
    status: "active",
    assignedCreators: 9,
    deliverablesTotal: 27,
    deliverablesCompleted: 8,
    spent: 18200,
    revenue: 50960,
    roi: 2.8,
    performanceStatus: "on_track",
  },
];

export const pipelineDeals: PipelineDeal[] = [
  {
    id: "pd-001",
    creatorName: "Maya Chen",
    creatorHandle: "@mayacreates",
    campaign: "Summer Glow Launch",
    stage: "content",
    value: 12500,
    probability: 90,
    dueDate: "2026-06-20",
    avatarColor: "bg-violet-500",
  },
  {
    id: "pd-002",
    creatorName: "Jordan Blake",
    creatorHandle: "@jblakefit",
    campaign: "FitFlow Q2 Push",
    stage: "live",
    value: 28000,
    probability: 95,
    dueDate: "2026-06-18",
    avatarColor: "bg-emerald-500",
  },
  {
    id: "pd-003",
    creatorName: "Sofia Rivera",
    creatorHandle: "@sofiarivera",
    campaign: "CloudStack Enterprise",
    stage: "negotiation",
    value: 18000,
    probability: 55,
    dueDate: "2026-06-25",
    avatarColor: "bg-blue-500",
  },
  {
    id: "pd-004",
    creatorName: "Alex Kim",
    creatorHandle: "@alexkimdev",
    campaign: "CloudStack Enterprise",
    stage: "contract",
    value: 8500,
    probability: 75,
    dueDate: "2026-06-22",
    avatarColor: "bg-indigo-500",
  },
  {
    id: "pd-005",
    creatorName: "Priya Patel",
    creatorHandle: "@priyaeats",
    campaign: "Summer Glow Launch",
    stage: "outreach",
    value: 9500,
    probability: 30,
    dueDate: "2026-06-28",
    avatarColor: "bg-orange-500",
  },
  {
    id: "pd-006",
    creatorName: "Taylor Brooks",
    creatorHandle: "@taylorstreams",
    campaign: "GameNight Series",
    stage: "paid",
    value: 15000,
    probability: 100,
    dueDate: "2026-06-10",
    avatarColor: "bg-purple-500",
  },
  {
    id: "pd-007",
    creatorName: "Nina Ortiz",
    creatorHandle: "@ninaortiz",
    campaign: "FitFlow Q2 Push",
    stage: "outreach",
    value: 7200,
    probability: 25,
    dueDate: "2026-06-30",
    avatarColor: "bg-pink-500",
  },
  {
    id: "pd-008",
    creatorName: "Chris Wu",
    creatorHandle: "@chriswutravels",
    campaign: "Summer Glow Launch",
    stage: "negotiation",
    value: 11000,
    probability: 60,
    dueDate: "2026-06-24",
    avatarColor: "bg-cyan-500",
  },
];

export const recentActivity: ActivityItem[] = [
  {
    id: "act-001",
    type: "ai",
    title: "AI matched 3 creators for CloudStack",
    description: "High-fit B2B creators identified based on audience demographics",
    timestamp: "2 hours ago",
    creator: "AI Workspace",
  },
  {
    id: "act-002",
    type: "contract",
    title: "Contract signed with Alex Kim",
    description: "CloudStack Enterprise — $8,500 deal value",
    timestamp: "4 hours ago",
    creator: "Alex Kim",
  },
  {
    id: "act-003",
    type: "content",
    title: "Content submitted by Maya Chen",
    description: "Summer Glow Launch — Reel draft ready for review",
    timestamp: "6 hours ago",
    creator: "Maya Chen",
  },
  {
    id: "act-004",
    type: "email",
    title: "Outreach sent to Priya Patel",
    description: "Personalized pitch for Summer Glow Launch campaign",
    timestamp: "Yesterday",
    creator: "Priya Patel",
  },
  {
    id: "act-005",
    type: "payment",
    title: "Payment processed for Taylor Brooks",
    description: "GameNight Series — $15,000 final payment",
    timestamp: "Yesterday",
    creator: "Taylor Brooks",
  },
];

export const dashboardStats = {
  totalCreators: 248,
  activeCampaigns: 7,
  pendingDeliverables: 34,
  totalCampaignSpend: 244000,
  projectedRoi: 4.2,
  avgCreatorScore: 82,
  creatorsChange: 12.4,
  campaignsChange: 2,
  deliverablesChange: -8.3,
  spendChange: 14.2,
  projectedRoiChange: 0.6,
  creatorScoreChange: 3.2,
};

export interface CampaignPerformanceWeek {
  week: string;
  spend: number;
  impressions: number;
  conversions: number;
}

export const campaignPerformanceOverview: CampaignPerformanceWeek[] = [
  { week: "May 19", spend: 18200, impressions: 820000, conversions: 1240 },
  { week: "May 26", spend: 21400, impressions: 940000, conversions: 1580 },
  { week: "Jun 2", spend: 24800, impressions: 1100000, conversions: 1820 },
  { week: "Jun 9", spend: 27600, impressions: 1280000, conversions: 2100 },
  { week: "Jun 16", spend: 31200, impressions: 1450000, conversions: 2380 },
];

export interface PipelineHealthStage {
  stage: string;
  count: number;
  health: "healthy" | "warning" | "critical";
  avgDays: number;
}

export const creatorPipelineHealth: PipelineHealthStage[] = [
  { stage: "Outreach", count: 42, health: "healthy", avgDays: 3 },
  { stage: "Negotiation", count: 28, health: "warning", avgDays: 8 },
  { stage: "Contract", count: 19, health: "healthy", avgDays: 5 },
  { stage: "Content", count: 34, health: "warning", avgDays: 12 },
  { stage: "Live", count: 22, health: "healthy", avgDays: 2 },
  { stage: "Paid", count: 87, health: "healthy", avgDays: 1 },
];

export interface CreatorSegment {
  segment: string;
  creators: number;
  avgScore: number;
  avgRoi: number;
  totalSpend: number;
  color: string;
}

export const topCreatorSegments: CreatorSegment[] = [
  {
    segment: "Beauty & Skincare",
    creators: 58,
    avgScore: 86,
    avgRoi: 4.1,
    totalSpend: 68000,
    color: "bg-violet-500",
  },
  {
    segment: "Fitness & Wellness",
    creators: 44,
    avgScore: 84,
    avgRoi: 4.6,
    totalSpend: 92000,
    color: "bg-emerald-500",
  },
  {
    segment: "B2B SaaS",
    creators: 31,
    avgScore: 88,
    avgRoi: 5.2,
    totalSpend: 34000,
    color: "bg-indigo-500",
  },
  {
    segment: "Food & Lifestyle",
    creators: 37,
    avgScore: 79,
    avgRoi: 3.4,
    totalSpend: 28000,
    color: "bg-orange-500",
  },
  {
    segment: "Gaming",
    creators: 26,
    avgScore: 77,
    avgRoi: 2.9,
    totalSpend: 22000,
    color: "bg-purple-500",
  },
];

export interface DeliverableAtRisk {
  id: string;
  creatorName: string;
  creatorHandle: string;
  campaign: string;
  deliverable: string;
  dueDate: string;
  daysOverdue: number;
  riskLevel: "high" | "medium" | "low";
  avatarColor: string;
}

export const deliverablesAtRisk: DeliverableAtRisk[] = [
  {
    id: "del-001",
    creatorName: "Taylor Brooks",
    creatorHandle: "@taylorstreams",
    campaign: "GameNight Series",
    deliverable: "Sponsored stream — 2hr gameplay",
    dueDate: "2026-06-10",
    daysOverdue: 6,
    riskLevel: "high",
    avatarColor: "bg-purple-500",
  },
  {
    id: "del-002",
    creatorName: "Chris Wu",
    creatorHandle: "@chriswutravels",
    campaign: "Summer Glow Launch",
    deliverable: "Instagram Reel + Story set",
    dueDate: "2026-06-14",
    daysOverdue: 2,
    riskLevel: "high",
    avatarColor: "bg-cyan-500",
  },
  {
    id: "del-003",
    creatorName: "Maya Chen",
    creatorHandle: "@mayacreates",
    campaign: "Summer Glow Launch",
    deliverable: "Product review video (final cut)",
    dueDate: "2026-06-20",
    daysOverdue: 0,
    riskLevel: "medium",
    avatarColor: "bg-violet-500",
  },
  {
    id: "del-004",
    creatorName: "Nina Ortiz",
    creatorHandle: "@ninaortiz",
    campaign: "FitFlow Q2 Push",
    deliverable: "TikTok integration — 3 posts",
    dueDate: "2026-06-18",
    daysOverdue: 0,
    riskLevel: "medium",
    avatarColor: "bg-pink-500",
  },
  {
    id: "del-005",
    creatorName: "Jordan Blake",
    creatorHandle: "@jblakefit",
    campaign: "FitFlow Q2 Push",
    deliverable: "Workout demo + app walkthrough",
    dueDate: "2026-06-22",
    daysOverdue: 0,
    riskLevel: "low",
    avatarColor: "bg-emerald-500",
  },
];

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: "High" | "Medium" | "Low";
  type: "opportunity" | "action" | "alert";
  action: string;
  metric?: string;
}

export const aiRecommendations: AIRecommendation[] = [
  {
    id: "ai-001",
    title: "Expand FitFlow to micro-influencers",
    description:
      "23 micro-creators (10K–50K followers) show 2.3× higher engagement in your 25–34 fitness demo. Estimated +$48K attributed revenue.",
    impact: "High",
    type: "opportunity",
    action: "View matches",
    metric: "+$48K est. revenue",
  },
  {
    id: "ai-002",
    title: "Re-engage 5 high-ROI paused creators",
    description:
      "Creators with past ROI above 4x haven't been contacted in 60+ days. Personalized outreach drafts are ready for review.",
    impact: "Medium",
    type: "action",
    action: "Draft outreach",
    metric: "5 creators",
  },
  {
    id: "ai-003",
    title: "Budget reallocation needed",
    description:
      "Summer Glow Launch is 62% spent with 6 weeks remaining. Shifting $12K from paused GameNight Series prevents overspend.",
    impact: "High",
    type: "alert",
    action: "Review budget",
    metric: "$12K at risk",
  },
  {
    id: "ai-004",
    title: "Prioritize B2B SaaS segment",
    description:
      "LinkedIn creators in B2B SaaS deliver 5.2x avg ROI — highest of any segment. CloudStack campaign has 3 unmatched fits.",
    impact: "High",
    type: "opportunity",
    action: "Open matches",
    metric: "5.2x avg ROI",
  },
];

export const pipelineStages: { id: PipelineStage; label: string; color: string }[] = [
  { id: "outreach", label: "Outreach", color: "bg-slate-400" },
  { id: "negotiation", label: "Negotiation", color: "bg-blue-500" },
  { id: "contract", label: "Contract", color: "bg-violet-500" },
  { id: "content", label: "Content", color: "bg-amber-500" },
  { id: "live", label: "Live", color: "bg-emerald-500" },
  { id: "paid", label: "Paid", color: "bg-green-600" },
];

export const aiSuggestions = [
  {
    id: "ai-001",
    title: "Expand FitFlow to micro-influencers",
    description:
      "AI analysis shows 23 micro-creators (10K–50K) with 2.3× higher engagement in your target demo.",
    impact: "High",
    type: "opportunity",
  },
  {
    id: "ai-002",
    title: "Re-engage paused creators",
    description:
      "5 creators with past ROI > 4x haven't been contacted in 60+ days. Draft outreach ready.",
    impact: "Medium",
    type: "action",
  },
  {
    id: "ai-003",
    title: "Budget reallocation alert",
    description:
      "Summer Glow Launch is 62% spent with 6 weeks remaining. Consider shifting $12K from GameNight.",
    impact: "High",
    type: "alert",
  },
];

export const analyticsData = {
  overview: [
    { label: "Total Reach", value: "12.4M", change: 22.3, trend: "up" as const },
    { label: "Engagement Rate", value: "5.2%", change: 0.8, trend: "up" as const },
    { label: "Cost per Acquisition", value: "$18.40", change: -12.1, trend: "up" as const },
    { label: "Campaign ROI", value: "3.8x", change: 0.4, trend: "up" as const },
  ],
  platformBreakdown: [
    { platform: "Instagram", spend: 142000, reach: 4200000, roi: 3.6 },
    { platform: "TikTok", spend: 98000, reach: 5100000, roi: 4.2 },
    { platform: "YouTube", spend: 76000, reach: 1800000, roi: 3.1 },
    { platform: "LinkedIn", spend: 34000, reach: 890000, roi: 5.4 },
    { platform: "Twitch", spend: 28000, reach: 650000, roi: 2.8 },
  ],
  monthlyPerformance: [
    { month: "Jan", spend: 42000, revenue: 128000 },
    { month: "Feb", spend: 38000, revenue: 142000 },
    { month: "Mar", spend: 55000, revenue: 168000 },
    { month: "Apr", spend: 62000, revenue: 195000 },
    { month: "May", spend: 78000, revenue: 248000 },
    { month: "Jun", spend: 85000, revenue: 272000 },
  ],
};
