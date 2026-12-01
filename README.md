# Philia Ebooks

An editorial-style ebook storefront built with Next.js App Router, React, Tailwind CSS and Lucide icons. Ebook purchases are completed through Gumroad.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser. For a production build, run:

```bash
npm run build
npm start
```

## Project structure

| What you want to change | File or folder |
| --- | --- |
| Book titles, descriptions, cover paths, prices and availability | `data/books.js` |
| Categories and category descriptions | `data/categories.js` |
| Email address and social links | `data/site.js` |
| Main logo | `public/images/philia-ebooks-logo.jpeg` |
| Book cover images | `public/images/books/` |
| Page layouts | `app/` |
| Shared interface components | `components/` |
| Colors and fonts | `app/globals.css` |

## Replace or add a book cover

All supplied covers are already stored in `public/images/books/` and connected in `data/books.js`.

To replace a cover, overwrite its existing image file while keeping the same filename. To add a new cover, copy the image into `public/images/books/` and update that book's `cover` path in `data/books.js`.

Every cover uses the same 2:3 portrait display frame. The full source image is shown without cropping, including square artwork. This keeps the card frames the same size without distorting the cover.

The main logo is `public/images/philia-ebooks-logo.jpeg`. Replace that file to update the logo used by the header and footer.

## Publish a book

In `data/books.js`, set a book's `status` to `"published"`, add its Gumroad product URL to `gumroadUrl`, and optionally set a visible price such as `price: "$9"`. A price is displayed only when an amount is configured. Set `status` to `"coming-soon"` for a title that is not available yet.

## Contact details

The contact page and homepage contact section use the owner's personal email, `navman0324@gmail.com`, and the Philia Ebooks Instagram profile. The contact form opens the visitor's email app by default. To submit through a form service instead, set `NEXT_PUBLIC_CONTACT_ENDPOINT` in `.env.local` to a service endpoint that accepts a JSON POST.

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the live website URL when deploying, for canonical links and sitemap metadata.

## Before publishing

- Review the Privacy Policy and Terms pages and adapt them to your business and refund/licensing terms.
- Test the website on desktop and mobile.
- Confirm each Gumroad product link and price before launch.
