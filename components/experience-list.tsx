import Link from "next/link";
import type { Experience } from "@/content/profile";
import { Chip, TechList } from "./section";

// Hierarchy:
//   organization  text-xl semibold
//   role          base medium, date on the right
//   project label small, muted
//   bullets       slightly dimmer
// Each organization block has a left border, like every Section.
export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol className="mb-12 flex flex-col gap-12">
      {items.map((org) => (
        <li
          key={org.organization}
          className="border-l-2 border-border pl-5"
        >
          <article>
            <header className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <h2 className="flex flex-wrap items-center gap-2 text-xl font-semibold tracking-tight">
                  {org.organization}
                  {org.kind === "volunteer" && <Chip>Volunteer</Chip>}
                </h2>
                {org.detail && (
                  <p className="mt-0.5 text-[13px] text-neutral-600 dark:text-neutral-400">
                    {org.detail}
                  </p>
                )}
              </div>
              {org.location && (
                <p className="shrink-0 text-[13px] text-neutral-600 dark:text-neutral-400">
                  {org.location}
                </p>
              )}
            </header>

            <div className="flex flex-col gap-7">
              {org.roles.map((role) => (
                <section key={role.title}>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-medium text-foreground">
                      {role.title}
                    </h3>
                    {role.period && (
                      <p className="order-first shrink-0 text-sm tabular-nums text-neutral-600 sm:order-none dark:text-neutral-400">
                        {role.period}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex flex-col gap-4">
                    {role.groups.map((group, i) => (
                      <div key={group.title ?? i}>
                        {group.title && (
                          <h4 className="mb-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                            {group.project ? (
                              <Link
                                href={`/projects/${group.project}`}
                                className="underline decoration-neutral-400 underline-offset-2 hover:text-foreground dark:decoration-neutral-600"
                              >
                                {group.title}
                              </Link>
                            ) : (
                              group.title
                            )}
                          </h4>
                        )}
                        <ul className="list-disc space-y-1 pl-4 text-[15px] leading-relaxed text-neutral-700 marker:text-neutral-400 dark:text-neutral-300 dark:marker:text-neutral-600">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {role.technologies && (
                      <TechList items={role.technologies} />
                    )}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
