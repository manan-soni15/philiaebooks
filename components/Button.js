import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-[0.95rem] font-medium leading-none transition-colors duration-200 min-h-11 text-center";

const variants = {
  primary: "bg-ink text-ivory hover:bg-olive-deep",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-ivory",
  gold: "bg-gold text-ink hover:bg-beige",
  light: "bg-ivory text-ink hover:bg-gold",
  outlineLight: "border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink",
};

// Renders an internal Link, an external anchor (opens in a new tab securely), or a button.
export default function Button({
  href,
  external = false,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = cn(base, variants[variant], className);

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
