import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import {
  practice,
  officeHours,
  services,
  doctors,
  testimonials,
  insuranceProviders,
} from "@/lib/site-data";
import { Container } from "@/components/ui/Container";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { DoctorCard } from "@/components/DoctorCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { StarRating } from "@/components/StarRating";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { OfficeHoursList } from "@/components/OfficeHoursList";

export const metadata = pageMetadata({
  title: `${practice.name} | Family & Cosmetic Dentist in ${practice.address.city}, ${practice.address.state}`,
  description: `${practice.name} offers gentle general, cosmetic, implant, and emergency dentistry for families in ${practice.address.city}, ${practice.address.state}. New patients welcome — same-day emergency appointments available.`,
  path: "",
});

export default function HomePage() {
  const introDoctor = doctors[0];
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-950">
        <div className="absolute inset-0">
          <Image
            src={practice.heroImage}
            alt="Bright, modern treatment room at Willowbrook Family Dental"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-950/40" />
        </div>

        <Container className="relative py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl text-white">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              New patients welcome · Most PPO insurance accepted
            </p>
            <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {practice.name}
            </h1>
            <p className="mt-5 max-w-xl text-balance text-lg text-brand-100 sm:text-xl">
              {practice.tagline} Gentle general, cosmetic, implant, and emergency care for every
              generation of your family, right here in {practice.address.city}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/contact#request-appointment" variant="primary">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Schedule an Appointment
              </ButtonLink>
              <ButtonLink href={practice.phoneHref} variant="white">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {practice.phone}
              </ButtonLink>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-2 text-sm text-brand-200">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Address
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  {practice.address.line1}, {practice.address.city}, {practice.address.state}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm text-brand-200">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Hours Today
                </dt>
                <dd className="mt-1 text-sm font-medium">{officeHours[0].hours}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm text-brand-200">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Emergency Line
                </dt>
                <dd className="mt-1 text-sm font-medium">{practice.emergencyPhone}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <EmergencyBanner />

      {/* Services overview */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>What We Offer</Eyebrow>
          <h2 className="text-3xl font-bold sm:text-4xl">Comprehensive Dental Care</h2>
          <p className="mt-4 text-brand-700">
            From routine cleanings to full smile makeovers, our team handles it all under one
            roof — so you're not shuffled between specialists for every little thing.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      {/* Doctor introduction */}
      <Section className="bg-brand-50">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-card">
            <Image
              src={introDoctor.photo}
              alt={`Portrait of ${introDoctor.name}, ${introDoctor.role}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>Meet Your Dentist</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Founded by {introDoctor.name}, {introDoctor.credentials}
            </h2>
            <p className="mt-4 text-brand-700">{introDoctor.bio}</p>
            <p className="mt-3 text-sm font-medium text-brand-600">{introDoctor.funFact}</p>
            <ButtonLink href="/doctors" variant="secondary" className="mt-6">
              Meet the Full Team
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Patient Stories</Eyebrow>
          <h2 className="text-3xl font-bold sm:text-4xl">What Our Patients Say</h2>
          <div className="mt-3 flex items-center justify-center gap-2">
            <StarRating rating={5} />
            <span className="text-sm font-medium text-brand-700">
              4.9 average from 200+ reviews
            </span>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/testimonials" variant="outline">
            Read All Testimonials
          </ButtonLink>
        </div>
      </Section>

      {/* Insurance */}
      <Section className="bg-brand-950 text-white">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="light">Insurance & Financing</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">
              We Work With Most Major Insurance Plans
            </h2>
            <p className="mt-4 text-brand-200">
              Our front desk verifies your benefits before your visit so there are no surprises.
              No insurance? Ask about our in-house membership plan.
            </p>
            <ButtonLink href="/insurance" variant="white" className="mt-6">
              View Insurance Details
            </ButtonLink>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2">
            {insuranceProviders.map((provider) => (
              <li
                key={provider}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium"
              >
                {provider}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Map + hours + emergency contact */}
      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Visit Our Office</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">Find Us in {practice.address.city}</h2>
            <p className="mt-4 text-brand-700">
              {practice.address.line1}, {practice.address.line2}
              <br />
              {practice.address.city}, {practice.address.state} {practice.address.zip}
            </p>
            <div className="mt-6 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-500">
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
                Call our emergency line any time. We hold same-day slots specifically for urgent
                situations.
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
          <div className="min-h-[420px] overflow-hidden rounded-xl2 shadow-card">
            <GoogleMapEmbed className="h-full" />
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-brand-100">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to Get Started?</h2>
          <p className="max-w-xl text-brand-700">
            Book your visit online in a couple of minutes, or give us a call — our front desk is
            happy to help find a time that works for your family.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="/contact#request-appointment" variant="primary">
              Schedule an Appointment
            </ButtonLink>
            <ButtonLink href="/faq" variant="outline">
              Read Common Questions
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
