import { siteConfig } from "@/lib/site";
import { Button, ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";

export function DonationsSection() {
  // Donation options clarified with placeholder labels.
  const isPaypalPlaceholder = siteConfig.donation.paypal.includes("PLACEHOLDER");

  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6" id="donate">
      <SectionHeading
        eyebrow="Donations"
        title="Fuel the healing mandate"
        description="Every transfer funds pastoral care, benevolence, and the Sunday Healing & Miracles Service."
        ctaHref="/partner"
        ctaLabel="Partner page"
      />
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-soft bg-card-strong p-5 shadow-sm">
          <h3 className="text-xl font-semibold text-strong">Give via Interac e-Transfer</h3>
          <p className="mt-2 text-sm text-body">{siteConfig.donation.interac}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-accent">Reference: Donation</p>
        </article>
        <article className="rounded-2xl border border-soft bg-card-strong p-5 shadow-sm">
          <h3 className="text-xl font-semibold text-strong">Give via PayPal</h3>
          <p className="mt-2 text-sm text-body">
            Give securely online. We will confirm your record and email a receipt.
          </p>
          {isPaypalPlaceholder ? (
            <Button variant="secondary" className="mt-4 cursor-not-allowed" aria-disabled>
              [PLACEHOLDER: PayPal link]
            </Button>
          ) : (
            <ButtonLink href={siteConfig.donation.paypal} variant="primary" className="mt-4">
              Donate via PayPal
            </ButtonLink>
          )}
        </article>
      </div>
    </section>
  );
}
