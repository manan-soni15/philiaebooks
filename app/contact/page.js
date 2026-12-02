import PageHeader from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Contact Philia Ebooks by email or Instagram.",
  alternates: { canonical: "/contact" },
};

const instagramUrl = site.social.find((item) => item.label === "Instagram")?.href;

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Philia Ebooks">
        <p>We would love to hear from you. Reach us directly by email or follow us on Instagram.</p>
      </PageHeader>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-olive-deep">Email</p>
            <a href={`mailto:${site.contactEmail}`} className="mt-3 inline-block text-xl font-medium text-ink underline decoration-olive/60 underline-offset-4">
              {site.contactEmail}
            </a>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              This is the personal email of the Philia Ebooks owner.
            </p>
          </div>
          {instagramUrl && (
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-olive-deep">Instagram</p>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xl font-medium text-ink underline decoration-olive/60 underline-offset-4">
                @philiaebooks
              </a>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Follow our Instagram channel for new releases, updates, and reading inspiration.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
