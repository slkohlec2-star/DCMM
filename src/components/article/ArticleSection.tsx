type ArticleSectionProps = {
  number: number;
  title: string;
  children: React.ReactNode;
  insight?: React.ReactNode;
};

export function ArticleSection({
  number,
  title,
  children,
  insight,
}: ArticleSectionProps) {
  return (
    <section className="border-t border-neutral-300 pt-12">
      <h2 className="font-serif text-2xl leading-snug tracking-tight text-black sm:text-3xl">
        {number}. {title}
      </h2>
      <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-800">
        {children}
      </div>
      {insight ? <div className="mt-8">{insight}</div> : null}
    </section>
  );
}
