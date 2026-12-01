import Button from "@/components/Button";
import { PhiliaMark } from "@/components/Logo";

// Keep the landing-page hero focused on the brand message rather than book-cover artwork.
export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[2.7rem] sm:text-6xl lg:text-[4.4rem]">
            <span className="block">A Little More Inspiration.</span>
            <span className="block">A Lot More Possibility.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Discover thoughtfully created ebooks for curious minds, creative souls, and everyday life. Find your next
            idea, your next skill, or simply your next great read.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/shop" variant="primary" className="px-7 py-4">
              Explore All Books
            </Button>
            <Button href="/#categories" variant="outline" className="px-7 py-4">
              Discover Categories
            </Button>
          </div>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative mx-auto flex aspect-square w-full max-w-[28rem] items-center justify-center" aria-hidden="true">
            <div className="absolute inset-[7%] rounded-full border border-olive/45" />
            <div className="absolute inset-[17%] rounded-full bg-cream" />
            <div className="relative z-10 flex flex-col items-center px-8 text-center">
              <PhiliaMark className="h-auto w-24 text-olive-deep" strokeWidth={0.8} />
              <p lang="el" className="mt-7 font-[family-name:var(--font-greek)] text-5xl italic text-ink">
                φιλία
              </p>
              <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-ink-soft">
                Thoughtful reads. Fresh ideas. Everyday inspiration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
