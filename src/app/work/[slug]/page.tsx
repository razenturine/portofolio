import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageShell, { StaggerPanel } from "@/components/PageShell";
import { TransitionLink } from "@/components/TransitionProvider";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const sections = [
    ["Overview", p.overview],
    ["Background and Context", p.backgroundAndContext],
    ["Problem Statement", p.problemStatement],
    ["Goals and Objectives", p.goalsAndObjectives],
    ["My role", p.role],
    ["Process and exploration", p.process],
    ["Final outcome", p.outcome],
    ["Challenges and learnings", p.lessonsLearned],
  ];

  return (
    <PageShell
      title={p.title}
      sectionCode="02 // CASE STUDY"
      backHref="/work"
      backLabel="Work"
      currentPath={`/work/${p.slug}`}
    >
      <article>
        <div className="grid gap-12 md:grid-cols-[18rem_1fr]">
          <StaggerPanel index={0}>
            <dl className="h-fit space-y-4 border-l-4 border-ice bg-navy p-5 text-sm md:sticky md:top-24">
              <div>
                <dt className="text-mute">Category</dt>
                <dd className="mt-1 text-ivory">{p.category}</dd>
              </div>
              <div>
                <dt className="text-mute">Year</dt>
                <dd className="mt-1 text-ivory">{p.year}</dd>
              </div>
              <div>
                <dt className="text-mute">Role</dt>
                <dd className="mt-1 text-ivory">{p.role}</dd>
              </div>
              {p.tools.length > 0 && (
                <div>
                  <dt className="text-mute">Tools</dt>
                  <dd className="mt-1 text-ivory">{p.tools.join(", ")}</dd>
                </div>
              )}
            </dl>
          </StaggerPanel>

          <div className="max-w-2xl space-y-12">
            {sections.map(([title, text], idx) => (
              <StaggerPanel key={title} index={idx + 1}>
                <section>
                  <h2 className="display mb-3 text-2xl text-ice sm:text-3xl">{title}</h2>
                  <p className="text-lg leading-relaxed text-ivory">{text}</p>
                </section>
              </StaggerPanel>
            ))}

            <StaggerPanel index={sections.length + 1}>
              <section>
                <h2 className="display mb-4 text-2xl text-ice sm:text-3xl">Project Gallery</h2>
                {p.gallery.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {p.gallery.map((src, idx) => (
                      <div
                        key={src}
                        className="relative aspect-[16/10] overflow-hidden border-l-4 border-blue bg-navy"
                      >
                        <Image
                          src={src}
                          alt={`${p.title} gallery visual ${idx + 1}`}
                          fill
                          sizes="(min-width: 768px) 22rem, 90vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border-l-4 border-blue bg-navy p-6 text-mute">
                    No project images uploaded yet for {p.title}.
                  </div>
                )}
              </section>
            </StaggerPanel>
          </div>
        </div>

        {projects.length > 1 && (
          <TransitionLink
            href={`/work/${next.slug}`}
            transitionLabel={next.title}
            className="choice mt-20 max-w-xl"
          >
            Next project: {next.title}
          </TransitionLink>
        )}
      </article>
    </PageShell>
  );
}
