import { Mail, MapPin, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { practice } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/ContactForm";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { OfficeHoursList } from "@/components/OfficeHoursList";

export const metadata = pageMetadata({
  title: "Contact & Schedule an Appointment",
  description: `Request an appointment, get directions, or contact ${practice.name} in ${practice.address.city}, ${practice.address.state}. Same-day emergency appointments available.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact & Schedule an Appointment"
        description="Request a time below, call our front desk, or stop by — we're happy to help however works best for you."
      />

      <Section id="request-appointment" as="div">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-brand-950">Request an Appointment</h2>
            <p className="mt-2 text-sm text-brand-600">
              Fill this out and our front desk will confirm your appointment by phone or email
              within one business day.
            </p>
            <div className="relative mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-2 lg:pl-4">
            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-500">
                Contact Details
              </h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <a href={practice.mapsLinkHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {practice.address.line1}, {practice.address.line2}
                    <br />
                    {practice.address.city}, {practice.address.state} {practice.address.zip}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <a href={practice.phoneHref} className="hover:underline">
                    {practice.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  <a href={`mailto:${practice.email}`} className="hover:underline">
                    {practice.email}
                  </a>
                </li>
              </ul>

              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-brand-500">
                Office Hours
              </h3>
              <div className="mt-2">
                <OfficeHoursList compact />
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-coral-200 bg-coral-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-coral-700">
                Dental Emergency?
              </h3>
              <p className="mt-2 text-sm text-brand-800">
                Don't use the form — call our emergency line directly for same-day care.
              </p>
              <a
                href={practice.emergencyPhoneHref}
                className="mt-3 inline-flex items-center gap-1.5 text-lg font-bold text-coral-600"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {practice.emergencyPhone}
              </a>
            </div>
          </div>
        </div>
      </Section>

      <div className="h-[420px] w-full">
        <GoogleMapEmbed className="h-full" />
      </div>
    </>
  );
}
