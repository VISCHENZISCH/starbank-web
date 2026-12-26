import type { Metadata } from "next";
import { PortalGate } from "@/components/PortalGate";
import { Unavailable } from "@/components/Unavailable";
import { unavailable } from "@/content/services";

export const metadata: Metadata = { title: "Espace client", robots: { index: false } };

export default function EspaceClientPage() {
  return (
    <PortalGate screen="client-area">
      <Unavailable service={unavailable.clientArea} />
    </PortalGate>
  );
}
