import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/site";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Research articles and briefings from the Malaysia Data Centre Observatory.",
};

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
      <p className="mb-4 text-xs tracking-[0.25em] text-neutral-500 uppercase">
        Publications
      </p>
      <h1 className="font-serif text-4xl leading-tight tracking-tight text-black sm:text-5xl">
        Articles
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700">
        Research briefings and explanatory notes on data-centre development in
        Malaysia.
      </p>

      <ul className="mt-14 divide-y divide-neutral-300 border-y border-neutral-300">
        {articles.map((article) => (
          <li key={article.slug} className="py-8">
            <p className="text-sm text-neutral-500">{article.date}</p>
            <h2 className="mt-2 font-serif text-2xl text-black">
              <Link
                href={`/articles/${article.slug}`}
                className="transition-opacity hover:opacity-70"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 leading-relaxed text-neutral-700">
              {article.excerpt}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
