import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/Page";
import { Chip, EntryHeader, PageTitle, Section } from "@/components/section";
import { ExperienceList } from "@/components/experience-list";
import { achievements, experience, skills } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work experience at the German Aerospace Center (DLR), technical skills and hackathon achievements.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <Page>
      <PageTitle>
        Experience
      </PageTitle>

      <ExperienceList items={experience} />

      <Section title="Achievements">
        <ul className="flex flex-col gap-5">
          {achievements.map((a) => (
            <li key={a.event} className="flex flex-col gap-2">
              <EntryHeader
                title={
                  a.project ? (
                    <Link
                      href={`/projects/${a.project}`}
                      className="underline decoration-border underline-offset-4 hover:decoration-foreground"
                    >
                      {a.event}
                    </Link>
                  ) : (
                    a.event
                  )
                }
                date={a.date}
              />
              <div className="flex flex-wrap gap-1.5">
                {a.awards.map((award) => (
                  <Chip key={award} variant="highlight">
                    {award}
                  </Chip>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Technical skills">
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.name}>
              <dt className="font-medium">{group.name}</dt>
              <dd className="mt-1 text-sm text-neutral-800 dark:text-neutral-200">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </Page>
  );
}
