"use client";

import Link from "next/link";
import {
  BarChart3,
  Bot,
  GitBranch,
  Megaphone,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import {
  PLATFORM_DESCRIPTION,
  PLATFORM_TAGLINE,
} from "@/lib/platform-overview";

const platformHighlights = [
  {
    icon: Users,
    label: "Creator database",
    detail: "Search, score, and manage influencers across every platform.",
  },
  {
    icon: GitBranch,
    label: "Outreach pipeline",
    detail: "Track deals from first contact through payment.",
  },
  {
    icon: Megaphone,
    label: "Campaign ops",
    detail: "Run briefs, budgets, and deliverables in one workspace.",
  },
  {
    icon: Bot,
    label: "AI copilot",
    detail: "Draft outreach, follow-ups, and negotiation responses.",
  },
  {
    icon: BarChart3,
    label: "ROI analytics",
    detail: "Prove creator spend impact with revenue and funnel reporting.",
  },
];

interface PlatformOverviewPanelProps {
  open: boolean;
  onClose: () => void;
}

export function PlatformOverviewPanel({
  open,
  onClose,
}: PlatformOverviewPanelProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="About PartnerFlow AI"
      description={PLATFORM_TAGLINE}
    >
      <div className="space-y-5">
        <div className="rounded-xl border border-primary/20 bg-primary/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Platform purpose</span>
          </div>
          <p className="text-[13px] leading-relaxed text-zinc-300">
            {PLATFORM_DESCRIPTION}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            What you can do here
          </p>
          {platformHighlights.map((item) => (
            <div key={item.label} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-zinc-400">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-[13px] leading-relaxed text-zinc-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 pt-1">
          <Link href="/" className="flex-1" onClick={onClose}>
            <Button variant="outline" className="w-full">
              View product page
            </Button>
          </Link>
          <Link href="/case-study" className="flex-1" onClick={onClose}>
            <Button className="w-full">Read case study</Button>
          </Link>
        </div>
      </div>
    </Modal>
  );
}

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Workspace settings"
      description="Configure notifications and defaults for your team."
    >
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <div className="space-y-2">
          <label
            htmlFor="workspace-name"
            className="text-xs font-medium uppercase tracking-wider text-zinc-500"
          >
            Workspace name
          </label>
          <input
            id="workspace-name"
            defaultValue="PartnerFlow Demo"
            className="h-10 w-full rounded-md border border-border bg-secondary px-3 text-sm text-foreground outline-none transition-colors focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="report-period"
            className="text-xs font-medium uppercase tracking-wider text-zinc-500"
          >
            Default report period
          </label>
          <Select id="report-period" defaultValue="30">
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last 12 months</option>
          </Select>
        </div>

        <div className="space-y-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
          <p className="text-sm font-medium text-white">Notifications</p>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span className="text-[13px] text-zinc-400">
              Email alerts for overdue follow-ups
            </span>
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-border bg-transparent accent-primary"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span className="text-[13px] text-zinc-400">
              Weekly pipeline summary
            </span>
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-border bg-transparent accent-primary"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span className="text-[13px] text-zinc-400">
              Campaign deliverable risk alerts
            </span>
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-border bg-transparent accent-primary"
            />
          </label>
        </div>

        <div className="flex gap-2 pt-1">
          <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="flex-1">
            Save changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}
