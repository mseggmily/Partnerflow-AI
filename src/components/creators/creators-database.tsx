"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, ExternalLink, Plus, Search, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useQuickActions } from "@/components/layout/quick-action-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { CreatorDetailPanel } from "@/components/creators/creator-detail-panel";
import {
  CreatorFiltersBar,
  defaultFilters,
  type CreatorFilters,
} from "@/components/creators/creator-filters";
import { PlatformBadge } from "@/components/creators/platform-badge";
import { FakeFollowerRiskBadge } from "@/components/creators/risk-badge";
import {
  CreatorScoreBadge,
  QualityScoreBadge,
} from "@/components/creators/score-badges";
import { CreatorStatusPill } from "@/components/creators/status-pill";
import { creators, type Creator } from "@/lib/mock-data";
import { getCreatorScore } from "@/lib/creator-scoring";
import { formatCurrency, formatNumber } from "@/lib/utils";

function filterCreators(
  list: Creator[],
  query: string,
  filters: CreatorFilters
): Creator[] {
  const q = query.trim().toLowerCase();

  return list.filter((creator) => {
    const matchesSearch =
      !q ||
      creator.name.toLowerCase().includes(q) ||
      creator.handle.toLowerCase().includes(q) ||
      creator.niche.toLowerCase().includes(q) ||
      creator.location.toLowerCase().includes(q) ||
      creator.platform.toLowerCase().includes(q);

    const matchesPlatform =
      filters.platforms.length === 0 ||
      filters.platforms.includes(creator.platform);

    const matchesStatus =
      filters.statuses.length === 0 ||
      filters.statuses.includes(creator.status);

    const matchesRisk =
      filters.risks.length === 0 ||
      filters.risks.includes(creator.fakeFollowerRisk);

    const matchesScore = getCreatorScore(creator) >= filters.minScore;

    return (
      matchesSearch &&
      matchesPlatform &&
      matchesStatus &&
      matchesRisk &&
      matchesScore
    );
  });
}

export function CreatorsDatabase() {
  const router = useRouter();
  const { trigger } = useQuickActions();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<CreatorFilters>(defaultFilters);
  const [showFilters, setShowFilters] = useState(true);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);

  const filtered = useMemo(
    () => filterCreators(creators, query, filters),
    [query, filters]
  );

  return (
    <>
      <div className="space-y-6">
        <PageHeader
          title="Creators"
          description="Search, filter, and manage your creator roster across every platform."
        >
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button size="sm" onClick={() => trigger("add-creator")}>
              <Plus className="h-4 w-4" />
              Add Creator
            </Button>
          </div>
        </PageHeader>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, handle, niche, location, or platform..."
              className="pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters((v) => !v)}
          >
            {showFilters ? "Hide filters" : "Show filters"}
          </Button>
        </div>

        {showFilters && (
          <CreatorFiltersBar
            filters={filters}
            onChange={setFilters}
            resultCount={filtered.length}
            totalCount={creators.length}
          />
        )}

        <DataTable className="min-w-[1200px]">
          <DataTableHead>
            <tr>
              <DataTableHeaderCell sticky>Name</DataTableHeaderCell>
              <DataTableHeaderCell>Handle</DataTableHeaderCell>
              <DataTableHeaderCell>Platform</DataTableHeaderCell>
              <DataTableHeaderCell>Niche</DataTableHeaderCell>
              <DataTableHeaderCell>Location</DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">
                Audience
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">
                Engagement
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">
                Avg. Views
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Quality
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Fake Risk
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Score
              </DataTableHeaderCell>
              <DataTableHeaderCell className="text-right">Rate</DataTableHeaderCell>
              <DataTableHeaderCell className="text-center">
                Status
              </DataTableHeaderCell>
            </tr>
          </DataTableHead>
          <DataTableBody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={13}>
                  <EmptyState
                    icon={Users}
                    title="No creators found"
                    description="Try adjusting your search or filters to find creators in your roster."
                    className="border-0 bg-transparent"
                    action={
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setQuery("");
                          setFilters(defaultFilters);
                        }}
                      >
                        Clear filters
                      </Button>
                    }
                  />
                </td>
              </tr>
            ) : (
              filtered.map((creator) => {
                const score = getCreatorScore(creator);
                return (
                  <DataTableRow
                    key={creator.id}
                    className="group"
                    onClick={() => setSelectedCreator(creator)}
                    onDoubleClick={() =>
                      router.push(`/creators/${creator.id}`)
                    }
                  >
                    <DataTableCell sticky>
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={creator.name}
                          color={creator.avatarColor}
                          size="sm"
                        />
                        <span className="whitespace-nowrap font-medium">
                          {creator.name}
                        </span>
                      </div>
                    </DataTableCell>
                    <DataTableCell className="text-muted-foreground">
                      {creator.handle}
                    </DataTableCell>
                    <DataTableCell>
                      <PlatformBadge platform={creator.platform} />
                    </DataTableCell>
                    <DataTableCell className="max-w-[140px] truncate text-muted-foreground">
                      {creator.niche}
                    </DataTableCell>
                    <DataTableCell className="whitespace-nowrap text-muted-foreground">
                      {creator.location}
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums">
                      {formatNumber(creator.audienceSize)}
                    </DataTableCell>
                    <DataTableCell className="text-right tabular-nums">
                      <span className="font-medium text-emerald-600">
                        {creator.engagementRate}%
                      </span>
                    </DataTableCell>
                    <DataTableCell className="text-right tabular-nums text-muted-foreground">
                      {formatNumber(creator.averageViews)}
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <QualityScoreBadge
                        score={creator.audienceQualityScore}
                      />
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <FakeFollowerRiskBadge
                        risk={creator.fakeFollowerRisk}
                      />
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <CreatorScoreBadge score={score} />
                    </DataTableCell>
                    <DataTableCell className="text-right font-medium tabular-nums">
                      {formatCurrency(creator.rate)}
                    </DataTableCell>
                    <DataTableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <CreatorStatusPill status={creator.status} />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/creators/${creator.id}`);
                          }}
                          title="Open full profile"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </DataTableCell>
                  </DataTableRow>
                );
              })
            )}
          </DataTableBody>
        </DataTable>
      </div>

      <CreatorDetailPanel
        creator={selectedCreator}
        onClose={() => setSelectedCreator(null)}
      />
    </>
  );
}
