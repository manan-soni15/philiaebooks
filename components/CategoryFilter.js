import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

const options = [{ slug: "all", name: "All Books" }, ...categories];

export default function CategoryFilter({ value, onChange }) {
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      {options.map((c) => {
        const active = value === c.slug;
        return (
          <button
            key={c.slug}
            type="button"
            onClick={() => onChange(c.slug)}
            aria-pressed={active}
            className={cn(
              "min-h-11 rounded-sm border px-4 text-[0.95rem] transition-colors duration-150",
              active
                ? "border-ink bg-ink text-ivory"
                : "border-ink/25 text-ink hover:border-ink hover:bg-cream"
            )}
          >
            {c.name}
          </button>
        );
      })}
    </div>
  );
}
