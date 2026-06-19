"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavLink = {
  href: string;
  label: string;
};

type NavigationProps = {
  links: readonly NavLink[];
};

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function Navigation({ links }: NavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Primary"
        className="hidden items-center gap-8 md:flex"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm tracking-wide uppercase transition-opacity hover:opacity-70 ${
              isActive(pathname, link.href)
                ? "font-medium text-black"
                : "text-neutral-600"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="md:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((current) => !current)}
          className="border border-neutral-300 px-3 py-2 text-xs tracking-widest uppercase transition-colors hover:border-black"
        >
          Menu
        </button>

        {open ? (
          <nav
            id="mobile-nav"
            aria-label="Primary mobile"
            className="absolute right-6 top-[4.5rem] z-20 min-w-40 border border-neutral-300 bg-white p-4 shadow-sm"
          >
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block text-sm tracking-wide uppercase transition-opacity hover:opacity-70 ${
                      isActive(pathname, link.href)
                        ? "font-medium text-black"
                        : "text-neutral-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </>
  );
}
