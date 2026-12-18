import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Page } from "@/components/Page";
import { ProjectChips } from "@/components/project-list";
import { TechList } from "@/components/section";
import { getProject, getProjects, hasDetailPage } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects()
    .filter(hasDetailPage)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.title;
  const description = project.summary;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      ...(project.image && { images: [{ url: project.image.src }] }),
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !hasDetailPage(project)) notFound();

  return (
    <Page>
      <article>
        <header className="mb-10">
          <p className="mb-4 text-sm">
            <Link
              href="/projects"
              className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              ← Projects
            </Link>
          </p>
          <h1 className="title mb-2 text-2xl font-semibold tracking-tighter">
            {project.title}
          </h1>
          <div className="flex flex-col gap-0.5 text-sm text-muted-foreground sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <p>{project.context}</p>
            <p className="shrink-0 text-sm tabular-nums">{project.period}</p>
          </div>
          <div className="mt-3">
            <ProjectChips project={project} />
          </div>
          <p className="mt-6 leading-relaxed text-neutral-800 dark:text-neutral-200">
            {project.summary}
          </p>
          {project.links && project.links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </header>

        {project.image && (
          <figure className="mb-10 overflow-hidden border border-border">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 768px) 768px, 100vw"
              className="h-auto w-full"
              priority
            />
          </figure>
        )}

        <div className="flex flex-col gap-6">
          {project.role && (
            <section className="border-l-2 border-border pl-5">
              <h2 className="mb-2 text-xl font-medium tracking-tight">My role</h2>
              <p className="text-neutral-800 dark:text-neutral-200">
                {project.role}
              </p>
            </section>
          )}

          {project.sections?.map((section) => (
            <section key={section.heading} className="border-l-2 border-border pl-5">
              <h2 className="mb-2 text-xl font-medium tracking-tight">
                {section.heading}
              </h2>
              {section.body && (
                <p className="leading-relaxed text-neutral-800 dark:text-neutral-200">
                  {section.body}
                </p>
              )}
              {section.items && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-800 marker:text-neutral-400 dark:text-neutral-200">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="border-l-2 border-border pl-5">
            <h2 className="mb-2 text-xl font-medium tracking-tight">Technologies</h2>
            <TechList items={project.technologies} />
          </section>
        </div>
      </article>
    </Page>
  );
}
