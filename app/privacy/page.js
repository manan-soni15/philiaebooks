import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Privacy Policy",
  description: "How Philia Ebooks handles your information.",
  alternates: { canonical: "/privacy" },
};

// Starter text only. Have it reviewed and adapt it to how you actually run the store.
export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" />
      <div className="prose-philia mx-auto max-w-3xl px-5 py-14 text-[1.05rem] leading-relaxed text-ink-soft sm:px-8 md:py-20">
        <h2 className="font-display text-2xl text-ink">Purchases</h2>
        <p className="mt-3">
          Ebooks are sold through Gumroad. When you buy, you check out on Gumroad&apos;s website, so your payment and
          order details are handled by Gumroad under its own privacy policy. This website does not see or store your
          payment details.
        </p>

        <h2 className="font-display mt-10 text-2xl text-ink">Information you send us</h2>
        <p className="mt-3">
          If you contact us or subscribe to updates, we use the details you provide only to reply to you or to send the
          updates you asked for. You can ask us to stop at any time.
        </p>

        <h2 className="font-display mt-10 text-2xl text-ink">Cookies and tracking</h2>
        <p className="mt-3">
          This website does not use advertising trackers. If we add analytics in the future, we will update this page.
        </p>

        <h2 className="font-display mt-10 text-2xl text-ink">Questions</h2>
        <p className="mt-3">If you have questions about your information, please use the contact page.</p>
      </div>
    </>
  );
}
