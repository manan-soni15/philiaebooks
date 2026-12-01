import { books } from "@/data/books";
import { categories } from "@/data/categories";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const isPublished = (book) => book.status === "published";
export const isComingSoon = (book) => book.status === "coming-soon";

export function getCategory(slug) {
  return categories.find((c) => c.slug === slug) ?? null;
}

export function getBook(slug) {
  return books.find((b) => b.slug === slug) ?? null;
}

export function getBooksByCategory(slug) {
  return books.filter((b) => b.category === slug);
}

export function getPublishedBooks() {
  return books.filter(isPublished);
}

export function getUpcomingBooks() {
  return books.filter(isComingSoon);
}

// Related books: same category first, then other published books, then the rest.
export function getRelatedBooks(book, limit = 3) {
  const others = books.filter((b) => b.slug !== book.slug);
  const same = others.filter((b) => b.category === book.category);
  const rest = others
    .filter((b) => b.category !== book.category)
    .sort((a, b) => Number(isPublished(b)) - Number(isPublished(a)));
  return [...same, ...rest].slice(0, limit);
}

// Price is optional. Return null when none has been configured.
export function formatPrice(price) {
  if (price === null || price === undefined || price === "") return null;
  return typeof price === "number" ? `$${price.toFixed(2)}` : String(price);
}

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "title-asc", label: "Title A to Z" },
  { value: "title-desc", label: "Title Z to A" },
];

export const STATUS_OPTIONS = [
  { value: "all", label: "All books" },
  { value: "published", label: "Available now" },
  { value: "coming-soon", label: "Coming soon" },
];

export function filterAndSortBooks(list, { query = "", category = "all", status = "all", sort = "newest" }) {
  const q = query.trim().toLowerCase();
  const result = list.filter((book) => {
    if (category !== "all" && book.category !== category) return false;
    if (status !== "all" && book.status !== status) return false;
    if (!q) return true;
    const categoryName = getCategory(book.category)?.name ?? "";
    const haystack = [book.title, book.subtitle, categoryName, book.description].join(" ").toLowerCase();
    return haystack.includes(q);
  });

  const sorted = [...result];
  if (sort === "title-asc") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "title-desc") sorted.sort((a, b) => b.title.localeCompare(a.title));
  else sorted.sort((a, b) => b.order - a.order);
  return sorted;
}
