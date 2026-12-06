import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleArt } from "@/components/ArticleArt";
import { Icon } from "@/components/Icon";
import { Watermark } from "@/components/Watermark";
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
      <header className="border-b border-neutral-200 bg-sb-50">
        <div className="container-sb grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
          <Link href="/actualites" className="inline-flex items-center gap-2 text-sm font-semibold text-sb-900 hover:underline">
            <Icon name="chevron" className="size-4 rotate-180" />
            Toutes les actualités
          </Link>
          <p className="mt-6 text-sm text-neutral-600">
            <span className="font-semibold text-sb-900">{article.category}</span>, le <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
          <h1 className="mt-3 max-w-[24ch] text-4xl leading-tight font-semibold sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-[62ch] text-lg text-neutral-700">{article.excerpt}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-sb-300">
            <ArticleArt category={article.category} className="absolute inset-0 size-full" />
          </div>
        </div>
      </header>
      <div className="container-sb grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink">
          {article.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Watermark className="mx-auto hidden w-64 lg:block" />
      </div>
    </article>
  );
}
