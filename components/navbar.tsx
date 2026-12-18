"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./mode-toggle";

const primaryNav = [
  { href: "/", name: "home" },
  { href: "/projects", name: "projects" },
  { href: "/experience", name: "experience" },
  { href: "/contact", name: "contact" },
];

const secondaryNav = [
  { href: "/blog", name: "blog" },
  { href: "/music", name: "music" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function NavLink({
  href,
  name,
  muted = false,
}: {
  href: string;
  name: string;
  muted?: boolean;
}) {
  const pathname = usePathname();
  const active = isActive(pathname, href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`px-2 py-1 transition-colors hover:text-neutral-800 dark:hover:text-neutral-200 ${
        active
          ? "text-foreground underline underline-offset-8"
          : muted
            ? "text-muted-foreground"
            : "text-neutral-600 dark:text-neutral-400"
      }`}
    >
      {name}
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="-ml-2 mb-16 tracking-tight">
      <nav
        aria-label="Main"
        className="flex flex-row items-start justify-between gap-2"
      >
        <ul className="flex flex-wrap items-center">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <NavLink {...item} />
            </li>
          ))}
          <li aria-hidden="true" className="mx-1 text-neutral-400">
            /
          </li>
          {secondaryNav.map((item) => (
            <li key={item.href}>
              <NavLink {...item} muted />
            </li>
          ))}
        </ul>
        <ModeToggle />
      </nav>
    </header>
  );
}
