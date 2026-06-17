import { Avatar } from "@/components/ui/avatar";
import { outreachPipeline } from "@/lib/pipeline-data";
import { formatCurrency } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

function stageClass(stage: string): string {
  switch (stage) {
    case "paid":
    case "completed":
      return "dl-status-success";
    case "negotiating":
    case "approved":
      return "dl-status-gold";
    case "contacted":
      return "dl-status-blue";
    default:
      return "dl-status-muted";
  }
}

function stageLabel(stage: string): string {
  switch (stage) {
    case "paid":
      return "Deal Won";
    case "completed":
      return "Completed";
    case "negotiating":
      return "Negotiating";
    case "approved":
      return "Approved";
    case "contacted":
      return "In Progress";
    case "posted":
      return "Posted";
    default:
      return "Sourced";
  }
}

const repNames = ["Sarah M.", "Alex K.", "Jordan L.", "Morgan P."];

export function DealsStatusTable() {
  const deals = outreachPipeline.slice(0, 8);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="dl-block-title mb-0 font-serif">Current Deals</h2>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded border border-border bg-secondary px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Sort By
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="dl-table-wrap">
        <table className="dl-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Deal</th>
              <th>Platform</th>
              <th>Due</th>
              <th>Priority</th>
              <th className="text-right">Value</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal, i) => (
              <tr key={deal.id}>
                <td>
                  <span className={`dl-status ${stageClass(deal.stage)}`}>
                    {stageLabel(deal.stage)}
                  </span>
                </td>
                <td>
                  <p className="dl-table-strong">{deal.creatorName}</p>
                  <p className="text-[11px]">{deal.campaign}</p>
                </td>
                <td>
                  {deal.platform} · {deal.niche}
                </td>
                <td>{deal.nextFollowUp}</td>
                <td>
                  <span
                    className={
                      deal.priority === "urgent" || deal.priority === "high"
                        ? "dl-priority-high text-xs"
                        : "text-xs text-warning"
                    }
                  >
                    {deal.priority === "urgent"
                      ? "High"
                      : deal.priority.charAt(0).toUpperCase() + deal.priority.slice(1)}
                  </span>
                </td>
                <td className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Avatar
                      name={repNames[i % repNames.length]}
                      color="bg-primary/20"
                      size="sm"
                    />
                    <span className="dl-table-strong tabular-nums">
                      {formatCurrency(deal.estimatedRate)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
