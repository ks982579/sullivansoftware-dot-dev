"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blog" },
  { href: "/notes", label: "Notes" },
  { href: "/x-to-speech/text", label: "Text to Speech" },
  { href: "/x-to-speech/file", label: "File to Speech" },
];

function isActiveLink(pathname: string, href: string): boolean {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function NavBar(): React.JSX.Element {
  const pathname = usePathname();

  return (
    <header className="bg-paper border-b border-primary/20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 py-3">
        <nav aria-label="Main" className="flex flex-wrap gap-1 sm:gap-2">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActiveLink(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`px-2.5 py-1.5 text-sm rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary ${
                  active
                    ? "bg-primary text-on-primary font-semibold"
                    : "text-text-primary hover:bg-primary/20"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
