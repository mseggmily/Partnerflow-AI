"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  CreatorPlatform,
  CreatorStatus,
  FakeFollowerRisk,
} from "@/lib/mock-data";

export interface CreatorFilters {
  platforms: CreatorPlatform[];
  statuses: CreatorStatus[];
  risks: FakeFollowerRisk[];
  minScore: number;
}

export const defaultFilters: CreatorFilters = {
  platforms: [],
  statuses: [],
  risks: [],
  minScore: 0,
};

const platforms: CreatorPlatform[] = [
  "Instagram",
  "TikTok",
  "YouTube",
  "X",
  "LinkedIn",
];

const statuses: CreatorStatus[] = ["active", "prospect", "paused", "archived"];

const risks: FakeFollowerRisk[] = ["low", "medium", "high"];

interface CreatorFiltersBarProps {
  filters: CreatorFilters;
  onChange: (filters: CreatorFilters) => void;
  resultCount: number;
  totalCount: number;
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
          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}

export function CreatorFiltersBar({
  filters,
  onChange,
  resultCount,
  totalCount,
}: CreatorFiltersBarProps) {
  const activeFilterCount =
    filters.platforms.length +
    filters.statuses.length +
    filters.risks.length +
    (filters.minScore > 0 ? 1 : 0);

  const togglePlatform = (platform: CreatorPlatform) => {
    const next = filters.platforms.includes(platform)
      ? filters.platforms.filter((p) => p !== platform)
      : [...filters.platforms, platform];
    onChange({ ...filters, platforms: next });
  };

  const toggleStatus = (status: CreatorStatus) => {
    const next = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    onChange({ ...filters, statuses: next });
  };

  const toggleRisk = (risk: FakeFollowerRisk) => {
    const next = filters.risks.includes(risk)
      ? filters.risks.filter((r) => r !== risk)
      : [...filters.risks, risk];
    onChange({ ...filters, risks: next });
  };

  const clearFilters = () => onChange(defaultFilters);

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium">Filters</span>
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              {activeFilterCount} active
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            Showing {resultCount} of {totalCount} creators
          </span>
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="h-3.5 w-3.5" />
              Clear all
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Platform
          </p>
          <div className="flex flex-wrap gap-2">
            {platforms.map((platform) => (
              <FilterChip
                key={platform}
                label={platform}
                active={filters.platforms.includes(platform)}
                onClick={() => togglePlatform(platform)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Status
          </p>
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <FilterChip
                key={status}
                label={status.charAt(0).toUpperCase() + status.slice(1)}
                active={filters.statuses.includes(status)}
                onClick={() => toggleStatus(status)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Fake Follower Risk
          </p>
          <div className="flex flex-wrap gap-2">
            {risks.map((risk) => (
              <FilterChip
                key={risk}
                label={`${risk.charAt(0).toUpperCase() + risk.slice(1)} risk`}
                active={filters.risks.includes(risk)}
                onClick={() => toggleRisk(risk)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Min. Creator Score: {filters.minScore}
          </p>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={filters.minScore}
            onChange={(e) =>
              onChange({ ...filters, minScore: Number(e.target.value) })
            }
            className="h-1.5 w-full max-w-xs cursor-pointer accent-primary"
          />
        </div>
      </div>
    </div>
  );
}
