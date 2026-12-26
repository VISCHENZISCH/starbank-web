import type { IconName } from "@/components/Icon";

export type NavLink = { label: string; href: string };

export type MenuLink = NavLink & { icon: IconName; description?: string };

export type MainNavItem = NavLink & {
  /** promo.image: decorative photo of the mega-menu (public/…, portrait, ~800×900). */
  menu?: { links: MenuLink[]; promo: { title: string; text: string; cta: NavLink; image?: string } };
};

export type Offer = {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  price: string;
  priceNote: string;
  cta: NavLink;
};

/** `values` of each account follow the order of `rows`. The first account is the highlighted one. */
export type AccountComparison = {
  id: string;
  title: string;
  text: string;
  rows: string[];
  accounts: { offer: Offer; values: string[] }[];
};

export type BankCard = {
  id: string;
  name: string;
  tone: "white" | "blue" | "deep";
  annualFee: string;
  withdrawal: string;
  payment: string;
  pitch: string;
};

export type Agency = {
  slug: string;
  /** Department of the map (content/carte-benin.ts) that holds the agency. */
  department: string;
  city: string;
  address: string;
  hours: string;
  atms: number;
  map: { x: number; y: number; label: MapLabel };
};

export type MapLabel = { text: string; x: number; y: number; from?: [number, number] };

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: "Offre" | "Maintenance" | "Alerte fraude" | "Agence";
  excerpt: string;
  body: string[];
};

export type Feature = { icon: IconName; title: string; text: string };

export type TextSection = { id?: string; title: string; paragraphs: string[] };

export type PriceRow = { label: string; value: string; note?: string };

export type PriceGroup = { id: string; title: string; rows: PriceRow[] };

export type FaqItem = { question: string; answer: string };

export type ProductSection = { id: string; title: string; text: string; offers: Offer[] };

export type JobOffer = {
  slug: string;
  title: string;
  city: string;
  contract: string;
  summary: string;
  missions: string[];
};

export type UnavailableService = {
  title: string;
  /** Page heading; defaults to "Service non disponible". */
  heading?: string;
  text: string;
  actions: NavLink[];
};
