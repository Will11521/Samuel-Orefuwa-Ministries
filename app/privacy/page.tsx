import { createMetadata } from "@/lib/seo";

export const dynamic = "error";

export const metadata = createMetadata({
  title: "Privacy",
  description: "Privacy and data stewardship policy for Samuel Orefuwa Ministries.",
});

export default function PrivacyPage() {
  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Privacy</p>
        <h1 className="mt-2 text-4xl font-semibold text-white">Data stewardship policy</h1>
        <p className="mt-3 text-white/70">
          We steward every prayer request, email address, and gift with the same honor we expect from ministry partners worldwide.
        </p>
      </header>
      <div className="space-y-4 text-sm text-white/80">
        <section>
          <h2 className="text-lg font-semibold text-white">Information we collect</h2>
          <p>
            We collect the data you share via newsletter forms, partner onboarding, giving confirmations, and pastoral care requests. All submissions are stored in encrypted systems hosted in Canada.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">How we use data</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Send ministry updates, prayer invites, and event confirmations.</li>
            <li>Provide receipts, annual giving statements, and impact briefs.</li>
            <li>Respond to pastoral care follow-ups within 48 hours.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">Your choices</h2>
          <p>
            You can update or delete your information anytime by emailing privacy@samuelorefuwa.org. We honor unsubscribe requests immediately.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-white">Cookies & analytics</h2>
          <p>
            We currently run a lightweight, self-hosted analytics log with no third-party cookies. Future GA4 integrations will be optional and privacy-focused.
          </p>
        </section>
      </div>
    </section>
  );
}
