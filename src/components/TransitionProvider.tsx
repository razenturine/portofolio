"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from "react";
import { motion } from "motion/react";
import {
  DURATION_REDUCED,
  DURATION_TRANSITION_BAR_STAGGER,
  DURATION_TRANSITION_CLOSE,
  DURATION_TRANSITION_OPEN,
  EASE_OUT_P3R,
  useSafeReducedMotion,
} from "@/lib/motion";
import { playBackTone, playConfirmChime, playTransitionSwoosh } from "@/lib/sfx";

type Phase = "idle" | "closing" | "opening";

type TransitionContextValue = {
  isTransitioning: boolean;
  push: (href: string, label?: string, direction?: "forward" | "back") => void;
};

const TransitionCtx = createContext<TransitionContextValue | null>(null);

function inferLabel(href: string): string {
  if (href === "/") return "MAIN MENU";
  if (href.startsWith("/about")) return "ABOUT";
  if (href.startsWith("/work/")) return href.replace("/work/", "").replace(/-/g, " ").toUpperCase();
  if (href.startsWith("/work")) return "WORK";
  if (href.startsWith("/experience")) return "EXPERIENCE";
  if (href.startsWith("/contact")) return "CONTACT";
  return "LOADING";
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useSafeReducedMotion();

  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const [runId, setRunId] = useState(0);

  const timersRef = useRef<number[]>([]);
  const transitionIdRef = useRef(0);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const push = useCallback(
    (href: string, customLabel?: string, direction: "forward" | "back" = "forward") => {
      if (href === pathname) return;
      clearTimers();

      const currentRun = ++transitionIdRef.current;
      setRunId(currentRun);
      setLabel((customLabel || inferLabel(href)).toUpperCase());
      setPhase("closing");

      if (direction === "back") {
        playBackTone();
      } else {
        playConfirmChime();
      }
      playTransitionSwoosh();

      if (typeof performance !== "undefined") {
        performance.mark(`p3r-transition-start-${currentRun}`);
      }

      const closeMs = reduce ? DURATION_REDUCED * 1000 : DURATION_TRANSITION_CLOSE * 1000;
      const openMs = reduce ? DURATION_REDUCED * 1000 : DURATION_TRANSITION_OPEN * 1000;

      const t1 = window.setTimeout(() => {
        if (transitionIdRef.current !== currentRun) return;
        router.push(href);
        setPhase("opening");

        const t2 = window.setTimeout(() => {
          if (transitionIdRef.current !== currentRun) return;
          setPhase("idle");
          if (typeof performance !== "undefined") {
            performance.mark(`p3r-transition-end-${currentRun}`);
            try {
              performance.measure(
                `p3r-transition-${currentRun}`,
                `p3r-transition-start-${currentRun}`,
                `p3r-transition-end-${currentRun}`
              );
            } catch {}
          }
        }, openMs);
        timersRef.current.push(t2);
      }, closeMs);

      timersRef.current.push(t1);
    },
    [clearTimers, pathname, reduce, router]
  );

  const bars = [
    { color: "bg-blue", delay: 0 },
    { color: "bg-ice", delay: DURATION_TRANSITION_BAR_STAGGER },
    { color: "bg-navy", delay: DURATION_TRANSITION_BAR_STAGGER * 2 },
  ];

  return (
    <TransitionCtx.Provider value={{ isTransitioning: phase !== "idle", push }}>
      {children}

      {phase !== "idle" && (
        <div
          key={runId}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        >
          {reduce ? (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-void"
              initial={{ opacity: phase === "closing" ? 0 : 1 }}
              animate={{ opacity: phase === "closing" ? 1 : 0 }}
              transition={{ duration: DURATION_REDUCED, ease: "linear" }}
            >
              <span className="display text-4xl text-ivory">{label}</span>
            </motion.div>
          ) : (
            <>
              {bars.map((bar, idx) => (
                <motion.div
                  key={bar.color}
                  className={`absolute inset-y-0 -left-[12%] w-[124%] ${bar.color}`}
                  style={{ clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)" }}
                  initial={{ x: phase === "closing" ? "-105%" : "0%" }}
                  animate={{ x: phase === "closing" ? "0%" : "105%" }}
                  transition={{
                    duration:
                      phase === "closing"
                        ? DURATION_TRANSITION_CLOSE - bar.delay
                        : DURATION_TRANSITION_OPEN,
                    delay: phase === "closing" ? bar.delay : idx * 0.04,
                    ease: EASE_OUT_P3R,
                  }}
                />
              ))}

              <motion.div
                className="relative z-10 flex h-full w-full items-center justify-center px-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{
                  opacity: phase === "closing" ? 1 : 0,
                  x: phase === "closing" ? 0 : 40,
                }}
                transition={{ duration: 0.22, ease: EASE_OUT_P3R }}
              >
                <div className="border-l-4 border-ice bg-void px-8 py-4">
                  <p className="menu-label text-xs tracking-[0.25em] text-ice">NAVIGATING</p>
                  <p className="display mt-1 text-4xl text-ivory sm:text-6xl">{label}</p>
                </div>
              </motion.div>
            </>
          )}
        </div>
      )}
    </TransitionCtx.Provider>
  );
}

export function useTransitionRouter() {
  const ctx = useContext(TransitionCtx);
  if (!ctx) throw new Error("useTransitionRouter must be used inside TransitionProvider");
  return ctx;
}

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    transitionLabel?: string;
    direction?: "forward" | "back";
    ref?: React.Ref<HTMLAnchorElement>;
  };

export function TransitionLink({
  href,
  transitionLabel,
  direction = "forward",
  onClick,
  children,
  ref,
  ...rest
}: TransitionLinkProps) {
  const { push } = useTransitionRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }
    const targetHref = typeof href === "string" ? href : href.pathname || "/";
    if (targetHref.startsWith("http") || targetHref.startsWith("mailto:")) return;
    e.preventDefault();
    push(targetHref, transitionLabel, direction);
  };

  return (
    <Link ref={ref} href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
