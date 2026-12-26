import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { articles, latestArticles } from "@/content/actualites";

export const metadata: Metadata = { title: "Actualités", description: "Lancements d'offres, maintenances, alertes à la fraude et nouvelles agences StarBank." };

export default function ActualitesPage() {
  const [lead, ...rest] = latestArticles(articles.length);
  return (
    <>
      <PageHero eyebrow="Actualités" title="Les nouvelles de StarBank" text="Nouvelles offres, maintenances programmées, alertes à la fraude et ouvertures d'agences." image="/images/unsplash/banniere-actualites.webp" />
      <div className="container-sb grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-20">
        {lead ? <NewsCard article={lead} featured /> : null}
        <ul className="flex flex-col gap-8">
          {rest.map((a) => (
            <li key={a.slug}>
              <NewsCard article={a} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
