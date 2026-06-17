"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, LayoutGrid, Megaphone, Plus, Search, Table2 } from "lucide-react";
import { FilterPill, PageHeader } from "@/components/layout/page-header";
import { useQuickActions } from "@/components/layout/quick-action-provider";
import { CampaignCard } from "@/components/campaigns/campaign-card";
import { PerformanceStatusBadge } from "@/components/campaigns/performance-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { campaigns, type Campaign, type CampaignStatus } from "@/lib/mock-data";
import { campaignStatusConfig } from "@/lib/campaign-profiles";
import { formatCurrency } from "@/lib/utils";

type ViewMode = "cards" | "table";

const statusFilters: { label: string; value: CampaignStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Draft", value: "draft" },
  { label: "Paused", value: "paused" },
  { label: "Completed", value: "completed" },
];

function filterCampaigns(list: Campaign[], query: string, status: CampaignStatus | "all") {
  const q = query.trim().toLowerCase();
  return list.filter((c) => {
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.brand.toLowerCase().includes(q) ||
      c.goal.toLowerCase().includes(q);
    const matchesStatus = status === "all" || c.status === status;
    return matchesSearch && matchesStatus;
  });
}

export function CampaignsView() {
  const router = useRouter();
  const { trigger } = useQuickActions();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "all">("all");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  const filtered = useMemo(
    () => filterCampaigns(campaigns, query, statusFilter),
    [query, statusFilter]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaigns"
        description="Plan, launch, and track creator partnership campaigns end-to-end."
      >
        <Button size="sm" onClick={() => trigger("campaign-brief")}>
          <Plus className="h-4 w-4" />
          New Campaign
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search campaigns, brands, goals..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {statusFilters.map((f) => (
            <FilterPill
              key={f.value}
              active={statusFilter === f.value}
              onClick={() => setStatusFilter(f.value)}
            >
              {f.label}
            </FilterPill>
          ))}
          <div className="ml-2 flex rounded-lg border border-border p-0.5">
            <Button
              variant={viewMode === "cards" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("cards")}
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "table" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setViewMode("table")}
            >
              <Table2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {filtered.length} campaign{filtered.length !== 1 ? "s" : ""}
      </p>

      {viewMode === "cards" ? (
        filtered.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="No campaigns found"
            description="Adjust your search or status filter, or create a new campaign to get started."
            action={
              <Button size="sm" onClick={() => trigger("campaign-brief")}>
                <Plus className="h-4 w-4" />
                New Campaign
              </Button>
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )
      ) : (
        <DataTable className="min-w-[1400px]">
          <DataTableHead>
            <tr>
              <DataTableHeaderCell sticky>Campaign</DataTableHeaderCell>
              <DataTableHeaderCell>Brand</DataTableHeaderCell>
              <DataTableHeaderCell>Goal</DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">
                Budget
              </DataTableHeaderCell>
              <DataTableHeaderCell>Start</DataTableHeaderCell>
              <DataTableHeaderCell>End</DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Status
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Creators
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Deliverables
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">Spend</DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">
                Revenue
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">ROI</DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Performance
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                {" "}
              </DataTableHeaderCell>
            </tr>
          </DataTableHead>
          <DataTableBody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={14}>
                  <EmptyState
                    icon={Megaphone}
                    title="No campaigns match"
                    description="Try a different search term or status filter."
                    className="border-0 bg-transparent"
                  />
                </td>
              </tr>
            ) : (
              filtered.map((campaign) => {
                const statusConfig = campaignStatusConfig[campaign.status];
                return (
                  <DataTableRow
                    key={campaign.id}
                    className="group"
                    onClick={() => router.push(`/campaigns/${campaign.id}`)}
                  >
                    <DataTableCell sticky>
                      <p className="font-medium">{campaign.name}</p>
                    </DataTableCell>
                    <DataTableCell className="text-muted-foreground">
                      {campaign.brand}
                    </DataTableCell>
                    <DataTableCell className="max-w-[180px] truncate text-muted-foreground">
                      {campaign.goal}
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums">
                      {formatCurrency(campaign.budget)}
                    </DataTableCell>
                    <DataTableCell className="whitespace-nowrap text-muted-foreground">
                      {campaign.startDate}
                    </DataTableCell>
                    <DataTableCell className="whitespace-nowrap text-muted-foreground">
                      {campaign.endDate}
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <Badge variant={statusConfig.variant}>
                        {statusConfig.label}
                      </Badge>
                    </DataTableCell>
                    <DataTableCell className="text-center tabular-nums">
                      {campaign.assignedCreators}
                    </DataTableCell>
                    <DataTableCell className="text-center tabular-nums text-muted-foreground">
                      {campaign.deliverablesCompleted}/
                      {campaign.deliverablesTotal}
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums">
                      {formatCurrency(campaign.spent)}
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums text-emerald-600">
                      {campaign.revenue > 0
                        ? formatCurrency(campaign.revenue)
                        : "—"}
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums text-emerald-600">
                      {campaign.roi > 0 ? `${campaign.roi}x` : "—"}
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <PerformanceStatusBadge
                        status={campaign.performanceStatus}
                      />
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <Link
                        href={`/campaigns/${campaign.id}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </DataTableCell>
                  </DataTableRow>
                );
              })
            )}
          </DataTableBody>
        </DataTable>
      )}
    </div>
  );
}
