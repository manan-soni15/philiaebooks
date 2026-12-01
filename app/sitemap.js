import { books } from "@/data/books";
import { categories } from "@/data/categories";
import { site } from "@/data/site";

export default function sitemap() {
  const pages = ["", "/shop", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${site.url}${path}`,
  }));
  const categoryPages = categories.map((c) => ({ url: `${site.url}/category/${c.slug}` }));
  const bookPages = books.map((b) => ({ url: `${site.url}/ebooks/${b.slug}` }));
  return [...pages, ...categoryPages, ...bookPages];
}
