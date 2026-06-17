import { Badge } from "@/components/ui/badge";
import type { PerformanceStatus } from "@/lib/mock-data";
import { performanceStatusConfig } from "@/lib/campaign-profiles";

export function PerformanceStatusBadge({
  status,
}: {
  status: PerformanceStatus;
}) {
  const config = performanceStatusConfig[status];
  return (
    <Badge variant={config.variant}>{config.label}</Badge>
  );
}
