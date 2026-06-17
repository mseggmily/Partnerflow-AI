"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Bell,
  Bot,
  Calendar,
  Check,
  GitBranch,
  Megaphone,
  Plus,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Playfair_Display } from "next/font/google";
import "./dark-luxury-preview.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-preview-serif",
});

const pillars = [
  "Creators",
  "Pipeline",
  "Campaigns",
  "Analytics",
  "AI Workspace",
  "Goals",
  "Outreach",
];

const quickActions = [
  "Add a new creator",
  "Log a pipeline deal",
  "Launch a campaign brief",
  "Draft AI outreach",
  "Log partnership expense",
  "Review weekly ROI",
];

const navItems = [
  { icon: Users, label: "Creators" },
  { icon: GitBranch, label: "Pipeline" },
  { icon: Megaphone, label: "Campaigns" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Bot, label: "AI Workspace" },
  { icon: Target, label: "Goal Setting" },
  { icon: Sparkles, label: "Creator Scoring" },
];

const campaigns = [
  {
    id: 1,
    name: "Summer Skincare Launch",
    tag: "Campaign 01",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=280&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Back-to-School TikTok",
    tag: "Campaign 02",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e939e113?w=400&h=280&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Holiday Gift Guide",
    tag: "Campaign 03",
    image:
      "https://images.unsplash.com/photo-1513885535751-04e64f0eceaa?w=400&h=280&fit=crop&q=80",
  },
  {
    id: 4,
    name: "EcoHome Spring",
    tag: "Campaign 04",
    image:
      "https://images.unsplash.com/photo-1616046229476-7979a4138e2b?w=400&h=280&fit=crop&q=80",
  },
  {
    id: 5,
    name: "NovaPay Creator Push",
    tag: "Campaign 05",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=280&fit=crop&q=80",
  },
  {
    id: 6,
    name: "FitFlow Q2 Push",
    tag: "Campaign 06",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=280&fit=crop&q=80",
  },
];

const deals = [
  {
    status: "In progress",
    statusTone: "blue",
    name: "Lena Hoff — EcoHome Spring",
    course: "Instagram · Beauty",
    due: "Mar 18",
    priority: "High",
  },
  {
    status: "Negotiating",
    statusTone: "gold",
    name: "Riley Chen — NovaPay Push",
    course: "TikTok · Fintech",
    due: "Mar 22",
    priority: "High",
  },
  {
    status: "Not started",
    statusTone: "muted",
    name: "Priya Patel — Summer Glow",
    course: "YouTube · Skincare",
    due: "Apr 02",
    priority: "Medium",
  },
  {
    status: "In progress",
    statusTone: "blue",
    name: "Marcus Webb — CloudStack",
    course: "LinkedIn · B2B",
    due: "Mar 28",
    priority: "Medium",
  },
];

const habits = [
  "Review pipeline follow-ups",
  "Score new creator leads",
  "Check deliverable status",
  "Log campaign spend",
  "Send AI-drafted outreach",
  "Update ROI dashboard",
];

const moodImages = [
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop&q=80",
];

const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
const activeDays = [3, 7, 12, 14, 18, 21, 25, 28];

export function DarkLuxuryPreview() {
  return (
    <div className={`dl-preview ${playfair.variable}`}>
      <div className="dl-banner">
        <span>Design preview only — this is not the live app yet</span>
        <Link href="/dashboard" className="dl-banner-link">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to current dashboard
        </Link>
      </div>

      <div className="dl-shell">
        {/* ── Left sidebar ── */}
        <aside className="dl-sidebar">
          <div className="dl-sidebar-header">
            <p className="dl-hello">
              <span className="dl-serif">Hello,</span> Sarah!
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

          <div className="dl-section">
            <p className="dl-section-label">Quick Actions</p>
            <ul className="dl-action-list">
              {quickActions.map((action) => (
                <li key={action}>
                  <button type="button" className="dl-action-item">
                    <Plus className="h-3 w-3" />
                    {action}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="dl-section dl-section-grow">
            <p className="dl-section-label">Indexes</p>
            <nav className="dl-nav">
              {navItems.map((item) => (
                <button key={item.label} type="button" className="dl-nav-item">
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="dl-section">
            <p className="dl-section-label">Mood Board</p>
            <div className="dl-mood-mini">
              {moodImages.slice(0, 3).map((src) => (
                <div
                  key={src}
                  className="dl-mood-thumb"
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* ── Main content ── */}
        <main className="dl-main">
          <header className="dl-topbar">
            <div>
              <p className="dl-brand">
                2026 <span className="dl-stars">★★★★★</span> PARTNERFLOW CRM
              </p>
              <h1 className="dl-title dl-serif">
                Dark Luxury | Creator Partnerships
              </h1>
            </div>
          </header>

          <div className="dl-pill-row">
            <span className="dl-pill-label">The 7 Pillars of Growth</span>
            <div className="dl-pills">
              {pillars.map((pill, i) => (
                <button
                  key={pill}
                  type="button"
                  className={`dl-pill ${i === 0 ? "dl-pill-active" : ""}`}
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>

          <section className="dl-block">
            <h2 className="dl-block-title dl-serif">
              Active Campaigns | Q2 2026
            </h2>
            <div className="dl-campaign-grid">
              {campaigns.map((c) => (
                <article key={c.id} className="dl-campaign-card">
                  <div
                    className="dl-campaign-image"
                    style={{ backgroundImage: `url(${c.image})` }}
                  />
                  <div className="dl-campaign-footer">
                    <span className="dl-campaign-tag">{c.tag}</span>
                    <p className="dl-campaign-name">{c.name}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="dl-block">
            <h2 className="dl-block-title dl-serif">Current Deals</h2>
            <div className="dl-table-wrap">
              <table className="dl-table">
                <thead>
                  <tr>
                    <th>Status</th>
                    <th>Deal</th>
                    <th>Platform</th>
                    <th>Due</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {deals.map((deal) => (
                    <tr key={deal.name}>
                      <td>
                        <span className={`dl-status dl-status-${deal.statusTone}`}>
                          {deal.status}
                        </span>
                      </td>
                      <td className="dl-table-strong">{deal.name}</td>
                      <td>{deal.course}</td>
                      <td>{deal.due}</td>
                      <td>
                        <span
                          className={`dl-priority ${
                            deal.priority === "High" ? "dl-priority-high" : ""
                          }`}
                        >
                          {deal.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="dl-block">
            <h2 className="dl-block-title dl-serif">Pipeline Timeline</h2>
            <div className="dl-timeline">
              {["Sourced", "Contacted", "Negotiating", "Approved", "Posted", "Paid"].map(
                (stage, i) => (
                  <div key={stage} className="dl-timeline-item">
                    <div className="dl-timeline-bar" style={{ width: `${55 - i * 6}%` }} />
                    <span className="dl-timeline-label">{stage}</span>
                  </div>
                )
              )}
            </div>
          </section>

          <section className="dl-block">
            <h2 className="dl-block-title dl-serif">Partnership Gallery</h2>
            <div className="dl-gallery">
              {moodImages.map((src) => (
                <div
                  key={src}
                  className="dl-gallery-item"
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>
          </section>
        </main>

        {/* ── Right sidebar ── */}
        <aside className="dl-rail">
          <div className="dl-quote-card">
            <div
              className="dl-quote-image"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=700&fit=crop&q=80)",
              }}
            />
            <blockquote className="dl-quote">
              <p className="dl-serif">
                &ldquo;The best partnerships aren&apos;t transactions — they&apos;re
                collaborations that compound.&rdquo;
              </p>
              <footer>— Growth Ops Principle</footer>
            </blockquote>
          </div>

          <div className="dl-widget">
            <h3 className="dl-widget-title dl-serif">Partnership Habits</h3>
            <ul className="dl-checklist">
              {habits.map((habit, i) => (
                <li key={habit} className={i < 4 ? "dl-check-done" : ""}>
                  <span className="dl-check-box">
                    {i < 4 && <Check className="h-3 w-3" />}
                  </span>
                  {habit}
                </li>
              ))}
            </ul>
            <div className="dl-progress">
              <div className="dl-progress-fill" style={{ width: "67%" }} />
            </div>
            <p className="dl-progress-label">4 of 6 complete this week</p>
          </div>

          <div className="dl-widget">
            <div className="dl-widget-head">
              <h3 className="dl-widget-title dl-serif">March 2026</h3>
              <Calendar className="h-4 w-4 text-[#8a8272]" />
            </div>
            <div className="dl-calendar">
              {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                <span key={d} className="dl-cal-head">
                  {d}
                </span>
              ))}
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              {calendarDays.map((day) => (
                <span
                  key={day}
                  className={`dl-cal-day ${
                    activeDays.includes(day) ? "dl-cal-active" : ""
                  } ${day === 18 ? "dl-cal-today" : ""}`}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
