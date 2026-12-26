import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleMeta, categoryIcons } from "@/components/ArticleMeta";
import { Icon } from "@/components/Icon";
import { SectionStar } from "@/components/SectionStar";
import { articles } from "@/content/actualites";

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
      <header data-reveal className="relative isolate overflow-hidden border-b border-line bg-tint">
        <SectionStar place="side" />
        <div className="container-sb py-12 sm:py-16 lg:py-20">
          <Link href="/actualites" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:underline">
            <Icon name="chevron" className="size-4 rotate-180" />
            Toutes les actualités
          </Link>
          <Icon name={categoryIcons[article.category]} className="mt-6 mb-5 size-11 text-navy sm:size-12" />
          <ArticleMeta article={article} />
          <h1 className="mt-3 max-w-[24ch] text-4xl leading-tight font-semibold sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-[62ch] text-lg text-neutral-700">{article.excerpt}</p>
        </div>
      </header>
      <div data-reveal className="container-sb py-12 sm:py-16">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink">
          {article.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
