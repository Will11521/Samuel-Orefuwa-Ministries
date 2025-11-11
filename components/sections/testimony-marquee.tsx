import { testimonies } from "@/lib/content";

export function TestimonyMarquee() {
  // Marquee updated for light palette.
  const items = [...testimonies, ...testimonies];

  return (
    <section className="space-y-4 overflow-hidden rounded-3xl border border-soft bg-card-strong p-6">
      <div className="flex items-center gap-3">
        <p className="text-sm uppercase tracking-[0.4em] text-accent">Testimony stream</p>
        <span className="h-px flex-1 bg-[color:var(--border-soft)]" aria-hidden="true" />
      </div>
      <div className="relative flex overflow-hidden">
        <div className="marquee-track flex min-w-full gap-6 pr-6">
          {items.map((testimony, index) => (
            <figure
              key={`${testimony.author}-${index}`}
              className="min-w-[280px] max-w-xs rounded-2xl border border-soft bg-card p-4 shadow-sm"
            >
              <blockquote className="text-sm text-body">“{testimony.quote}”</blockquote>
              <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-accent">
                {testimony.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
