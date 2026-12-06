import type { Metadata } from "next";
import { Unavailable } from "@/components/Unavailable";
import { unavailable } from "@/content/services";

export const metadata: Metadata = { title: "Espace client", robots: { index: false } };

export default function EspaceClientPage() {
  return <Unavailable service={unavailable.clientArea} />;
}
