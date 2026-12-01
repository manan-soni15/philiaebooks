import { cn } from "@/lib/utils";

export default function SectionHeading({ title, subtitle, onDark = false, className = "", id }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="font-display text-4xl sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-4 text-lg leading-relaxed", onDark ? "text-beige" : "text-ink-soft")}>{subtitle}</p>
      )}
    </div>
  );
}
