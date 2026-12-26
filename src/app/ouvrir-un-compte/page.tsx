import type { Metadata } from "next";
import { PortalGate } from "@/components/PortalGate";
import { Unavailable } from "@/components/Unavailable";
import { unavailable } from "@/content/services";

export const metadata: Metadata = { title: "Ouvrir un compte", robots: { index: false } };

export default function OuvrirUnComptePage() {
  return (
    <PortalGate screen="open-account">
      <Unavailable service={unavailable.openAccount} />
    </PortalGate>
  );
}
