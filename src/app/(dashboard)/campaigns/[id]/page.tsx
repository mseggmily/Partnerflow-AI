import { ChevronLeft, Pencil, Share2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CampaignProfileView } from "@/components/campaigns/campaign-profile-view";
import { Button } from "@/components/ui/button";
import { getCampaignProfile } from "@/lib/campaign-profiles";

interface CampaignDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CampaignDetailPage({
  params,
}: CampaignDetailPageProps) {
  const { id } = await params;
  const profile = getCampaignProfile(id);

  if (!profile) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/campaigns"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Campaigns
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" size="sm">
            <Pencil className="h-4 w-4" />
            Edit Campaign
          </Button>
        </div>
      </div>

      <CampaignProfileView profile={profile} />
    </div>
  );
}

export async function generateStaticParams() {
  const { campaigns } = await import("@/lib/mock-data");
  return campaigns.map((campaign) => ({ id: campaign.id }));
}
