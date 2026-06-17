import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
        className
      )}
    >
      <div className="space-y-1.5">
        <p className="dl-brand">
          2026 <span className="dl-stars">★★★★★</span> PARTNERFLOW CRM
        </p>
        <h1 className="dl-page-title font-serif">{title}</h1>
        {description && (
          <p className="max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {children && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {children}
        </div>
      )}
    </div>
  );
}

export function PageSection({
  title,
  description,
  children,
  className,
  action,
}: {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <section className={cn("dl-block", className)}>
      {(title || description || action) && (
        <div className="mb-3 flex items-start justify-between gap-4">
          <div className="space-y-1">
            {title && (
              <h2 className="dl-block-title mb-0 font-serif">{title}</h2>
            )}
            {description && (
              <p className="text-[13px] text-muted-foreground">{description}</p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatGrid({
  children,
  columns = 4,
}: {
  children: React.ReactNode;
  columns?: 4 | 6;
}) {
  return (
    <div
      className={cn(
        "grid gap-3 sm:grid-cols-2",
        columns === 6 ? "lg:grid-cols-3 2xl:grid-cols-6" : "xl:grid-cols-4"
      )}
    >
      {children}
    </div>
  );
}

export function ContentGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-6 lg:grid-cols-2">{children}</div>;
}

export function FilterPill({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("dl-pill", active && "dl-pill-active")}
    >
      {children}
    </button>
  );
}
