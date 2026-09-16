import { Home, Phone } from "lucide-react";
import { practice } from "@/lib/site-data";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
        404 Error
      </p>
      <h1 className="mt-3 text-4xl font-bold text-brand-950 sm:text-5xl">
        We Couldn't Find That Page
      </h1>
      <p className="mt-4 max-w-md text-brand-700">
        The page you're looking for may have moved. Try heading back home, or call us directly if
        you need help right away.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <ButtonLink href="/" variant="primary">
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </ButtonLink>
        <ButtonLink href={practice.phoneHref} variant="outline">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {practice.phone}
        </ButtonLink>
      </div>
    </Container>
  );
}
