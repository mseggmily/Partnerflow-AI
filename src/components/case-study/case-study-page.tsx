import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Database,
  GitBranch,
  LayoutDashboard,
  Lightbulb,
  Megaphone,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "users", label: "Target Users" },
  { id: "features", label: "Key Features" },
  { id: "strategy", label: "Product Strategy" },
  { id: "ai", label: "AI Workflows" },
  { id: "database", label: "Database Thinking" },
  { id: "use-case", label: "Use Case" },
  { id: "built", label: "What I Built" },
  { id: "impact", label: "Business Impact" },
  { id: "screenshots", label: "Screenshots" },
  { id: "takeaway", label: "Takeaway" },
];

function CaseStudyNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#08080c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          PartnerFlow AI
        </Link>
        <Link href="/dashboard">
          <Button size="sm" variant="outline">
            Open Dashboard
            <LayoutDashboard className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </header>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-muted-foreground">
      {children}
    </div>
  );
}

function Callout({
  title,
  children,
  variant = "default",
}: {
  title: string;
  children: React.ReactNode;
  variant?: "default" | "insight";
}) {
  return (
    <div
      className={cn(
        "my-6 rounded-xl border p-5",
        variant === "insight"
          ? "border-primary/20 bg-primary/[0.04]"
          : "border-border/70 bg-muted/20"
      )}
    >
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <div className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

function ScreenshotFrame({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between border-b border-border/60 bg-muted/30 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <span className="text-[11px] font-medium text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      <figcaption className="border-t border-border/60 bg-muted/10 px-4 py-3 text-[13px] leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

function DashboardScreenshot() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-primary/10 bg-gradient-to-r from-primary/[0.06] to-transparent p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
          Command center
        </p>
        <p className="mt-1 text-sm font-semibold">Good afternoon, Sarah</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          3 deliverables at risk · 12 active deals · 4 AI recommendations
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { l: "Creators", v: "847" },
          { l: "Campaigns", v: "12" },
          { l: "ROI", v: "4.2x" },
        ].map((s) => (
          <div
            key={s.l}
            className="rounded-lg border border-border/60 bg-background p-2.5 text-center"
          >
            <p className="text-[9px] uppercase tracking-wider text-muted-foreground">
              {s.l}
            </p>
            <p className="text-sm font-semibold tabular-nums">{s.v}</p>
          </div>
        ))}
      </div>
      <div className="flex h-20 items-end gap-1.5 rounded-lg border border-border/60 bg-background p-3">
        {[45, 70, 55, 85, 78].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-primary/75"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function CreatorsScreenshot() {
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="h-8 flex-1 rounded-lg border border-border/60 bg-muted/30" />
        <div className="h-8 w-20 rounded-lg border border-border/60 bg-muted/30" />
      </div>
      {[
        { name: "Maya Chen", score: 94, tier: "Priority", platform: "TikTok" },
        { name: "Jordan Lee", score: 81, tier: "Strong Fit", platform: "IG" },
        { name: "Alex Rivera", score: 67, tier: "Test", platform: "YouTube" },
      ].map((c) => (
        <div
          key={c.name}
          className="flex items-center justify-between rounded-lg border border-border/60 bg-background px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-primary/20" />
            <div>
              <p className="text-[12px] font-medium">{c.name}</p>
              <p className="text-[10px] text-muted-foreground">{c.platform}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold text-emerald-600">{c.score}</p>
            <p className="text-[9px] text-muted-foreground">{c.tier}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PipelineScreenshot() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {[
        { stage: "Contacted", count: 8, color: "bg-blue-100" },
        { stage: "Negotiating", count: 5, color: "bg-violet-100" },
        { stage: "Approved", count: 4, color: "bg-emerald-100" },
      ].map((col) => (
        <div
          key={col.stage}
          className="w-28 shrink-0 rounded-lg border border-border/60 bg-muted/20 p-2"
        >
          <p className="text-[10px] font-semibold">{col.stage}</p>
          <p className="text-[9px] text-muted-foreground">{col.count} deals</p>
          <div className={cn("mt-2 h-14 rounded-md", col.color)} />
          <div className={cn("mt-1.5 h-10 rounded-md", col.color, "opacity-60")} />
        </div>
      ))}
    </div>
  );
}

function AnalyticsScreenshot() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-2.5">
          <p className="text-[9px] uppercase text-muted-foreground">Revenue</p>
          <p className="text-sm font-semibold text-emerald-700">$1.8M</p>
        </div>
        <div className="rounded-lg border border-border/60 bg-primary/5 p-2.5">
          <p className="text-[9px] uppercase text-muted-foreground">Avg ROI</p>
          <p className="text-sm font-semibold text-primary">4.2x</p>
        </div>
      </div>
      {[
        { name: "Summer Skincare", roi: "5.1x" },
        { name: "Back-to-School", roi: "3.8x" },
      ].map((c) => (
        <div
          key={c.name}
          className="flex justify-between rounded-lg border border-border/60 px-3 py-2 text-[11px]"
        >
          <span>{c.name}</span>
          <span className="font-semibold text-emerald-600">{c.roi}</span>
        </div>
      ))}
    </div>
  );
}

function AIWorkspaceScreenshot() {
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_1.2fr]">
      <div className="space-y-1.5">
        {["Outreach", "Follow-up", "Brief", "Match"].map((t, i) => (
          <div
            key={t}
            className={cn(
              "rounded-lg border px-2.5 py-2 text-[11px]",
              i === 0
                ? "border-primary/30 bg-primary/[0.06] font-medium"
                : "border-border/60"
            )}
          >
            {t}
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border/60 bg-muted/20 p-3">
        <p className="text-[10px] font-medium text-muted-foreground">
          Generated outreach
        </p>
        <div className="mt-2 space-y-1.5">
          <div className="h-2 w-full rounded bg-muted" />
          <div className="h-2 w-[92%] rounded bg-muted" />
          <div className="h-2 w-[85%] rounded bg-muted" />
          <div className="h-2 w-[78%] rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

export function CaseStudyPage() {
  return (
    <div className="min-h-screen bg-background">
      <CaseStudyNav />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {/* Hero */}
        <header className="border-b border-border/60 pb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
            Portfolio Case Study
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            PartnerFlow AI
          </h1>
          <p className="mt-2 text-lg text-muted-foreground sm:text-xl">
            Building the CRM I wished existed for creator partnership operations
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
            <span>
              <strong className="font-medium text-foreground">Role:</strong>{" "}
              Product builder · Growth & partnerships operator
            </span>
            <span>
              <strong className="font-medium text-foreground">Stack:</strong>{" "}
              Next.js, TypeScript, Tailwind
            </span>
            <span>
              <strong className="font-medium text-foreground">Scope:</strong>{" "}
              Full product design & front-end build
            </span>
          </div>

          <nav className="mt-8 flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-border/70 bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/20 hover:text-foreground"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </header>

        <div className="py-12 space-y-16 sm:space-y-20">
          {/* Project Overview */}
          <section>
            <SectionHeading
              id="overview"
              eyebrow="01 · Project Overview"
              title="A creator partnership CRM built from operator pain, not pitch-deck fantasy"
            />
            <Prose>
              <p>
                I built PartnerFlow AI because I kept running into the same wall:
                creator programs scale faster than the tools teams use to run
                them. Outreach lives in inboxes. Creator lists live in
                spreadsheets. Campaign status lives in someone&apos;s head. And
                when leadership asks &ldquo;what&apos;s our ROI?&rdquo; — you spend
                a week stitching together numbers instead of running the program.
              </p>
              <p>
                PartnerFlow AI is my answer to that gap. It&apos;s a full-stack
                product concept — dashboard, creator database, outreach pipeline,
                campaign tracker, analytics layer, and AI workspace — designed the
                way a partnerships or community operator would actually want to
                work. Not a generic CRM with an &ldquo;influencer&rdquo; label
                slapped on. A system built around how creator deals actually move:
                source, score, outreach, negotiate, deliver, pay, report.
              </p>
              <p>
                This is a portfolio piece and working prototype. Every screen is
                functional with realistic mock data, so you can click through the
                full workflow — not just admire static mocks.
              </p>
            </Prose>
          </section>

          {/* Problem */}
          <section>
            <SectionHeading
              id="problem"
              eyebrow="02 · Problem"
              title="Creator ops breaks down in the handoffs"
            />
            <Prose>
              <p>
                Most teams don&apos;t fail at finding creators. They fail at{" "}
                <em>operating</em> creator relationships at scale. The pain
                points I designed around are ones I&apos;ve seen (and lived)
                repeatedly:
              </p>
            </Prose>
            <ul className="mt-5 space-y-3">
              {[
                "No single source of truth — creator info scattered across Notion, Sheets, DMs, and agency decks",
                "Subjective creator selection — 'this person feels right' instead of scored, comparable evaluation",
                "Pipeline amnesia — deals stall because follow-ups aren't visible or owned",
                "Campaign blind spots — budget spent, deliverables overdue, no one sees it until launch week",
                "ROI theater — reporting built for slides, not for deciding where to put the next dollar",
                "Manual copy-paste outreach — every operator becomes a part-time copywriter",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-lg border border-border/60 bg-card px-4 py-3 text-[14px] leading-relaxed"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Callout title="The core insight" variant="insight">
              Creator partnership teams don&apos;t need another content calendar.
              They need an <strong>operating system</strong> — one that connects
              people, deals, deliverables, and dollars in a single loop.
            </Callout>
          </section>

          {/* Solution */}
          <section>
            <SectionHeading
              id="solution"
              eyebrow="03 · Solution"
              title="One workspace from first touch to final ROI report"
            />
            <Prose>
              <p>
                PartnerFlow AI unifies the creator partnership lifecycle into a
                single product surface. Instead of switching between five tools,
                operators work in one environment where context carries forward —
                a creator&apos;s score, pipeline stage, campaign assignment, and
                revenue contribution all connect.
              </p>
              <p>
                The solution has three layers:
              </p>
            </Prose>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Database,
                  title: "System of record",
                  body: "Searchable creator database with scoring, filters, and full profiles.",
                },
                {
                  icon: GitBranch,
                  title: "Execution layer",
                  body: "Pipeline kanban, campaign tracking, deliverable monitoring, follow-up alerts.",
                },
                {
                  icon: BarChart3,
                  title: "Intelligence layer",
                  body: "ROI analytics, AI-generated outreach, and prioritized recommendations.",
                },
              ].map((layer) => (
                <div
                  key={layer.title}
                  className="rounded-xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <layer.icon className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold">{layer.title}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                    {layer.body}
                  </p>
                </div>
              ))}
            </div>
            <Prose>
              <p>
                The product is opinionated about workflow. Creators get scored
                before they get budget. Deals move through defined stages. Campaigns
                surface at-risk deliverables before they become crises. AI handles
                repetitive writing; humans handle relationships and decisions.
              </p>
            </Prose>
          </section>

          {/* Target Users */}
          <section>
            <SectionHeading
              id="users"
              eyebrow="04 · Target Users"
              title="Built for the people who actually run creator programs"
            />
            <Prose>
              <p>
                I didn&apos;t design this for engineers or executives in isolation.
                I designed it for the operators in the middle — the people who
                wake up to overdue follow-ups and go to bed wondering if that
                TikTok creator ever signed the brief.
              </p>
            </Prose>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Megaphone,
                  title: "Influencer marketing managers",
                  body: "Running multi-platform programs and need visibility across dozens of active relationships.",
                },
                {
                  icon: Target,
                  title: "Partnerships & brand collab leads",
                  body: "Negotiating rates, tracking commitments, and aligning with finance on spend.",
                },
                {
                  icon: Users,
                  title: "Community & creator ops",
                  body: "Managing rosters, ambassador tiers, and long-term creator relationships.",
                },
                {
                  icon: TrendingUp,
                  title: "Growth marketers",
                  body: "Connecting creator spend to revenue and optimizing toward performance, not vanity metrics.",
                },
              ].map((user) => (
                <div
                  key={user.title}
                  className="flex gap-4 rounded-xl border border-border/70 bg-card p-5"
                >
                  <user.icon className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">{user.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                      {user.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Features */}
          <section>
            <SectionHeading
              id="features"
              eyebrow="05 · Key Features"
              title="Seven modules that map to how teams actually work"
            />
            <div className="mt-6 space-y-4">
              {[
                {
                  name: "Dashboard",
                  desc: "Command center with KPIs, campaign performance, pipeline health, at-risk deliverables, and AI recommendations.",
                },
                {
                  name: "Creator Database",
                  desc: "13-column searchable table with platform, niche, engagement, quality score, fake-follower risk, and dynamic creator scoring.",
                },
                {
                  name: "Creator Profiles",
                  desc: "Full profile pages with score breakdowns, tier labels, campaign history, and contact context.",
                },
                {
                  name: "Outreach Pipeline",
                  desc: "7-stage kanban (Sourced → Paid) with priority flags, follow-up overdue highlighting, and deal value tracking.",
                },
                {
                  name: "Campaign Management",
                  desc: "Card and table views with budget tracking, deliverable progress, performance status, and detail pages.",
                },
                {
                  name: "Analytics",
                  desc: "ROI dashboards, creator performance tables, platform engagement, niche trends, funnel conversion, payment status.",
                },
                {
                  name: "AI Workspace",
                  desc: "Six tools: outreach, follow-up, briefs, creator matching, negotiation, and risk summaries — with generate, copy, and regenerate flows.",
                },
              ].map((f, i) => (
                <div
                  key={f.name}
                  className="flex gap-4 rounded-xl border border-border/70 bg-card p-4 sm:p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{f.name}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Product Strategy */}
          <section>
            <SectionHeading
              id="strategy"
              eyebrow="06 · Product Strategy"
              title="Opinionated workflow beats feature buffet"
            />
            <Prose>
              <p>
                My product strategy was simple: optimize for{" "}
                <strong>operator speed and executive trust</strong>. Speed means
                fewer clicks to answer &ldquo;who should I contact today?&rdquo;
                Trust means every number on the dashboard can be explained.
              </p>
              <p>Three strategic bets shaped the build:</p>
            </Prose>
            <ol className="mt-5 space-y-4">
              {[
                {
                  title: "Score before spend",
                  body: "Creator scoring isn't a nice-to-have — it's the foundation for prioritization. I built a weighted formula (engagement, audience fit, past performance, fake follower safety, reliability) that outputs a 0–100 score and tier label every team member can align on.",
                },
                {
                  title: "Pipeline as the daily driver",
                  body: "Most CRMs bury the pipeline. I made it a first-class surface with overdue follow-ups, priority badges, and stage-level value — because that's what operators check every morning.",
                },
                {
                  title: "AI as acceleration, not replacement",
                  body: "The AI workspace generates drafts operators edit and send. It doesn't auto-send or auto-negotiate. That keeps humans in the loop while cutting the 20 minutes per outreach message down to two.",
                },
              ].map((bet, i) => (
                <li
                  key={bet.title}
                  className="rounded-xl border border-border/70 bg-card p-5"
                >
                  <p className="text-sm font-semibold">
                    {i + 1}. {bet.title}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {bet.body}
                  </p>
                </li>
              ))}
            </ol>
            <Callout title="What I deliberately didn't build">
              Backend integrations, payment processing, e-signatures, or a
              marketplace. This prototype focuses on the operator experience and
              decision surfaces — the parts that differentiate a creator CRM from
              a generic one. Integrations are the next layer, not the proof of
              concept.
            </Callout>
          </section>

          {/* AI Workflows */}
          <section>
            <SectionHeading
              id="ai"
              eyebrow="07 · AI Workflows"
              title="AI where operators lose the most time: writing and prioritizing"
            />
            <Prose>
              <p>
                I mapped six high-frequency tasks where AI adds immediate value
                without requiring live API keys for the portfolio demo. Each tool
                pulls context from the creator and campaign data already in the
                system — so outputs feel personalized, not templated.
              </p>
            </Prose>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Outreach Generator — first-touch DMs with creator and campaign context",
                "Follow-up Generator — re-engagement when deals stall",
                "Campaign Brief Generator — structured briefs aligned to goals",
                "Creator Match Recommendations — scored suggestions for upcoming launches",
                "Negotiation Assistant — counter-offer drafts with rate benchmarks",
                "Fake Follower Risk Summary — brand-safety flags before signing",
              ].map((tool) => (
                <div
                  key={tool}
                  className="flex gap-2 rounded-lg border border-border/60 bg-muted/15 px-3 py-2.5 text-[13px]"
                >
                  <Bot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  {tool}
                </div>
              ))}
            </div>
            <Prose>
              <p>
                Each tool has a consistent UX: configure inputs, generate with a
                loading state, copy or regenerate. The dashboard also surfaces AI
                recommendations as prioritized action cards — so insights aren&apos;t
                trapped inside the AI workspace.
              </p>
            </Prose>
          </section>

          {/* Database Thinking */}
          <section>
            <SectionHeading
              id="database"
              eyebrow="08 · Database Thinking"
              title="Modeling creators like assets, not contacts"
            />
            <Prose>
              <p>
                A creator CRM needs richer data than a sales CRM. I structured
                the data model around what partnerships teams actually evaluate:
              </p>
            </Prose>
            <div className="mt-6 overflow-x-auto rounded-xl border border-border/70">
              <table className="w-full min-w-[480px] text-[13px]">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left">
                    <th className="px-4 py-3 font-semibold">Entity</th>
                    <th className="px-4 py-3 font-semibold">Key fields</th>
                    <th className="px-4 py-3 font-semibold">Why it matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {[
                    {
                      entity: "Creator",
                      fields: "Platform, niche, audience, engagement, quality score, fake follower risk, rate, status",
                      why: "Enables filtering, scoring, and roster management",
                    },
                    {
                      entity: "Campaign",
                      fields: "Budget, spend, revenue, ROI, deliverables, performance status, assigned creators",
                      why: "Connects spend to outcomes and flags at-risk programs",
                    },
                    {
                      entity: "Pipeline Item",
                      fields: "Stage, priority, follow-up date, estimated rate, campaign link",
                      why: "Drives daily operator workflow and deal velocity",
                    },
                    {
                      entity: "Score Result",
                      fields: "Weighted components, tier, explanations",
                      why: "Makes creator selection transparent and defensible",
                    },
                  ].map((row) => (
                    <tr key={row.entity} className="bg-card">
                      <td className="px-4 py-3 font-medium">{row.entity}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {row.fields}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {row.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Prose>
              <p>
                Relationships tie it together: creators link to pipeline items,
                campaigns, and score calculations. The creator database table is
                wide (13 columns) because operators need to compare creators
                side-by-side without opening ten profiles. The profile page goes
                deep when you&apos;re ready to commit.
              </p>
            </Prose>
          </section>

          {/* Growth Operations Use Case */}
          <section>
            <SectionHeading
              id="use-case"
              eyebrow="09 · Growth Operations Use Case"
              title="A week in the life: launching a TikTok creator sprint"
            />
            <Prose>
              <p>
                Here&apos;s how PartnerFlow AI supports a realistic growth ops
                scenario — launching a two-week TikTok creator sprint for a
                skincare brand:
              </p>
            </Prose>
            <div className="mt-6 space-y-0 border-l-2 border-primary/20 pl-6">
              {[
                {
                  step: "Monday — Source & score",
                  detail: "Filter creators by TikTok, beauty niche, engagement > 4%, fake follower risk = low. Sort by creator score. Flag top 15 as outreach targets.",
                },
                {
                  step: "Tuesday — Outreach at scale",
                  detail: "Use AI Outreach Generator with campaign context. Move contacted creators into pipeline. Set follow-up dates.",
                },
                {
                  step: "Wed–Fri — Negotiate & assign",
                  detail: "Track deals in Negotiating stage. Use negotiation assistant for counter-offers. Move approved creators into campaign with deliverable dates.",
                },
                {
                  step: "Week 2 — Deliver & monitor",
                  detail: "Dashboard flags overdue deliverables. Pipeline shows Posted vs. Completed. Campaign page tracks spend against budget.",
                },
                {
                  step: "Post-sprint — Report",
                  detail: "Analytics shows campaign ROI, top-performing creators, and niche trends. Feed learnings into the next sprint.",
                },
              ].map((item) => (
                <div key={item.step} className="relative pb-8 last:pb-0">
                  <span className="absolute -left-[1.65rem] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                  <p className="text-sm font-semibold">{item.step}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <Callout title="Why this matters" variant="insight">
              Without a system like this, each step lives in a different tool
              and the handoffs are where deals die. PartnerFlow AI keeps context
              attached to every creator from first search to final ROI row.
            </Callout>
          </section>

          {/* What I Built */}
          <section>
            <SectionHeading
              id="built"
              eyebrow="10 · What I Built"
              title="End-to-end product: design, data model, and 34 routes"
            />
            <Prose>
              <p>
                I owned this project from problem framing through shipped UI. Here&apos;s
                the breakdown:
              </p>
            </Prose>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Product design", items: "Information architecture, user flows, component system, responsive layouts" },
                { label: "Front-end engineering", items: "Next.js 15 App Router, TypeScript, Tailwind CSS v4, 34 static routes" },
                { label: "Data & logic", items: "18 creators, 7 campaigns, pipeline data, scoring engine, AI mock outputs, analytics datasets" },
                { label: "UX details", items: "Empty states, loading skeletons, hover states, mobile sidebar, filter pills, data tables" },
              ].map((block) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-border/70 bg-card p-5"
                >
                  <p className="text-sm font-semibold">{block.label}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {block.items}
                  </p>
                </div>
              ))}
            </div>
            <Prose>
              <p>
                The scoring engine is fully dynamic — change a creator&apos;s
                engagement rate and the score recalculates with component-level
                explanations. The AI workspace simulates generation with realistic
                latency and copy-to-clipboard. Nothing is a static screenshot
                pretending to be interactive.
              </p>
            </Prose>
          </section>

          {/* Business Impact */}
          <section>
            <SectionHeading
              id="impact"
              eyebrow="11 · Business Impact"
              title="What changes when creator ops runs on a system"
            />
            <Prose>
              <p>
                This is a prototype, so I&apos;m framing impact as{" "}
                <strong>expected outcomes</strong> based on the workflows it
                replaces — the kind of metrics I&apos;d use to justify building or
                buying this at a growth-stage company:
              </p>
            </Prose>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { metric: "60–70%", label: "Less time on outreach drafting" },
                { metric: "34%", label: "Faster deal cycle (projected)" },
                { metric: "4.2x", label: "Avg campaign ROI visibility" },
                { metric: "Zero", label: "Spreadsheets for roster management" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border/70 bg-card p-4 text-center"
                >
                  <p className="text-2xl font-semibold tabular-nums text-primary">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <Prose>
              <p>
                The deeper impact is organizational: when creator selection is
                scored, pipeline status is visible, and ROI is reportable —
                partnerships teams stop being a cost center that leadership
                tolerates and start being a growth channel they invest in.
              </p>
              <p>
                That shift — from &ldquo;we work with influencers&rdquo; to
                &ldquo;we run a measurable creator acquisition channel&rdquo; —
                is what this product is designed to enable.
              </p>
            </Prose>
          </section>

          {/* Screenshots */}
          <section>
            <SectionHeading
              id="screenshots"
              eyebrow="12 · Screenshots"
              title="Product surfaces across the operator workflow"
            />
            <Prose>
              <p>
                Below are representative views from the live prototype. Open the
                dashboard to explore each module interactively.
              </p>
            </Prose>
            <div className="mt-8 space-y-8">
              <ScreenshotFrame
                label="Dashboard · /dashboard"
                caption="Command center with KPIs, campaign performance chart, pipeline health, at-risk deliverables, and AI recommendation cards."
              >
                <DashboardScreenshot />
              </ScreenshotFrame>

              <ScreenshotFrame
                label="Creators · /creators"
                caption="Searchable 13-column database with platform badges, quality scores, fake follower risk, dynamic creator scoring, and side-panel preview."
              >
                <CreatorsScreenshot />
              </ScreenshotFrame>

              <ScreenshotFrame
                label="Pipeline · /pipeline"
                caption="7-stage kanban with priority flags, follow-up overdue highlighting, deal value per stage, and filters by campaign and priority."
              >
                <PipelineScreenshot />
              </ScreenshotFrame>

              <div className="grid gap-8 sm:grid-cols-2">
                <ScreenshotFrame
                  label="Analytics · /analytics"
                  caption="Campaign ROI, revenue attribution, creator performance, and funnel conversion."
                >
                  <AnalyticsScreenshot />
                </ScreenshotFrame>

                <ScreenshotFrame
                  label="AI Workspace · /ai-workspace"
                  caption="Six AI tools with contextual inputs, simulated generation, and copy/regenerate flows."
                >
                  <AIWorkspaceScreenshot />
                </ScreenshotFrame>
              </div>
            </div>
          </section>

          {/* Final Takeaway */}
          <section>
            <SectionHeading
              id="takeaway"
              eyebrow="13 · Final Takeaway"
              title="Good creator programs need good operator infrastructure"
            />
            <Prose>
              <p>
                PartnerFlow AI started as a frustration and became a portfolio
                piece that shows how I think about product: start with the
                operator&apos;s daily reality, build the data model that supports
                decisions, then layer intelligence where it saves real time.
              </p>
              <p>
                I didn&apos;t build this to demonstrate that I can code — I built
                it to demonstrate that I understand what partnerships and growth
                teams need when creator programs stop being experiments and start
                being core acquisition strategy.
              </p>
              <p>
                The prototype is fully clickable. The scoring is real. The
                workflows map to how I&apos;ve seen high-performing teams operate —
                and how I&apos;ve wished every team I worked with could operate.
              </p>
            </Prose>

            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.06] via-background to-background p-8 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <p className="flex items-center justify-center gap-2 text-sm font-semibold sm:justify-start">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  Explore the live prototype
                </p>
                <p className="mt-1 text-[14px] text-muted-foreground">
                  18 creators, 7 campaigns, full pipeline, analytics, and AI tools.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Link href="/dashboard">
                  <Button>
                    Open Dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline">
                    Product page
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </div>

        <footer className="mt-16 border-t border-border/60 pt-8 text-center text-[13px] text-muted-foreground">
          <p>PartnerFlow AI · Portfolio case study · Built by a partnerships operator, for partnerships operators.</p>
        </footer>
      </article>
    </div>
  );
}
