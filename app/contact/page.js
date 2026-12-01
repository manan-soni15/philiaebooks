import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Questions about an ebook or an order? Get in touch with Philia Ebooks.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Get in touch">
        <p>Questions about an ebook, a purchase, or a collaboration? Send us a note and we&apos;ll get back to you.</p>
      </PageHeader>

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="lg:col-span-5">
          <h2 className="font-display text-2xl">Other ways to reach us</h2>
          <div className="mt-5 space-y-5 text-ink-soft">
            {site.contactEmail && (
              <div>
                <p>
                  Email{" "}
                  <a href={`mailto:${site.contactEmail}`} className="text-ink underline underline-offset-4">
                    {site.contactEmail}
                  </a>
                </p>
                <p className="mt-2 text-sm">This is the personal email of the Philia Ebooks owner.</p>
              </div>
            )}
            <p>
              Follow Philia Ebooks on Instagram for new releases, updates, and a closer look at what we are creating: {" "}
              <a href="https://www.instagram.com/philiaebooks?gwpx=MWczMTdpbnJ2ZTZ6cQ==" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                @philiaebooks on Instagram
              </a>.
            </p>
            <p>
              Help with a purchase? Ebooks are sold through{" "}
              <a href={site.gumroadStore} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                our Gumroad store
              </a>
              , and your Gumroad receipt email has a link to get your files again.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
