import { formatDate } from "@/content/actualites";
import type { Article } from "@/content/types";
import type { IconName } from "./Icon";

export const categoryIcons: Record<Article["category"], IconName> = {
  Offre: "card",
  "Alerte fraude": "alert",
  Agence: "pin",
  Maintenance: "clock",
};

export function ArticleMeta({ article, dark = false }: { article: Article; dark?: boolean }) {
  return (
    <p className={`text-sm ${dark ? "text-mist" : "text-neutral-600"}`}>
      <span className={`font-semibold ${dark ? "text-orange" : "text-orange-deep"}`}>{article.category}</span>, le{" "}
      <time dateTime={article.date}>{formatDate(article.date)}</time>
    </p>
  );
}
