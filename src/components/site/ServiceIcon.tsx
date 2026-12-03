import { Cloud, CreditCard, Globe2, LifeBuoy, Server } from "lucide-react";
import type { Service } from "@/lib/content";

const map = { globe: Globe2, card: CreditCard, cloud: Cloud, server: Server, life: LifeBuoy };

export function ServiceIcon({ icon, className = "h-5 w-5" }: { icon: Service["icon"]; className?: string }) {
  const I = map[icon];
  return <I className={className} strokeWidth={1.5} />;
}
