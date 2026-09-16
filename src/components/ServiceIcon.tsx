import { Siren, Sparkles, CircleDot, Disc } from "lucide-react";
import type { Service } from "@/lib/site-data";

const icons = {
  tooth: CircleDot,
  sparkles: Sparkles,
  implant: Disc,
  emergency: Siren,
};

export function ServiceIcon({
  icon,
  className,
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Icon = icons[icon];
  return <Icon className={className} aria-hidden="true" />;
}
