import { pageMetadata } from "@/lib/metadata";
import { practice, services } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata = pageMetadata({
  title: "Dental Services",
  description: `General, cosmetic, implant, and emergency dentistry services offered by ${practice.name} in ${practice.address.city}, ${practice.address.state}.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive Care, One Trusted Office"
        description="From a routine cleaning to a full smile makeover, our team handles it all — so you're not shuffled between specialists for every little thing."
      />

      <Section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Not Sure Which You Need?</h2>
          <p className="max-w-xl text-brand-700">
            That's completely normal — most patients aren't. Tell us what's going on and we'll
            point you toward the right visit.
          </p>
          <ButtonLink href="/contact#request-appointment" variant="primary">
            Schedule an Appointment
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
