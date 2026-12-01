import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";
import { PhiliaMark } from "@/components/Logo";

export const metadata = {
  title: "About Philia",
  description:
    "Philia Ebooks is a store for curious minds: useful knowledge, creative ideas, and everyday inspiration across many interests and ages.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  {
    title: "Useful knowledge, within reach",
    text: "Good ideas shouldn't be locked behind jargon or high prices. We make books that are clear, practical, and easy to start.",
  },
  {
    title: "Curiosity and creativity",
    text: "We like books that open a door, whether that is a new skill, a new hobby, or a question you hadn't thought to ask.",
  },
  {
    title: "A better everyday life",
    text: "From the kitchen to the calendar, we focus on small changes that make ordinary days simpler and more enjoyable.",
  },
  {
    title: "Something for every age",
    text: "Our shelves span adults and children, quiet reading and creative play, so there is a place for everyone in the family.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="A Store for Curious Minds">
        <p>
          Philia Ebooks is an independent digital bookstore. We publish thoughtful, useful ebooks across lifestyle,
          learning, creativity, food, and more.
        </p>
      </PageHeader>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4 text-olive-deep">
            <PhiliaMark className="h-12 w-[4.5rem]" strokeWidth={1} />
            <p className="font-[family-name:var(--font-greek)] text-4xl italic text-ink" lang="el">
              φιλία
            </p>
          </div>
        </div>
        <div className="prose-philia max-w-2xl text-lg leading-relaxed text-ink-soft lg:col-span-7">
          <p>
            Philia is the Greek word for deep friendship, the kind that grows slowly and lasts. It is how we think about
            books: as good companions that keep you company, make you think, and leave you a little better off.
          </p>
          <p>
            We believe a good book can spark a new idea, introduce a fresh perspective, or make everyday life a little
            easier. That belief shapes everything we publish.
          </p>
        </div>
      </section>

      <section aria-labelledby="believe-heading" className="border-y border-ink/10 bg-cream/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <h2 id="believe-heading" className="font-display text-4xl sm:text-5xl">
            What we believe
          </h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {beliefs.map((b) => (
              <div key={b.title}>
                <dt className="font-display text-2xl">{b.title}</dt>
                <dd className="mt-3 max-w-md text-[1.05rem] leading-relaxed text-ink-soft">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <h2 className="font-display max-w-2xl text-4xl sm:text-5xl">Find your next good read.</h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/shop" variant="primary" className="px-7 py-4">
            Explore All Books
          </Button>
          <Button href="/contact" variant="outline" className="px-7 py-4">
            Get in touch
          </Button>
        </div>
      </section>
    </>
  );
}
