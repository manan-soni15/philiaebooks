# Philia Ebooks image assets

This folder contains the website's image assets.

## Replace a book cover

1. Open `books/`.
2. Replace the relevant image while keeping its existing filename, or add a new image with a descriptive filename.
3. Keep the path in `data/books.js` in sync with the filename. Paths start with `/images/books/`.
4. All covers appear inside the same 2:3 portrait frame. The complete source artwork remains visible without cropping.

## Add a new book cover

Put the new image in `books/`, then set that book's `cover` field in `data/books.js`. The website applies the shared 2:3 display frame automatically.

## Main logo

The site-wide logo is `philia-ebooks-logo.jpeg`. Replace this file to update the logo in the header and footer.
