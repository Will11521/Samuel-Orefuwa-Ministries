import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full border border-transparent px-5 py-2 text-sm font-semibold tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)]",
  {
    variants: {
      variant: {
        primary: "bg-[var(--accent)] text-white hover:bg-[color-mix(in_srgb,var(--accent),#000_15%)] shadow-lg shadow-[var(--accent)]/30",
        secondary:
          "bg-transparent border-[var(--accent)] text-accent hover:bg-[color-mix(in_srgb,var(--accent),transparent_80%)]",
        ghost: "bg-transparent text-strong border-[color-mix(in_srgb,var(--accent),transparent_70%)] hover:border-[var(--accent)]",
      },
      size: {
        sm: "px-4 py-1.5 text-xs",
        md: "px-5 py-2",
        lg: "px-6 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants> & {
    href: string;
    children: ReactNode;
  };

export function ButtonLink({ className, variant, size, href, children, ...props }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Link>
  );
}
