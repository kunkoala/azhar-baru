import Link from "next/link";
import { Page } from "@/components/Page";
import { EntryHeader, Section } from "@/components/section";
import { ContactLinks } from "@/components/contact-links";
import { profile } from "@/content/profile";
import { getProjects, hasDetailPage } from "@/content/projects";
import { formatDate, getBlogPosts } from "@/app/blog/utils";

const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

export default function Home() {
  const featured = getProjects().filter((p) => p.featured);
  const latestPost = getBlogPosts().sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  )[0];

  return (
    <Page>
      <header className="mb-12">
        <h1 className="title text-2xl font-semibold tracking-tighter">
          {profile.name}
        </h1>
        <p className="mt-6 leading-relaxed text-neutral-800 dark:text-neutral-200">
          I&apos;m a software engineer and Business Information Systems
          student at TU Braunschweig, currently working at the German
          Aerospace Center (DLR). My interests lie at the intersection of
          software engineering, computer graphics, interactive visualization,
          and AI.
          <br />
          I enjoy understanding how systems work at a fundamental level and
          building practical solutions to complex problems.
        </p>
        <div className="mt-6">
          <ContactLinks />
        </div>
      </header>

      <Section
        title="Selected work"
        more={{ href: "/projects", label: "All projects →" }}
      >
        <ul className="flex flex-col gap-5">
          {featured.map((p) => (
            <li key={p.slug}>
              <EntryHeader
                title={
                  hasDetailPage(p) ? (
                    <Link href={`/projects/${p.slug}`} className={linkClass}>
                      {p.title}
                    </Link>
                  ) : (
                    p.title
                  )
                }
                subtitle={p.context}
                date={p.period}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Elsewhere">
        <ul className="flex flex-col gap-2 text-neutral-800 dark:text-neutral-200">

          {latestPost && (
            <li>
              Latest writing:{" "}
              <Link href={`/blog/${latestPost.slug}`} className={linkClass}>
                {latestPost.metadata.title}
              </Link>{" "}
              <span className="text-sm text-muted-foreground">
                ({formatDate(latestPost.metadata.publishedAt, false)})
              </span>
            </li>
          )}
        </ul>
      </Section>
    </Page>
  );
}
