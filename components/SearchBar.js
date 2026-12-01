import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, id = "catalog-search" }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        Search ebooks by title, category or description
      </label>
      <Search
        className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title, category or topic"
        autoComplete="off"
        className="h-12 w-full border-b border-ink/40 bg-transparent pl-8 pr-2 text-base placeholder:text-ink-soft/80 focus:border-ink focus:outline-none"
      />
    </div>
  );
}
