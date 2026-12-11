"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { StaggerPanel } from "@/components/PageShell";
import { TransitionLink, useTransitionRouter } from "@/components/TransitionProvider";
import type { Project } from "@/data/projects";
import {
  DURATION_PREVIEW_WIPE,
  DURATION_REDUCED,
  EASE_OUT_P3R,
  SPRING_SELECT,
  useSafeReducedMotion,
} from "@/lib/motion";
import { playSelectTick, unlockSfxAudio } from "@/lib/sfx";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const reduce = useSafeReducedMotion();
  const { push } = useTransitionRouter();
  const [current, setCurrent] = useState(0);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const p = projects[current] ?? projects[0];

  const moveSelection = useCallback(
    (nextIndex: number, focusTarget = false) => {
      if (projects.length === 0) return;
      const wrapped = ((nextIndex % projects.length) + projects.length) % projects.length;
      if (wrapped !== current) {
        unlockSfxAudio();
        playSelectTick();
      }
      setCurrent(wrapped);
      if (focusTarget) {
        itemRefs.current[wrapped]?.focus();
      }
    },
    [current, projects.length]
  );

  useEffect(() => {
    if (projects.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = e.key;
      if (key === "ArrowDown" || key.toLowerCase() === "s") {
        e.preventDefault();
        moveSelection(current + 1, true);
      } else if (key === "ArrowUp" || key.toLowerCase() === "w") {
        e.preventDefault();
        moveSelection(current - 1, true);
      } else if (key === "Enter" || key === " ") {
        const activeEl = document.activeElement;
        if (activeEl && activeEl.tagName === "A") return;
        e.preventDefault();
        const targetProject = projects[current];
        if (targetProject) {
          push(`/work/${targetProject.slug}`, targetProject.title, "forward");
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, moveSelection, projects, push]);

  if (!p) {
    return (
      <StaggerPanel index={0} className="max-w-2xl">
        <div className="border-l-4 border-ice bg-navy p-8">
          <p className="display text-3xl text-ice sm:text-4xl">Case studies in progress</p>
          <p className="mt-4 text-lg leading-relaxed text-mute">
            Detailed project breakdowns are currently being curated and will be published here soon.
          </p>
          <div className="mt-8 max-w-sm space-y-1">
            <TransitionLink href="/experience" transitionLabel="Experience" className="choice">
              View experience
            </TransitionLink>
            <TransitionLink href="/contact" transitionLabel="Contact" className="choice">
              Get in touch
            </TransitionLink>
          </div>
        </div>
      </StaggerPanel>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
      <ul className="space-y-3">
        {projects.map((item, i) => {
          const isSelected = i === current;
          return (
            <li
              key={item.id}
              className="md:ml-[var(--work-shift)]"
              style={{ "--work-shift": `${i * 24}px` } as React.CSSProperties}
            >
              <TransitionLink
                href={`/work/${item.slug}`}
                transitionLabel={item.title}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                onMouseEnter={() => moveSelection(i)}
                onFocus={() => moveSelection(i)}
                className="relative isolate flex min-h-[64px] items-baseline gap-5 px-5 py-5 transition-transform active:scale-[0.97]"
              >
                {isSelected && (
                  <motion.span
                    layoutId="work-echo"
                    aria-hidden="true"
                    className="band-shape pointer-events-none absolute -inset-y-1 left-2 right-0 -z-20 bg-ice/45"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 280, damping: 24, mass: 0.9 }
                    }
                  />
                )}
                {isSelected && (
                  <motion.span
                    layoutId="work-highlight"
                    aria-hidden="true"
                    className="band-shape pointer-events-none absolute inset-0 -z-10 bg-ivory"
                    transition={reduce ? { duration: 0 } : SPRING_SELECT}
                  />
                )}
                {!isSelected && (
                  <span
                    aria-hidden="true"
                    className="band-shape pointer-events-none absolute inset-0 -z-10 border-l-4 border-blue bg-navy"
                  />
                )}

                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="display ghost-stroke pointer-events-none absolute right-5 top-1/2 -z-10 -translate-y-1/2 text-6xl opacity-35 md:hidden"
                  >
                    {ROMAN[i]}
                  </span>
                )}

                <span
                  className={`display w-12 shrink-0 text-2xl ${
                    isSelected ? "text-blue" : "text-ice"
                  }`}
                >
                  {isSelected ? `▶ ${ROMAN[i]}` : ROMAN[i]}
                </span>
                <span>
                  <span
                    className={`display block text-3xl sm:text-4xl md:text-5xl ${
                      isSelected ? "text-void" : "text-[#84CBE8]"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className={`mt-2 block text-sm ${isSelected ? "text-navy" : "text-mute"}`}>
                    {item.category} · {item.year}
                  </span>
                </span>
              </TransitionLink>
            </li>
          );
        })}
      </ul>

      <div className="sticky top-24 hidden self-start md:block" aria-hidden="true">
        <motion.div
          key={p.id}
          initial={
            reduce
              ? { opacity: 0 }
              : { clipPath: "polygon(0 0, 0 0, -20% 100%, 0 100%)" }
          }
          animate={
            reduce
              ? { opacity: 1 }
              : { clipPath: "polygon(0 0, 120% 0, 100% 100%, 0 100%)" }
          }
          transition={{
            duration: reduce ? DURATION_REDUCED : DURATION_PREVIEW_WIPE,
            ease: EASE_OUT_P3R,
          }}
          className="relative aspect-[4/5] overflow-hidden border-l-4 border-ice bg-navy"
        >
          {p.coverImage ? (
            <Image src={p.coverImage} alt="" fill sizes="40vw" className="object-cover" />
          ) : (
            <>
              <div
                className="absolute inset-0 bg-blue"
                style={{ clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0 100%)" }}
              />
              <div className="absolute right-6 top-6 border-r-4 border-ice pr-3 text-right">
                <p className="menu-label text-xs tracking-widest text-ice">{p.year}</p>
                <p className="mt-1 max-w-[14rem] text-sm text-ivory">{p.category}</p>
              </div>
              <p className="display ghost-stroke absolute bottom-6 left-6 text-[8rem] leading-none">
                {ROMAN[current]}
              </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
