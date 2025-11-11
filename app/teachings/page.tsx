import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { filterTeachingsByTag, getTeachingTags } from "@/lib/teachings";
import { formatDate } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Teachings",
  description: "Curated teachings, workshops, and practicum notes from Samuel Orefuwa Ministries.",
});

type TeachingsPageProps = {
  searchParams?: { tag?: string };
};

export default async function TeachingsPage({ searchParams }: TeachingsPageProps) {
  const activeTag = searchParams?.tag;
  const [teachings, tags] = await Promise.all([
    filterTeachingsByTag(activeTag),
    getTeachingTags(),
  ]);

  return (
    <section className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.4em] text-white/60">Teachings</p>
        <h1 className="text-4xl font-semibold text-white">Study notes for builders and carriers</h1>
        <p className="text-white/70">
          Filter by tag to surface the conversations that will help your circle grow in this season. Each card is powered by MDX so you can remix the content.
        </p>
      </header>
      <div className="flex flex-wrap gap-3" aria-label="Teaching filters">
        <TagPill href="/teachings" label="All" isActive={!activeTag} />
        {tags.map((tag) => (
          <TagPill key={tag} href={`/teachings?tag=${encodeURIComponent(tag)}`} label={tag} isActive={activeTag === tag} />
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {teachings.map((teaching) => (
          <article key={teaching.slug} className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 shadow-inner">
            <p className="text-xs uppercase tracking-[0.4em] text-amber-300">{formatDate(teaching.date)}</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{teaching.title}</h2>
            <p className="mt-3 text-sm text-white/70">{teaching.summary}</p>
            <div className="mt-4 space-y-3 text-sm text-white/60 [&>*]:leading-relaxed">
              {teaching.content}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {teaching.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-widest text-white/70">
                  {tag}
                </span>
              ))}
            </div>
            <button
              className="mt-6 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60"
              aria-label="Teaching detail coming soon"
              disabled
            >
              Detail coming soon
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

type TagPillProps = {
  href: string;
  label: string;
  isActive: boolean;
};

function TagPill({ href, label, isActive }: TagPillProps) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
        isActive
          ? "border-amber-300 bg-amber-300/10 text-white"
          : "border-white/20 text-white/60 hover:border-white/40"
      }`}
    >
      {label}
    </Link>
  );
}
