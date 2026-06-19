import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-300">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href="/about"
            className="tracking-wide uppercase transition-opacity hover:text-black hover:opacity-80"
          >
            About
          </Link>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="tracking-wide uppercase transition-opacity hover:text-black hover:opacity-80"
          >
            Contact
          </a>
        </div>
        <p className="text-neutral-500">
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
