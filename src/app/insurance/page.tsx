import { CheckCircle2 } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { practice, insuranceProviders, financingOptions } from "@/lib/site-data";
import { PageHero } from "@/components/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "Insurance & Financing",
  description: `See which insurance plans ${practice.name} accepts, plus financing and membership options for patients without dental insurance.`,
  path: "/insurance",
});

export default function InsurancePage() {
  return (
    <>
      <PageHero
        eyebrow="Insurance & Payment"
        title="Making Dental Care Affordable"
        description="We're in-network with most major PPO plans, and we verify your benefits before your visit so you know the cost up front — no surprise bills."
      />

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Eyebrow>Accepted Insurance</Eyebrow>
            <h2 className="text-2xl font-bold sm:text-3xl">We're In-Network With</h2>
            <p className="mt-3 text-brand-700">
              Don't see your plan listed? Many out-of-network PPO plans still offer partial
              reimbursement — call us and we'll help you check your specific benefits before you
              book.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {insuranceProviders.map((provider) => (
                <li
                  key={provider}
                  className="flex items-center gap-2.5 rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm font-medium shadow-soft"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {provider}
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              How Billing Works
            </h3>
            <ol className="mt-4 space-y-4 text-sm text-brand-800">
              <li>
                <strong className="block text-brand-950">1. We verify your benefits</strong>
                Before your visit, our front desk confirms your coverage and estimates your
                out-of-pocket cost.
              </li>
              <li>
                <strong className="block text-brand-950">2. We bill your insurer directly</strong>
                You won't need to file paperwork or submit claims yourself for in-network plans.
              </li>
              <li>
                <strong className="block text-brand-950">3. You pay only your portion</strong>
                Any remaining balance is due at time of service — we accept all major cards, HSA
                and FSA cards, and financing.
              </li>
            </ol>
          </aside>
        </div>
      </Section>

      <Section className="bg-brand-950 text-white">
        <Eyebrow tone="light">No Insurance? No Problem</Eyebrow>
        <h2 className="text-3xl font-bold sm:text-4xl">Financing & Membership Options</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {financingOptions.map((option) => (
            <div key={option.name} className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <h3 className="font-semibold">{option.name}</h3>
              <p className="mt-2 text-sm text-brand-200">{option.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Still Have Questions About Cost?</h2>
          <p className="max-w-xl text-brand-700">
            Call our front desk and we'll walk through your specific plan and treatment estimate
            before you ever come in.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href={practice.phoneHref} variant="secondary">
              Call {practice.phone}
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Send Us a Message
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
