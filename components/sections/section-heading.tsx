import Link from "next/link";
import { cn } from "@/lib/utils";

export type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  ctaHref,
  ctaLabel,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        align === "center" && "text-center md:text-left",
        className,
      )}
    >
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">{eyebrow}</p>
        <h2 className="text-3xl font-semibold text-strong">{title}</h2>
        {description ? <p className="text-body">{description}</p> : null}
      </div>
      {ctaHref && ctaLabel ? (
        <Link href={ctaHref} className="text-sm font-semibold text-accent hover:opacity-80">
          {ctaLabel}
        </Link>
      ) : null}
    </div>
  );
}
