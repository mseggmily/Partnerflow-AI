import type { Creator, FakeFollowerRisk } from "./mock-data";

export type ScoreTier =
  | "priority_partner"
  | "strong_fit"
  | "test_campaign"
  | "low_priority";

export interface ScoreComponent {
  id: string;
  label: string;
  weight: number;
  weightLabel: string;
  rawScore: number;
  weightedScore: number;
  explanation: string;
}

export interface CreatorScoreResult {
  totalScore: number;
  tier: ScoreTier;
  tierLabel: string;
  components: ScoreComponent[];
  summary: string;
}

export const SCORE_WEIGHTS = {
  engagementQuality: 0.3,
  audienceFit: 0.25,
  pastPerformance: 0.2,
  fakeFollowerSafety: 0.15,
  reliability: 0.1,
} as const;

export const TIER_CONFIG: Record<
  ScoreTier,
  { label: string; min: number; className: string; description: string }
> = {
  priority_partner: {
    label: "Priority Partner",
    min: 90,
    className: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30",
    description: "Top-tier creator — prioritize for hero placements and long-term partnerships.",
  },
  strong_fit: {
    label: "Strong Fit",
    min: 75,
    className: "bg-violet-500/15 text-violet-400 ring-violet-500/30",
    description: "Reliable partner with strong metrics — suitable for most campaign types.",
  },
  test_campaign: {
    label: "Test Campaign",
    min: 60,
    className: "bg-amber-500/15 text-amber-400 ring-amber-500/30",
    description: "Promising but unproven or mixed signals — recommend a pilot before scaling.",
  },
  low_priority: {
    label: "Low Priority",
    min: 0,
    className: "bg-red-500/15 text-red-400 ring-red-500/30",
    description: "Significant risk factors — deprioritize unless strategic exception applies.",
  },
};

function clamp(value: number, min = 0, max = 100): number {
  return Math.round(Math.min(max, Math.max(min, value)));
}

function scoreEngagementQuality(creator: Creator): { score: number; explanation: string } {
  const engagementScore = clamp((creator.engagementRate / 8) * 100);
  const viewRate =
    creator.audienceSize > 0
      ? (creator.averageViews / creator.audienceSize) * 100
      : 0;
  const viewScore = clamp((viewRate / 15) * 100);
  const score = clamp(engagementScore * 0.65 + viewScore * 0.35);

  const engagementNote =
    creator.engagementRate >= 6
      ? "above-benchmark engagement"
      : creator.engagementRate >= 4
        ? "solid engagement"
        : "below-average engagement";

  const viewNote =
    viewRate >= 10
      ? "strong view-to-audience ratio"
      : viewRate >= 5
        ? "moderate content reach"
        : "weak view-to-audience ratio";

  return {
    score,
    explanation: `${creator.engagementRate}% engagement rate reflects ${engagementNote}, and ${viewNote} (${viewRate.toFixed(1)}% of audience sees typical content).`,
  };
}

function scoreAudienceFit(creator: Creator): { score: number; explanation: string } {
  const score = clamp(creator.audienceQualityScore);

  const qualityNote =
    score >= 90
      ? "exceptional audience authenticity and ICP alignment"
      : score >= 80
        ? "strong audience quality with good brand fit potential"
        : score >= 70
          ? "acceptable audience quality with some demographic gaps"
          : "audience quality below typical campaign thresholds";

  return {
    score,
    explanation: `Audience quality score of ${creator.audienceQualityScore}/100 indicates ${qualityNote} in the ${creator.niche} niche.`,
  };
}

function scorePastPerformance(creator: Creator): { score: number; explanation: string } {
  if (creator.pastCampaigns === 0) {
    return {
      score: 45,
      explanation:
        "No completed brand partnerships on record — performance score reflects unproven track record.",
    };
  }

  const roiScore = clamp(creator.avgRoi * 20);
  const experienceScore = clamp(Math.min(creator.pastCampaigns * 4, 100));
  const score = clamp(roiScore * 0.75 + experienceScore * 0.25);

  const roiNote =
    creator.avgRoi >= 4.5
      ? "outstanding"
      : creator.avgRoi >= 3.5
        ? "strong"
        : creator.avgRoi >= 2.5
          ? "moderate"
          : "weak";

  return {
    score,
    explanation: `${creator.pastCampaigns} past campaigns with ${creator.avgRoi}x average ROI — ${roiNote} historical performance for brand partnerships.`,
  };
}

function scoreFakeFollowerSafety(creator: Creator): {
  score: number;
  explanation: string;
} {
  const riskScores: Record<FakeFollowerRisk, number> = {
    low: 98,
    medium: 62,
    high: 25,
  };

  const score = riskScores[creator.fakeFollowerRisk];

  const explanations: Record<FakeFollowerRisk, string> = {
    low: "Follower audit shows low bot activity and consistent organic growth — safe for performance campaigns.",
    medium:
      "Minor audience anomalies detected — recommend spot-checking before large budget commitments.",
    high:
      "Elevated fake follower risk flagged — not recommended for campaigns without a full re-audit.",
  };

  return { score, explanation: explanations[creator.fakeFollowerRisk] };
}

function scoreReliability(creator: Creator): { score: number; explanation: string } {
  const statusScores: Record<Creator["status"], number> = {
    active: 95,
    prospect: 72,
    paused: 52,
    archived: 35,
  };

  const daysSinceContact = daysBetween(creator.lastContact, "2026-06-16");
  const recencyScore =
    daysSinceContact <= 7 ? 95 : daysSinceContact <= 21 ? 78 : daysSinceContact <= 45 ? 58 : 40;

  const experienceBonus = creator.pastCampaigns >= 10 ? 10 : creator.pastCampaigns >= 5 ? 5 : 0;

  const score = clamp(
    statusScores[creator.status] * 0.5 +
      recencyScore * 0.35 +
      (60 + experienceBonus) * 0.15
  );

  const statusNote: Record<Creator["status"], string> = {
    active: "currently active in your roster",
    prospect: "prospect status — relationship not yet established",
    paused: "partnership paused — re-engagement needed",
    archived: "archived — not recommended for new campaigns",
  };

  const recencyNote =
    daysSinceContact <= 7
      ? "contacted within the last week"
      : daysSinceContact <= 21
        ? "last contact within 3 weeks"
        : "stale relationship — overdue for follow-up";

  return {
    score,
    explanation: `Creator is ${statusNote[creator.status]} and was ${recencyNote} (${creator.lastContact}).`,
  };
}

function daysBetween(dateStr: string, referenceDate: string): number {
  const a = new Date(dateStr);
  const b = new Date(referenceDate);
  return Math.floor(Math.abs(b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function getScoreTier(score: number): ScoreTier {
  if (score >= 90) return "priority_partner";
  if (score >= 75) return "strong_fit";
  if (score >= 60) return "test_campaign";
  return "low_priority";
}

export function calculateCreatorScore(creator: Creator): CreatorScoreResult {
  const engagement = scoreEngagementQuality(creator);
  const audienceFit = scoreAudienceFit(creator);
  const pastPerformance = scorePastPerformance(creator);
  const fakeFollowerSafety = scoreFakeFollowerSafety(creator);
  const reliability = scoreReliability(creator);

  const components: ScoreComponent[] = [
    {
      id: "engagement",
      label: "Engagement Quality",
      weight: SCORE_WEIGHTS.engagementQuality,
      weightLabel: "30%",
      rawScore: engagement.score,
      weightedScore: engagement.score * SCORE_WEIGHTS.engagementQuality,
      explanation: engagement.explanation,
    },
    {
      id: "audience_fit",
      label: "Audience Fit",
      weight: SCORE_WEIGHTS.audienceFit,
      weightLabel: "25%",
      rawScore: audienceFit.score,
      weightedScore: audienceFit.score * SCORE_WEIGHTS.audienceFit,
      explanation: audienceFit.explanation,
    },
    {
      id: "past_performance",
      label: "Past Campaign Performance",
      weight: SCORE_WEIGHTS.pastPerformance,
      weightLabel: "20%",
      rawScore: pastPerformance.score,
      weightedScore: pastPerformance.score * SCORE_WEIGHTS.pastPerformance,
      explanation: pastPerformance.explanation,
    },
    {
      id: "fake_follower_safety",
      label: "Fake Follower Safety",
      weight: SCORE_WEIGHTS.fakeFollowerSafety,
      weightLabel: "15%",
      rawScore: fakeFollowerSafety.score,
      weightedScore: fakeFollowerSafety.score * SCORE_WEIGHTS.fakeFollowerSafety,
      explanation: fakeFollowerSafety.explanation,
    },
    {
      id: "reliability",
      label: "Reliability",
      weight: SCORE_WEIGHTS.reliability,
      weightLabel: "10%",
      rawScore: reliability.score,
      weightedScore: reliability.score * SCORE_WEIGHTS.reliability,
      explanation: reliability.explanation,
    },
  ];

  const totalScore = clamp(
    components.reduce((sum, c) => sum + c.weightedScore, 0)
  );

  const tier = getScoreTier(totalScore);
  const tierConfig = TIER_CONFIG[tier];

  const topStrength = [...components].sort((a, b) => b.rawScore - a.rawScore)[0];
  const topWeakness = [...components].sort((a, b) => a.rawScore - b.rawScore)[0];

  const summary = `${creator.name} scores ${totalScore}/100 as a ${tierConfig.label}. Strongest in ${topStrength.label.toLowerCase()} (${topStrength.rawScore}/100); ${topWeakness.rawScore < 60 ? `weakest area is ${topWeakness.label.toLowerCase()} (${topWeakness.rawScore}/100).` : `lowest component is ${topWeakness.label.toLowerCase()} (${topWeakness.rawScore}/100).`}`;

  return {
    totalScore,
    tier,
    tierLabel: tierConfig.label,
    components,
    summary,
  };
}

export function getCreatorScore(creator: Creator): number {
  return calculateCreatorScore(creator).totalScore;
}
