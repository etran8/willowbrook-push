import { PhoneCall } from "lucide-react";
import { practice } from "@/lib/site-data";
import { Container } from "@/components/ui/Container";

export function EmergencyBanner() {
  return (
    // coral-700, not coral-500, so the white text keeps WCAG AA contrast.
    <div className="bg-coral-700 text-white">
      <Container className="flex flex-col items-center justify-center gap-2 py-3 text-center text-sm sm:flex-row sm:gap-3">
        <span className="flex items-center gap-2 font-semibold">
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          In a dental emergency? We offer same-day appointments.
        </span>
        <a href={practice.emergencyPhoneHref} className="underline underline-offset-2 hover:no-underline">
          Call our emergency line: {practice.emergencyPhone}
        </a>
      </Container>
    </div>
  );
}
