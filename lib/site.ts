export const siteConfig = {
  name: "Samuel Orefuwa Ministries (Canada)",
  tagline: "Samuel Orefuwa Ministries (Canada)",
  description:
    "Samuel Orefuwa Ministries carries the healing mandate of Pastor Samuel Orefuwa to Ottawa and beyond through weekly prayer, healing services, and discipleship care.",
  mission:
    "To make people well (spirit, soul and body) and restore the lost — now serving Ottawa and the surrounding communities.",
  founder: "Pastor Samuel Orefuwa",
  origin: "Founded 2002 in South Africa. Now serving Ottawa, Canada.",
  visionTagline: "Healing souls, restoring lives, transforming nations.",
  url: "https://www.samuelorefuwa.org",
  ogImage: "/og-image.jpg",
  ogLogo: "/og-logo.png",
  contactEmail: "[PLACEHOLDER: ministry email]",
  phone: "[PLACEHOLDER: local phone number]",
  address: "[PLACEHOLDER: Ottawa address]",
  timezoneLabel: "Eastern Time (ET)",
  timezone: "America/Toronto",
  heroCtas: {
    primary: {
      label: "Join Sunday Service",
      href: "/gatherings",
    },
    secondary: { label: "Partner With Us", href: "/partner" },
  },
  socials: {
    facebook: "PASTE_FACEBOOK_URL",
    tiktok: "PASTE_TIKTOK_URL",
    youtube: "PASTE_YOUTUBE_URL",
    instagram: "PASTE_INSTAGRAM_URL",
    whatsapp: "PASTE_WHATSAPP_LINK",
  },
  locations: [
    { label: "Allen St. Community Hub", detail: "Ottawa, Canada" },
    { label: "Healing Service", detail: "Sundays • In-person + Zoom" },
    { label: "Prayer Line", detail: "+1 (613) 555-0123" },
  ],
  donation: {
    interac: "[PLACEHOLDER: Interac email]",
    paypal: "[PLACEHOLDER: PayPal link]",
  },
  pastorImage: "[PLACEHOLDER: pastor-photo.jpg]",
  bookStoreUrl: "[PLACEHOLDER: book-store URL]",
  mapEmbed: "[PLACEHOLDER: map-embed URL]",
};

export type SiteConfig = typeof siteConfig;
