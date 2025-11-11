import { createMetadata } from "@/lib/seo";
import { givingOptions, partnerFaq } from "@/lib/content";
import { Button } from "@/components/ui/button";

export const dynamic = "error";

export const metadata = createMetadata({
  title: "Partner",
  description: "Giving options, FAQs, and partnership info for Samuel Orefuwa Ministries.",
});

export default function PartnerPage() {
  return (
    <section className="space-y-10">
      <header className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Partner</p>
        <h1 className="text-4xl font-semibold text-white">Fuel the mission with clarity</h1>
        <p className="text-white/70">
          Choose a giving lane, download the reports you need, and keep a tax receipt ready. Our team responds to partner questions within one business day.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {givingOptions.map((option) => (
          <article key={option.title} className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-amber-300">Giving lane</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{option.title}</h2>
            <p className="mt-3 text-sm text-white/70">{option.description}</p>
            <p className="mt-4 text-xs text-white/60">{option.note}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="button">Give one time</Button>
              <Button type="button" variant="secondary">
                Give monthly
              </Button>
            </div>
          </article>
        ))}
      </div>
      <section className="space-y-4 rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
        <h2 className="text-2xl font-semibold text-white">Partner FAQs</h2>
        <div className="space-y-3">
          {partnerFaq.map((item) => (
            <details key={item.question} className="rounded-2xl border border-white/10 bg-neutral-950/50 p-4">
              <summary className="cursor-pointer text-lg font-semibold text-white">
                {item.question}
              </summary>
              <p className="mt-2 text-sm text-white/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
