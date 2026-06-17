"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AIRecommendations } from "@/components/dashboard/ai-recommendations";
import { CampaignPerformanceChart } from "@/components/dashboard/campaign-performance-chart";
import { CreatorSegmentsChart } from "@/components/dashboard/creator-segments-chart";
import { DealsStatusTable } from "@/components/dashboard/deals-status-table";
import { DeliverablesAtRisk } from "@/components/dashboard/deliverables-at-risk";
import { PipelineHealthChart } from "@/components/dashboard/pipeline-health-chart";
import { PillTabs } from "@/components/ui/pill-tabs";
import { campaigns } from "@/lib/mock-data";
import { PLATFORM_DESCRIPTION } from "@/lib/platform-overview";
import { outreachPipelineStages } from "@/lib/pipeline-data";

const dashboardTabs = [
  { id: "overview", label: "Overview" },
  { id: "performance", label: "Performance" },
  { id: "activity", label: "Activity" },
  { id: "deals", label: "Deals" },
];

const pillars = [
  { label: "Creators", href: "/creators" },
  { label: "Pipeline", href: "/pipeline" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Analytics", href: "/analytics" },
  { label: "AI Workspace", href: "/ai-workspace" },
  { label: "Goals", href: "/analytics" },
  { label: "Outreach", href: "/pipeline" },
];

const campaignImages: Record<string, string> = {
  "cp-001":
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=280&fit=crop&q=80",
  "cp-002":
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=280&fit=crop&q=80",
  "cp-003":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=280&fit=crop&q=80",
  "cp-004":
    "https://images.unsplash.com/photo-1611162617474-5b21e939e113?w=400&h=280&fit=crop&q=80",
  "cp-005":
    "https://images.unsplash.com/photo-1513885535751-04e64f0eceaa?w=400&h=280&fit=crop&q=80",
  "cp-006":
    "https://images.unsplash.com/photo-1616046229476-7979a4138e2b?w=400&h=280&fit=crop&q=80",
};

const galleryImages = [
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop&q=80",
];

const stageCounts = outreachPipelineStages.map((stage) => ({
  label: stage.label,
  count: stage.id === "sourced" ? 18 : stage.id === "contacted" ? 14 : stage.id === "negotiating" ? 11 : stage.id === "approved" ? 8 : stage.id === "posted" ? 6 : stage.id === "completed" ? 4 : 3,
}));

export default function DashboardPage() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("overview");
  const activeCampaigns = campaigns.filter((c) => c.status === "active").slice(0, 6);
  const maxCount = Math.max(...stageCounts.map((s) => s.count));

  return (
    <div>
      <header>
        <p className="dl-brand">
          2026 <span className="dl-stars">★★★★★</span> PARTNERFLOW CRM
        </p>
        <h1 className="dl-page-title font-serif">
          Dark Luxury | Creator Partnerships
        </h1>
      </header>

      <section className="dl-block mb-6">
        <h2 className="dl-block-title font-serif">Dashboard Overview</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {PLATFORM_DESCRIPTION}
        </p>
      </section>

      <div className="mb-6">
        <PillTabs tabs={dashboardTabs} active={activeTab} onChange={setActiveTab} />
      </div>

      <div className="dl-pill-row">
        <span className="dl-pill-label">The 7 Pillars of Growth</span>
        <div className="dl-pills">
          {pillars.map((pillar) => (
            <Link
              key={pillar.label}
              href={pillar.href}
              className={`dl-pill ${pathname.startsWith(pillar.href) ? "dl-pill-active" : ""}`}
            >
              {pillar.label}
            </Link>
          ))}
        </div>
      </div>

      {activeTab === "overview" && (
        <>
          <section className="dl-block">
            <h2 className="dl-block-title font-serif">Active Campaigns | Q2 2026</h2>
            <div className="dl-campaign-grid">
              {activeCampaigns.map((campaign, i) => (
                <Link
                  key={campaign.id}
                  href={`/campaigns/${campaign.id}`}
                  className="dl-campaign-card"
                >
                  <div
                    className="dl-campaign-image"
                    style={{
                      backgroundImage: `url(${campaignImages[campaign.id] ?? campaignImages["cp-001"]})`,
                    }}
                  />
                  <div className="dl-campaign-footer">
                    <span className="dl-campaign-tag">
                      Campaign {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="dl-campaign-name">{campaign.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="dl-block">
            <DealsStatusTable />
          </section>

          <section className="dl-block">
            <h2 className="dl-block-title font-serif">Pipeline Timeline</h2>
            <div className="dl-timeline">
              {stageCounts.map((stage) => (
                <div key={stage.label} className="dl-timeline-item">
                  <div
                    className="dl-timeline-bar"
                    style={{ width: `${(stage.count / maxCount) * 55}%` }}
                  />
                  <span className="dl-timeline-label">{stage.label}</span>
                  <span className="text-[11px] text-muted-foreground">{stage.count}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="dl-block">
            <h2 className="dl-block-title font-serif">Partnership Gallery</h2>
            <div className="dl-gallery">
              {galleryImages.map((src) => (
                <div
                  key={src}
                  className="dl-gallery-item"
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>
          </section>
        </>
      )}

      {activeTab === "performance" && (
        <div className="grid gap-6 xl:grid-cols-2">
          <CampaignPerformanceChart />
          <PipelineHealthChart />
        </div>
      )}

      {activeTab === "activity" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <CreatorSegmentsChart />
          <DeliverablesAtRisk />
        </div>
      )}

      {activeTab === "deals" && (
        <div className="space-y-6">
          <DealsStatusTable />
          <AIRecommendations />
        </div>
      )}
    </div>
  );
}
