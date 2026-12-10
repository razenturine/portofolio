import type { Metadata } from "next";
import { experienceGroups } from "@/data/experience";

export const metadata: Metadata = { title: "Experience" };

export default function Experience() {
  return (
    <div className="px-5 py-16 md:px-10">
      <h1 className="display text-[clamp(3rem,10vw,8rem)]">Experience</h1>
      <div className="mt-12 max-w-4xl space-y-16">
        {experienceGroups.map((group) => (
          <section key={group.heading}>
            <h2 className="display mb-6 text-2xl text-ice sm:text-3xl">{group.heading}</h2>
            <div className="space-y-8">
              {group.items.map((it) => (
                <article key={it.title} className="border-l-4 border-blue pl-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="display text-2xl sm:text-3xl">{it.title}</h3>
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
        ))}
      </div>
    </div>
  );
}
