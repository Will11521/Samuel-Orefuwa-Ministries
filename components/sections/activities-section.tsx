import { activities, spiritualBlessings } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";

export function ActivitiesSection() {
  // Service cards refreshed with hover glow.
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6" id="services">
      <SectionHeading
        eyebrow="Services"
        title="A ministry of presence and power"
        description="Each expression of the house keeps the mandate of healing, deliverance, and discipleship tangible across Ottawa."
        ctaHref="/impact"
        ctaLabel="Read ministry updates"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {activities.map((activity) => (
          <article
            key={activity}
            className="group rounded-2xl border border-soft bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent text-lg font-semibold">
              ✦
            </div>
            <p className="mt-4 text-base font-semibold text-strong">{activity}</p>
            <p className="mt-2 text-sm text-body">
              We facilitate {activity.toLowerCase()} experiences weekly through teams and pastoral
              rooms.
            </p>
          </article>
        ))}
      </div>
      <div className="rounded-2xl border border-soft bg-card p-6">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Spiritual blessings</p>
        <ul className="mt-4 grid gap-2 text-sm text-body" role="list">
          {spiritualBlessings.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
