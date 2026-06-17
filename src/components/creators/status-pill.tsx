import { Badge } from "@/components/ui/badge";
import type { CreatorStatus } from "@/lib/mock-data";

const statusConfig: Record<
  CreatorStatus,
  { label: string; variant: "success" | "warning" | "muted" | "secondary" }
> = {
  active: { label: "Active", variant: "success" },
  prospect: { label: "Prospect", variant: "warning" },
  paused: { label: "Paused", variant: "muted" },
  archived: { label: "Archived", variant: "secondary" },
};

export function CreatorStatusPill({ status }: { status: CreatorStatus }) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className="capitalize">
      {config.label}
    </Badge>
  );
}
