import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { navLinks, footerLinks } from "@/lib/navigation";
import { SocialIcon, type SocialName } from "@/components/icons/social";

export function Footer() {
  const year = new Date().getFullYear();
  const socialEntries = Object.entries(siteConfig.socials);

  return (
    <footer className="mt-16 rounded-t-[40px] border-t border-soft bg-gradient-to-b from-[var(--surface-muted)] to-[var(--surface)] px-4 py-12 text-center text-sm text-body">
      <p className="text-base font-semibold text-strong">{siteConfig.name}</p>
      <p className="mx-auto mt-2 max-w-3xl">{siteConfig.description}</p>
      <p className="mt-2 text-xs text-muted">{siteConfig.address}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        {navLinks.map((link) => (
          <Link key={link.href} className="text-sm text-body hover:text-accent" href={link.href}>
            {link.label}
          </Link>
        ))}
        {footerLinks.map((link) => (
          <Link key={link.href} className="text-sm text-body hover:text-accent" href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3" aria-label="Social media links">
        {socialEntries.map(([name, href]) => (
          <a
            key={name}
            href={href}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 text-accent transition hover:bg-accent/10"
            aria-label={name}
          >
            <SocialIcon name={name as SocialName} />
          </a>
        ))}
      </div>
      <p className="mt-8 text-xs text-muted">
        © {year} {siteConfig.name}. All rights reserved.
      </p>
    </footer>
  );
}
