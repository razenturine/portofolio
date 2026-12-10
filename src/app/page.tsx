import Image from "next/image";
import Link from "next/link";
import HeroReveal from "@/components/HeroReveal";
import HUD from "@/components/HUD";
import ProjectIndex from "@/components/ProjectIndex";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

const pillars = [
  ["Create", "Visual design, photography, illustration, and creative exploration."],
  ["Communicate", "Public speaking, storytelling, presentation, and collaboration."],
  ["Explore", "Digital technology, web development, and technical experimentation."],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pb-24 pt-10 md:px-10">
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 w-full bg-blue md:w-[52%] [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)]"
        />
        <HeroReveal>
          <div className="relative">
            <div className="mb-10 flex justify-end">
              <HUD />
            </div>

            <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr]">
              <div>
                <h1 className="display text-[clamp(2.9rem,11vw,9.25rem)]">
                  Razzan<br />Brilliant<br /><span className="text-ice">Nafis</span>
                </h1>
                <p className="mt-10 text-2xl font-extrabold sm:text-3xl md:max-w-xl">
                  I turn ideas into experiences.
                </p>
                <p className="mt-4 max-w-xl text-base text-ivory sm:text-lg">
                  Creative thinker, digital explorer, and someone who enjoys bringing ideas to life through
                  design, communication, and technology.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/work"
                    className="menu-label relative isolate px-8 py-4 text-base text-void"
                  >
                    <span aria-hidden className="band-shape absolute inset-0 -z-10 bg-ivory" />
                    Explore my work
                  </Link>
                  <Link
                    href="/about"
                    className="menu-label relative isolate px-8 py-4 text-base text-ivory hover:text-ice"
                  >
                    <span aria-hidden className="band-shape absolute inset-0 -z-10 bg-ivory" />
                    <span aria-hidden className="band-shape absolute inset-[2px] -z-10 bg-void" />
                    More about me
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[23rem] lg:ml-auto lg:mr-0">
                <div
                  aria-hidden
                  className="portrait-back absolute -right-3 -top-3 h-full w-full bg-ice"
                />
                <div className="portrait-poly relative aspect-[3/4] w-full overflow-hidden bg-navy">
                  <Image
                    src={site.portrait}
                    alt={`Portrait of ${site.name}`}
                    width={1482}
                    height={1992}
                    priority
                    sizes="(min-width: 1024px) 23rem, 80vw"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div
                  aria-hidden
                  className="band-shape absolute -bottom-2 left-0 h-3 w-24 bg-vermilion"
                />
              </div>
            </div>
          </div>
        </HeroReveal>
      </section>

      <section className="px-5 py-24 md:px-10">
        <h2 className="display text-4xl sm:text-5xl md:text-7xl">Not limited to one discipline.</h2>
        <p className="mt-8 max-w-2xl text-lg text-mute">
          I enjoy exploring different creative and technical fields. From designing visual experiences
          and developing digital products to presenting ideas and collaborating with others, I find
          excitement in the process of turning concepts into something real.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {pillars.map(([title, text]) => (
            <div key={title} className="border-l-4 border-blue bg-navy p-6">
              <h3 className="display text-3xl text-ice">{title}</h3>
              <p className="mt-3 text-ivory">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <h2 className="display mb-12 text-4xl sm:text-5xl md:text-7xl">Selected work</h2>
        <ProjectIndex projects={projects} />
      </section>

      <section className="bg-navy px-5 py-24 md:px-10">
        <h2 className="display text-4xl sm:text-5xl md:text-7xl">Curiosity keeps me creating.</h2>
        <p className="mt-8 max-w-xl text-lg text-mute">
          Exploring, learning, and trying again is how my ideas get better.
        </p>
      </section>

      <section className="px-5 py-24 md:px-10">
        <h2 className="display text-4xl sm:text-5xl md:text-7xl">Have an idea? Let&rsquo;s make it happen.</h2>
        <div className="mt-10 max-w-md space-y-1">
          <Link href="/contact" className="choice">Get in touch</Link>
          {site.linkedin && (
            <a href={site.linkedin} className="choice" target="_blank" rel="noreferrer">LinkedIn</a>
          )}
          {site.instagram && (
            <a href={site.instagram} className="choice" target="_blank" rel="noreferrer">Instagram</a>
          )}
        </div>
      </section>
    </>
  );
}
