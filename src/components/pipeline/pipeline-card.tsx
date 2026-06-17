import Link from "next/link";
import { Calendar, Clock, DollarSign } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { PlatformBadge } from "@/components/creators/platform-badge";
import { CreatorScoreBadge } from "@/components/creators/score-badges";
import { PriorityBadge } from "@/components/pipeline/priority-badge";
import type { OutreachPipelineItem } from "@/lib/pipeline-data";
import { getCreatorById } from "@/lib/creator-profiles";
import { getCreatorScore } from "@/lib/creator-scoring";
import { isFollowUpOverdue } from "@/lib/pipeline-data";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function PipelineCard({ item }: { item: OutreachPipelineItem }) {
  const overdue = isFollowUpOverdue(item.nextFollowUp);
  const creator = getCreatorById(item.creatorId);
  const score = creator ? getCreatorScore(creator) : item.creatorScore;

  return (
    <Link href={`/creators/${item.creatorId}`}>
      <article
        className={cn(
          "group card-interactive rounded-xl border bg-card p-3.5 shadow-[var(--shadow-card)]",
          overdue && "border-amber-500/40 bg-amber-500/10",
          item.priority === "urgent" && !overdue && "border-red-500/40"
        )}
      >
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar
              name={item.creatorName}
              color={item.avatarColor}
              size="sm"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold leading-tight">
                {item.creatorName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {item.creatorHandle}
              </p>
            </div>
          </div>
          <CreatorScoreBadge score={score} />
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <PlatformBadge platform={item.platform} />
          <span className="truncate text-xs text-muted-foreground">
            {item.niche}
          </span>
        </div>

        <div className="mb-3 rounded-lg bg-muted/40 px-2.5 py-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Campaign
          </p>
          <p className="truncate text-xs font-medium">{item.campaign}</p>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Calendar className="h-3 w-3" />
              Last contact
            </span>
            <span className="font-medium">{item.lastContacted}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "flex items-center gap-1",
                overdue ? "font-medium text-amber-700" : "text-muted-foreground"
              )}
            >
              <Clock className="h-3 w-3" />
              Follow-up
            </span>
            <span
              className={cn(
                "font-medium",
                overdue && "text-amber-700"
              )}
            >
              {item.nextFollowUp}
              {overdue && " · overdue"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-1.5">
            <span className="flex items-center gap-1 text-muted-foreground">
              <DollarSign className="h-3 w-3" />
              Est. rate
            </span>
            <span className="font-semibold">
              {formatCurrency(item.estimatedRate)}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2.5">
          <PriorityBadge priority={item.priority} />
        </div>
      </article>
    </Link>
  );
}
