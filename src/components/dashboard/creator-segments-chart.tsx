import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { topCreatorSegments } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export function CreatorSegmentsChart() {
  const maxSpend = Math.max(...topCreatorSegments.map((s) => s.totalSpend));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Top Creator Segments</CardTitle>
          <CardDescription>
            Performance by niche — creators, score, and ROI
          </CardDescription>
        </div>
        <Link href="/creators">
          <Button variant="ghost" size="sm">
            View all
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        {topCreatorSegments.map((segment, index) => {
          const spendWidth = (segment.totalSpend / maxSpend) * 100;

          return (
            <div
              key={segment.segment}
              className="rounded-xl border border-border/60 p-4 transition-all duration-150 hover:border-primary/15 hover:bg-muted/20 hover:shadow-sm"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{segment.segment}</p>
                    <p className="text-xs text-muted-foreground">
                      {segment.creators} creators ·{" "}
                      {formatCurrency(segment.totalSpend)} spend
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-emerald-600">
                    {segment.avgRoi}x ROI
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Score {segment.avgScore}/100
                  </p>
                </div>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${segment.color}`}
                  style={{ width: `${spendWidth}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
