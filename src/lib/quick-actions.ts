export type QuickActionId =
  | "add-creator"
  | "log-deal"
  | "campaign-brief"
  | "draft-outreach"
  | "review-roi";

export const QUICK_ACTION_ROUTES: Record<QuickActionId, string> = {
  "add-creator": "/creators",
  "log-deal": "/pipeline",
  "campaign-brief": "/campaigns",
  "draft-outreach": "/ai-workspace",
  "review-roi": "/analytics",
};

export const QUICK_ACTIONS: {
  id: QuickActionId;
  label: string;
}[] = [
  { id: "add-creator", label: "Add a new creator" },
  { id: "log-deal", label: "Log a pipeline deal" },
  { id: "campaign-brief", label: "Launch a campaign brief" },
  { id: "draft-outreach", label: "Draft AI outreach" },
  { id: "review-roi", label: "Review weekly ROI" },
];
