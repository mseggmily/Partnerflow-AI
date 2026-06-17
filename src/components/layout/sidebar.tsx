"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Bell,
  Bot,
  GitBranch,
  Info,
  LayoutDashboard,
  Megaphone,
  Plus,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  PlatformOverviewPanel,
  SettingsPanel,
} from "@/components/layout/sidebar-panels";
import { useQuickActions } from "@/components/layout/quick-action-provider";
import { QUICK_ACTIONS, type QuickActionId } from "@/lib/quick-actions";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Creators", href: "/creators", icon: Users },
  { name: "Campaigns", href: "/campaigns", icon: Megaphone },
  { name: "Pipeline", href: "/pipeline", icon: GitBranch },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "AI Workspace", href: "/ai-workspace", icon: Bot },
  { name: "Creator Scoring", href: "/creators", icon: Sparkles },
];

const moodImages = [
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=200&h=200&fit=crop&q=80",
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { trigger } = useQuickActions();
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleQuickAction = (id: QuickActionId) => {
    trigger(id);
    onClose?.();
  };

  return (
    <>
      <div className="dl-sidebar-header">
        <p className="dl-hello">
          <span className="font-serif">Hello,</span> Emily!
        </p>
        <button type="button" className="dl-icon-btn" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </button>
      </div>

      <div className="dl-notice">
        <p className="dl-notice-title">Notifications</p>
        <p className="dl-notice-text">You have 2 overdue follow-ups</p>
        <p className="dl-notice-text">1 campaign deliverable at risk</p>
      </div>

      <div>
        <p className="dl-section-label">Quick Actions</p>
        <ul className="dl-action-list">
          {QUICK_ACTIONS.map((action) => (
            <li key={action.id}>
              <button
                type="button"
                className="dl-action-item"
                onClick={() => handleQuickAction(action.id)}
              >
                <Plus className="h-3 w-3" />
                {action.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="dl-section-grow">
        <p className="dl-section-label">Indexes</p>
        <nav className="dl-nav">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                item.name !== "Creator Scoring" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn("dl-nav-item", isActive && "dl-nav-item-active")}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div>
        <p className="dl-section-label">Mood Board</p>
        <div className="dl-mood-mini">
          {moodImages.map((src) => (
            <div
              key={src}
              className="dl-mood-thumb"
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>
      </div>

      <div className="mt-auto flex gap-1 border-t border-border pt-3">
        <button
          type="button"
          onClick={() => setOverviewOpen(true)}
          className="dl-nav-item flex-1 justify-center"
          aria-label="About PartnerFlow"
          title="About PartnerFlow"
        >
          <Info className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="dl-nav-item flex-1 justify-center"
          aria-label="Settings"
          title="Settings"
        >
          <Settings className="h-3.5 w-3.5" />
        </button>
      </div>

      <PlatformOverviewPanel
        open={overviewOpen}
        onClose={() => setOverviewOpen(false)}
      />
      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}

export function Sidebar({ open = false, onClose }: SidebarProps) {
  return (
    <>
      <aside className="dl-sidebar dl-sidebar-desktop sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>

      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/70 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col overflow-y-auto border-r border-border bg-card transition-transform duration-300 md:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <Link href="/" className="font-serif text-sm" onClick={onClose}>
            PartnerFlow AI
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-muted-foreground hover:bg-white/5"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="dl-sidebar flex-1 border-0">
          <SidebarContent onClose={onClose} />
        </div>
      </aside>
    </>
  );
}
