import { NewsletterForm } from "@/components/forms/newsletter-form";

export function NewsletterPanel() {
  // Newsletter section softened to match new palette.
  return (
    <section className="rounded-3xl border border-soft bg-card-strong p-6 sm:p-10">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-accent">Newsletter</p>
          <h2 className="mt-2 text-3xl font-semibold text-strong">Field reports every month</h2>
          <p className="mt-3 text-body">
            Stories, prayer points, and upcoming gatherings arrive once a month so you can pray and plan with us.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
