import Link from "next/link";
import { Calendar, ExternalLink, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PerformanceStatusBadge } from "@/components/campaigns/performance-badge";
import type { Campaign } from "@/lib/mock-data";
import { campaignStatusConfig } from "@/lib/campaign-profiles";
import { formatCurrency } from "@/lib/utils";

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const budgetUsed = Math.round(
    (campaign.spent / Math.max(campaign.budget, 1)) * 100
  );
  const deliverableProgress = Math.round(
    (campaign.deliverablesCompleted /
      Math.max(campaign.deliverablesTotal, 1)) *
      100
  );
  const statusConfig = campaignStatusConfig[campaign.status];

  return (
    <Link href={`/campaigns/${campaign.id}`}>
      <Card className="card-interactive h-full">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <CardTitle className="truncate text-base">{campaign.name}</CardTitle>
              <CardDescription>{campaign.brand}</CardDescription>
            </div>
            <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {campaign.goal}
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="font-semibold">{formatCurrency(campaign.budget)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Spend</p>
              <p className="font-semibold">{formatCurrency(campaign.spent)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Revenue</p>
              <p className="font-semibold text-emerald-600">
                {campaign.revenue > 0 ? formatCurrency(campaign.revenue) : "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ROI</p>
              <p className="font-semibold text-emerald-600">
                {campaign.roi > 0 ? `${campaign.roi}x` : "—"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PerformanceStatusBadge status={campaign.performanceStatus} />
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="h-3 w-3" />
              {campaign.assignedCreators} creators
            </span>
          </div>

          <div className="space-y-2">
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                <span>Budget used</span>
                <span>{budgetUsed}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(budgetUsed, 100)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                <span>
                  Deliverables ({campaign.deliverablesCompleted}/
                  {campaign.deliverablesTotal})
                </span>
                <span>{deliverableProgress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${Math.min(deliverableProgress, 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {campaign.startDate} → {campaign.endDate}
            </span>
            <span className="flex items-center gap-1 font-medium text-primary">
              View details
              <ExternalLink className="h-3 w-3" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
