import { books } from "@/lib/content";
import { Button, ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/lib/site";

export function BookStore() {
  // Product grid updated for premium store layout.
  const isPlaceholder = siteConfig.bookStoreUrl.includes("PLACEHOLDER");

  return (
    <section className="space-y-6 rounded-3xl border border-soft bg-surface p-6" id="books">
      <SectionHeading
        eyebrow="Book store"
        title="Carry the message home"
        description="Titles from Pastor Samuel Orefuwa equip believers to build faith and minister healing wherever they go."
        ctaHref="/teachings"
        ctaLabel="View teachings"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {books.map((book) => (
          <article key={book.title} className="flex flex-col rounded-2xl border border-soft bg-card p-5 shadow-sm">
            <h3 className="text-xl font-semibold text-strong">{book.title}</h3>
            <p className="mt-2 text-sm text-body">
              <span className="font-semibold text-strong">{book.priceCad}</span>
              <span className="ml-2 text-muted">{book.priceOriginal}</span>
            </p>
            <p className="mt-4 text-sm text-body">
              Order at the resource table on Sundays or request postal delivery within Canada.
            </p>
            {isPlaceholder ? (
              <Button variant="secondary" className="mt-auto cursor-not-allowed" aria-disabled>
                [PLACEHOLDER: book-store URL]
              </Button>
            ) : (
              <ButtonLink href={siteConfig.bookStoreUrl} variant="primary" className="mt-auto">
                Order Now
              </ButtonLink>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
