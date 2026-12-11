"use client";

import { useEffect, useState } from "react";
import { useReducedMotion, type Transition } from "motion/react";

export function useSafeReducedMotion(): boolean {
  const prefers = useReducedMotion();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(Boolean(prefers));
  }, [prefers]);

  return reduced;
}

export const EASE_OUT_P3R = [0.22, 1, 0.36, 1] as const;

export const SPRING_SELECT: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const DURATION_ENTER = 0.38;
export const STAGGER_ENTER = 0.045;
export const DURATION_CONFIRM = 0.16;
export const DURATION_PREVIEW_WIPE = 0.28;
export const DURATION_TRANSITION_CLOSE = 0.42;
export const DURATION_TRANSITION_BAR_STAGGER = 0.07;
export const DURATION_TRANSITION_OPEN = 0.38;
export const DURATION_REDUCED = 0.15;

export const ENTER_TRANSITION: Transition = {
  duration: DURATION_ENTER,
  ease: EASE_OUT_P3R,
};

export const ENTER_INITIAL = {
  x: -60,
  skewX: -8,
  opacity: 0,
};

export const ENTER_ANIMATE = {
  x: 0,
  skewX: 0,
  opacity: 1,
};

export const CONFIRM_KEYFRAMES = {
  scale: [1, 1.06, 1],
  transition: { duration: DURATION_CONFIRM, ease: EASE_OUT_P3R },
};
