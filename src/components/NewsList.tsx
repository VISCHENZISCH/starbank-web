import Link from "next/link";
import type { Article } from "@/content/types";
import { ArticleMeta, categoryIcons } from "./ArticleMeta";
import { Icon } from "./Icon";
import { SectionStar } from "./SectionStar";

function LeadArticle({ article }: { article: Article }) {
  return (
    <article className="on-dark group relative isolate flex h-full flex-col overflow-hidden rounded-lg bg-night p-6 text-white sm:p-10">
      <SectionStar tone="dark" />
      <Icon name={categoryIcons[article.category]} className="size-12 text-orange sm:size-14" />
      <div className="mt-10 sm:mt-14 lg:mt-auto lg:pt-14">
        <ArticleMeta article={article} dark />
        <h3 className="mt-3 text-2xl leading-tight font-semibold text-white sm:text-4xl">
          <Link href={`/actualites/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-[56ch] text-lg text-white/85">{article.excerpt}</p>
        <span aria-hidden="true" className="mt-7 inline-flex items-center gap-2 font-display font-semibold transition-colors group-hover:text-orange">
          Lire l&apos;article
          <Icon name="chevron" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group relative flex h-full items-center gap-4 py-6 sm:gap-6 sm:py-7">
      <Icon name={categoryIcons[article.category]} className="size-8 shrink-0 self-start text-navy transition-colors group-hover:text-orange-deep sm:size-9" />
      <div className="min-w-0 flex-1">
        <ArticleMeta article={article} />
        <h3 className="mt-1.5 text-lg leading-snug font-semibold sm:text-xl">
          <Link href={`/actualites/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-orange-deep">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 text-neutral-700">{article.excerpt}</p>
      </div>
      <Icon name="chevron" className="size-5 shrink-0 text-neutral-500 transition-[translate,color] group-hover:translate-x-1 group-hover:text-orange-deep max-sm:hidden" />
    </article>
  );
}

export function NewsList({ articles }: { articles: Article[] }) {
  const [lead, ...rest] = articles;
  if (!lead) return null;
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-14">
      <LeadArticle article={lead} />
      <ul className="flex flex-col divide-y divide-line border-y border-line">
        {rest.map((a) => (
          <li key={a.slug} className="flex-1">
            <ArticleRow article={a} />
          </li>
        ))}
      </ul>
    </div>
  );
}
