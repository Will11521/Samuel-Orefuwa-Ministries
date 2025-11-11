import type { Metadata } from "next";
import { siteConfig } from "./site";
import { regularEvents } from "./content";

const baseUrl = new URL(siteConfig.url);

type MetadataInput = {
  title: string;
  description?: string;
  path?: string;
};

export function createMetadata({ title, description, path = "/" }: MetadataInput): Metadata {
  const url = new URL(path, baseUrl).toString();
  const resolvedTitle = `${title} | ${siteConfig.name}`;
  const resolvedDescription = description ?? siteConfig.description;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title: resolvedTitle,
      siteName: siteConfig.name,
      description: resolvedDescription,
      images: [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      site: "@SamuelOrefuwa",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [siteConfig.ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: new URL(siteConfig.ogLogo, baseUrl).toString(),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Prayer Support',
      email: siteConfig.contactEmail,
      telephone: siteConfig.phone,
    },
    sameAs: Object.values(siteConfig.socials),
    address: siteConfig.address,
  };
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.name,
    image: new URL(siteConfig.ogImage, baseUrl).toString(),
    url: siteConfig.url,
    telephone: siteConfig.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address,
      addressLocality: "Ottawa",
      addressRegion: "ON",
      addressCountry: "Canada",
    },
    openingHoursSpecification: regularEvents.map((event) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: event.ical.rrule?.includes("SU")
        ? "Sunday"
        : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: formatTimeFromIcs(event.ical.dtStart),
      closes: formatTimeFromIcs(addMinutesString(event.ical.dtStart, event.ical.durationMinutes)),
    })),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: siteConfig.url,
    name: siteConfig.name,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/teachings?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function faqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function eventsJsonLd() {
  return regularEvents.map((event) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.details,
    startDate: convertIcsToISO(event.ical.dtStart),
    endDate: convertIcsToISO(addMinutesString(event.ical.dtStart, event.ical.durationMinutes)),
    eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: event.location,
      address: siteConfig.address,
    },
    organizer: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'CAD',
      availability: 'https://schema.org/InStock',
    },
  }));
}

function convertIcsToISO(value: string) {
  const isoCore = formatDateParts(value);
  return `${isoCore}:00-05:00`;
}

function addMinutesString(value: string, minutes: number) {
  const base = new Date(
    Date.UTC(
      Number(value.slice(0, 4)),
      Number(value.slice(4, 6)) - 1,
      Number(value.slice(6, 8)),
      Number(value.slice(9, 11)),
      Number(value.slice(11, 13)),
      0,
    ),
  );
  const end = new Date(base.getTime() + minutes * 60000);
  const year = end.getUTCFullYear().toString().padStart(4, "0");
  const month = (end.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = end.getUTCDate().toString().padStart(2, "0");
  const hours = end.getUTCHours().toString().padStart(2, "0");
  const minutesStr = end.getUTCMinutes().toString().padStart(2, "0");

  return `${year}${month}${day}T${hours}${minutesStr}00`;
}

function formatTimeFromIcs(value: string) {
  const hours = value.slice(9, 11);
  const minutes = value.slice(11, 13);
  return `${hours}:${minutes}`;
}

function formatDateParts(value: string) {
  const year = value.slice(0, 4);
  const month = value.slice(4, 6);
  const day = value.slice(6, 8);
  const hours = value.slice(9, 11);
  const minutes = value.slice(11, 13);
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}
