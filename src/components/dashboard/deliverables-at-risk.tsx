import { AlertCircle, Clock } from "lucide-react";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { deliverablesAtRisk } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const riskVariant = {
  high: "destructive" as const,
  medium: "warning" as const,
  low: "secondary" as const,
};

const riskLabel = {
  high: "Overdue",
  medium: "Due soon",
  low: "On watch",
};

export function DeliverablesAtRisk() {
  const overdueCount = deliverablesAtRisk.filter(
    (d) => d.daysOverdue > 0
  ).length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle>Deliverables at Risk</CardTitle>
            {overdueCount > 0 && (
              <Badge variant="warning">{overdueCount} overdue</Badge>
            )}
          </div>
          <CardDescription>
            Content and assets requiring immediate follow-up
          </CardDescription>
        </div>
        <Link href="/pipeline">
          <Button variant="ghost" size="sm">
            View pipeline
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-2">
        {deliverablesAtRisk.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex items-start gap-3 rounded-xl border border-border/60 p-3.5 transition-all duration-150 hover:border-border hover:bg-muted/25 hover:shadow-sm",
              item.riskLevel === "high" &&
                "border-red-500/30 bg-red-500/10 hover:border-red-500/40"
            )}
          >
            <Avatar
              name={item.creatorName}
              color={item.avatarColor}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-medium">{item.creatorName}</p>
                <Badge variant={riskVariant[item.riskLevel]}>
                  {riskLabel[item.riskLevel]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{item.deliverable}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {item.campaign}
              </p>
            </div>
            <div className="shrink-0 text-right">
              {item.daysOverdue > 0 ? (
                <div className="flex items-center gap-1 text-xs font-medium text-red-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {item.daysOverdue}d late
                </div>
              ) : (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Due {item.dueDate.slice(5)}
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
