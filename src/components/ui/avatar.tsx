import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export function Avatar({
  name,
  color = "bg-primary/20",
  size = "md",
  className,
}: AvatarProps) {
  const isGold =
    color.includes("primary") ||
    color.startsWith("gradient-") ||
    color === "bg-primary/20";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-background",
        isGold
          ? "border border-primary/30 bg-primary/15 text-primary"
          : color.startsWith("bg-")
            ? `${color} text-foreground`
            : "bg-secondary text-foreground",
        sizeClasses[size],
        className
      )}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}
