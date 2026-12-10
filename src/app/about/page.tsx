import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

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
    <div className="px-5 py-16 md:px-10">
      <h1 className="display text-[clamp(3rem,10vw,8rem)]">About</h1>
      <div className="mt-12 grid max-w-5xl gap-16">
        <section>
          <h2 className="display mb-4 text-3xl text-ice">Introduction</h2>
          <p className="max-w-2xl text-lg leading-relaxed">
            I&rsquo;m {site.name}, often called Razzan or {site.nickname}. I&rsquo;m a creative
            person interested in where design, communication, and technology meet. I enjoy
            collaborating, exploring ideas, and turning concepts into work that is both visually
            engaging and functional.
          </p>
        </section>

        <section>
          <h2 className="display mb-4 text-3xl text-ice">My approach</h2>
          <ol className="grid gap-4 md:grid-cols-4">
            {approach.map(([t, d]) => (
              <li key={t} className="border-l-4 border-blue bg-navy p-5">
                <p className="display text-2xl">{t}</p>
                <p className="mt-2 text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="display mb-4 text-3xl text-ice">Areas of interest</h2>
          <p className="max-w-2xl text-lg">{interests}</p>
        </section>

        <section>
          <h2 className="display mb-4 text-3xl text-ice">Background</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((edu) => (
              <div key={edu.school} className="border-l-4 border-blue bg-navy p-5">
                <p className="display text-2xl">{edu.school}</p>
                <p className="mt-1 text-sm text-ice">{edu.period}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-mute">
                  {edu.details.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="display mb-4 text-3xl text-ice">Skills</h2>
          <dl className="grid gap-6 md:grid-cols-2">
            {skills.map(([t, d]) => (
              <div key={t} className="border-l-4 border-blue pl-4">
                <dt className="display text-xl">{t}</dt>
                <dd className="mt-1 text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
