import Link from "next/link";
import BookCover from "@/components/BookCover";
import Button from "@/components/Button";
import { formatPrice, getCategory, isPublished } from "@/lib/utils";

export default function EbookCard({ book, priority = false }) {
  const category = getCategory(book.category);
  const published = isPublished(book) && book.gumroadUrl;
  const price = formatPrice(book.price);
  const href = `/ebooks/${book.slug}`;

  return (
    <article className="group flex h-full flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block transition-transform duration-300 ease-out group-hover:-translate-y-1">
        <BookCover book={book} priority={priority} sizes="(min-width: 1024px) 230px, 48vw" className="mx-auto max-w-[230px]" />
      </Link>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-sm text-olive-deep">{category?.name}</p>
        <h3 className="font-display mt-1 text-xl sm:text-2xl" style={{ lineHeight: 1.12 }}>
          <Link href={href} className="underline-offset-4 hover:underline">
            {book.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{book.description}</p>

        {published ? (
          price ? <p className="mt-3 text-sm font-medium">{price}</p> : null
        ) : (
          <p className="mt-3 text-sm font-medium">Coming soon</p>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row">
          <Button href={href} variant="outline" className="sm:flex-1" aria-label={`View ${book.title}`}>
            {published ? "View Book" : "View Details"}
          </Button>
          {published && (
            <Button
              href={book.gumroadUrl}
              external
              variant="primary"
              className="sm:flex-1"
              aria-label={`Buy ${book.title} on Gumroad (opens in a new tab)`}
            >
              Buy Now
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
