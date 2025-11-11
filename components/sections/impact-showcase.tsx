import { impactCopy, impactInitiatives } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";

export function ImpactShowcase() {
  // Impact grid refreshed with white cards.
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6">
      <SectionHeading
        eyebrow="Impact"
        title="Where generosity is headed"
        description={impactCopy}
        ctaHref="/impact"
        ctaLabel="View impact dashboard"
      />
      <div className="grid gap-6 lg:grid-cols-[2fr,3fr]">
        <div className="rounded-3xl border border-soft bg-card-strong p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-strong">Prayer map</h3>
          <p className="mt-2 text-sm text-body">Map coming soon.</p>
          <div className="mt-6 flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-accent/50 bg-card text-center text-xs uppercase tracking-[0.3em] text-accent">
            Interactive prayer map placeholder
          </div>
          <p className="mt-4 text-xs text-muted">
            We are mapping every intercession submitted across the globe so teams can pray with informed focus.
          </p>
        </div>
        <div className="grid gap-4">
          {impactInitiatives.map((initiative) => (
            <article key={initiative.title} className="rounded-3xl border border-soft bg-card-strong p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-strong">{initiative.title}</h3>
                  <p className="mt-2 text-sm text-body">{initiative.body}</p>
                </div>
                <span className="text-sm font-semibold text-accent">{initiative.progress}%</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-card">
                <div className="h-full rounded-full bg-accent" style={{ width: `${initiative.progress}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
