import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/site";
import { Navigation } from "@/components/Navigation";

export function Header() {
  return (
    <header className="relative border-b border-neutral-300">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-lg tracking-tight text-black transition-opacity hover:opacity-70 sm:text-xl"
        >
          {siteConfig.shortName}
        </Link>
        <Navigation links={navLinks} />
      </div>
    </header>
  );
}
