import { links, profile } from "@/content/profile";

export function ContactLinks({ showEmail = false }: { showEmail?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map((link) => {
        const external = link.href.startsWith("http");
        return (
          <li key={link.href}>
            <a
              href={link.href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {link.label === "Email" && showEmail ? profile.email : link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
