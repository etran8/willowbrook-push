import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, Phone } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { practice, services } from "@/lib/site-data";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: `${service.summary} Learn about ${service.name.toLowerCase()} at ${practice.name} in ${practice.address.city}, ${practice.address.state}.`,
    path: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.summary,
    provider: { "@type": "Dentist", name: practice.name },
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <section className="relative overflow-hidden bg-brand-950">
        <div className="absolute inset-0">
          <Image
            src={service.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/40" />
        </div>
        <Container className="relative py-20 sm:py-24">
          <div className="max-w-2xl text-white">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-200">
              Services / {service.name}
            </p>
            <h1 className="text-balance text-4xl font-bold sm:text-5xl">{service.name}</h1>
            <p className="mt-4 text-balance text-lg text-brand-100">{service.summary}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/contact#request-appointment" variant="primary">
                Schedule an Appointment
              </ButtonLink>
              <ButtonLink href={practice.phoneHref} variant="white">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {practice.phone}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Eyebrow>What's Included</Eyebrow>
        <h2 className="text-3xl font-bold sm:text-4xl">{service.name} Treatments</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {service.treatments.map((treatment) => (
            <div
              key={treatment.name}
              className="flex gap-3 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-brand-950">{treatment.name}</h3>
                <p className="mt-1.5 text-sm text-brand-700">{treatment.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50">
        <Eyebrow>Common Questions</Eyebrow>
        <h2 className="text-3xl font-bold sm:text-4xl">
          {service.name} FAQs
        </h2>
        <div className="mt-10 max-w-3xl">
          <FaqAccordion items={service.faqs} idPrefix={service.slug} />
        </div>
      </Section>

      <Section>
        <Eyebrow>Explore More</Eyebrow>
        <h2 className="text-3xl font-bold sm:text-4xl">Other Services</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </Section>

      <Section className="bg-brand-950 text-white">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready for {service.name}?</h2>
          <p className="max-w-xl text-brand-200">
            {service.startingPrice && `${service.startingPrice}. `}Book a visit and we'll build a
            plan around what you actually need.
          </p>
          <ButtonLink href="/contact#request-appointment" variant="primary">
            Schedule an Appointment
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
