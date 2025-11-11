import { faqItems } from "@/lib/content";
import { SectionHeading } from "@/components/sections/section-heading";

export function FaqAccordion() {
  // FAQ cards now match the refined palette.
  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6">
      <SectionHeading
        eyebrow="Questions"
        title="Clarity before you step in"
        description="We keep communication honest and fast. If you do not see your question answered, email us anytime."
      />
      <div className="space-y-4">
        {faqItems.map((item) => (
          <details key={item.question} className="rounded-3xl border border-soft bg-card-strong p-6">
            <summary className="cursor-pointer text-lg font-semibold text-strong">
              {item.question}
            </summary>
            <p className="mt-3 text-sm text-body">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
