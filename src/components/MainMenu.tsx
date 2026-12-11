"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import ClockRing from "@/components/ClockRing";
import HUD from "@/components/HUD";
import IntroGate from "@/components/IntroGate";
import KeyHints from "@/components/KeyHints";
import { useAudio } from "@/components/AudioProvider";
import { TransitionLink, useTransitionRouter } from "@/components/TransitionProvider";
import {
  DURATION_CONFIRM,
  DURATION_PREVIEW_WIPE,
  DURATION_REDUCED,
  EASE_OUT_P3R,
  ENTER_ANIMATE,
  ENTER_INITIAL,
  SPRING_SELECT,
  STAGGER_ENTER,
  useSafeReducedMotion,
} from "@/lib/motion";
import { playConfirmChime, playSelectTick, unlockSfxAudio } from "@/lib/sfx";
import { site } from "@/data/site";

type MenuItem = {
  id: string;
  label: string;
  href?: string;
  ghost: string;
  code: string;
  summary: string;
  meta: string;
};

const MENU_ITEMS: MenuItem[] = [
  {
    id: "about",
    label: "About",
    href: "/about",
    ghost: "ABOUT",
    code: "01 // PROFILE",
    summary: "Background, creative philosophy, disciplines, and education at SMK Telkom Sidoarjo.",
    meta: "Design · Communication · Technology",
  },
  {
    id: "work",
    label: "Work",
    href: "/work",
    ghost: "WORK",
    code: "02 // ARCHIVE",
    summary: "Selected case studies, digital product concepts, and exploration records.",
    meta: "Digital Products & Web Craft",
  },
  {
    id: "experience",
    label: "Experience",
    href: "/experience",
    ghost: "EXP",
    code: "03 // RECORD",
    summary: "Freelance practice, leadership roles, national competitions, and certifications.",
    meta: "Organizations · Competitions · Training",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    ghost: "CONTACT",
    code: "04 // LINK",
    summary: "Direct channels for collaboration, creative commissions, and inquiries.",
    meta: `${site.email} · ${site.location}`,
  },
  {
    id: "music",
    label: "Music",
    ghost: "MUSIC",
    code: "05 // SOUNDTRACK",
    summary: "Control soundtrack playback, switch tracks, and adjust audio volume.",
    meta: "Persistent Audio Widget",
  },
];

function DialogLine({ text, instant }: { text: string; instant: boolean }) {
  const [shown, setShown] = useState(instant ? text : "");

  useEffect(() => {
    if (instant) {
      setShown(text);
      return;
    }
    setShown("");
    let idx = 0;
    const id = window.setInterval(() => {
      idx += 2;
      setShown(text.slice(0, idx));
      if (idx >= text.length) {
        window.clearInterval(id);
      }
    }, 14);
    return () => window.clearInterval(id);
  }, [instant, text]);

  return (
    <p className="min-h-[3.25rem] text-base leading-relaxed text-ivory">
      {shown}
      {!instant && shown.length < text.length && (
        <span aria-hidden="true" className="ml-0.5 inline-block h-4 w-2 bg-ice align-middle" />
      )}
    </p>
  );
}

export default function MainMenu() {
  const reduce = useSafeReducedMotion();
  const { push } = useTransitionRouter();
  const { panelOpen, setPanelOpen, currentTrack, playing } = useAudio();

  const [selected, setSelected] = useState(0);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const activeItem = MENU_ITEMS[selected] ?? MENU_ITEMS[0];

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const moveSelection = useCallback(
    (nextIndex: number, focusTarget = false) => {
      const wrapped = ((nextIndex % MENU_ITEMS.length) + MENU_ITEMS.length) % MENU_ITEMS.length;
      if (wrapped !== selected) {
        unlockSfxAudio();
        playSelectTick();
      }
      setSelected(wrapped);
      if (focusTarget) {
        itemRefs.current[wrapped]?.focus();
      }
    },
    [selected]
  );

  const activateItem = useCallback(
    (item: MenuItem) => {
      unlockSfxAudio();
      setConfirmingId(item.id);
      window.setTimeout(() => setConfirmingId(null), DURATION_CONFIRM * 1000);

      if (item.id === "music") {
        playConfirmChime();
        setPanelOpen(!panelOpen);
        return;
      }
      if (item.href) {
        push(item.href, item.label, "forward");
      }
    },
    [panelOpen, push, setPanelOpen]
  );

  useEffect(() => {
    if (!introDone) return;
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
        moveSelection(selected + 1, true);
      } else if (key === "ArrowUp" || key.toLowerCase() === "w") {
        e.preventDefault();
        moveSelection(selected - 1, true);
      } else if (key === "Enter" || key === " ") {
        const activeEl = document.activeElement;
        // Let native focused buttons/links inside music drawer handle Enter/Space themselves
        if (activeEl && activeEl.closest('[aria-label="Music player"]')) return;
        e.preventDefault();
        activateItem(MENU_ITEMS[selected]);
      } else if (key === "Escape" || key === "Backspace") {
        if (panelOpen) {
          e.preventDefault();
          setPanelOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activateItem, introDone, moveSelection, panelOpen, selected, setPanelOpen]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || isTouch) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setParallax({ x: Math.round(nx * 12), y: Math.round(ny * 8) });
  };

  return (
    <>
      <IntroGate onComplete={() => setIntroDone(true)} />

      <section
        aria-label="Main menu"
        onPointerMove={handlePointerMove}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-void px-5 pb-28 pt-6 md:px-10 md:pb-28 md:pt-8 lg:pb-24"
      >
        {/* Subtle dot grid pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "radial-gradient(#5BD6FF 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Layered drifting diagonal panels */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={
            reduce || isTouch
              ? undefined
              : {
                  transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * -0.5}px, 0)`,
                  transition: "transform 180ms ease-out",
                }
          }
        >
          <div
            className={`absolute inset-y-0 right-0 w-[85%] bg-navy md:w-[62%] ${
              reduce ? "" : "drift-slow"
            }`}
            style={{ clipPath: "polygon(32% 0, 100% 0, 100% 100%, 4% 100%)" }}
          />
          <div
            className={`absolute inset-y-0 right-0 w-[68%] bg-blue/90 md:w-[48%] ${
              reduce ? "" : "drift-slow-rev"
            }`}
            style={{ clipPath: "polygon(42% 0, 100% 0, 100% 100%, 10% 100%)" }}
          />
        </div>

        {/* Slowly rotating background ClockRing */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -right-28 top-1/2 -translate-y-1/2 text-ice/15 md:-right-16"
          style={
            reduce || isTouch
              ? undefined
              : {
                  transform: `translate3d(${parallax.x}px, calc(-50% + ${parallax.y}px), 0)`,
                  transition: "transform 180ms ease-out",
                }
          }
        >
          <div className={reduce ? "" : "spin-slow"}>
            <ClockRing className="h-[26rem] w-[26rem] md:h-[40rem] md:w-[40rem]" />
          </div>
        </div>

        {/* Top bar: identity left, large HUD right */}
        <header className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="border-l-4 border-ice pl-4">
            <p className="menu-label text-xs tracking-[0.24em] text-ice">
              SYSTEM // COMMAND MENU
            </p>
            <h1 className="display mt-1 text-3xl text-ivory sm:text-4xl md:text-5xl">
              {site.name}
            </h1>
          </div>

          <HUD size="lg" />
        </header>

        {/* Main 2-column P3R hub */}
        <div
          className="relative z-10 my-auto grid items-center gap-10 py-8 md:grid-cols-[1.05fr_0.95fr] lg:gap-14"
          style={
            reduce || isTouch
              ? undefined
              : {
                  transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)`,
                  transition: "transform 180ms ease-out",
                }
          }
        >
          {/* Left column: staggered staircase menu items */}
          <nav aria-label="Main" className="flex flex-col gap-3 md:gap-3.5">
            {MENU_ITEMS.map((item, i) => {
              const isSelected = i === selected;
              const isConfirming = confirmingId === item.id;
              const desktopShift = i * 28;

              const commonClasses =
                "group relative flex min-h-[64px] w-full max-w-md items-center justify-between px-6 py-3 text-left transition-transform active:scale-[0.97] md:py-3.5";

              const content = (
                <>
                  {/* Thin cyan echo trailing behind the highlight */}
                  {isSelected && (
                    <motion.span
                      layoutId="main-menu-echo"
                      aria-hidden="true"
                      className="band-shape pointer-events-none absolute -inset-y-1 left-2 right-0 -z-20 bg-ice/45"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 280, damping: 24, mass: 0.9 }
                      }
                    />
                  )}

                  {/* Shared ivory highlight */}
                  {isSelected && (
                    <motion.span
                      layoutId="main-menu-highlight"
                      aria-hidden="true"
                      className="band-shape pointer-events-none absolute inset-y-0 -right-4 left-0 -z-10 bg-ivory"
                      transition={reduce ? { duration: 0 } : SPRING_SELECT}
                    />
                  )}

                  {/* Dimmed background for unselected items */}
                  {!isSelected && (
                    <span
                      aria-hidden="true"
                      className="band-shape pointer-events-none absolute inset-0 -z-10 border-l-4 border-blue bg-navy"
                    />
                  )}

                  {/* Mobile-only ghost outline text behind selected item */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="display ghost-stroke pointer-events-none absolute right-4 top-1/2 -z-10 -translate-y-1/2 text-5xl opacity-35 md:hidden"
                    >
                      {item.ghost}
                    </span>
                  )}

                  <span className="relative flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`text-sm transition-opacity ${
                        isSelected ? "text-blue opacity-100" : "opacity-0"
                      }`}
                    >
                      &#9654;
                    </span>
                    <span
                      className={`display text-4xl sm:text-4xl lg:text-[3.5rem] ${
                        isSelected ? "translate-x-2 text-void" : "text-[#84CBE8] group-hover:text-ice"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>

                  <span
                    className={`menu-label text-xs tracking-widest ${
                      isSelected ? "text-navy" : "text-mute"
                    }`}
                  >
                    {item.id === "music" ? (playing ? "ON" : "OFF") : `0${i + 1}`}
                  </span>
                </>
              );

              return (
                <motion.div
                  key={item.id}
                  initial={reduce ? { opacity: 1 } : ENTER_INITIAL}
                  animate={
                    isConfirming && !reduce
                      ? { ...ENTER_ANIMATE, scale: [1, 1.06, 1] }
                      : ENTER_ANIMATE
                  }
                  transition={
                    isConfirming && !reduce
                      ? { duration: DURATION_CONFIRM, ease: EASE_OUT_P3R }
                      : {
                          duration: reduce ? 0 : 0.38,
                          delay: reduce ? 0 : i * STAGGER_ENTER,
                          ease: EASE_OUT_P3R,
                        }
                  }
                  className="lg:ml-[var(--menu-shift)]"
                  style={{ "--menu-shift": `${desktopShift}px` } as React.CSSProperties}
                >
                  {item.href ? (
                    <TransitionLink
                      href={item.href}
                      transitionLabel={item.label}
                      ref={(el) => {
                        itemRefs.current[i] = el;
                      }}
                      onMouseEnter={() => moveSelection(i)}
                      onFocus={() => moveSelection(i)}
                      className={commonClasses}
                    >
                      {content}
                    </TransitionLink>
                  ) : (
                    <button
                      type="button"
                      ref={(el) => {
                        itemRefs.current[i] = el;
                      }}
                      onMouseEnter={() => moveSelection(i)}
                      onFocus={() => moveSelection(i)}
                      onClick={() => activateItem(item)}
                      className={commonClasses}
                    >
                      {content}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </nav>

          {/* Right column: desktop polygon preview + dialog description */}
          <div className="hidden flex-col gap-5 md:flex">
            <motion.div
              key={activeItem.id}
              initial={
                reduce
                  ? { opacity: 0 }
                  : { clipPath: "polygon(0 0, 0 0, -18% 100%, 0 100%)", opacity: 0.6 }
              }
              animate={
                reduce
                  ? { opacity: 1 }
                  : { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", opacity: 1 }
              }
              transition={{
                duration: reduce ? DURATION_REDUCED : DURATION_PREVIEW_WIPE,
                ease: EASE_OUT_P3R,
              }}
              className="relative overflow-hidden border-l-4 border-ice bg-navy p-8"
              style={{ clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-blue/40"
                style={{ clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0 100%)" }}
              />

              {/* Giant outlined ghost section text */}
              <p
                aria-hidden="true"
                className="display ghost-stroke select-none text-[clamp(4.5rem,7.5vw,7rem)] leading-none"
              >
                {activeItem.ghost}
              </p>

              <div className="relative z-10 mt-6 flex items-end justify-between gap-6">
                <div>
                  <p className="menu-label text-xs tracking-[0.24em] text-ice">
                    {activeItem.code}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-mute">
                    {activeItem.id === "music"
                      ? `Now loaded: ${currentTrack.title} — ${currentTrack.artist}`
                      : activeItem.meta}
                  </p>
                </div>

                {activeItem.id === "about" && (
                  <div className="portrait-poly relative h-32 w-24 shrink-0 overflow-hidden border-l-2 border-ice bg-void">
                    <Image
                      src={site.portrait}
                      alt={`Portrait of ${site.name}`}
                      width={1482}
                      height={1992}
                      sizes="96px"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}

                {activeItem.id === "contact" && (
                  <div aria-hidden="true" className="h-3 w-16 bg-vermilion" />
                )}
              </div>
            </motion.div>

            {/* Single-line dialog description box */}
            <div className="border-l-4 border-blue bg-navy px-6 py-4">
              <p className="menu-label mb-1 text-[11px] tracking-[0.2em] text-ice">
                NAVIGATION BRIEF
              </p>
              <DialogLine text={activeItem.summary} instant={Boolean(reduce)} />
            </div>
          </div>
        </div>

        <KeyHints mode="menu" />
      </section>
    </>
  );
}
