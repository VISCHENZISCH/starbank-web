import type { IconName } from "@/components/Icon";

export type NavLink = { label: string; href: string };

export type MenuLink = NavLink & { description?: string };

export type MainNavItem = NavLink & {
  menu?: { links: MenuLink[]; promo: { title: string; text: string; cta: NavLink } };
};

export type Offer = {
  id: string;
  featured?: boolean;
  icon: IconName;
  title: string;
  text: string;
  price: string;
  priceNote: string;
  cta: NavLink;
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
  city: string;
  address: string;
  hours: string;
  atms: number;
  map: { x: number; y: number };
};

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: "Offre" | "Maintenance" | "Alerte fraude" | "Agence";
  excerpt: string;
  body: string[];
};
