import type { Metadata } from "next";
import { Unavailable } from "@/components/Unavailable";
import { unavailable } from "@/content/services";

export const metadata: Metadata = { title: "Ouvrir un compte", robots: { index: false } };

export default function OuvrirUnComptePage() {
  return <Unavailable service={unavailable.openAccount} />;
}
