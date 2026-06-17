"use client";

import { cn } from "@/lib/utils";

export function PillTabs({
  tabs,
  active,
  onChange,
  className,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("pill-tabs", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            "pill-tab",
            active === tab.id && "pill-tab-active"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
