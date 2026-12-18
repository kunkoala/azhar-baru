import Image from "next/image";
import Link from "next/link";
import { hasDetailPage, type Project } from "@/content/projects";
import { Chip } from "./section";

/** Hide the status chip when the date already says it ("2024 – Present"). */
function showStatus(project: Project) {
  if (!project.status) return false;
  return !(
    project.status === "Ongoing" && /present|ongoing/i.test(project.period)
  );
}

export function ProjectChips({ project }: { project: Project }) {
  const status = showStatus(project);
  if (!status && !project.achievements?.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {project.achievements?.map((a) => (
        <Chip key={a} variant="highlight">{a}</Chip>
      ))}
      {status && (
        <Chip variant={project.status === "Ongoing" ? "active" : "default"}>
          {project.status}
        </Chip>
      )}
    </div>
  );
}

const MAX_TECH = 5;

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((project) => {
        const detail = hasDetailPage(project);
        const tech = project.technologies.slice(0, MAX_TECH);
        const hidden = project.technologies.length - tech.length;
        return (
          <li key={project.slug}>
            <article
              className={`relative flex h-full flex-col gap-3 overflow-hidden rounded-lg border border-border p-5 transition-colors ${
                detail
                  ? "hover:border-neutral-400 hover:bg-neutral-50 dark:hover:border-neutral-600 dark:hover:bg-neutral-900"
                  : ""
              }`}
            >
              {project.image && (
                <div className="-mx-5 -mt-5 mb-1 border-b border-border">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(min-width: 640px) 384px, 100vw"
                    className="aspect-[16/9] h-auto w-full object-cover object-top"
                  />
                </div>
              )}

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium tracking-tight">
                    {detail ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="shrink-0 text-xs tabular-nums text-neutral-600 dark:text-neutral-400">
                    {project.period}
                  </p>
                </div>
                <p className="text-[13px] text-neutral-600 dark:text-neutral-400">
                  {project.context}
                </p>
              </div>

              <ProjectChips project={project} />

              <p className="text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200">
                {project.summary}
              </p>

              <div className="mt-auto flex flex-col gap-3 pt-1">
                <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                  {tech.map((t) => (
                    <li key={t}>
                      <Chip variant="tech">{t}</Chip>
                    </li>
                  ))}
                  {hidden > 0 && (
                    <li>
                      <Chip variant="tech">+{hidden}</Chip>
                    </li>
                  )}
                </ul>
                {!detail && project.links && project.links.length > 0 && (
                  <p className="relative z-10 flex gap-4 text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-600 underline underline-offset-4 hover:text-foreground dark:text-neutral-400"
                      >
                        {link.label}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
