import { pillars } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";

export function PillarsGrid() {
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6" id="pillars">
      <SectionHeading
        eyebrow="Pillars"
        title="What keeps us steady"
        description="Every ministry room anchors to these four patterns so gatherings remain a place of health, honor, and mission."
        ctaHref="/impact"
        ctaLabel="Meet the team"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="rounded-2xl border border-soft bg-card p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">{pillar.title}</p>
            <p className="mt-3 text-sm text-body">{pillar.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
