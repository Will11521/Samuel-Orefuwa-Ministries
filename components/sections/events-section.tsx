import { regularEvents } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { buildIcsLink } from "@/lib/ical";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";

export function EventsSection() {
  // Event cards redesigned for concise view.
  return (
    <section className="space-y-4 rounded-3xl border border-soft bg-surface p-6" id="events">
      <SectionHeading
        eyebrow="Events"
        title={`Regular gatherings in ${siteConfig.timezoneLabel}`}
        description="Every gathering keeps the focus on Jesus. Choose a prayer call or the Sunday Healing & Miracles Service, then download an iCal reminder."
        ctaHref="/gatherings"
        ctaLabel="See full schedule"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {regularEvents.map((event) => (
          <article
            key={event.name}
            className="flex flex-col rounded-3xl border border-soft bg-card-strong p-6 shadow-sm"
          >
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.3em] text-accent">{event.timeLabel}</p>
              <h3 className="text-2xl font-semibold text-strong">{event.name}</h3>
              <p className="text-sm text-body">{event.details}</p>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted">Add to calendar</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href={buildIcsLink({
                  title: event.name,
                  description: event.details,
                  location: event.location,
                  meta: event.ical,
                })}
                download={`${event.name.replace(/\s+/g, "-").toLowerCase()}.ics`}
                className="inline-flex items-center justify-center rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/10"
              >
                Download iCal
              </a>
              <ButtonLink href="#contact" variant="ghost">
                Need info?
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
