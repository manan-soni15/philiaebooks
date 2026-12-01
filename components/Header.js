"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
];
const trailingLinks = [
  { href: "/shop?status=coming-soon", label: "New Releases" },
  { href: "/about", label: "About" },
];

const linkClass =
  "rounded-sm px-3 py-2 text-[0.95rem] text-ink transition-colors duration-200 hover:text-olive-deep";

export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Close the desktop dropdown on outside click or Escape.
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [dropdownOpen]);

  // Escape closes the search bar and the mobile menu.
  useEffect(() => {
    if (!searchOpen && !menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, menuOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setMobileCategoriesOpen(false);
    setDropdownOpen(false);
    setSearchOpen(false);
  };

  const toggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    setMenuOpen(false);
    setDropdownOpen(false);
    if (next) setTimeout(() => searchInputRef.current?.focus(), 0);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    closeAll();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-ivory/90 backdrop-blur supports-[backdrop-filter]:bg-ivory/80">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo onClick={closeAll} />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              className={cn(linkClass, "inline-flex items-center gap-1")}
              aria-expanded={dropdownOpen}
              aria-controls="categories-menu"
              onClick={() => setDropdownOpen((v) => !v)}
            >
              Categories
              <ChevronDown
                className={cn("h-4 w-4 transition-transform duration-200", dropdownOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div id="categories-menu" className="panel-in absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-2">
                <ul className="border border-ink/10 bg-ivory p-2 shadow-[0_24px_48px_-24px_rgba(37,37,31,0.5)]">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/category/${c.slug}`}
                        onClick={closeAll}
                        className="block rounded-sm px-4 py-3 transition-colors duration-150 hover:bg-cream"
                      >
                        <span className="font-display block text-lg" style={{ lineHeight: 1.2 }}>
                          {c.name}
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-soft">{c.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {trailingLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Search ebooks"}
            aria-expanded={searchOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors hover:bg-cream"
          >
            {searchOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
          </button>

          <div className="hidden sm:block">
            <Button href="/shop" variant="primary">
              Explore Books
            </Button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setSearchOpen(false);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors hover:bg-cream lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="panel-in border-t border-ink/10 bg-ivory">
          <form onSubmit={submitSearch} role="search" className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4 sm:px-8">
            <label htmlFor="header-search" className="sr-only">
              Search ebooks by title, category or topic
            </label>
            <input
              id="header-search"
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, category or topic"
              className="h-12 w-full border-b border-ink/40 bg-transparent px-1 text-base placeholder:text-ink-soft/80 focus:border-ink focus:outline-none"
            />
            <Button type="submit" variant="primary">
              Search
            </Button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="panel-in max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-ivory lg:hidden">
          <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-ink/10">
                <Link href={l.href} onClick={closeAll} className="flex min-h-12 items-center text-lg">
                  {l.label}
                </Link>
              </li>
            ))}

            <li className="border-b border-ink/10">
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen((v) => !v)}
                aria-expanded={mobileCategoriesOpen}
                aria-controls="mobile-categories"
                className="flex min-h-12 w-full items-center justify-between text-left text-lg"
              >
                Categories
                <ChevronDown
                  className={cn("h-5 w-5 transition-transform duration-200", mobileCategoriesOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              {mobileCategoriesOpen && (
                <ul id="mobile-categories" className="pb-3 pl-4">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/category/${c.slug}`} onClick={closeAll} className="flex min-h-11 items-center text-base text-ink-soft">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {trailingLinks.map((l) => (
              <li key={l.href} className="border-b border-ink/10">
                <Link href={l.href} onClick={closeAll} className="flex min-h-12 items-center text-lg">
                  {l.label}
                </Link>
              </li>
            ))}

            <li className="py-5">
              <Button href="/shop" onClick={closeAll} className="w-full">
                Explore Books
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
