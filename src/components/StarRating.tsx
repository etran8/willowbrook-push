import { Star } from "lucide-react";

export function StarRating({ rating, label }: { rating: number; label?: string }) {
  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={label ?? `Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={
            i < rating
              ? "h-4 w-4 fill-sand-500 text-sand-500"
              : "h-4 w-4 fill-brand-100 text-brand-100"
          }
        />
      ))}
    </div>
  );
}
