import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type MeshVariant =
  | "mesh-teal"
  | "mesh-orange"
  | "mesh-purple"
  | "mesh-blue"
  | "mesh-pink"
  | "mesh-emerald"
  | "mesh-violet";

interface GradientMetricCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  mesh: MeshVariant;
  iconGradient?: string;
}

export function GradientMetricCard({
  title,
  value,
  icon: Icon,
  mesh,
  iconGradient = "gradient-teal",
}: GradientMetricCardProps) {
  return (
    <div className={cn("mesh-card min-h-[140px]", mesh)}>
      <div className="relative z-[2] flex h-full flex-col justify-between p-5">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-lg",
              iconGradient
            )}
          >
            <Icon className="h-4 w-4" />
          </div>
          <span className="text-[13px] font-medium text-white/75">{title}</span>
        </div>
        <p className="mt-4 text-[1.85rem] font-bold leading-none tracking-tight text-white">
          {value}
        </p>
      </div>
    </div>
  );
}
