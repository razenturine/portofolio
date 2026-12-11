"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { motion } from "motion/react";
import KeyHints from "@/components/KeyHints";
import { TransitionLink, useTransitionRouter } from "@/components/TransitionProvider";
import {
  EASE_OUT_P3R,
  ENTER_ANIMATE,
  ENTER_INITIAL,
  STAGGER_ENTER,
  useSafeReducedMotion,
} from "@/lib/motion";

const INNER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

type PageShellProps = {
  title: string;
  sectionCode: string;
  backHref?: string;
  backLabel?: string;
  currentPath: string;
  hintMode?: "work" | "inner";
  children: React.ReactNode;
};

export default function PageShell({
  title,
  sectionCode,
  backHref = "/",
  backLabel = "Menu",
  currentPath,
  hintMode = "inner",
  children,
}: PageShellProps) {
  const reduce = useSafeReducedMotion();
  const { push } = useTransitionRouter();

  useEffect(() => {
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
      if (e.key === "Escape" || e.key === "Backspace") {
        e.preventDefault();
        push(backHref, backLabel, "back");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [backHref, backLabel, push]);

  return (
    <div className="min-h-screen bg-void pb-24">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-navy bg-void px-5 py-4 md:px-10">
        <TransitionLink
          href={backHref}
          transitionLabel={backLabel}
          direction="back"
          className="menu-label band-shape flex items-center gap-2 bg-ivory px-4 py-2 text-sm text-void hover:bg-ice"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </TransitionLink>

        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {INNER_LINKS.map((l) => {
            const isCurrent = currentPath.startsWith(l.href);
            return (
              <TransitionLink
                key={l.href}
                href={l.href}
                transitionLabel={l.label}
                aria-current={isCurrent ? "page" : undefined}
                className={`menu-label relative isolate flex items-center gap-2 px-4 py-2 text-sm ${
                  isCurrent ? "text-void" : "text-mute hover:text-ice"
                }`}
              >
                {isCurrent && (
                  <span aria-hidden="true" className="band-shape absolute inset-0 -z-10 bg-ivory" />
                )}
                {isCurrent && (
                  <span aria-hidden="true" className="text-[0.65rem] text-blue">
                    &#9654;
                  </span>
                )}
                <span>{l.label}</span>
              </TransitionLink>
            );
          })}
        </nav>
      </header>

      <main className="px-5 pt-10 md:px-10 md:pt-14">
        <motion.div
          initial={
            reduce
              ? { opacity: 1 }
              : {
                  clipPath: "polygon(0 0, 0 0, -15% 100%, 0 100%)",
                  x: -40,
                  opacity: 0,
                }
          }
          animate={{
            clipPath: "polygon(0 0, 120% 0, 100% 100%, 0 100%)",
            x: 0,
            opacity: 1,
          }}
          transition={{ duration: reduce ? 0 : 0.38, ease: EASE_OUT_P3R }}
          className="border-l-4 border-ice pl-5"
        >
          <p className="menu-label text-xs tracking-[0.24em] text-ice">{sectionCode}</p>
          <h1 className="display mt-2 text-[clamp(3.25rem,11vw,9rem)] leading-[0.88] text-ivory">
            {title}
          </h1>
        </motion.div>

        <div className="mt-12">{children}</div>
      </main>

      <KeyHints mode={hintMode} />
    </div>
  );
}

export function StaggerPanel({
  index = 0,
  className = "",
  children,
}: {
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useSafeReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : ENTER_INITIAL}
      animate={ENTER_ANIMATE}
      transition={{
        duration: reduce ? 0 : 0.38,
        delay: reduce ? 0 : index * STAGGER_ENTER,
        ease: EASE_OUT_P3R,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
