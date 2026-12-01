import { site } from "@/data/site";

const instagramUrl = site.social.find((item) => item.label === "Instagram")?.href;

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="home-contact-heading" className="border-t border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-20">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-olive-deep">Stay connected</p>
          <h2 id="home-contact-heading" className="font-display mt-3 text-4xl sm:text-5xl">
            Get in touch with Philia.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Have a question or want to keep up with new ebooks? Reach out by email or follow us on Instagram for updates
            and reading inspiration.
          </p>
        </div>

        <div className="space-y-6 md:justify-self-end md:min-w-[20rem]">
          <div>
            <p className="text-sm text-ink-soft">Email</p>
            <a href={`mailto:${site.contactEmail}`} className="mt-1 inline-block text-lg font-medium text-ink underline decoration-olive/60 underline-offset-4 hover:decoration-ink">
              {site.contactEmail}
            </a>
            <p className="mt-1 text-sm text-ink-soft">This is the personal email of the Philia Ebooks owner.</p>
          </div>
          {instagramUrl && (
            <div>
              <p className="text-sm text-ink-soft">Instagram</p>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-lg font-medium text-ink underline decoration-olive/60 underline-offset-4 hover:decoration-ink">
                @philiaebooks
              </a>
              <p className="mt-1 text-sm text-ink-soft">Follow our channel for new releases, updates, and inspiration.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
