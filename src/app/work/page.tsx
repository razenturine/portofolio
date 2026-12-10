import type { Metadata } from "next";
import ProjectIndex from "@/components/ProjectIndex";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <section className="px-5 py-16 md:px-10">
      <h1 className="display mb-12 text-[clamp(3rem,10vw,8rem)]">Work</h1>
      <ProjectIndex projects={projects} />
    </section>
  );
}
