import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/site-data";
import { StarRating } from "@/components/StarRating";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-soft">
      <Quote className="h-7 w-7 text-brand-200" aria-hidden="true" />
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-brand-800">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 border-t border-brand-100 pt-4">
        <p className="text-sm font-semibold text-brand-950">{testimonial.name}</p>
        <p className="text-xs text-brand-500">{testimonial.location}</p>
      </figcaption>
    </figure>
  );
}
