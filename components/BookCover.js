import Image from "next/image";
import { PhiliaMark } from "@/components/Logo";
import { coverTones } from "@/components/tones";
import { getCategory, cn } from "@/lib/utils";

// Every book uses the same portrait frame. object-contain preserves the full source artwork.
export default function BookCover({ book, sizes = "(min-width: 1024px) 30vw, 50vw", priority = false, className = "" }) {
  const tone = getCategory(book.category)?.tone ?? "cream";

  return (
    <div
      className={cn(
        "relative aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-ivory shadow-[0_18px_34px_-18px_rgba(37,37,31,0.55)] ring-1 ring-ink/10",
        !book.cover && coverTones[tone],
        className
      )}
    >
      {book.cover ? (
        <Image
          src={book.cover}
          alt={`Cover of ${book.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className="bg-ivory object-contain"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-[7%] border border-current opacity-40" />
          <PhiliaMark className="absolute left-1/2 top-1/2 h-auto w-[34%] -translate-x-1/2 -translate-y-1/2 opacity-60" />
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-black/20 via-black/5 to-transparent"
      />
    </div>
  );
}
