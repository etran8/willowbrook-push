import { pageMetadata } from "@/lib/metadata";
import { practice, testimonials } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { TestimonialCard } from "@/components/TestimonialCard";
import { StarRating } from "@/components/StarRating";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Patient Testimonials",
  description: `Read real reviews from ${practice.name} patients in ${practice.address.city}, ${practice.address.state} about their visits, treatments, and care.`,
  path: "/testimonials",
});

const averageRating = (
  testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
).toFixed(1);

const reviewJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: practice.name,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: averageRating,
    reviewCount: testimonials.length,
  },
  review: testimonials.map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    datePublished: t.date,
    reviewBody: t.quote,
    reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
  })),
};

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd data={reviewJsonLd} />
      <PageHero eyebrow="Patient Stories" title="What Our Patients Say">
        <div className="mt-4 flex items-center gap-3">
          <StarRating rating={5} />
          <span className="font-semibold text-brand-950">{averageRating} / 5</span>
          <span className="text-sm text-brand-600">from {testimonials.length}+ recent reviews</span>
        </div>
      </PageHero>

      <Section>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Had a Great Visit?</h2>
          <p className="max-w-xl text-brand-700">
            We'd love to hear about it — and it genuinely helps other families in{" "}
            {practice.address.city} find us.
          </p>
          <ButtonLink href="/contact" variant="primary">
            Share Your Experience
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
