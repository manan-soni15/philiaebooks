import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Catalog from "@/components/Catalog";
import Button from "@/components/Button";
import { categories } from "@/data/categories";
import { getBooksByCategory, getCategory } from "@/lib/utils";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: `${category.description} ${category.intro}`,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: { title: `${category.name} | Philia Ebooks`, description: category.description, url: `/category/${category.slug}` },
  };
}

export default function CategoryPage({ params }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-20 text-ink-soft">Loading category...</div>}>
      <CategoryPageContent params={params} />
    </Suspense>
  );
}

async function CategoryPageContent({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const inCategory = getBooksByCategory(category.slug);

  return (
    <>
      <PageHeader title={category.name}>
        <p>{category.intro}</p>
        <p className="mt-6 text-base">
          <Link href="/shop" className="text-ink underline underline-offset-4 hover:text-olive-deep">
            Back to Shop All
          </Link>
        </p>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        {inCategory.length > 0 ? (
          <Catalog lockedCategory={category.slug} />
        ) : (
          <div className="mx-auto max-w-xl border border-dashed border-ink/30 px-6 py-20 text-center">
            <h2 className="font-display text-3xl">New stories are on their way.</h2>
            <p className="mt-4 text-lg text-ink-soft">Check back soon, or browse what is available now.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/shop" variant="primary">
                Shop All Ebooks
              </Button>
              <Button href="/contact" variant="outline">
                Contact us
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
