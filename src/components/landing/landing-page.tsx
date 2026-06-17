import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  GitBranch,
  LayoutDashboard,
  Megaphone,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "AI Workflows", href: "#ai" },
  { label: "Analytics", href: "#analytics" },
];

const audiences = [
  {
    title: "Influencer Marketing Teams",
    description:
      "Run multi-platform creator programs without spreadsheets, scattered DMs, or lost deliverables.",
    icon: Megaphone,
  },
  {
    title: "Brand Partnerships Leads",
    description:
      "Negotiate faster, track commitments, and keep finance aligned on spend and projected returns.",
    icon: Target,
  },
  {
    title: "Growth & Performance Marketers",
    description:
      "Connect creator spend to revenue, compare campaign ROI, and double down on what converts.",
    icon: TrendingUp,
  },
  {
    title: "Creator Ops & Agencies",
    description:
      "Manage rosters at scale with scoring, pipeline stages, and AI-assisted outreach in one workspace.",
    icon: Users,
  },
];

const features = [
  {
    icon: Users,
    title: "Creator Database",
    description:
      "Search and filter creators by platform, niche, audience size, engagement, and partnership status.",
    color: "border border-primary/20 bg-primary/10 text-primary",
  },
  {
    icon: GitBranch,
    title: "Outreach Pipeline",
    description:
      "Kanban from Sourced to Paid with follow-up alerts, priority flags, and deal value at every stage.",
    color: "border border-primary/20 bg-primary/10 text-primary",
  },
  {
    icon: Megaphone,
    title: "Campaign Management",
    description:
      "Briefs, assigned creators, deliverable tracking, spend vs. budget, and performance status in one view.",
    color: "border border-primary/20 bg-primary/10 text-primary",
  },
  {
    icon: Bot,
    title: "AI Workspace",
    description:
      "Generate outreach, follow-ups, briefs, counter-offers, and risk summaries in seconds.",
    color: "border border-primary/20 bg-primary/10 text-primary",
  },
  {
    icon: Star,
    title: "Creator Scoring",
    description:
      "Objective 0–100 scores from engagement, audience fit, reliability, and fake-follower safety.",
    color: "border border-primary/20 bg-primary/10 text-primary",
  },
  {
    icon: BarChart3,
    title: "ROI Analytics",
    description:
      "Campaign ROI, revenue attribution, funnel conversion, and niche performance dashboards.",
    color: "border border-primary/20 bg-primary/10 text-primary",
  },
];

const aiWorkflows = [
  "Personalized first-touch outreach tailored to each creator",
  "Follow-up sequences when deals stall in pipeline",
  "Campaign briefs aligned to brand goals and deliverables",
  "Creator match recommendations for upcoming launches",
  "Negotiation counter-offers with rate benchmarks",
  "Fake follower and brand-safety risk summaries",
];

const scoringFactors = [
  { label: "Engagement quality", weight: "30%" },
  { label: "Audience fit", weight: "25%" },
  { label: "Past campaign performance", weight: "20%" },
  { label: "Fake follower safety", weight: "15%" },
  { label: "Reliability & responsiveness", weight: "10%" },
];

const campaignCapabilities = [
  "Live budget and spend tracking across active campaigns",
  "Deliverable completion with at-risk content flagged early",
  "Creator assignments with score and platform context",
  "Performance status: on track, at risk, or exceeding",
  "Payment and revenue attribution per campaign",
];

const analyticsHighlights = [
  { metric: "4.2x", label: "Avg. campaign ROI" },
  { metric: "$1.8M", label: "Attributed revenue tracked" },
  { metric: "87%", label: "Deliverable completion rate" },
  { metric: "34%", label: "Faster deal cycle" },
];

const operationalBenefits = [
  {
    icon: Zap,
    title: "Ship campaigns faster",
    description:
      "Replace manual research and copy-paste outreach with AI workflows and a centralized creator roster.",
  },
  {
    icon: Shield,
    title: "Reduce partnership risk",
    description:
      "Score creators before you pay. Flag fake followers, overdue deliverables, and stalled negotiations early.",
  },
  {
    icon: CheckCircle2,
    title: "Fewer dropped balls",
    description:
      "Pipeline stages, follow-up reminders, and deliverable trackers keep every deal moving toward completion.",
  },
  {
    icon: BarChart3,
    title: "Prove program ROI",
    description:
      "Tie spend to revenue with analytics leadership can trust — not vanity metrics in a slide deck.",
  },
];

function LandingNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/30 bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <span className="font-serif text-[15px] tracking-tight">
            PartnerFlow{" "}
            <span className="text-muted-foreground">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link href="/dashboard">
          <Button size="sm">
            Open Dashboard
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </header>
  );
}

function ProductPreview() {
  const stats = [
    { label: "Total Creators", value: "847" },
    { label: "Campaign Spend", value: "$248K" },
    { label: "Lead Conversion", value: "4.2x" },
    { label: "Active Campaigns", value: "12" },
  ];

  return (
    <div className="relative mx-auto mt-16 max-w-5xl px-4 sm:px-6 lg:mt-20 lg:px-8">
      <div className="glass-card overflow-hidden p-4 sm:p-6">
        <div className="space-y-4">
          <div className="flex justify-end">
            <div className="pill-tabs">
              <span className="pill-tab pill-tab-active">Overview</span>
              <span className="pill-tab">Performance</span>
              <span className="pill-tab">Activity</span>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-4">
                <p className="dl-section-label mb-1">{stat.label}</p>
                <p className="font-serif text-xl text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>
          <div className="glass-card p-4">
            <p className="mb-3 font-serif text-sm">Deals Status</p>
            <div className="space-y-2">
              {["Maya Chen · Deal Won", "Jordan Lee · Into Call", "Alex Rivera · New Lead"].map(
                (row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded border border-border bg-secondary px-3 py-2 text-[12px]"
                  >
                    <span>{row.split(" · ")[0]}</span>
                    <span className="dl-status dl-status-gold">
                      {row.split(" · ")[1]}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
      {children}
    </p>
  );
}

function FeatureBlock({
  id,
  badge,
  title,
  description,
  children,
  reverse = false,
}: {
  id?: string;
  badge: string;
  title: string;
  description: string;
  children: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div
      id={id}
      className={cn(
        "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
        reverse && "lg:[&>*:first-child]:order-2"
      )}
    >
      <div className="space-y-4">
        <SectionLabel>{badge}</SectionLabel>
        <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
          {title}
        </h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <div>{children}</div>
    </div>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-8 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(201,169,98,0.08),transparent)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[12px] font-medium text-primary">
            <Bot className="h-3.5 w-3.5" />
            AI-powered creator partnership CRM
          </div>
          <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Run creator partnerships like a{" "}
            <span className="text-primary">revenue engine</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            PartnerFlow AI helps growth teams source creators, score fit, manage
            campaigns, and prove ROI — without spreadsheets, inbox chaos, or
            guesswork.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/dashboard">
              <Button size="lg" className="h-11 px-6 text-[15px]">
                Open Dashboard
                <LayoutDashboard className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#features">
              <Button variant="outline" size="lg" className="h-11 px-6 text-[15px]">
                Explore features
              </Button>
            </a>
          </div>
          <p className="mt-4 text-[13px] text-muted-foreground">
            No credit card · Demo data included · Ready in one click
          </p>
        </div>

        <ProductPreview />
      </section>

      {/* Social proof */}
      <section className="border-y border-border bg-card py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {analyticsHighlights.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">
                {item.metric}
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What it does */}
      <section id="product" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>The product</SectionLabel>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              One workspace for the entire creator partnership lifecycle
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              PartnerFlow AI replaces fragmented tools with a single system of
              record — from the first creator search to final payment and ROI
              reporting.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Discover & evaluate creators across Instagram, TikTok, YouTube, and more",
              "Move deals through a structured pipeline with clear next steps",
              "Launch campaigns with briefs, budgets, and deliverable tracking",
              "Use AI to draft outreach, follow-ups, and negotiation responses",
              "Score every creator on fit, quality, and partnership potential",
              "Report spend, revenue, and ROI to stakeholders with confidence",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-3 rounded-xl border border-border/70 bg-card p-4 shadow-[var(--shadow-card)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-[14px] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-t border-white/[0.06] bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Built for</SectionLabel>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Teams that live and die by creator ROI
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Whether you run influencer programs in-house or manage clients at
              an agency, PartnerFlow AI is built for operators who need speed,
              visibility, and accountability.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {audiences.map((audience) => (
              <div
                key={audience.title}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:border-primary/15 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <audience.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {audience.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key features */}
      <section id="features" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Key features</SectionLabel>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything you need to scale creator partnerships
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:border-primary/15 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                    feature.color
                  )}
                >
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{feature.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI workflows */}
      <section id="ai" className="border-t border-border/60 bg-muted/15 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FeatureBlock
            badge="AI-powered workflows"
            title="Your copilot for outreach, briefs, and deal velocity"
            description="PartnerFlow Copilot turns creator and campaign context into ready-to-send outputs. Spend less time writing DMs and more time closing partnerships that perform."
          >
            <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] via-card to-card p-6 shadow-[var(--shadow-card)]">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <p className="text-sm font-semibold">AI Workspace</p>
              </div>
              <ul className="space-y-3">
                {aiWorkflows.map((workflow) => (
                  <li
                    key={workflow}
                    className="flex gap-3 rounded-lg border border-border/60 bg-background/80 px-3 py-2.5 text-[13px]"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {workflow}
                  </li>
                ))}
              </ul>
            </div>
          </FeatureBlock>
        </div>
      </section>

      {/* Creator scoring */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FeatureBlock
            badge="Creator scoring"
            title="Know who to prioritize before you send a contract"
            description="Every creator gets a transparent 0–100 score with tier labels — Priority Partner, Strong Fit, Test Campaign, or Low Priority — so your team aligns on who deserves budget."
            reverse
          >
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div>
                  <p className="font-semibold">Maya Chen</p>
                  <p className="text-[13px] text-muted-foreground">
                    @mayachen · TikTok · Beauty
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-500/15 px-3 py-1.5 text-sm font-semibold text-emerald-400 ring-1 ring-emerald-500/30">
                  94 · Priority Partner
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {scoringFactors.map((factor) => (
                  <div key={factor.label}>
                    <div className="mb-1.5 flex justify-between text-[13px]">
                      <span className="text-muted-foreground">
                        {factor.label}
                      </span>
                      <span className="font-medium">{factor.weight}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: factor.weight,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FeatureBlock>
        </div>
      </section>

      {/* Campaign tracking */}
      <section className="border-t border-white/[0.06] bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FeatureBlock
            badge="Campaign tracking"
            title="From brief to posted content — nothing slips through"
            description="Track every campaign's budget, assigned creators, deliverables, and performance status. See what's on track and what's at risk before launch day."
          >
            <div className="space-y-3">
              {campaignCapabilities.map((capability, i) => (
                <div
                  key={capability}
                  className="flex items-start gap-3 rounded-xl border border-border/70 bg-card px-4 py-3.5 shadow-[var(--shadow-card)]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[11px] font-semibold text-primary">
                    {i + 1}
                  </span>
                  <p className="text-[14px] leading-relaxed">{capability}</p>
                </div>
              ))}
            </div>
          </FeatureBlock>
        </div>
      </section>

      {/* ROI analytics */}
      <section id="analytics" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FeatureBlock
            badge="ROI analytics"
            title="Prove the business impact of every creator dollar"
            description="Dashboards for campaign ROI, spend vs. revenue, creator performance, platform engagement, niche trends, and pipeline conversion — built for weekly business reviews, not vanity reports."
            reverse
          >
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]">
              <p className="text-sm font-semibold">Campaign ROI overview</p>
              <div className="mt-5 space-y-4">
                {[
                  { name: "Summer Skincare Launch", roi: "5.1x", spend: "$48K" },
                  { name: "Back-to-School TikTok", roi: "3.8x", spend: "$32K" },
                  { name: "Holiday Gift Guide", roi: "4.6x", spend: "$61K" },
                ].map((campaign) => (
                  <div
                    key={campaign.name}
                    className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/20 px-3 py-2.5"
                  >
                    <div>
                      <p className="text-[13px] font-medium">{campaign.name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        Spend {campaign.spend}
                      </p>
                    </div>
                    <span className="text-sm font-semibold tabular-nums text-emerald-600">
                      {campaign.roi}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-emerald-500/10 px-3 py-2.5 ring-1 ring-emerald-500/20">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-400/80">
                    Total revenue
                  </p>
                  <p className="mt-0.5 text-lg font-semibold text-emerald-400">
                    $1.8M
                  </p>
                </div>
                <div className="rounded-lg bg-primary/5 px-3 py-2.5 ring-1 ring-primary/10">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                    Avg. ROI
                  </p>
                  <p className="mt-0.5 text-lg font-semibold text-primary">
                    4.2x
                  </p>
                </div>
              </div>
            </div>
          </FeatureBlock>
        </div>
      </section>

      {/* Operational benefits */}
      <section className="border-t border-white/[0.06] bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>Why teams switch</SectionLabel>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Operational benefits you feel in week one
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              PartnerFlow AI is designed for the messy reality of creator
              partnerships — not a perfect-world demo.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {operationalBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex gap-4 rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/[0.08] via-background to-background px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to run creator partnerships with clarity?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                Open the dashboard and explore a fully loaded demo — creators,
                campaigns, pipeline, analytics, and AI tools included.
              </p>
              <Link href="/dashboard" className="mt-8 inline-block">
                <Button size="lg" className="h-11 px-8 text-[15px]">
                  Open Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">PartnerFlow AI</span>
          </div>
          <p className="text-[13px] text-muted-foreground">
            Creator Partnership CRM · Built for growth teams
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/case-study"
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Case study
            </Link>
            <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              Open Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
