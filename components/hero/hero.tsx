import { siteConfig } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  // Hero restyled to the calm, premium aesthetic.
  return (
    <section className="relative overflow-hidden rounded-[32px] border border-soft bg-surface px-6 py-16 shadow-[0_40px_80px_rgba(0,0,0,0.08)] sm:px-10 lg:px-16">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -left-10 top-0 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-b)" }}
        />
        <div
          className="absolute bottom-0 right-0 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "var(--hero-glow-a)" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_60%)]" />
      </div>
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge label="Samuel Orefuwa Ministries" detail="Canada" className="text-strong" />
            <Badge label="Timezone" detail={siteConfig.timezoneLabel} className="text-strong" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted">
              {siteConfig.founder}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-strong sm:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-4 text-xl text-muted">{siteConfig.visionTagline}</p>
            <p className="mt-4 text-base text-body">{siteConfig.mission}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={siteConfig.heroCtas.primary.href} variant="primary" size="lg">
              {siteConfig.heroCtas.primary.label}
            </ButtonLink>
            <ButtonLink href={siteConfig.heroCtas.secondary.href} variant="secondary" size="lg">
              {siteConfig.heroCtas.secondary.label}
            </ButtonLink>
          </div>
          <div className="flex flex-wrap gap-3" aria-label="Primary locations">
            {siteConfig.locations.map((location) => (
              <Badge key={location.label} label={location.label} detail={location.detail} className="text-strong" />
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-soft bg-card-strong p-6 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Weekly rhythm</p>
          <p className="mt-2 text-xl font-semibold text-strong">
            Sundays 10:00 AM ET • Hybrid
          </p>
          <p className="mt-3 text-sm text-body">
            Healing & Miracles Service in-person and online. Zoom ID 783 533 1783, passcode Prayers.
          </p>
          <div className="mt-6 grid gap-4 text-sm text-body">
            <div className="rounded-2xl border border-soft bg-card p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Mission</p>
              <p className="mt-1 font-semibold text-strong">
                Make people well in spirit, soul, and body.
              </p>
            </div>
            <div className="rounded-2xl border border-soft bg-card p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Where</p>
              <p className="mt-1 font-semibold text-strong">{siteConfig.address}</p>
            </div>
            <div className="rounded-2xl border border-soft bg-card p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Contact</p>
              <p className="mt-1 font-semibold text-strong">{siteConfig.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
