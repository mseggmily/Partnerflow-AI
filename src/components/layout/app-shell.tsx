"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { RightRail } from "@/components/layout/right-rail";
import { QuickActionProvider } from "@/components/layout/quick-action-provider";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <QuickActionProvider>
      <div className="min-h-screen bg-background">
        <div className="dl-shell">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          <div className="flex min-h-screen min-w-0 flex-col">
            <header className="flex h-14 items-center border-b border-border bg-card px-4 md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <span className="ml-3 font-serif text-sm">PartnerFlow AI</span>
            </header>
            <main className="dl-main flex-1">{children}</main>
          </div>

          <RightRail />
        </div>
      </div>
    </QuickActionProvider>
  );
}
