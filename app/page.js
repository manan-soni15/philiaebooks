import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import CategoryCard from "@/components/CategoryCard";
import BrandStory from "@/components/BrandStory";
import ContactSection from "@/components/ContactSection";
import { categories } from "@/data/categories";

export const metadata = {
  title: { absolute: "Philia Ebooks | Thoughtfully created ebooks for curious minds" },
  description:
    "Discover thoughtfully created ebooks for curious minds, creative souls, and everyday life. Find your next idea, your next skill, or simply your next great read.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="categories" aria-labelledby="categories-heading" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          id="categories-heading"
          title="Explore by Interest"
          subtitle="Find something that speaks to your curiosity."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 md:mt-16">
          {categories.map((category) => (
            <li key={category.slug} className="flex">
              <CategoryCard category={category} className="w-full" />
            </li>
          ))}
        </ul>
      </section>

      <BrandStory />
      <ContactSection />
    </>
  );
}
