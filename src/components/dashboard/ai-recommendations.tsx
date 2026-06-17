import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Lightbulb,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { aiRecommendations } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const typeConfig = {
  opportunity: {
    icon: Lightbulb,
    accent: "border-primary/20 bg-primary/10",
    iconBg: "border border-primary/30 bg-primary/15 text-primary",
  },
  action: {
    icon: Zap,
    accent: "border-border bg-secondary",
    iconBg: "border border-primary/30 bg-primary/15 text-primary",
  },
  alert: {
    icon: AlertTriangle,
    accent: "border-amber-500/20 bg-amber-500/10",
    iconBg: "border border-amber-500/30 bg-amber-500/15 text-amber-400",
  },
};

export function AIRecommendations() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/30 bg-primary/15">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div>
              <CardTitle>AI Recommendations</CardTitle>
              <CardDescription>
                Prioritized actions from PartnerFlow Copilot
              </CardDescription>
            </div>
          </div>
          <Link href="/ai-workspace">
            <Button variant="outline" size="sm">
              Open workspace
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {aiRecommendations.map((rec) => {
          const config = typeConfig[rec.type];
          const Icon = config.icon;

          return (
            <div
              key={rec.id}
              className={cn(
                "flex flex-col rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]",
                config.accent
              )}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    config.iconBg
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  <Badge
                    variant={rec.impact === "High" ? "default" : "secondary"}
                  >
                    {rec.impact} impact
                  </Badge>
                  {rec.metric && (
                    <Badge variant="outline">{rec.metric}</Badge>
                  )}
                </div>
              </div>
              <p className="text-sm font-semibold leading-snug">{rec.title}</p>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">
                {rec.description}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-3 h-8 w-fit px-2 text-primary hover:text-primary"
              >
                {rec.action}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
