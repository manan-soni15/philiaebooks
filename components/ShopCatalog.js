"use client";

import { useSearchParams } from "next/navigation";
import Catalog from "@/components/Catalog";
import { categories } from "@/data/categories";
import { SORT_OPTIONS, STATUS_OPTIONS } from "@/lib/utils";

// Reads ?q=, ?category=, ?status= and ?sort= so the header search and "New Releases" links work.
// The key remounts the catalog when the URL changes (e.g. searching again from the header).
export default function ShopCatalog() {
  const params = useSearchParams();

  const q = params.get("q") ?? "";
  const categoryParam = params.get("category");
  const statusParam = params.get("status");
  const sortParam = params.get("sort");

  const category = categories.some((c) => c.slug === categoryParam) ? categoryParam : "all";
  const status = STATUS_OPTIONS.some((o) => o.value === statusParam) ? statusParam : "all";
  const sort = SORT_OPTIONS.some((o) => o.value === sortParam) ? sortParam : "newest";

  return (
    <Catalog
      key={params.toString()}
      initialQuery={q}
      initialCategory={category}
      initialStatus={status}
      initialSort={sort}
    />
  );
}
