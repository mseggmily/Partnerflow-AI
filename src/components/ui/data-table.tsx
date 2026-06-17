import { cn } from "@/lib/utils";

export function DataTable({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("table-shell", className)}>
      <table className="table-base">{children}</table>
    </div>
  );
}

export function DataTableHead({ children }: { children: React.ReactNode }) {
  return <thead>{children}</thead>;
}

export function DataTableBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function DataTableRow({
  children,
  className,
  onClick,
  onDoubleClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onDoubleClick?: () => void;
}) {
  return (
    <tr
      className={cn(
        (onClick || onDoubleClick) && "cursor-pointer",
        "group",
        className
      )}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      {children}
    </tr>
  );
}

export function DataTableCell({
  children,
  className,
  sticky,
}: {
  children: React.ReactNode;
  className?: string;
  sticky?: boolean;
}) {
  return (
    <td
      className={cn(
        sticky && "sticky left-0 z-10 bg-[#12121a] group-hover:bg-white/[0.04]",
        className
      )}
    >
      {children}
    </td>
  );
}

export function DataTableHeaderCell({
  children,
  className,
  sticky,
}: {
  children?: React.ReactNode;
  className?: string;
  sticky?: boolean;
}) {
  return (
    <th
      className={cn(
        sticky && "sticky left-0 z-10 bg-[#16161f]",
        className
      )}
    >
      {children}
    </th>
  );
}
