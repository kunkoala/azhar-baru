import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { PageTitle } from "@/components/section";
import { links, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Page>
      <PageTitle>Contact</PageTitle>
      <p className="mb-8 leading-relaxed text-neutral-800 dark:text-neutral-200">
        I&apos;m open to internships in software engineering, scientific
        visualization, computer graphics, game development and AI
        applications. Email is the best way to reach me.
      </p>
      <dl className="grid max-w-xl grid-cols-[6rem_1fr] gap-y-3 border-l-2 border-border pl-5">
        {links.map((link) => {
          const external = link.href.startsWith("http");
          const text =
            link.label === "Email"
              ? profile.email
              : link.href.replace(/^https?:\/\//, "");
          return (
            <div key={link.href} className="contents">
              <dt className="text-muted-foreground">{link.label}</dt>
              <dd>
                <a
                  href={link.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="underline decoration-border underline-offset-4 hover:decoration-foreground"
                >
                  {text}
                </a>
              </dd>
            </div>
          );
        })}
        <div className="contents">
          <dt className="text-muted-foreground">Based in</dt>
          <dd>{profile.location}</dd>
        </div>
      </dl>
    </Page>
  );
}
