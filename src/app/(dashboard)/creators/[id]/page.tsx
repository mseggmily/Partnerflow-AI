import {
  ChevronLeft,
  Mail,
  Megaphone,
  Send,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreatorProfileView } from "@/components/creators/creator-profile-view";
import { Button } from "@/components/ui/button";
import { getCreatorProfile } from "@/lib/creator-profiles";

interface CreatorProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function CreatorProfilePage({
  params,
}: CreatorProfilePageProps) {
  const { id } = await params;
  const profile = getCreatorProfile(id);

  if (!profile) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/creators"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Creators
        </Link>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm">
            <Mail className="h-4 w-4" />
            Email
          </Button>
          <Button variant="outline" size="sm">
            <Megaphone className="h-4 w-4" />
            Add to Campaign
          </Button>
          <Button size="sm">
            <Send className="h-4 w-4" />
            Send Outreach
          </Button>
        </div>
      </div>

      <CreatorProfileView profile={profile} />
    </div>
  );
}

export async function generateStaticParams() {
  const { creators } = await import("@/lib/mock-data");
  return creators.map((creator) => ({ id: creator.id }));
}
