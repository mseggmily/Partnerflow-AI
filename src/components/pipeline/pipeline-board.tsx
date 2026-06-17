"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Filter, Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useQuickActions } from "@/components/layout/quick-action-provider";
import { PipelineCard } from "@/components/pipeline/pipeline-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StatCard } from "@/components/ui/stat-card";
import {
  outreachPipeline,
  outreachPipelineStages,
  getItemsByStage,
  getStageTotalRate,
  isFollowUpOverdue,
  type OutreachPipelineItem,
  type PriorityLevel,
} from "@/lib/pipeline-data";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Clock, DollarSign, GitBranch, Users } from "lucide-react";

const priorityFilters: { label: string; value: PriorityLevel | "all" }[] = [
  { label: "All priorities", value: "all" },
  { label: "Urgent", value: "urgent" },
  { label: "High", value: "high" },
  { label: "Medium", value: "medium" },
  { label: "Low", value: "low" },
];

const campaigns = [...new Set(outreachPipeline.map((i) => i.campaign))];

function filterItems(
  items: OutreachPipelineItem[],
  query: string,
  campaign: string,
  priority: PriorityLevel | "all"
) {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesSearch =
      !q ||
      item.creatorName.toLowerCase().includes(q) ||
      item.campaign.toLowerCase().includes(q) ||
      item.niche.toLowerCase().includes(q) ||
      item.platform.toLowerCase().includes(q);
    const matchesCampaign = campaign === "all" || item.campaign === campaign;
    const matchesPriority = priority === "all" || item.priority === priority;
    return matchesSearch && matchesCampaign && matchesPriority;
  });
}

export function PipelineBoard() {
  const { trigger } = useQuickActions();
  const [query, setQuery] = useState("");
  const [campaignFilter, setCampaignFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | "all">("all");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(
    () => filterItems(outreachPipeline, query, campaignFilter, priorityFilter),
    [query, campaignFilter, priorityFilter]
  );

  const totalValue = filtered.reduce((s, i) => s + i.estimatedRate, 0);
  const activeDeals = filtered.filter((i) => i.stage !== "paid").length;
  const overdueCount = filtered.filter((i) => isFollowUpOverdue(i.nextFollowUp)).length;
  const urgentCount = filtered.filter((i) => i.priority === "urgent").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Outreach Pipeline"
        description="Track creators from sourcing through payment across every campaign."
      >
        <Button size="sm" onClick={() => trigger("log-deal")}>
          <Plus className="h-4 w-4" />
          Add to Pipeline
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Pipeline Value"
          value={formatCurrency(totalValue)}
          icon={DollarSign}
        />
        <StatCard
          title="Active Deals"
          value={String(activeDeals)}
          icon={GitBranch}
        />
        <StatCard
          title="Overdue Follow-ups"
          value={String(overdueCount)}
          icon={Clock}
        />
        <StatCard
          title="Urgent Priority"
          value={String(urgentCount)}
          icon={Users}
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search creators, campaigns, niches..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters((v) => !v)}
        >
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <Card>
          <CardContent className="space-y-4 p-4">
            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Campaign
              </p>
              <div className="flex flex-wrap gap-2">
                <FilterChip
                  label="All campaigns"
                  active={campaignFilter === "all"}
                  onClick={() => setCampaignFilter("all")}
                />
                {campaigns.map((c) => (
                  <FilterChip
                    key={c}
                    label={c}
                    active={campaignFilter === c}
                    onClick={() => setCampaignFilter(c)}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Priority
              </p>
              <div className="flex flex-wrap gap-2">
                {priorityFilters.map((f) => (
                  <FilterChip
                    key={f.value}
                    label={f.label}
                    active={priorityFilter === f.value}
                    onClick={() => setPriorityFilter(f.value)}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {overdueCount > 0 && (
        <div className="flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            <strong>{overdueCount} creator{overdueCount !== 1 ? "s" : ""}</strong>{" "}
            have overdue follow-ups. Prioritize outreach in Contacted and Negotiating stages.
          </span>
        </div>
      )}

      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max gap-3">
          {outreachPipelineStages.map((stage) => {
            const items = getItemsByStage(filtered, stage.id);
            const stageTotal = getStageTotalRate(filtered, stage.id);

            return (
              <div
                key={stage.id}
                className="flex w-[300px] shrink-0 flex-col"
              >
                <div
                  className={cn(
                    "mb-3 rounded-lg border border-border/60 px-3 py-2.5",
                    stage.headerBg
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={cn("h-2 w-2 rounded-full", stage.color)} />
                      <h3 className="text-sm font-semibold">{stage.label}</h3>
                      <Badge variant="muted">{items.length}</Badge>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatCurrency(stageTotal)} est.
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-2.5 rounded-xl bg-muted/25 p-2 min-h-[520px]">
                  {items.map((item) => (
                    <PipelineCard key={item.id} item={item} />
                  ))}

                  {items.length === 0 && (
                    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/80 p-6 text-center text-xs text-muted-foreground">
                      No creators in {stage.label.toLowerCase()}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {filtered.length} deal{filtered.length !== 1 ? "s" : ""} · Click a card to open creator profile
      </p>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
