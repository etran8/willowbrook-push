import { pageMetadata } from "@/lib/metadata";
import { practice, faqs, type FAQ } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: `Answers to common questions about appointments, insurance, treatment, and dental emergencies at ${practice.name}.`,
  path: "/faq",
});

const categories = Array.from(new Set(faqs.map((f) => f.category))) as FAQ["category"][];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        description="Can't find what you're looking for? Call us and our front desk will walk you through it."
      />

      <Section>
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-brand-950">{category}</h2>
              <div className="mt-5 max-w-4xl">
                <FaqAccordion
                  items={faqs.filter((f) => f.category === category)}
                  idPrefix={category.toLowerCase().replace(/\s+/g, "-")}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Still Have a Question?</h2>
          <p className="max-w-xl text-brand-700">
            We're happy to talk it through before you book anything.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={practice.phoneHref} variant="secondary">
              Call {practice.phone}
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Send a Message
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
