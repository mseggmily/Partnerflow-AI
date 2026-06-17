import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CreatorScoreRing,
  CreatorTierBadge,
} from "@/components/creators/score-badges";
import type { Creator } from "@/lib/mock-data";
import {
  TIER_CONFIG,
  calculateCreatorScore,
  type CreatorScoreResult,
} from "@/lib/creator-scoring";
import { cn } from "@/lib/utils";

function ComponentBar({
  label,
  weightLabel,
  rawScore,
  weightedScore,
  explanation,
}: CreatorScoreResult["components"][0]) {
  return (
    <div className="space-y-2 rounded-lg border border-border/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-muted-foreground">Weight: {weightLabel}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold tabular-nums">{rawScore}/100</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            +{weightedScore.toFixed(1)} pts
          </p>
        </div>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            rawScore >= 85
              ? "bg-emerald-500"
              : rawScore >= 70
                ? "bg-violet-500"
                : rawScore >= 55
                  ? "bg-amber-500"
                  : "bg-red-500"
          )}
          style={{ width: `${rawScore}%` }}
        />
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {explanation}
      </p>
    </div>
  );
}

export function CreatorScoreBreakdown({ creator }: { creator: Creator }) {
  const scoreResult = calculateCreatorScore(creator);
  const tierConfig = TIER_CONFIG[scoreResult.tier];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Creator Score</CardTitle>
        <CardDescription>
          Weighted score based on engagement, fit, performance, safety, and
          reliability
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <CreatorScoreRing score={scoreResult.totalScore} />
          <div className="flex-1 text-center sm:text-left">
            <CreatorTierBadge tier={scoreResult.tier} size="md" />
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {tierConfig.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed">{scoreResult.summary}</p>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Score Formula
          </p>
          <div className="mb-4 flex flex-wrap gap-2 text-xs">
            {scoreResult.components.map((c) => (
              <span
                key={c.id}
                className="rounded-md bg-muted px-2 py-1 text-muted-foreground"
              >
                {c.weightLabel} {c.label}
              </span>
            ))}
          </div>

          <div className="space-y-3">
            {scoreResult.components.map((component) => (
              <ComponentBar key={component.id} {...component} />
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
          <strong className="text-foreground">How scoring works:</strong> Each
          component is rated 0–100, then multiplied by its weight (30% + 25% +
          20% + 15% + 10% = 100%). Scores update from live creator metrics and
          partnership history.
        </div>
      </CardContent>
    </Card>
  );
}

export function CreatorScoreBreakdownCompact({
  creator,
}: {
  creator: Creator;
}) {
  const scoreResult = calculateCreatorScore(creator);

  return (
    <div className="space-y-2">
      {scoreResult.components.map((c) => (
        <div key={c.id} className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {c.label}{" "}
            <span className="text-muted-foreground/70">({c.weightLabel})</span>
          </span>
          <span className="font-medium tabular-nums">{c.rawScore}</span>
        </div>
      ))}
    </div>
  );
}
