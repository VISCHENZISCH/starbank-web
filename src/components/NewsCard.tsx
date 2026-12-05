import Link from "next/link";
import { formatDate } from "@/content/actualites";
import type { Article } from "@/content/types";
import { Icon, type IconName } from "./Icon";
import { Orbits } from "./Visuals";

const categoryIcon: Record<Article["category"], IconName> = {
  Offre: "wallet",
  Maintenance: "clock",
  "Alerte fraude": "alert",
  Agence: "pin",
};

export function NewsCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full gap-5 ${featured ? "flex-col" : "flex-col sm:flex-row sm:items-center"}`}>
      <div
        aria-hidden="true"
        className={`on-dark relative flex shrink-0 items-center justify-center overflow-hidden rounded-[1.5rem] bg-sb-900 ${
          featured ? "aspect-[16/8] w-full" : "aspect-[16/10] w-full sm:aspect-square sm:w-36"
        }`}
      >
        <Orbits className={`absolute transition-transform duration-500 group-hover:rotate-12 ${featured ? "size-[40rem]" : "size-[20rem]"}`} />
        <span className={`relative flex items-center justify-center rounded-full bg-white text-sb-900 ${featured ? "size-24" : "size-14"}`}>
          <Icon name={categoryIcon[article.category]} className={featured ? "size-12" : "size-8"} />
        </span>
      </div>
      <div>
        <p className="text-sm text-neutral-600">
          <span className="font-semibold text-sb-900">{article.category}</span>, le{" "}
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
        <h3 className={`mt-2 leading-snug font-semibold ${featured ? "text-3xl" : "text-lg"}`}>
          <Link href={`/actualites/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-sb-300 group-hover:underline-offset-4">
            {article.title}
          </Link>
        </h3>
        {featured ? <p className="mt-3 max-w-prose text-lg text-neutral-700">{article.excerpt}</p> : null}
      </div>
    </article>
  );
}
