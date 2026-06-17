"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bot,
  Clock,
  Copy,
  Check,
  FileText,
  Handshake,
  Loader2,
  Mail,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { useQuickActions } from "@/components/layout/quick-action-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FieldGroup, Label, Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  runAITool,
  recentActivity,
  type AIToolContext,
  type AIToolId,
} from "@/lib/ai-mock-outputs";
import { campaigns, creators } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const tools: {
  id: AIToolId;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}[] = [
  {
    id: "outreach",
    label: "Outreach Generator",
    description: "Personalized first-touch messages",
    icon: Mail,
    color: "bg-violet-100 text-violet-600",
  },
  {
    id: "followup",
    label: "Follow-up Generator",
    description: "Re-engagement and bump messages",
    icon: MessageSquare,
    color: "bg-sky-100 text-sky-600",
  },
  {
    id: "brief",
    label: "Campaign Brief",
    description: "Full creator campaign briefs",
    icon: FileText,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    id: "recommendations",
    label: "Creator Recommendations",
    description: "AI-scored creator matching",
    icon: Target,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: "negotiation",
    label: "Negotiation Assistant",
    description: "Counter-offers and talking points",
    icon: Handshake,
    color: "bg-amber-100 text-amber-600",
  },
  {
    id: "risk",
    label: "Risk Summary",
    description: "Audience and partnership risk audit",
    icon: AlertTriangle,
    color: "bg-red-100 text-red-600",
  },
];

const defaultContext: Record<AIToolId, AIToolContext> = {
  outreach: { creatorId: "cr-006", campaignId: "cp-001", tone: "professional" },
  followup: { creatorId: "cr-006", campaignId: "cp-001", daysSinceContact: "7" },
  brief: { campaignId: "cp-002" },
  recommendations: { campaignId: "cp-003", platformFilter: "LinkedIn", minScore: "75" },
  negotiation: { creatorId: "cr-002", creatorAskRate: "11000", ourBudget: "8500", deliverables: "3" },
  risk: { creatorId: "cr-016" },
};

function ToolForm({
  toolId,
  context,
  onChange,
}: {
  toolId: AIToolId;
  context: AIToolContext;
  onChange: (ctx: AIToolContext) => void;
}) {
  const update = (patch: Partial<AIToolContext>) =>
    onChange({ ...context, ...patch });

  switch (toolId) {
    case "outreach":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup>
            <Label>Creator</Label>
            <Select
              value={context.creatorId}
              onChange={(e) => update({ creatorId: e.target.value })}
            >
              {creators.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · {c.platform}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Campaign</Label>
            <Select
              value={context.campaignId}
              onChange={(e) => update({ campaignId: e.target.value })}
            >
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup className="sm:col-span-2">
            <Label>Tone</Label>
            <Select
              value={context.tone}
              onChange={(e) => update({ tone: e.target.value })}
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="casual">Casual</option>
            </Select>
          </FieldGroup>
        </div>
      );

    case "followup":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup>
            <Label>Creator</Label>
            <Select
              value={context.creatorId}
              onChange={(e) => update({ creatorId: e.target.value })}
            >
              {creators.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Campaign</Label>
            <Select
              value={context.campaignId}
              onChange={(e) => update({ campaignId: e.target.value })}
            >
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Days since last contact</Label>
            <Select
              value={context.daysSinceContact}
              onChange={(e) => update({ daysSinceContact: e.target.value })}
            >
              <option value="3">3 days</option>
              <option value="7">7 days</option>
              <option value="14">14 days</option>
              <option value="21">21 days</option>
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Context</Label>
            <Select
              value={context.followUpContext}
              onChange={(e) => update({ followUpContext: e.target.value })}
            >
              <option value="no response to initial outreach">No response</option>
              <option value="creator asked for more time">Asked for more time</option>
              <option value="sent brief but no confirmation">Brief sent, no confirm</option>
              <option value="rate negotiation stalled">Negotiation stalled</option>
            </Select>
          </FieldGroup>
        </div>
      );

    case "brief":
      return (
        <FieldGroup>
          <Label>Campaign</Label>
          <Select
            value={context.campaignId}
            onChange={(e) => update({ campaignId: e.target.value })}
          >
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.brand}
              </option>
            ))}
          </Select>
        </FieldGroup>
      );

    case "recommendations":
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          <FieldGroup>
            <Label>Campaign</Label>
            <Select
              value={context.campaignId}
              onChange={(e) => update({ campaignId: e.target.value })}
            >
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Platform</Label>
            <Select
              value={context.platformFilter}
              onChange={(e) => update({ platformFilter: e.target.value })}
            >
              <option value="all">All platforms</option>
              <option value="Instagram">Instagram</option>
              <option value="TikTok">TikTok</option>
              <option value="YouTube">YouTube</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="X">X</option>
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Min. creator score</Label>
            <Select
              value={context.minScore}
              onChange={(e) => update({ minScore: e.target.value })}
            >
              <option value="60">60+</option>
              <option value="75">75+</option>
              <option value="85">85+</option>
              <option value="90">90+</option>
            </Select>
          </FieldGroup>
        </div>
      );

    case "negotiation":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup>
            <Label>Creator</Label>
            <Select
              value={context.creatorId}
              onChange={(e) => update({ creatorId: e.target.value })}
            >
              {creators.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · ${c.rate.toLocaleString()} list rate
                </option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Deliverables</Label>
            <Select
              value={context.deliverables}
              onChange={(e) => update({ deliverables: e.target.value })}
            >
              <option value="1">1 post</option>
              <option value="2">2 posts</option>
              <option value="3">3 posts</option>
              <option value="5">5 posts</option>
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Label>Creator&apos;s ask ($)</Label>
            <Input
              type="number"
              value={context.creatorAskRate}
              onChange={(e) => update({ creatorAskRate: e.target.value })}
            />
          </FieldGroup>
          <FieldGroup>
            <Label>Your budget ($)</Label>
            <Input
              type="number"
              value={context.ourBudget}
              onChange={(e) => update({ ourBudget: e.target.value })}
            />
          </FieldGroup>
        </div>
      );

    case "risk":
      return (
        <FieldGroup>
          <Label>Creator</Label>
          <Select
            value={context.creatorId}
            onChange={(e) => update({ creatorId: e.target.value })}
          >
            {creators.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.fakeFollowerRisk} risk · {c.platform}
              </option>
            ))}
          </Select>
        </FieldGroup>
      );

    default:
      return null;
  }
}

export function AIWorkspace() {
  const { trigger } = useQuickActions();
  const [activeTool, setActiveTool] = useState<AIToolId>("outreach");
  const [contexts, setContexts] = useState(defaultContext);
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const activeToolMeta = tools.find((t) => t.id === activeTool)!;

  const handleGenerate = async () => {
    setLoading(true);
    setCopied(false);
    await new Promise((r) => setTimeout(r, 900));
    const result = runAITool(activeTool, contexts[activeTool]);
    setOutput(result);
    setHasGenerated(true);
    setLoading(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const switchTool = (id: AIToolId) => {
    setActiveTool(id);
    setOutput("");
    setHasGenerated(false);
    setCopied(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Workspace"
        description="Practical AI tools for outreach, briefs, matching, negotiation, and risk — built for partnerships and growth teams."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => trigger("draft-outreach")}>
            <Mail className="h-4 w-4" />
            Quick outreach
          </Button>
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="h-3 w-3" />
            Mock AI · Demo mode
          </Badge>
        </div>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Tools available", value: "6", icon: Bot },
          { label: "Generations today", value: "24", icon: RefreshCw },
          { label: "Avg. time saved", value: "~18 min", icon: Clock },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-lg font-semibold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Tool nav */}
        <div className="space-y-2 lg:col-span-3">
          <p className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            AI Tools
          </p>
          {tools.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => switchTool(tool.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all duration-150",
                  isActive
                    ? "border-primary/30 bg-primary/[0.06] shadow-[var(--shadow-card)]"
                    : "border-border/60 bg-card hover:border-primary/15 hover:bg-muted/30 hover:shadow-sm"
                )}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    tool.color
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{tool.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {tool.description}
                  </p>
                </div>
              </button>
            );
          })}

          <Card className="mt-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 p-4 pt-0">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="truncate text-muted-foreground">
                    <span className="font-medium text-foreground">{item.tool}</span>
                    {" · "}
                    {item.target}
                  </span>
                  <span className="shrink-0 text-muted-foreground/70">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main tool panel */}
        <div className="space-y-4 lg:col-span-9">
          <Card>
            <CardHeader className="border-b border-border pb-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      activeToolMeta.color
                    )}
                  >
                    <activeToolMeta.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">
                      {activeToolMeta.label}
                    </CardTitle>
                    <CardDescription>{activeToolMeta.description}</CardDescription>
                  </div>
                </div>
                <Button onClick={handleGenerate} disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Inputs
                </p>
                <ToolForm
                  toolId={activeTool}
                  context={contexts[activeTool]}
                  onChange={(ctx) =>
                    setContexts((prev) => ({ ...prev, [activeTool]: ctx }))
                  }
                />
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    AI Output
                  </p>
                  {hasGenerated && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleGenerate}>
                        <RefreshCw className="h-3.5 w-3.5" />
                        Regenerate
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleCopy}>
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>

                {!hasGenerated && !loading ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-border/70 bg-muted/15 p-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/10">
                      <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <p className="mt-4 text-sm font-semibold tracking-tight">
                      Configure inputs and click Generate
                    </p>
                    <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                      AI outputs are simulated using your creator and campaign data.
                      Connect an API key later for live generation.
                    </p>
                  </div>
                ) : loading ? (
                  <div className="min-h-[320px] space-y-3 rounded-xl border border-border/80 bg-muted/10 p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      PartnerFlow Copilot is generating...
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[95%]" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[88%]" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[70%]" />
                  </div>
                ) : (
                  <Textarea
                    readOnly
                    value={output}
                    className="min-h-[400px] font-mono text-xs leading-relaxed"
                  />
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick tips per tool */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="border-primary/10 bg-primary/[0.02]">
              <CardContent className="flex items-start gap-3 p-4">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">Partnerships workflow tip</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Generate outreach → run risk summary → use negotiation assistant
                    before sending contracts. Most teams save ~45 min per creator.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-primary/10 bg-primary/[0.02]">
              <CardContent className="flex items-start gap-3 p-4">
                <Bot className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">Powered by your data</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Outputs pull from live creator scores, campaign budgets, and
                    pipeline status. Swap mock generation for OpenAI/Anthropic when ready.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
