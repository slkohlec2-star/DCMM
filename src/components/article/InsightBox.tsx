type InsightBoxProps = {
  title?: string;
  children: React.ReactNode;
};

export function InsightBox({ title = "MDCO Insight", children }: InsightBoxProps) {
  return (
    <aside className="border-l-2 border-black py-1 pl-6">
      <p className="text-xs tracking-[0.2em] text-neutral-500 uppercase">
        {title}
      </p>
      <p className="mt-2 text-base leading-relaxed text-neutral-800">
        {children}
      </p>
    </aside>
  );
}
