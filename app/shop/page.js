import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ShopCatalog from "@/components/ShopCatalog";

export const metadata = {
  title: "Shop All Ebooks",
  description:
    "Browse every Philia ebook: lifestyle, food and home, money and careers, Kids and Activities, learning and more.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop All Ebooks | Philia Ebooks", url: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader title="Shop All Ebooks">
        <p>
          Explore available titles and upcoming releases. Search by title or topic, or browse by interest.
        </p>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <Suspense fallback={<p className="py-16 text-ink-soft">Loading the catalog...</p>}>
          <ShopCatalog />
        </Suspense>
      </div>
    </>
  );
}
