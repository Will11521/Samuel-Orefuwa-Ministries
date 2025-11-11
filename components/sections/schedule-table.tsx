import { weeklySchedule } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";

export function ScheduleTable() {
  // Weekly table restyled for light theme.
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6">
      <SectionHeading
        eyebrow="Weekly rhythm"
        title="Where to meet us next"
        description="We design the week so there is always a prayer room, teaching moment, or serve opportunity within reach."
        ctaHref="/gatherings"
        ctaLabel="Plan a visit"
      />
      <div className="overflow-hidden rounded-3xl border border-soft bg-card">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-body">
            <thead className="bg-card-strong text-xs uppercase tracking-[0.3em] text-accent">
              <tr>
                <th className="px-4 py-3">Day</th>
                <th className="px-4 py-3">Focus</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Format</th>
              </tr>
            </thead>
            <tbody>
              {weeklySchedule.map((slot) => (
                <tr key={slot.day} className="border-t border-soft">
                  <td className="px-4 py-4 font-semibold text-strong">{slot.day}</td>
                  <td className="px-4 py-4 text-body">{slot.focus}</td>
                  <td className="px-4 py-4 text-body">{slot.time}</td>
                  <td className="px-4 py-4 text-muted">{slot.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
