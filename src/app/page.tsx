import Link from "next/link";
import { siteConfig, articles } from "@/lib/site";

export default function HomePage() {
  const featured = articles[0];

  return (
    <>
      <section className="border-b border-neutral-300">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
          <p className="mb-6 text-xs tracking-[0.25em] text-neutral-500 uppercase">
            Research Observatory
          </p>
          <h1 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-700 sm:text-xl">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-20">
          <h2 className="mb-8 text-xs tracking-[0.25em] text-neutral-500 uppercase">
            Featured Article
          </h2>
          <article className="max-w-2xl border border-neutral-300 p-8 transition-colors hover:border-black sm:p-10">
            <p className="mb-3 text-sm text-neutral-500">{featured.date}</p>
            <h3 className="font-serif text-2xl leading-snug text-black sm:text-3xl">
              <Link
                href={`/articles/${featured.slug}`}
                className="transition-opacity hover:opacity-70"
              >
                {featured.title}
              </Link>
            </h3>
            <p className="mt-4 leading-relaxed text-neutral-700">
              {featured.excerpt}
            </p>
            <Link
              href={`/articles/${featured.slug}`}
              className="mt-6 inline-block text-sm tracking-wide uppercase transition-opacity hover:opacity-70"
            >
              Read article &rarr;
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
