import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { PageTitle, Section } from "@/components/section";
import { ProjectList } from "@/components/project-list";
import { getProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Professional, hackathon and personal projects in scientific visualization, interactive graphics, AI applications and game development.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured);
  const additional = projects.filter((p) => !p.featured);

  return (
    <Page>
      <PageTitle>
        Projects
      </PageTitle>
      <Section title="Featured">
        <ProjectList projects={featured} />
      </Section>
      <Section title="Other projects">
        <ProjectList projects={additional} />
      </Section>
    </Page>
  );
}
