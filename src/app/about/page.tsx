import type { Metadata } from "next";
import Image from "next/image";
import PageShell, { StaggerPanel } from "@/components/PageShell";
import { TransitionLink } from "@/components/TransitionProvider";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const pillars = [
  ["Create", "Visual design, photography, illustration, and creative exploration."],
  ["Communicate", "Public speaking, storytelling, presentation, and collaboration."],
  ["Explore", "Digital technology, web development, and technical experimentation."],
];

const approach = [
  ["Exploring", "Understanding the problem and looking for inspiration."],
  ["Thinking", "Developing the idea and choosing an approach."],
  ["Creating", "Turning the idea into work."],
  ["Improving", "Evaluating and refining."],
];

const skills = [
  ["Creative", "Graphic design, photography, illustration, video editing"],
  ["Digital", "UI/UX design, web development"],
  ["Communication", "Public speaking, presentation, English communication (Certified English Expert)"],
  ["Technical", "Cloud computing, website deployment, basic backend management"],
  ["Soft skills", "Adaptability, teamwork, time management, problem solving"],
];

const interests =
  "Graphic design, UI/UX design, photography, illustration, video editing, public speaking, digital product development, web development, technology exploration.";

const education = [
  {
    school: "SMK Telkom Sidoarjo",
    period: "2024 – Present",
    details: [
      "Information Systems, Networks, and Applications (SIJA)",
      "Digital Talent Program (DTP) Cloud Computing",
    ],
  },
  {
    school: "MTs Bilingual Muslimat NU Pucang",
    period: "2021 – 2024",
    details: [
      "Participated in national online olympiads",
      "University of Cambridge certification",
    ],
  },
];

export default function About() {
  return (
    <PageShell title="About" sectionCode="01 // PROFILE" currentPath="/about">
      <div className="grid max-w-5xl gap-16">
        <StaggerPanel index={0}>
          <section className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="display mb-4 text-3xl text-ice sm:text-4xl">
                I turn ideas into experiences.
              </h2>
              <p className="text-lg leading-relaxed text-ivory">
                Creative thinker, digital explorer, and someone who enjoys bringing ideas to life
                through design, communication, and technology.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-mute">
                I&rsquo;m {site.name}, often called Razzan or {site.nickname}. I enjoy
                collaborating, exploring ideas, and turning concepts into work that is both
                visually engaging and functional.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[18rem] md:ml-auto md:mr-0">
              <div
                aria-hidden="true"
                className="portrait-back absolute -right-3 -top-3 h-full w-full bg-ice"
              />
              <div className="portrait-poly relative aspect-[3/4] w-full overflow-hidden bg-navy">
                <Image
                  src={site.portrait}
                  alt={`Portrait of ${site.name}`}
                  width={1482}
                  height={1992}
                  priority
                  sizes="(min-width: 768px) 18rem, 75vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div
                aria-hidden="true"
                className="band-shape absolute -bottom-2 left-0 h-3 w-20 bg-vermilion"
              />
            </div>
          </section>
        </StaggerPanel>

        <StaggerPanel index={1}>
          <section>
            <h2 className="display mb-4 text-3xl text-ice sm:text-4xl">
              Not limited to one discipline.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-mute">
              I enjoy exploring different creative and technical fields. From designing visual
              experiences and developing digital products to presenting ideas and collaborating with
              others, I find excitement in the process of turning concepts into something real.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {pillars.map(([title, text]) => (
                <div key={title} className="border-l-4 border-blue bg-navy p-6">
                  <h3 className="display text-3xl text-ice">{title}</h3>
                  <p className="mt-3 text-ivory">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </StaggerPanel>

        <StaggerPanel index={2}>
          <section>
            <h2 className="display mb-4 text-3xl text-ice sm:text-4xl">My approach</h2>
            <ol className="grid gap-4 md:grid-cols-4">
              {approach.map(([t, d]) => (
                <li key={t} className="border-l-4 border-blue bg-navy p-5">
                  <p className="display text-2xl text-ivory">{t}</p>
                  <p className="mt-2 text-mute">{d}</p>
                </li>
              ))}
            </ol>
          </section>
        </StaggerPanel>

        <StaggerPanel index={3}>
          <section className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="display mb-4 text-3xl text-ice sm:text-4xl">Areas of interest</h2>
              <p className="text-lg leading-relaxed text-ivory">{interests}</p>
            </div>
            <div className="border-l-4 border-ice bg-navy p-6">
              <h2 className="display mb-3 text-3xl text-ivory">Curiosity keeps me creating.</h2>
              <p className="text-lg leading-relaxed text-mute">
                Exploring, learning, and trying again is how my ideas get better.
              </p>
            </div>
          </section>
        </StaggerPanel>

        <StaggerPanel index={4}>
          <section>
            <h2 className="display mb-4 text-3xl text-ice sm:text-4xl">Background</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {education.map((edu) => (
                <div key={edu.school} className="border-l-4 border-blue bg-navy p-5">
                  <p className="display text-2xl text-ivory">{edu.school}</p>
                  <p className="mt-1 text-sm font-semibold text-ice">{edu.period}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-mute">
                    {edu.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </StaggerPanel>

        <StaggerPanel index={5}>
          <section>
            <h2 className="display mb-4 text-3xl text-ice sm:text-4xl">Skills</h2>
            <dl className="grid gap-6 md:grid-cols-2">
              {skills.map(([t, d]) => (
                <div key={t} className="border-l-4 border-blue pl-4">
                  <dt className="display text-xl text-ivory">{t}</dt>
                  <dd className="mt-1 text-mute">{d}</dd>
                </div>
              ))}
            </dl>
          </section>
        </StaggerPanel>

        <StaggerPanel index={6}>
          <section className="border-l-4 border-blue bg-navy p-8">
            <h2 className="display text-3xl text-ivory sm:text-5xl">
              Have an idea? Let&rsquo;s make it happen.
            </h2>
            <div className="mt-6 max-w-md space-y-1">
              <TransitionLink href="/contact" transitionLabel="Contact" className="choice">
                Get in touch
              </TransitionLink>
              {site.linkedin && (
                <a href={site.linkedin} className="choice" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
              {site.instagram && (
                <a href={site.instagram} className="choice" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}
            </div>
          </section>
        </StaggerPanel>
      </div>
    </PageShell>
  );
}
