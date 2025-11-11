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
        "flex items-center gap-2 rounded-full border border-[#b79b5b]/30 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#6c5b3b]",
        className,
      )}
    >
      <span>{label}</span>
      {detail ? (
        <span className="text-[#9b8c6d] normal-case tracking-normal">{detail}</span>
      ) : null}
    </div>
  );
}
