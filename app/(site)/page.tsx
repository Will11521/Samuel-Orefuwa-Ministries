import { Hero } from "@/components/hero/hero";
import { AboutSection } from "@/components/sections/about-section";
import { EventsSection } from "@/components/sections/events-section";
import { ActivitiesSection } from "@/components/sections/activities-section";
import { BookStore } from "@/components/sections/book-store";
import { ContactSection } from "@/components/sections/contact-section";
import { DonationsSection } from "@/components/sections/donations-section";
import { PillarsGrid } from "@/components/sections/pillars-grid";
import { NextSteps } from "@/components/sections/next-steps";
import { ScheduleTable } from "@/components/sections/schedule-table";
import { ImpactShowcase } from "@/components/sections/impact-showcase";
import { TestimonyMarquee } from "@/components/sections/testimony-marquee";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { NewsletterPanel } from "@/components/sections/newsletter-panel";
import { Seo } from "@/components/seo";
import { SectionNav } from "@/components/sections/section-nav";
import { Reveal } from "@/components/layout/reveal";
import { faqItems } from "@/lib/content";
import {
  createMetadata,
  eventsJsonLd,
  faqJsonLd,
  localBusinessJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const dynamic = "error";

export const metadata = createMetadata({
  title: "Home",
  description: siteConfig.description,
});

export default function HomePage() {
  return (
    <div className="space-y-16">
      <Seo
        jsonLd={[
          organizationJsonLd(),
          localBusinessJsonLd(),
          websiteJsonLd(),
          faqJsonLd(faqItems),
          ...eventsJsonLd(),
        ]}
      />
      <Hero />
      <SectionNav />
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal delay={50}>
        <EventsSection />
      </Reveal>
      <Reveal delay={100}>
        <ActivitiesSection />
      </Reveal>
      <Reveal delay={150}>
        <BookStore />
      </Reveal>
      <Reveal delay={200}>
        <ContactSection />
      </Reveal>
      <Reveal delay={250}>
        <DonationsSection />
      </Reveal>
      <Reveal delay={300}>
        <PillarsGrid />
      </Reveal>
      <Reveal delay={350}>
        <NextSteps />
      </Reveal>
      <Reveal delay={400}>
        <ScheduleTable />
      </Reveal>
      <Reveal delay={450}>
        <ImpactShowcase />
      </Reveal>
      <Reveal delay={500}>
        <TestimonyMarquee />
      </Reveal>
      <Reveal delay={550}>
        <FaqAccordion />
      </Reveal>
      <Reveal delay={600}>
        <NewsletterPanel />
      </Reveal>
    </div>
  );
}
