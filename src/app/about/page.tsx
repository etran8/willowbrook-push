import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { practice, doctors } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { HeartHandshake, Leaf, Sparkle, Users } from "lucide-react";

export const metadata = pageMetadata({
  title: "About Us",
  description: `Learn about ${practice.name}'s story, our values, and the team behind gentle, modern family dentistry in ${practice.address.city}, ${practice.address.state} since ${practice.founded}.`,
  path: "/about",
});

const values = [
  {
    icon: HeartHandshake,
    title: "Patient-First, Always",
    description:
      "We explain every recommendation in plain language and never push treatment you don't need. You leave every appointment knowing exactly what happened and why.",
  },
  {
    icon: Sparkle,
    title: "Modern Tools, Gentle Touch",
    description:
      "Digital X-rays, intraoral cameras, and same-day crowns — paired with an unhurried, calm approach for patients of every age and comfort level.",
  },
  {
    icon: Users,
    title: "Real Continuity of Care",
    description:
      "You'll see the same familiar faces visit after visit. Our average team member has been with the practice for over six years.",
  },
  {
    icon: Leaf,
    title: "Community Rooted",
    description:
      `Born and grown in ${practice.address.city}, we sponsor the local youth soccer league and host a free dental day for uninsured neighbors every spring.`,
  },
];

const stats = [
  { label: "Years serving Fairview Heights", value: `${new Date().getFullYear() - practice.founded}+` },
  { label: "Patients treated", value: "12,000+" },
  { label: "Average Google rating", value: "4.9/5" },
  { label: "Team members", value: "14" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Willowbrook"
        title={`Dentistry That Feels Like ${practice.address.city}`}
        description={`Founded in ${practice.founded}, ${practice.name} has grown from a single treatment room to a full family practice — without losing the personal touch that started it all.`}
      />

      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-card">
            <Image
              src={doctors[0].photo}
              alt={`${doctors[0].name} with a patient at Willowbrook Family Dental`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Started With One Simple Idea
            </h2>
            <div className="mt-4 space-y-4 text-brand-700">
              <p>
                {practice.name} opened its doors in {practice.founded} when Dr. Amara Whitfield,
                fresh out of a busy Columbus practice, decided {practice.address.city} needed a
                dental office that felt less like a waiting room and more like a neighbor's
                house.
              </p>
              <p>
                That meant same-day appointments for emergencies, a front desk that actually
                calls insurance companies on your behalf, and dentists who sit down and explain
                X-rays instead of rushing to the next room.
              </p>
              <p>
                Today the practice includes three dentists, two hygienists, and a front-of-office
                team that regularly gets thanked by name in patient reviews — something we're
                genuinely proud of.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-brand-950 text-white">
        <dl className="grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-sm text-brand-300">{stat.label}</dt>
              <dd className="mt-2 text-3xl font-bold sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>What We Value</Eyebrow>
          <h2 className="text-3xl font-bold sm:text-4xl">The Principles Behind Every Visit</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <value.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-brand-950">{value.title}</h3>
                <p className="mt-1.5 text-sm text-brand-700">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand-50">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Come See the Difference in Person</h2>
          <p className="max-w-xl text-brand-700">
            The best way to know if we're the right fit for your family is a visit. New patient
            exams include a full consultation — no pressure, just answers.
          </p>
          <ButtonLink href="/contact#request-appointment" variant="primary">
            Schedule an Appointment
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
