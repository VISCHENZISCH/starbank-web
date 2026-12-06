import type { Metadata } from "next";
import { Unavailable } from "@/components/Unavailable";
import { unavailable } from "@/content/services";

export const metadata: Metadata = { title: "Service non disponible", robots: { index: false } };

export default function ServiceIndisponiblePage() {
  return <Unavailable service={unavailable.forms} />;
}
