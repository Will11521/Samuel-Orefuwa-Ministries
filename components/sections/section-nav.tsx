const sections = [
  { href: "#about", label: "About" },
  { href: "#events", label: "Events" },
  { href: "#services", label: "Services" },
  { href: "#books", label: "Books" },
  { href: "#contact", label: "Contact" },
  { href: "#donate", label: "Donations" },
];

export function SectionNav() {
  // Sticky mini-nav aligned with premium UX.
  return (
    <nav
      className="z-20 mt-6 flex gap-2 overflow-x-auto rounded-2xl border border-soft bg-card-strong bg-opacity-90 px-3 py-3 shadow-lg backdrop-blur md:sticky md:top-24"
      aria-label="Section navigation"
    >
      {sections.map((section) => (
        <a
          key={section.href}
          href={section.href}
          className="whitespace-nowrap rounded-full border border-transparent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-body transition hover:border-accent hover:text-accent"
        >
          {section.label}
        </a>
      ))}
    </nav>
  );
}
