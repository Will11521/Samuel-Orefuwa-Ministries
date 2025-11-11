"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/lib/navigation";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  primaryCta: { label: string; href: string };
};

export function MobileNav({ primaryCta }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        className="rounded-full border border-soft px-4 py-2 text-sm font-semibold text-strong"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-20 z-40 rounded-3xl border border-soft bg-surface p-6 shadow-2xl"
        >
          <nav className="space-y-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-lg font-semibold text-strong"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4">
            <ThemeToggle />
          </div>
          <Link
            href={primaryCta.href}
            className={cn(buttonVariants({ variant: "primary" }), "mt-6 w-full justify-center")}
            onClick={() => setOpen(false)}
          >
            {primaryCta.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
