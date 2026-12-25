import Link from "next/link";
import { formatDate } from "@/content/actualites";
import type { Article } from "@/content/types";
import { ArticleArt } from "./ArticleArt";

export function NewsCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full gap-5 ${featured ? "flex-col" : "flex-col sm:flex-row sm:items-center"}`}>
      <div
        className={`relative shrink-0 overflow-hidden rounded-sm ring-1 ring-line ${
          featured ? "aspect-[16/9] w-full" : "aspect-[16/10] w-full sm:aspect-square sm:w-36"
        }`}
      >
        <ArticleArt category={article.category} className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div>
        <p className="text-sm text-neutral-600">
          <span className="font-semibold text-orange-deep">{article.category}</span>, le{" "}
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
        <h3 className={`mt-2 leading-snug font-semibold ${featured ? "text-3xl" : "text-lg"}`}>
          <Link href={`/actualites/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-orange-deep group-hover:decoration-dashed group-hover:decoration-1 group-hover:underline-offset-4">
            {article.title}
          </Link>
        </h3>
        {featured ? <p className="mt-3 max-w-prose text-lg text-neutral-700">{article.excerpt}</p> : null}
      </div>
    </article>
  );
}
