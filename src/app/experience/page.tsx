import type { Metadata } from "next";
import PageShell, { StaggerPanel } from "@/components/PageShell";
import { experienceGroups } from "@/data/experience";

export const metadata: Metadata = { title: "Experience" };

export default function Experience() {
  return (
    <PageShell title="Experience" sectionCode="03 // RECORD" currentPath="/experience">
      <div className="max-w-4xl space-y-16">
        {experienceGroups.map((group, groupIdx) => (
          <StaggerPanel key={group.heading} index={groupIdx}>
            <section>
              <h2 className="display mb-6 text-2xl text-ice sm:text-4xl">{group.heading}</h2>
              <div className="space-y-8">
                {group.items.map((it) => (
                  <article key={it.title} className="border-l-4 border-blue bg-navy p-5 pl-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="display text-2xl text-ivory sm:text-3xl">{it.title}</h3>
                      {it.period && (
                        <span className="text-sm font-semibold text-ice">{it.period}</span>
                      )}
                    </div>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-lg text-mute">
                      {it.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </StaggerPanel>
        ))}
      </div>
    </PageShell>
  );
}
