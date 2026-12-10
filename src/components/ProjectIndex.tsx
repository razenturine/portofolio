"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [current, setCurrent] = useState(0);
  const p = projects[current] ?? projects[0];

  if (!p) {
    return (
      <div className="max-w-2xl border-l-4 border-ice bg-navy p-8">
        <p className="display text-2xl text-ice sm:text-3xl">Case studies in progress</p>
        <p className="mt-4 text-lg text-mute">
          Detailed project breakdowns are currently being curated and will be published here soon.
        </p>
        <Link href="/experience" className="choice mt-8 max-w-sm">
          View experience
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
      <ul>
        {projects.map((item, i) => (
          <li key={item.id}>
            <Link
              href={`/work/${item.slug}`}
              onMouseEnter={() => setCurrent(i)}
              onFocus={() => setCurrent(i)}
              className={`relative isolate flex items-baseline gap-5 border-b border-navy px-4 py-6 ${
                i === current ? "text-void" : "hover:bg-navy"
              }`}
            >
              {i === current && (
                <span aria-hidden className="band-shape absolute inset-0 -z-10 bg-ivory" />
              )}
              <span className="display w-12 shrink-0 text-2xl">{ROMAN[i]}</span>
              <span>
                <span className="display block text-3xl sm:text-4xl md:text-5xl">{item.title}</span>
                <span className={`mt-2 block text-sm ${i === current ? "text-navy" : "text-mute"}`}>
                  {item.category} · {item.year}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="sticky top-24 hidden self-start md:block" aria-hidden>
        <div key={p.id} className="wipe relative aspect-[4/5] overflow-hidden bg-navy">
          {p.coverImage ? (
            <Image src={p.coverImage} alt="" fill sizes="40vw" className="object-cover" />
          ) : (
            <>
              <div className="absolute inset-0 bg-blue [clip-path:polygon(40%_0,100%_0,100%_100%,0_100%)]" />
              <div className="absolute right-6 top-6 border-r-4 border-ice pr-3 text-right">
                <p className="menu-label text-xs tracking-widest text-ice">{p.year}</p>
                <p className="mt-1 max-w-[14rem] text-sm text-ivory">{p.category}</p>
              </div>
              <p className="display absolute bottom-6 left-6 text-[8rem] text-ice">{ROMAN[current]}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
