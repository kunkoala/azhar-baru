import { links, profile } from "@/content/profile";

const footerLinks = [
  ...links,
  { label: "RSS", href: "/rss" },
  { label: "Source", href: "https://github.com/kunkoala/azhar-baru" },
];

export default function Footer() {
  return (
    <footer className="mb-16 mt-8 border-t border-border pt-8 text-sm text-neutral-600 dark:text-neutral-300">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {footerLinks.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <li key={link.href}>
              <a
                href={link.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="transition-colors hover:text-neutral-800 dark:hover:text-neutral-100"
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-6">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
