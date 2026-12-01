import Link from "next/link";
import Logo from "@/components/Logo";
import { categories } from "@/data/categories";
import { site } from "@/data/site";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/shop?status=coming-soon", label: "New Releases" },
  { href: "/about", label: "About" },
];
const helpLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const headingClass = "font-display text-lg text-ivory";
const linkClass = "text-[0.95rem] text-beige transition-colors hover:text-gold";

export default function Footer() {
  const socials = site.social.filter((s) => s.href);

  return (
    <footer className="on-dark mt-auto bg-ink text-beige">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo onDark className="text-ivory" />
          <p className="mt-5 text-[0.95rem] leading-relaxed">
            Thoughtfully created ebooks for curious minds, creative souls, and everyday life.
          </p>
          {socials.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm text-beige">Follow along for new ebook releases, reading inspiration, and updates.</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <nav aria-label="Explore">
          <h2 className={headingClass}>Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categories">
          <h2 className={headingClass}>Categories</h2>
          <ul className="mt-4 space-y-2.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help">
          <h2 className={headingClass}>Help</h2>
          <ul className="mt-4 space-y-2.5">
            {helpLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {site.copyrightYear} Philia Ebooks. All rights reserved.</p>
          <p>Ebooks are sold securely through Gumroad.</p>
        </div>
      </div>
    </footer>
  );
}
