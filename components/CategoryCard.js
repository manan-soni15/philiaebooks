import Link from "next/link";
import { Sprout, CookingPot, Briefcase, Palette, Compass, BookOpenText } from "lucide-react";
import { cardTones } from "@/components/tones";
import { cn } from "@/lib/utils";

const icons = { Sprout, CookingPot, Briefcase, Palette, Compass, BookOpenText };

export default function CategoryCard({ category, className = "" }) {
  const Icon = icons[category.icon] ?? BookOpenText;
  const tone = cardTones[category.tone] ?? cardTones.cream;

  return (
    <Link
      href={`/category/${category.slug}`}
      className={cn(
        "group relative flex min-h-56 flex-col justify-between rounded-[3px] p-6 transition-shadow duration-300 hover:shadow-[0_22px_40px_-24px_rgba(37,37,31,0.6)] sm:p-8",
        tone.box,
        className
      )}
    >
      <Icon className={cn("h-9 w-9", tone.icon)} strokeWidth={1.25} aria-hidden="true" />
      <div className="mt-10">
        <h3 className="font-display text-2xl sm:text-[1.9rem]" style={{ lineHeight: 1.1 }}>
          <span className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-200 group-hover:decoration-current">
            {category.name}
          </span>
        </h3>
        <p className={cn("mt-3 max-w-xs text-[0.95rem] leading-relaxed", tone.sub)}>{category.description}</p>
        <p className={cn("mt-4 text-sm", tone.meta)}>Explore this category</p>
      </div>
    </Link>
  );
}
