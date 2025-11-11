import { nextSteps } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";

export function NextSteps() {
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6">
      <SectionHeading
        eyebrow="Next steps"
        title="Choose your path this month"
        description="Every option keeps you moving: community, formation, or impact. Start with one and tell us how it goes."
        ctaHref="/gatherings"
        ctaLabel="Register for gatherings"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {nextSteps.map((step) => (
          <article key={step.title} className="flex flex-col rounded-3xl border border-soft bg-card-strong p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.4em] text-accent">{step.eyebrow}</p>
            <h3 className="mt-3 text-2xl font-semibold text-strong">{step.title}</h3>
            <p className="mt-3 text-sm text-body">{step.description}</p>
            <div className="mt-auto pt-6">
              <ButtonLink href={step.href} variant="ghost" className="justify-between">
                Start now
                <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
