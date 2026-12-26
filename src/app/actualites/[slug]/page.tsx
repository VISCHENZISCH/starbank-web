import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleArt } from "@/components/ArticleArt";
import { Icon } from "@/components/Icon";
import { SectionStar } from "@/components/SectionStar";
import { articles, formatDate } from "@/content/actualites";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}

export default async function ArticlePage({ params }: PageProps<"/actualites/[slug]">) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return (
    <article>
      <header data-reveal className="border-b border-neutral-200 bg-tint">
        <div className="container-sb grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
          <Link href="/actualites" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:underline">
            <Icon name="chevron" className="size-4 rotate-180" />
            Toutes les actualités
          </Link>
          <p className="mt-3 text-sm text-neutral-600">
            <span className="font-semibold text-orange-deep">{article.category}</span>, le <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
          <h1 className="mt-3 max-w-[24ch] text-4xl leading-tight font-semibold sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-[62ch] text-lg text-neutral-700">{article.excerpt}</p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
            <ArticleArt category={article.category} className="absolute inset-0 size-full" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-night/55 via-night/15 via-45% to-night/10" />
          </div>
        </div>
      </header>
      <div data-reveal className="relative isolate overflow-hidden">
        <SectionStar place="side" />
        <div className="container-sb py-12 sm:py-16">
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink">
            {article.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
