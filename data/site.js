// Central site configuration. Everything marked "configurable" can be changed here
// or through environment variables (see .env.example).

export const site = {
  name: "Philia Ebooks",
  shortName: "Philia",
  copyrightYear: 2026, // first year of publication, shown in the footer
  tagline: "A Little More Inspiration. A Lot More Possibility.",
  description:
    "Philia Ebooks is an independent digital bookstore with thoughtfully created ebooks for curious minds, creative souls, and everyday life.",

  // Used for canonical URLs, Open Graph and the sitemap. Set NEXT_PUBLIC_SITE_URL in production.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // Your Gumroad storefront.
  gumroadStore: "https://philiaebooks.gumroad.com",

  // Contact form uses the owner's email by default. Optionally route submissions through a form service.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "navman0324@gmail.com",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",

  // Social links. Add a full URL to show a link in the footer; empty ones stay hidden.
  social: [
    { label: "Instagram", href: "https://www.instagram.com/philiaebooks?gwpx=MWczMTdpbnJ2ZTZ6cQ==" },
    { label: "Pinterest", href: "" },
    { label: "YouTube", href: "" },
  ],
};
