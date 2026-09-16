import { pageMetadata } from "@/lib/metadata";
import { practice, doctors } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { DoctorCard } from "@/components/DoctorCard";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Our Doctors",
  description: `Meet the dentists at ${practice.name}: Dr. Amara Whitfield, Dr. Marcus Chen, and Dr. Priya Nandakumar.`,
  path: "/doctors",
});

const peopleJsonLd = {
  "@context": "https://schema.org",
  "@graph": doctors.map((doctor) => ({
    "@type": "Physician",
    name: `${doctor.name}, ${doctor.credentials}`,
    jobTitle: doctor.role,
    worksFor: { "@type": "Dentist", name: practice.name },
    image: doctor.photo,
  })),
};

export default function DoctorsPage() {
  return (
    <>
      <JsonLd data={peopleJsonLd} />
      <PageHero
        eyebrow="Our Team"
        title="Meet Your Dentists"
        description="Three dentists, one shared philosophy: explain everything, rush nothing, and treat every patient like a neighbor — because most of them are."
      />

      <Section>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, i) => (
            <DoctorCard key={doctor.slug} doctor={doctor} priority={i === 0} />
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Have a Preference?</h2>
          <p className="max-w-xl text-brand-700">
            Let us know when you book if you'd like to see a specific dentist — we're happy to
            match you with whoever's the best fit for your care and schedule.
          </p>
          <ButtonLink href="/contact#request-appointment" variant="primary">
            Schedule an Appointment
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
