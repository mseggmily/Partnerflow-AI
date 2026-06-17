import { Badge } from "@/components/ui/badge";
import type { FakeFollowerRisk } from "@/lib/mock-data";

const riskConfig: Record<
  FakeFollowerRisk,
  { label: string; variant: "success" | "warning" | "destructive" }
> = {
  low: { label: "Low", variant: "success" },
  medium: { label: "Medium", variant: "warning" },
  high: { label: "High", variant: "destructive" },
};

export function FakeFollowerRiskBadge({ risk }: { risk: FakeFollowerRisk }) {
  const config = riskConfig[risk];
  return <Badge variant={config.variant}>{config.label} risk</Badge>;
}
