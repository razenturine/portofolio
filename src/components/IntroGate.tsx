"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import ClockRing from "@/components/ClockRing";
import { useAudio } from "@/components/AudioProvider";
import { EASE_OUT_P3R, useSafeReducedMotion } from "@/lib/motion";
import { playConfirmChime, playTransitionSwoosh } from "@/lib/sfx";

const SESSION_KEY = "razzan-intro-seen-v1";

type IntroState = "checking" | "active" | "exiting" | "done";

export default function IntroGate({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const reduce = useSafeReducedMotion();
  const { startFromGesture } = useAudio();
  const [state, setState] = useState<IntroState>("checking");
  const [isTouch, setIsTouch] = useState(false);
  const [promptReady, setPromptReady] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setState("done");
        onComplete?.();
        return;
      }
    } catch {}
    setState("active");
  }, [onComplete]);

  useEffect(() => {
    if (state !== "active") return;
    if (reduce) {
      setPromptReady(true);
      return;
    }
    const id = window.setTimeout(() => setPromptReady(true), 2700);
    return () => window.clearTimeout(id);
  }, [reduce, state]);

  const dismissIntro = useCallback(() => {
    if (state !== "active") return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    startFromGesture();
    playConfirmChime();
    playTransitionSwoosh();
    setState("exiting");

    const exitDuration = reduce ? 160 : 480;
    window.setTimeout(() => {
      setState("done");
      onComplete?.();
    }, exitDuration);
  }, [onComplete, reduce, startFromGesture, state]);

  useEffect(() => {
    if (state !== "active") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "Meta") return;
      e.preventDefault();
      dismissIntro();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismissIntro, state]);

  if (state === "done") return null;

  if (state === "checking") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[100] bg-void"
      />
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio title screen"
      onClick={dismissIntro}
      className="fixed inset-0 z-[100] flex cursor-pointer select-none items-center justify-center overflow-hidden bg-void px-6"
    >
      {/* Background diagonal sweep during intro */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full bg-blue md:w-[56%]"
        style={{ clipPath: "polygon(36% 0, 100% 0, 100% 100%, 2% 100%)" }}
        initial={reduce ? { opacity: 0.9 } : { x: "100%", opacity: 0 }}
        animate={
          state === "exiting"
            ? reduce
              ? { opacity: 0 }
              : { x: "110%", opacity: 0 }
            : { x: "0%", opacity: 0.9 }
        }
        transition={{
          duration: reduce ? 0.15 : state === "exiting" ? 0.44 : 0.7,
          delay: state === "active" && !reduce ? 0.6 : 0,
          ease: EASE_OUT_P3R,
        }}
      />

      {/* Clock ring SVG centered behind title */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute flex items-center justify-center text-ice/55"
        initial={reduce ? { opacity: 0.45 } : { opacity: 0, scale: 0.92 }}
        animate={
          state === "exiting"
            ? reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.18, rotate: 18 }
            : { opacity: 0.55, scale: 1, rotate: 0 }
        }
        transition={{
          duration: reduce ? 0.15 : 0.48,
          delay: state === "active" && !reduce ? 0.55 : 0,
          ease: EASE_OUT_P3R,
        }}
      >
        <ClockRing
          className="h-[21rem] w-[21rem] sm:h-[29rem] sm:w-[29rem] md:h-[34rem] md:w-[34rem]"
          draw={true}
          reduceMotion={Boolean(reduce)}
          delay={0.6}
        />
      </motion.div>

      {/* Main title stack */}
      <motion.div
        className="relative z-10 flex max-w-5xl flex-col items-center text-center"
        animate={
          state === "exiting"
            ? reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.06, x: -40 }
            : { opacity: 1, scale: 1, x: 0 }
        }
        transition={{ duration: reduce ? 0.15 : 0.36, ease: EASE_OUT_P3R }}
      >
        {/* Top slice */}
        <motion.div
          className="mb-2"
          initial={
            reduce
              ? { opacity: 1 }
              : { x: -120, opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }
          }
          animate={{ x: 0, opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          transition={{ duration: reduce ? 0 : 0.42, delay: reduce ? 0 : 1.35, ease: EASE_OUT_P3R }}
        >
          <p className="menu-label bg-void px-3 py-0.5 text-xs tracking-[0.28em] text-ice sm:text-sm">
            PORTFOLIO SYSTEM // 2026
          </p>
        </motion.div>

        {/* Name split into 3 diagonal slices */}
        <h1 className="display mt-4 flex flex-col items-center text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.86]">
          <motion.span
            className="block text-ivory"
            initial={reduce ? { opacity: 1 } : { x: -90, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : 1.45, ease: EASE_OUT_P3R }}
          >
            RAZZAN
          </motion.span>
          <motion.span
            className="block text-ivory"
            initial={reduce ? { opacity: 1 } : { x: 110, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : 1.6, ease: EASE_OUT_P3R }}
          >
            BRILLIANT
          </motion.span>
          <motion.span
            className="block text-ice"
            initial={reduce ? { opacity: 1 } : { x: -70, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : 1.75, ease: EASE_OUT_P3R }}
          >
            NAFIS
          </motion.span>
        </h1>

        {/* Tagline with brief crisp transform glitch */}
        <motion.p
          className="mt-6 border-l-4 border-vermilion bg-navy px-5 py-2 text-base font-bold text-ivory sm:text-xl"
          initial={reduce ? { opacity: 1 } : { opacity: 0, x: 24, skewX: -12 }}
          animate={
            reduce
              ? { opacity: 1 }
              : {
                  opacity: [0, 1, 0.7, 1],
                  x: [24, -8, 4, 0],
                  skewX: [-12, 8, -4, 0],
                }
          }
          transition={{ duration: reduce ? 0 : 0.36, delay: reduce ? 0 : 2.15, ease: EASE_OUT_P3R }}
        >
          I turn ideas into experiences.
        </motion.p>

        {/* Press any key / Tap to start */}
        <div className="mt-12 min-h-[3.25rem]">
          {promptReady && (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                dismissIntro();
              }}
              className="menu-label band-shape bg-ivory px-7 py-3 text-base tracking-wider text-void sm:text-lg"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={reduce ? { opacity: 1 } : { opacity: [1, 0.35, 1] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              {isTouch ? "Tap to start" : "Press any key"}
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Exit shatter sweep polygons */}
      {state === "exiting" && !reduce && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 -left-[12%] w-[124%] bg-ice"
            style={{ clipPath: "polygon(12% 0, 100% 0, 88% 100%, 0 100%)" }}
            initial={{ x: "-105%" }}
            animate={{ x: "105%" }}
            transition={{ duration: 0.45, ease: EASE_OUT_P3R }}
          />
          <motion.div
            className="absolute inset-y-0 -left-[12%] w-[124%] bg-blue"
            style={{ clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)" }}
            initial={{ x: "-115%" }}
            animate={{ x: "115%" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_P3R }}
          />
        </div>
      )}
    </div>
  );
}
