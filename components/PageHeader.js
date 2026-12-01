import { cn } from "@/lib/utils";

// Consistent heading block at the top of inner pages.
export default function PageHeader({ title, children, className = "" }) {
  return (
    <header className={cn("border-b border-ink/10 bg-cream/60", className)}>
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">
        <h1 className="font-display max-w-3xl text-5xl sm:text-6xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{children}</div>}
      </div>
    </header>
  );
}
