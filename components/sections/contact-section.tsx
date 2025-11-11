import { siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/sections/section-heading";

export function ContactSection() {
  // Contact section restructured with form + placeholders.
  const mapPlaceholder = siteConfig.mapEmbed;

  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6" id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="We are nearby and online"
        description="Visit the Allen St. Community Hub or reach us on the pastoral line for prayer, intake, or next steps."
        ctaHref="#donate"
        ctaLabel="Partner with us"
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-3xl border border-soft bg-card p-6">
          <p className="font-semibold text-strong">Address</p>
          <p className="text-sm text-body">{siteConfig.address}</p>
          <p className="font-semibold text-strong">Phone</p>
          <p className="text-sm text-body">{siteConfig.phone}</p>
          <p className="font-semibold text-strong">Email</p>
          <a href={`mailto:${siteConfig.contactEmail}`} className="text-accent hover:underline">
            {siteConfig.contactEmail}
          </a>
          <ContactForm />
        </div>
        <div className="rounded-3xl border border-soft bg-card p-6 text-sm text-body">
          <p className="font-semibold text-strong">Map embed</p>
          <div className="mt-3 flex h-64 items-center justify-center rounded-2xl border border-dashed border-accent text-center text-xs uppercase tracking-[0.2em] text-accent">
            {mapPlaceholder}
          </div>
        </div>
      </div>
    </section>
  );
}
