import { siteConfig } from "@/lib/site";
import { SectionHeading } from "@/components/sections/section-heading";

export function AboutSection() {
  // Modern two-column layout per premium brief.
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6" id="about">
      <SectionHeading
        eyebrow="About"
        title="Rooted in healing since 2002"
        description={siteConfig.origin}
        ctaHref="/impact"
        ctaLabel="Explore impact stories"
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative flex min-h-[320px] items-center justify-center rounded-3xl border border-soft bg-card text-sm font-semibold text-muted">
          <span>[PLACEHOLDER: pastor-photo.jpg]</span>
        </div>
        <div className="space-y-5 rounded-3xl border border-soft bg-card-strong p-6 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Founder</p>
          <h3 className="text-2xl font-semibold text-strong">{siteConfig.founder}</h3>
          <p className="text-sm text-body">
            Carrying the mandate to make people well in spirit, soul, and body through preaching,
            healing, deliverance, and prophetic ministry expression.
          </p>
          <blockquote className="border-l-2 border-accent pl-4 text-sm italic text-muted">
            “To make people well (spirit, soul and body) — from Ottawa to the nations.”
          </blockquote>
          <p className="text-sm text-body">{siteConfig.mission}</p>
        </div>
      </div>
    </section>
  );
}
