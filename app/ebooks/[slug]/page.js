import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import BookCover from "@/components/BookCover";
import Button from "@/components/Button";
import EbookGrid from "@/components/EbookGrid";
import { books } from "@/data/books";
import ChildrenDrawMetaPixel from "@/components/ChildrenDrawMetaPixel";
import { formatPrice, getBook, getCategory, getRelatedBooks, isPublished } from "@/lib/utils";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const title = book.subtitle ? `${book.title}: ${book.subtitle}` : book.title;
  return {
    title,
    description: book.description,
    alternates: { canonical: `/ebooks/${book.slug}` },
    openGraph: {
      type: "website",
      title: `${title} | Philia Ebooks`,
      description: book.description,
      url: `/ebooks/${book.slug}`,
      ...(book.cover ? { images: [{ url: book.cover, alt: `Cover of ${book.title}` }] } : {}),
    },
  };
}

export default function EbookPage({ params }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-20 text-ink-soft">Loading ebook...</div>}>
      <EbookPageContent params={params} />
    </Suspense>
  );
}

async function EbookPageContent({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const category = getCategory(book.category);
  const available = isPublished(book) && Boolean(book.gumroadUrl);
  const price = formatPrice(book.price);
  const related = getRelatedBooks(book, 3);

  return (
    <>
      {slug === "children-draw-the-same-thing" && <ChildrenDrawMetaPixel />}
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link href="/shop" className="underline-offset-4 hover:text-ink hover:underline">
              Shop All
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/category/${category.slug}`} className="underline-offset-4 hover:text-ink hover:underline">
              {category.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            {book.title}
          </li>
        </ol>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="mx-auto w-full max-w-[280px] lg:sticky lg:top-28">
            <BookCover book={book} priority sizes="(min-width: 1024px) 28vw, 80vw" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <Link
            href={`/category/${category.slug}`}
            className="text-sm text-olive-deep underline-offset-4 hover:underline"
          >
            {category.name}
          </Link>
          <h1 className="font-display mt-2 text-4xl sm:text-5xl lg:text-6xl">{book.title}</h1>
          {book.subtitle && (
            <p className="font-display mt-4 text-2xl text-ink-soft sm:text-[1.7rem]" style={{ fontWeight: 300, lineHeight: 1.25 }}>
              {book.subtitle}
            </p>
          )}

          {/* Buy or wait */}
          <div className="mt-8 border-y border-ink/15 py-6">
            {available ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                {price && <p className="text-lg font-medium">{price}</p>}
                <Button
                  href={book.gumroadUrl}
                  external
                  variant="primary"
                  className="px-9 py-4 sm:min-w-48"
                  aria-label={`Buy ${book.title} on Gumroad (opens in a new tab)`}
                >
                  Buy Now
                </Button>
                <p className="text-sm text-ink-soft sm:max-w-44">Checkout is on Gumroad and opens in a new tab.</p>
              </div>
            ) : (
              <div>
                <p className="font-display text-2xl">Coming soon</p>
                <p className="mt-2 max-w-md text-ink-soft">
                  This ebook isn&apos;t available yet. Contact us or follow Philia Ebooks on Instagram for release updates.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact" variant="primary">
                    Contact us
                  </Button>
                  <Button href="/shop" variant="outline">
                    Browse available ebooks
                  </Button>
                </div>
                {book.workingTitle && (
                  <p className="mt-4 text-sm text-ink-soft">The title and details may change before release.</p>
                )}
              </div>
            )}
          </div>

          <div className="prose-philia mt-10 max-w-xl text-lg leading-relaxed">
            <p>{book.description}</p>
          </div>

          <section aria-labelledby="inside-heading" className="mt-12">
            <h2 id="inside-heading" className="font-display text-2xl sm:text-3xl">
              {available ? "What you'll find inside" : "What to expect"}
            </h2>
            <ul className="mt-5 space-y-3">
              {book.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-[1.05rem] leading-relaxed">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-olive-deep" strokeWidth={1.75} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="audience-heading" className="mt-12">
            <h2 id="audience-heading" className="font-display text-2xl sm:text-3xl">
              Who it&apos;s for
            </h2>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">{book.audience}</p>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-24 border-t border-ink/15 pt-16">
          <h2 id="related-heading" className="font-display text-3xl sm:text-4xl">
            You might also like
          </h2>
          <div className="mt-10">
            <EbookGrid books={related} />
          </div>
        </section>
      )}
      </div>
    </>
  );
}
