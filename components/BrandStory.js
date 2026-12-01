import Button from "@/components/Button";
import { PhiliaMark } from "@/components/Logo";

export default function BrandStory() {
  return (
    <section aria-labelledby="story-heading" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative mx-auto aspect-[3/2] w-full max-w-md text-olive-deep" aria-hidden="true">
          <PhiliaMark className="absolute inset-0 h-full w-full" strokeWidth={0.5} />
          <p className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-greek)] text-4xl italic text-ink sm:text-5xl">
            φιλία
          </p>
        </div>
      </div>

      <div className="lg:col-span-7">
        <h2 id="story-heading" className="font-display text-4xl sm:text-5xl">
          More Than Books. Ideas Worth Keeping.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          At Philia Ebooks, we believe a good book can spark a new idea, introduce a fresh perspective, or make everyday
          life a little better. We bring together thoughtfully created digital reads across lifestyle, learning,
          creativity, food, and more.
        </p>
        <Button href="/about" variant="outline" className="mt-8 px-7 py-4">
          Discover Philia
        </Button>
      </div>
    </section>
  );
}
