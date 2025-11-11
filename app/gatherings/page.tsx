import { weeklySchedule } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { PlanVisitModal } from "@/components/forms/plan-visit-modal";
import { ButtonLink } from "@/components/ui/button";

export const dynamic = "error";

export const metadata = createMetadata({
  title: "Gatherings",
  description: "Weekly schedule and visit details for Samuel Orefuwa Ministries.",
});

export default function GatheringsPage() {
  return (
    <section className="space-y-10">
      <header className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Gatherings</p>
        <h1 className="text-4xl font-semibold text-white">Rooms that feel like family</h1>
        <p className="text-white/70">
          Prayer, communion, and discipleship labs are planned for every timezone we steward. Pick the rhythm that best fits how you follow Jesus right now.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#schedule" variant="primary">
            View weekly rhythm
          </ButtonLink>
          <PlanVisitModal />
        </div>
      </header>
      <div id="schedule" className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <table className="w-full text-left text-sm text-white/80">
          <thead className="bg-white/10 text-xs uppercase tracking-[0.3em] text-white/70">
            <tr>
              <th className="px-4 py-3">Day</th>
              <th className="px-4 py-3">Focus</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Format</th>
            </tr>
          </thead>
          <tbody>
            {weeklySchedule.map((slot) => (
              <tr key={slot.day} className="border-t border-white/10">
                <td className="px-4 py-4 font-semibold text-white">{slot.day}</td>
                <td className="px-4 py-4 text-white/80">{slot.focus}</td>
                <td className="px-4 py-4 text-white/80">{slot.time}</td>
                <td className="px-4 py-4 text-white/60">{slot.format}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Plan a visit</h2>
        <p className="mt-2 text-white/70">
          The first seven seconds matter most. Use the modal above to tell us which gathering, and a host will keep one action step ready the moment you arrive.
        </p>
      </div>
    </section>
  );
}
