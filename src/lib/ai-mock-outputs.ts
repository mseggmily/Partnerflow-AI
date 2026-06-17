import type { Creator, Campaign } from "./mock-data";
import { creators, campaigns } from "./mock-data";
import { calculateCreatorScore } from "./creator-scoring";
import { formatCurrency, formatNumber } from "./utils";

export type AIToolId =
  | "outreach"
  | "followup"
  | "brief"
  | "recommendations"
  | "negotiation"
  | "risk";

export interface AIToolContext {
  creatorId?: string;
  campaignId?: string;
  tone?: string;
  daysSinceContact?: string;
  followUpContext?: string;
  creatorAskRate?: string;
  ourBudget?: string;
  deliverables?: string;
  platformFilter?: string;
  minScore?: string;
}

function getCreator(id: string): Creator | undefined {
  return creators.find((c) => c.id === id);
}

function getCampaign(id: string): Campaign | undefined {
  return campaigns.find((c) => c.id === id);
}

export function generateOutreachMessage(ctx: AIToolContext): string {
  const creator = ctx.creatorId ? getCreator(ctx.creatorId) : creators[0];
  const campaign = ctx.campaignId ? getCampaign(ctx.campaignId) : campaigns[0];
  if (!creator || !campaign) return "Select a creator and campaign to generate outreach.";

  const tone = ctx.tone ?? "professional";
  const greeting =
    tone === "friendly"
      ? `Hey ${creator.name.split(" ")[0]}!`
      : tone === "casual"
        ? `Hi ${creator.name.split(" ")[0]} —`
        : `Hi ${creator.name},`;

  return `${greeting}

I'm Sarah from the partnerships team at ${campaign.brand}. We've been following your ${creator.platform} content in the ${creator.niche.toLowerCase()} space — your ${creator.engagementRate}% engagement rate and authentic audience really stood out.

We're launching ${campaign.name} (${campaign.goal.toLowerCase()}) and think you'd be an excellent fit. Here's what we're thinking:

• Campaign: ${campaign.name}
• Deliverables: 1x ${creator.platform === "YouTube" ? "integrated video" : creator.platform === "LinkedIn" ? "thought-leadership post" : "Reel/TikTok"} + 2 story frames
• Timeline: ${campaign.startDate} – ${campaign.endDate}
• Compensation: Starting at ${formatCurrency(creator.rate)} (negotiable based on scope)

Your audience aligns strongly with our target demo, and creators in your tier typically see ${campaign.roi > 0 ? `${campaign.roi}x` : "3x+"} ROI on similar activations.

Would you be open to a 15-minute call this week to walk through the brief? Happy to share past campaign examples from partners in your niche.

Best,
Sarah Mitchell
Partnerships Lead · ${campaign.brand}
sarah.mitchell@${campaign.brand.toLowerCase().replace(/\s/g, "")}.com`;
}

export function generateFollowUpMessage(ctx: AIToolContext): string {
  const creator = ctx.creatorId ? getCreator(ctx.creatorId) : creators[5];
  const campaign = ctx.campaignId ? getCampaign(ctx.campaignId) : campaigns[0];
  if (!creator || !campaign) return "Select a creator and campaign to generate a follow-up.";

  const days = ctx.daysSinceContact ?? "7";
  const context = ctx.followUpContext ?? "no response to initial outreach";

  return `Subject: Re: ${campaign.name} partnership — ${creator.name}

Hi ${creator.name.split(" ")[0]},

Wanted to bump this to the top of your inbox — I know ${creator.platform} inboxes get busy!

I reached out ${days} days ago about ${campaign.name} for ${campaign.brand}. Totally understand if timing isn't right, but wanted to share a quick update since ${context}:

• We've confirmed ${campaign.assignedCreators}+ creators for this campaign with strong early results
• Budget for your tier is approved at ${formatCurrency(creator.rate)} — flexible on deliverable format
• Content deadline is flexible around your schedule (${campaign.endDate} campaign window)

If you're interested, I can send a one-pager brief today. If not the right fit, no worries at all — would love to stay on your radar for future ${creator.niche.toLowerCase()} collabs.

Quick reply either way helps me plan our roster. 🙏

Sarah`;
}

export function generateCampaignBrief(ctx: AIToolContext): string {
  const campaign = ctx.campaignId ? getCampaign(ctx.campaignId) : campaigns[0];
  if (!campaign) return "Select a campaign to generate a brief.";

  return `# ${campaign.name} — Creator Campaign Brief
**Brand:** ${campaign.brand}
**Status:** ${campaign.status} · **Budget:** ${formatCurrency(campaign.budget)}
**Timeline:** ${campaign.startDate} → ${campaign.endDate}

---

## Campaign Objective
${campaign.goal}

Primary KPIs:
- Drive measurable brand awareness and conversion within target demo
- Achieve ${campaign.roi > 0 ? `${campaign.roi}x+` : "3x+"} ROI on creator spend
- Complete ${campaign.deliverablesTotal} deliverables across ${campaign.assignedCreators} creators

## Target Audience
- Primary: 25–34, US-based, interest in ${campaign.brand}'s category
- Secondary: 18–24 discovery audience via short-form content
- Avoid: Generic engagement bait; prioritize authentic product integration

## Creator Requirements
- Minimum creator score: 75+ (Strong Fit tier)
- Fake follower risk: Low or medium only (high risk requires re-audit)
- Platforms: Instagram, TikTok, YouTube (priority based on campaign goal)
- Content style: UGC-native, brand-safe, platform-native formatting

## Deliverables (per creator)
1. **Hero content** — 1x primary piece (Reel, TikTok, or YouTube integration)
2. **Supporting content** — 2x story frames or cross-posts
3. **Usage rights** — 90-day paid social amplification
4. **Reporting** — Screenshots + link-in-bio / UTM tracking within 48hr of posting

## Budget Allocation
| Tier | Rate Range | # Creators | Est. Spend |
|------|-----------|------------|------------|
| Hero | $8K–$15K | 3–4 | ${formatCurrency(Math.round(campaign.budget * 0.45))} |
| Mid | $3K–$7K | 6–8 | ${formatCurrency(Math.round(campaign.budget * 0.35))} |
| Micro | $1K–$3K | 8–12 | ${formatCurrency(Math.round(campaign.budget * 0.2))} |

## Brand Guidelines
- Lead with product benefit, not feature list
- Required hashtags: #${campaign.brand.replace(/\s/g, "")}Partner
- Prohibited: Competitor mentions, unapproved claims, before/after without disclaimer
- Approval SLA: 48 hours for content review

## Timeline & Milestones
- **Week 1–2:** Creator outreach & contracting
- **Week 3–5:** Content production & review
- **Week 6–8:** Campaign live + performance tracking
- **Week 9:** Final reporting & ROI analysis

---
*Generated by PartnerFlow AI · Review and customize before sharing with creators.*`;
}

export function generateCreatorRecommendations(ctx: AIToolContext): string {
  const campaign = ctx.campaignId ? getCampaign(ctx.campaignId) : campaigns[0];
  if (!campaign) return "Select a campaign to get recommendations.";

  const minScore = Number(ctx.minScore ?? "75");
  const platformFilter = ctx.platformFilter ?? "all";

  const scored = creators
    .map((c) => ({ creator: c, score: calculateCreatorScore(c) }))
    .filter(({ creator, score }) => {
      const matchesPlatform =
        platformFilter === "all" || creator.platform === platformFilter;
      return matchesPlatform && score.totalScore >= minScore;
    })
    .sort((a, b) => b.score.totalScore - a.score.totalScore)
    .slice(0, 5);

  if (scored.length === 0) {
    return "No creators match your filters. Try lowering the minimum score or changing the platform filter.";
  }

  const header = `# Creator Recommendations for ${campaign.name}
**Campaign goal:** ${campaign.goal}
**Filters:** ${platformFilter === "all" ? "All platforms" : platformFilter} · Min score ${minScore}+

---

`;

  const rows = scored
    .map(({ creator, score }, i) => {
      const fitReason =
        campaign.name.includes("FitFlow") && creator.niche.includes("Fitness")
          ? "Fitness audience with proven app-install conversion history"
          : campaign.name.includes("CloudStack") &&
              (creator.platform === "LinkedIn" || creator.niche.includes("B2B"))
            ? "B2B decision-maker audience ideal for enterprise campaigns"
            : campaign.name.includes("Summer") &&
                creator.niche.includes("Beauty")
              ? "Beauty/skincare audience with strong purchase intent"
              : `${creator.niche} niche with ${creator.engagementRate}% engagement`;

      return `### ${i + 1}. ${creator.name} (${creator.handle}) — ${score.totalScore}/100 · ${score.tierLabel}
- **Platform:** ${creator.platform} · **Audience:** ${formatNumber(creator.audienceSize)}
- **Est. rate:** ${formatCurrency(creator.rate)} · **Past ROI:** ${creator.avgRoi > 0 ? `${creator.avgRoi}x` : "N/A"}
- **Fake follower risk:** ${creator.fakeFollowerRisk}
- **Why recommended:** ${fitReason}
- **Score breakdown:** Engagement ${score.components[0].rawScore} · Fit ${score.components[1].rawScore} · Performance ${score.components[2].rawScore}`;
    })
    .join("\n\n");

  return header + rows + `\n\n---\n*${scored.length} creators matched · Prioritize top 3 for outreach this week.*`;
}

export function generateNegotiationAssistant(ctx: AIToolContext): string {
  const creator = ctx.creatorId ? getCreator(ctx.creatorId) : creators[1];
  if (!creator) return "Select a creator for negotiation guidance.";

  const askRate = Number(ctx.creatorAskRate ?? creator.rate * 1.3);
  const ourBudget = Number(ctx.ourBudget ?? creator.rate);
  const deliverables = ctx.deliverables ?? "3";
  const score = calculateCreatorScore(creator);

  const suggestedRate = Math.round(
    (creator.rate + ourBudget) / 2 + (score.totalScore >= 90 ? askRate * 0.05 : 0)
  );
  const gap = askRate - ourBudget;
  const gapPct = Math.round((gap / ourBudget) * 100);

  return `# Negotiation Brief: ${creator.name}
**Creator ask:** ${formatCurrency(askRate)} · **Your budget:** ${formatCurrency(ourBudget)} · **Gap:** ${formatCurrency(gap)} (${gapPct}%)

---

## Assessment
${creator.name} is a **${score.tierLabel}** (score ${score.totalScore}/100) with ${creator.pastCampaigns} past campaigns averaging ${creator.avgRoi}x ROI. ${gapPct <= 15 ? "The gap is within normal negotiation range — deal is likely closable." : gapPct <= 30 ? "Moderate gap — consider value-adds before raising rate." : "Significant gap — explore reduced scope or walk away."}

## Recommended Counter-Offer
**Suggested rate: ${formatCurrency(suggestedRate)}** for ${deliverables} deliverables

Structure:
- ${formatCurrency(Math.round(suggestedRate * 0.5))} upfront on contract signing
- ${formatCurrency(Math.round(suggestedRate * 0.5))} on content approval + posting
- Optional: +${formatCurrency(500)} performance bonus if engagement exceeds ${creator.engagementRate + 1}%

## Talking Points
1. **Lead with value:** "We've analyzed your audience overlap — your ${creator.engagementRate}% engagement in ${creator.niche.toLowerCase()} is exactly what this campaign needs."
2. **Anchor on past performance:** ${creator.avgRoi >= 4 ? `"Creators at your tier averaged ${creator.avgRoi}x ROI on our last campaign — we're investing in proven partners."` : `"We're building a long-term roster and see strong potential for repeat partnerships."`}
3. **Scope flexibility:** Offer to reduce from ${deliverables} to ${Math.max(1, Number(deliverables) - 1)} deliverables if rate is firm
4. **Exclusivity trade:** If they hold firm on rate, request 30-day category exclusivity

## Walk-Away Threshold
Do not exceed **${formatCurrency(Math.round(ourBudget * 1.15))}** (15% over budget) without director approval.

## Red Flags to Watch
${creator.fakeFollowerRisk !== "low" ? `⚠️ Fake follower risk is **${creator.fakeFollowerRisk}** — verify audience before increasing offer\n` : ""}${creator.status === "paused" ? "⚠️ Creator is currently paused in roster — confirm availability first\n" : ""}• Ask about content turnaround time — ${creator.platform} creators average 7–10 days

---
*Mock negotiation guidance · Validate rates against current budget before sending.*`;
}

export function generateRiskSummary(ctx: AIToolContext): string {
  const creator = ctx.creatorId ? getCreator(ctx.creatorId) : creators[15];
  if (!creator) return "Select a creator to generate a risk summary.";

  const score = calculateCreatorScore(creator);
  const engagement = score.components.find((c) => c.id === "engagement")!;
  const safety = score.components.find((c) => c.id === "fake_follower_safety")!;
  const reliability = score.components.find((c) => c.id === "reliability")!;

  const overallRisk =
    creator.fakeFollowerRisk === "high" || score.totalScore < 60
      ? "HIGH"
      : creator.fakeFollowerRisk === "medium" || score.totalScore < 75
        ? "MODERATE"
        : "LOW";

  return `# Risk Summary: ${creator.name} (${creator.handle})
**Overall risk level: ${overallRisk}** · Creator score ${score.totalScore}/100 (${score.tierLabel})

---

## Executive Summary
${creator.name} is a ${creator.platform} creator in ${creator.niche} with ${formatNumber(creator.audienceSize)} followers. ${overallRisk === "LOW" ? "Low risk for standard campaign partnerships. Proceed with normal contracting." : overallRisk === "MODERATE" ? "Some risk factors present — recommend pilot campaign before scaling spend." : "Multiple risk flags — not recommended for campaigns without leadership approval and full audience re-audit."}

## Risk Factors

### Audience Authenticity — ${safety.rawScore}/100
- Fake follower risk: **${creator.fakeFollowerRisk.toUpperCase()}**
- Audience quality score: ${creator.audienceQualityScore}/100
- ${creator.fakeFollowerRisk === "low" ? "✅ Follower audit clean. Consistent organic growth patterns." : creator.fakeFollowerRisk === "medium" ? "⚠️ Minor anomalies detected. 12–22% estimated inauthentic accounts." : "🚨 Elevated bot activity. 28%+ estimated inauthentic followers."}

### Engagement Integrity — ${engagement.rawScore}/100
- Engagement rate: ${creator.engagementRate}% (${engagement.rawScore >= 70 ? "healthy" : "below benchmark"})
- Avg. views: ${formatNumber(creator.averageViews)} (${((creator.averageViews / creator.audienceSize) * 100).toFixed(1)}% of audience)
- ${engagement.rawScore >= 70 ? "✅ Engagement patterns appear organic." : "⚠️ Engagement-to-reach ratio warrants monitoring."}

### Partnership Reliability — ${reliability.rawScore}/100
- Status: ${creator.status} · Last contact: ${creator.lastContact}
- Past campaigns: ${creator.pastCampaigns} · Avg ROI: ${creator.avgRoi > 0 ? `${creator.avgRoi}x` : "N/A"}
- ${reliability.rawScore >= 80 ? "✅ Reliable partner history." : creator.status === "archived" ? "🚨 Archived — do not engage without reactivation." : "⚠️ Relationship needs re-engagement before commitment."}

## Financial Exposure
| Scenario | Est. spend | Risk-adjusted ROI |
|----------|-----------|-------------------|
| Single post | ${formatCurrency(creator.rate)} | ${creator.avgRoi > 0 ? `${(creator.avgRoi * (safety.rawScore / 100)).toFixed(1)}x` : "Unknown"} |
| 3-post bundle | ${formatCurrency(creator.rate * 2.5)} | ${creator.avgRoi > 0 ? `${(creator.avgRoi * 0.9 * (safety.rawScore / 100)).toFixed(1)}x` : "Unknown"} |
| Hero placement | ${formatCurrency(creator.rate * 2)} | ${creator.avgRoi > 0 ? `${(creator.avgRoi * 1.1 * (safety.rawScore / 100)).toFixed(1)}x` : "Unknown"} |

## Recommendations
${overallRisk === "LOW" ? `1. ✅ Approved for hero and supporting roles up to ${formatCurrency(creator.rate * 2)}\n2. Standard contract terms — no special audit required\n3. Consider for long-term ambassador program` : overallRisk === "MODERATE" ? `1. ⚠️ Start with pilot (${formatCurrency(creator.rate)} max single deliverable)\n2. Require content approval before payment\n3. Run spot-check audience audit before scaling` : `1. 🚨 Do not proceed without full follower audit\n2. Limit exposure to ${formatCurrency(Math.round(creator.rate * 0.5))} test budget max\n3. Escalate to partnerships director before contracting`}

---
*Generated by PartnerFlow AI Risk Engine · Mock analysis for demo purposes.*`;
}

export function runAITool(toolId: AIToolId, ctx: AIToolContext): string {
  switch (toolId) {
    case "outreach":
      return generateOutreachMessage(ctx);
    case "followup":
      return generateFollowUpMessage(ctx);
    case "brief":
      return generateCampaignBrief(ctx);
    case "recommendations":
      return generateCreatorRecommendations(ctx);
    case "negotiation":
      return generateNegotiationAssistant(ctx);
    case "risk":
      return generateRiskSummary(ctx);
    default:
      return "Unknown tool.";
  }
}

export const recentActivity = [
  { tool: "Outreach", target: "Priya Patel", time: "12 min ago" },
  { tool: "Risk Summary", target: "James Liu", time: "1 hr ago" },
  { tool: "Campaign Brief", target: "FitFlow Q2 Push", time: "2 hrs ago" },
  { tool: "Recommendations", target: "CloudStack Enterprise", time: "3 hrs ago" },
];
