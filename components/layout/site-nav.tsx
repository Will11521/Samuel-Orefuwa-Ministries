import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { navLinks } from "@/lib/navigation";
import { buttonVariants } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteNav() {
  // Updated nav styling for the premium Canadian layout.
  return (
    <header className="sticky top-0 z-30 border-b border-soft bg-[color:var(--surface)] bg-opacity-90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-base font-semibold tracking-[0.3em] text-strong">
          Samuel Orefuwa
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-body md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Link
            href={siteConfig.heroCtas.primary.href}
            className={cn(buttonVariants({ variant: "primary", size: "sm" }), "text-xs")}
          >
            {siteConfig.heroCtas.primary.label}
          </Link>
        </div>
        <MobileNav primaryCta={siteConfig.heroCtas.primary} />
      </div>
    </header>
  );
}
