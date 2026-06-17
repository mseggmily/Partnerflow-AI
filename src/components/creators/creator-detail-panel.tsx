"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  Megaphone,
  Send,
  Shield,
  TrendingUp,
  X,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FakeFollowerRiskBadge } from "@/components/creators/risk-badge";
import { PlatformBadge } from "@/components/creators/platform-badge";
import { CreatorScoreBreakdownCompact } from "@/components/creators/creator-score-breakdown";
import {
  CreatorScoreBadge,
  CreatorTierBadge,
  QualityScoreBadge,
} from "@/components/creators/score-badges";
import { CreatorStatusPill } from "@/components/creators/status-pill";
import type { Creator } from "@/lib/mock-data";
import { calculateCreatorScore } from "@/lib/creator-scoring";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface CreatorDetailPanelProps {
  creator: Creator | null;
  onClose: () => void;
}

function DetailRow({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
        {label}
      </div>
      <div className="text-right text-sm font-medium">{value}</div>
    </div>
  );
}

export function CreatorDetailPanel({ creator, onClose }: CreatorDetailPanelProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (creator) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [creator]);

  if (!creator) return null;

  const scoreResult = calculateCreatorScore(creator);

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <aside
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-background shadow-2xl transition-transform duration-300"
        role="dialog"
        aria-label={`Creator details for ${creator.name}`}
      >
        <div className="flex items-start justify-between border-b border-border p-6">
          <div className="flex items-start gap-4">
            <Avatar name={creator.name} color={creator.avatarColor} size="lg" />
            <div>
              <h2 className="text-lg font-semibold">{creator.name}</h2>
              <p className="text-sm text-muted-foreground">{creator.handle}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <PlatformBadge platform={creator.platform} />
                <CreatorStatusPill status={creator.status} />
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {creator.bio}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4 text-center">
              <p className="text-xs text-muted-foreground">Creator Score</p>
              <div className="mt-1 flex flex-col items-center gap-1">
                <CreatorScoreBadge score={scoreResult.totalScore} size="md" />
                <CreatorTierBadge tier={scoreResult.tier} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4 text-center">
              <p className="text-xs text-muted-foreground">Partnership Rate</p>
              <p className="mt-1 text-lg font-semibold">
                {formatCurrency(creator.rate)}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-border px-4 py-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Score breakdown
            </p>
            <CreatorScoreBreakdownCompact creator={creator} />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {scoreResult.summary}
            </p>
          </div>

          <div className="mt-6 divide-y divide-border rounded-xl border border-border px-4">
            <DetailRow
              label="Niche"
              value={creator.niche}
            />
            <DetailRow
              label="Location"
              value={creator.location}
              icon={MapPin}
            />
            <DetailRow
              label="Audience Size"
              value={formatNumber(creator.audienceSize)}
            />
            <DetailRow
              label="Engagement Rate"
              value={
                <span className="text-emerald-600">
                  {creator.engagementRate}%
                </span>
              }
            />
            <DetailRow
              label="Avg. Views"
              value={formatNumber(creator.averageViews)}
            />
            <DetailRow
              label="Audience Quality"
              value={<QualityScoreBadge score={creator.audienceQualityScore} />}
              icon={Shield}
            />
            <DetailRow
              label="Fake Follower Risk"
              value={<FakeFollowerRiskBadge risk={creator.fakeFollowerRisk} />}
            />
            <DetailRow
              label="Past Campaigns"
              value={creator.pastCampaigns}
              icon={Megaphone}
            />
            <DetailRow
              label="Avg. ROI"
              value={
                <span className="text-emerald-600">{creator.avgRoi}x</span>
              }
              icon={TrendingUp}
            />
            <DetailRow
              label="Email"
              value={
                <a
                  href={`mailto:${creator.email}`}
                  className="text-primary hover:underline"
                >
                  {creator.email}
                </a>
              }
              icon={Mail}
            />
            <DetailRow
              label="Last Contact"
              value={creator.lastContact}
              icon={Calendar}
            />
          </div>
        </div>

        <div className="flex gap-2 border-t border-border p-4">
          <Link href={`/creators/${creator.id}`} className="flex-1" onClick={onClose}>
            <Button variant="outline" className="w-full">
              <ExternalLink className="h-4 w-4" />
              Full Profile
            </Button>
          </Link>
          <Button className="flex-1">
            <Send className="h-4 w-4" />
            Outreach
          </Button>
        </div>
      </aside>
    </>
  );
}
