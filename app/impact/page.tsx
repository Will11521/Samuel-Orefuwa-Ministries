import { ImpactShowcase } from "@/components/sections/impact-showcase";
import { createMetadata } from "@/lib/seo";
import { impactInitiatives } from "@/lib/content";

export const dynamic = "error";

export const metadata = createMetadata({
  title: "Impact",
  description: "Outreach projects, relief work, and reports from Samuel Orefuwa Ministries.",
});

export default function ImpactPage() {
  return (
    <section className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Outreach</p>
        <h1 className="text-4xl font-semibold text-white">Stories behind every gift</h1>
        <p className="text-white/70">
          Below is the live dashboard the team uses each Monday. We celebrate progress, note gaps, and assign one next action to every initiative.
        </p>
      </header>
      <ImpactShowcase />
      <section className="space-y-4 rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Report cadence</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-white/80">
          <li>Field leads submit highlights and needs every Thursday by 18:00 SAST.</li>
          <li>Partners receive a concise dashboard screenshot on the first Monday of every month.</li>
          <li>Urgent benevolence requests trigger WhatsApp alerts within 30 minutes.</li>
        </ul>
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">Current focus</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {impactInitiatives.map((initiative) => (
            <article key={initiative.title} className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
              <h3 className="text-xl font-semibold text-white">{initiative.title}</h3>
              <p className="mt-2 text-sm text-white/70">{initiative.body}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/60">Progress</p>
              <div className="mt-2 h-2 rounded-full bg-white/10">
                <div className="h-full rounded-full bg-amber-400" style={{ width: `${initiative.progress}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
