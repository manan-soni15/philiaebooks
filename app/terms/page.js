import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the Philia Ebooks website and buying our ebooks.",
  alternates: { canonical: "/terms" },
};

// Starter text only. Have it reviewed and add your refund and licensing details before relying on it.
export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & Conditions" />
      <div className="prose-philia mx-auto max-w-3xl px-5 py-14 text-[1.05rem] leading-relaxed text-ink-soft sm:px-8 md:py-20">
        <h2 className="font-display text-2xl text-ink">Buying ebooks</h2>
        <p className="mt-3">
          Our ebooks are digital products sold through Gumroad. Checkout, payment, delivery, and receipts are handled by
          Gumroad, and Gumroad&apos;s terms apply to those parts of your purchase.
        </p>

        <h2 className="font-display mt-10 text-2xl text-ink">Personal use</h2>
        <p className="mt-3">
          When you buy an ebook, it is for your own personal use. Please don&apos;t copy, resell, or share the files
          with others, as that takes away from the people who made them.
        </p>

        <h2 className="font-display mt-10 text-2xl text-ink">General information only</h2>
        <p className="mt-3">
          Our ebooks share ideas and general information to inspire and inform. They are not professional financial,
          legal, medical, or nutritional advice, so please consider your own circumstances before acting on them.
        </p>

        <h2 className="font-display mt-10 text-2xl text-ink">Help</h2>
        <p className="mt-3">If something goes wrong with a purchase, please use the contact page and we&apos;ll do our best to help.</p>
      </div>
    </>
  );
}
