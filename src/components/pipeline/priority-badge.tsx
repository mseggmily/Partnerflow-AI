import { Badge } from "@/components/ui/badge";
import type { PriorityLevel } from "@/lib/pipeline-data";
import { cn } from "@/lib/utils";

const priorityConfig: Record<
  PriorityLevel,
  { label: string; variant: "destructive" | "default" | "warning" | "secondary"; dot: string }
> = {
  urgent: { label: "Urgent", variant: "destructive", dot: "bg-red-500" },
  high: { label: "High", variant: "default", dot: "bg-violet-500" },
  medium: { label: "Medium", variant: "warning", dot: "bg-amber-500" },
  low: { label: "Low", variant: "secondary", dot: "bg-slate-400" },
};

export function PriorityBadge({ priority }: { priority: PriorityLevel }) {
  const config = priorityConfig[priority];
  return (
    <Badge variant={config.variant} className="gap-1">
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {config.label}
    </Badge>
  );
}

export function PriorityDot({ priority }: { priority: PriorityLevel }) {
  const config = priorityConfig[priority];
  return (
    <span
      className={cn("h-2 w-2 shrink-0 rounded-full", config.dot)}
      title={`${config.label} priority`}
    />
  );
}
