import type { Metadata } from "next";
import { NewsGrid } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { articles, latestArticles } from "@/content/actualites";

export const metadata: Metadata = { title: "Actualités", description: "Lancements d'offres, maintenances, alertes à la fraude et nouvelles agences StarBank." };

export default function ActualitesPage() {
  return (
    <>
      <PageHero eyebrow="Actualités" title="Les nouvelles de StarBank" text="Nouvelles offres, maintenances programmées, alertes à la fraude et ouvertures d'agences." image="/images/unsplash/banniere-actualites.webp" />
      <div className="container-sb py-16 lg:py-20">
        <NewsGrid articles={latestArticles(articles.length)} />
      </div>
    </>
  );
}
