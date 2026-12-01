import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Decorative symbol retained for future cover placeholders and editorial sections.
export function PhiliaMark({ className = "", strokeWidth = 1.5, ...props }) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="16" cy="16" r="12.5" />
      <circle cx="32" cy="16" r="12.5" />
    </svg>
  );
}

// The official Philia Ebooks wordmark is maintained in /public/images.
export default function Logo({ onDark = false, className = "", onClick }) {
  return (
    <Link
      href="/"
      aria-label="Philia Ebooks, home"
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm",
        onDark && "bg-ivory p-1.5",
        className
      )}
    >
      <Image
        src="/images/philia-ebooks-logo.jpeg"
        alt="Philia Ebooks"
        width={996}
        height={774}
        priority
        className="h-[4.25rem] w-auto object-contain"
      />
    </Link>
  );
}
