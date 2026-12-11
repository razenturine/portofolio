import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProjectIndex from "@/components/ProjectIndex";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <PageShell title="Work" sectionCode="02 // ARCHIVE" currentPath="/work" hintMode="work">
      <ProjectIndex projects={projects} />
    </PageShell>
  );
}
