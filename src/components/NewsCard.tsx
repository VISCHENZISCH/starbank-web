import Link from "next/link";
import { formatDate } from "@/content/actualites";
import type { Article } from "@/content/types";
import { ArticleArt } from "./ArticleArt";

/*
 * Two arrangements of the same card. Stacked: the photo on top melts into the night below, where the text sits.
 * Side: the photo on the right melts into the night on the left. The fade starts beside the subject of the
 * photo, so the text never covers it.
 */
const layouts = {
  featured: {
    card: "sm:min-h-[24rem] sm:justify-center lg:min-h-[29rem]",
    photo: "sm:absolute sm:inset-y-0 sm:right-0 sm:aspect-auto sm:w-[68%]",
    down: "sm:hidden",
    across: "w-[42%] max-sm:hidden",
    text: "sm:mt-0 sm:w-[46%] sm:p-10 lg:w-[46%] lg:p-14 lg:pr-0",
    title: "text-2xl sm:max-lg:text-[1.7rem] lg:text-3xl",
  },
  small: {
    card: "sm:max-lg:min-h-[17rem] sm:max-lg:justify-center",
    photo: "sm:max-lg:absolute sm:max-lg:inset-y-0 sm:max-lg:right-0 sm:max-lg:aspect-auto sm:max-lg:w-[62%]",
    down: "sm:max-lg:hidden",
    across: "w-1/2 max-sm:hidden lg:hidden",
    text: "sm:max-lg:mt-0 sm:max-lg:w-[50%] sm:max-lg:p-10",
    title: "text-xl sm:max-lg:text-2xl",
  },
};

function NewsCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const l = layouts[featured ? "featured" : "small"];
  return (
    <article className={`on-dark group relative isolate flex h-full flex-col overflow-hidden rounded-lg bg-night text-white ${l.card}`}>
      <div className={`relative -z-10 aspect-[3/2] w-full shrink-0 overflow-hidden ${l.photo}`}>
        <ArticleArt category={article.category} className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.03]" />
        {/* A light veil calms the colours, then the fade carries the photo into the card. */}
        <div aria-hidden="true" className="absolute inset-0 bg-night/20" />
        <div aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-1/2 bg-linear-to-t from-night via-night/70 via-35% to-night/0 ${l.down}`} />
        <div aria-hidden="true" className={`absolute inset-y-0 -left-px bg-linear-to-r from-night via-night/75 via-35% to-night/0 ${l.across}`} />
      </div>
      <div className={`-mt-8 px-6 pb-7 ${l.text}`}>
        <p className="text-sm text-white/85">
          <span className="font-semibold text-orange">{article.category}</span>, le <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
        <h3 className={`mt-2 leading-snug font-semibold text-balance text-white ${l.title}`}>
          <Link
            href={`/actualites/${article.slug}`}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-orange group-hover:decoration-dashed group-hover:decoration-1 group-hover:underline-offset-4"
          >
            {article.title}
          </Link>
        </h3>
        {featured ? <p className="mt-4 text-white/85 sm:text-lg">{article.excerpt}</p> : null}
      </div>
    </article>
  );
}

/** The latest item across the full width, the others in a row below it. */
export function NewsGrid({ articles }: { articles: Article[] }) {
  const [lead, ...rest] = articles;
  if (!lead) return null;
  return (
    <div className="grid gap-5 sm:gap-6">
      <NewsCard article={lead} featured />
      <ul className="grid gap-5 sm:gap-6 lg:grid-cols-3">
        {rest.map((a) => (
          <li key={a.slug}>
            <NewsCard article={a} />
          </li>
        ))}
      </ul>
    </div>
  );
}
