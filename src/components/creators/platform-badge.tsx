import { cn } from "@/lib/utils";
import type { CreatorPlatform } from "@/lib/mock-data";

const platformStyles: Record<CreatorPlatform, string> = {
  Instagram: "bg-gradient-to-br from-purple-500 to-pink-500 text-white",
  TikTok: "bg-foreground text-background",
  YouTube: "bg-red-600 text-white",
  X: "bg-zinc-900 text-white",
  LinkedIn: "bg-blue-700 text-white",
};

export function PlatformBadge({ platform }: { platform: CreatorPlatform }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        platformStyles[platform]
      )}
    >
      {platform}
    </span>
  );
}
