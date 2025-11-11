import { cn } from "@/lib/utils";

type BadgeProps = {
  label: string;
  detail?: string;
  className?: string;
};

export function Badge({ label, detail, className }: BadgeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full border border-[color:var(--accent-muted)] bg-card px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-muted",
        className,
      )}
    >
      <span>{label}</span>
      {detail ? <span className="text-body normal-case tracking-normal">{detail}</span> : null}
    </div>
  );
}
