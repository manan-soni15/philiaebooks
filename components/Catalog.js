"use client";

import { useState } from "react";
import EbookGrid from "@/components/EbookGrid";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import Button from "@/components/Button";
import { books } from "@/data/books";
import { SORT_OPTIONS, filterAndSortBooks } from "@/lib/utils";

const selectClass =
  "h-12 w-full appearance-none rounded-sm border border-ink/30 bg-ivory bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat px-4 pr-10 text-[0.95rem] focus:border-ink";
// Small chevron drawn inline so no extra asset is needed.
const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2325251F' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

// Interactive catalog: search, category filter (optional), optional URL status, and sorting.
export default function Catalog({
  lockedCategory = null,
  initialQuery = "",
  initialCategory = "all",
  initialStatus = "all",
  initialSort = "newest",
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(lockedCategory ?? initialCategory);
  const [status, setStatus] = useState(initialStatus);
  const [sort, setSort] = useState(initialSort);

  const pool = lockedCategory ? books.filter((b) => b.category === lockedCategory) : books;
  const results = filterAndSortBooks(pool, { query, category: lockedCategory ?? category, status, sort });
  const filtersActive = query.trim() !== "" || status !== "all" || (!lockedCategory && category !== "all");

  const reset = () => {
    setQuery("");
    setStatus("all");
    if (!lockedCategory) setCategory("all");
  };

  return (
    <div>
      <div className="space-y-6">
        <SearchBar value={query} onChange={setQuery} id={lockedCategory ? "category-search" : "shop-search"} />
        {!lockedCategory && <CategoryFilter value={category} onChange={setCategory} />}

        <div className="grid max-w-xs gap-4">
          <div>
            <label htmlFor="sort-order" className="mb-1.5 block text-sm text-ink-soft">
              Sort by
            </label>
            <select
              id="sort-order"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className={selectClass}
              style={{ backgroundImage: chevron }}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-10">
        {results.length > 0 ? (
          <EbookGrid books={results} />
        ) : (
          <div className="border border-dashed border-ink/30 px-6 py-16 text-center">
            <h3 className="font-display text-2xl">No ebooks match that search</h3>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              Try a different word, or clear the filters to see everything.
            </p>
            {filtersActive && (
              <Button onClick={reset} variant="outline" className="mt-6">
                Clear filters
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
