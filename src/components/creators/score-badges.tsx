import { cn } from "@/lib/utils";
import {
  TIER_CONFIG,
  type CreatorScoreResult,
  type ScoreTier,
} from "@/lib/creator-scoring";

export function getTierFromScore(score: number): ScoreTier {
  if (score >= 90) return "priority_partner";
  if (score >= 75) return "strong_fit";
  if (score >= 60) return "test_campaign";
  return "low_priority";
}

export function CreatorScoreBadge({
  score,
  size = "sm",
  showTier = false,
}: {
  score: number;
  size?: "sm" | "md";
  showTier?: boolean;
}) {
  const tier = getTierFromScore(score);
  const config = TIER_CONFIG[tier];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md font-semibold ring-1 ring-inset",
        config.className,
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-sm"
      )}
      title={config.label}
    >
      {score}
      {showTier && (
        <span className="font-normal opacity-80">· {config.label}</span>
      )}
    </span>
  );
}

export function CreatorTierBadge({
  tier,
  size = "sm",
}: {
  tier: ScoreTier;
  size?: "sm" | "md";
}) {
  const config = TIER_CONFIG[tier];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium ring-1 ring-inset",
        config.className,
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
    >
      {config.label}
    </span>
  );
}

export function QualityScoreBadge({ score }: { score: number }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-[11px] font-semibold tabular-nums">
      {score}
      <span className="ml-0.5 text-muted-foreground">/100</span>
    </span>
  );
}

export function CreatorScoreRing({ score }: { score: number }) {
  const tier = getTierFromScore(score);
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className="h-24 w-24 -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-muted/40"
        />
        <circle
          cx="40"
          cy="40"
          r="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn(
            tier === "priority_partner" && "text-emerald-500",
            tier === "strong_fit" && "text-violet-500",
            tier === "test_campaign" && "text-amber-500",
            tier === "low_priority" && "text-red-500"
          )}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-2xl font-bold tabular-nums">{score}</p>
        <p className="text-[10px] text-muted-foreground">/ 100</p>
      </div>
    </div>
  );
}

export type { CreatorScoreResult };
