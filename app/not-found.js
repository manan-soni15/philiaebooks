import Button from "@/components/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-28 text-center sm:px-8">
      <h1 className="font-display text-5xl sm:text-6xl">This page isn&apos;t on our shelves.</h1>
      <p className="mt-5 text-lg text-ink-soft">The link may be out of date. Try the catalog instead.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/shop" variant="primary">
          Shop All Ebooks
        </Button>
        <Button href="/" variant="outline">
          Go to the home page
        </Button>
      </div>
    </div>
  );
}
