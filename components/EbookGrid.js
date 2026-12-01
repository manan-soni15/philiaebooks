import EbookCard from "@/components/EbookCard";

// `trailing` lets a page add one extra tile after the books (e.g. a "see everything" tile).
export default function EbookGrid({ books, trailing = null, priorityCount = 0 }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-16">
      {books.map((book, i) => (
        <li key={book.id}>
          <EbookCard book={book} priority={i < priorityCount} />
        </li>
      ))}
      {trailing && <li>{trailing}</li>}
    </ul>
  );
}
