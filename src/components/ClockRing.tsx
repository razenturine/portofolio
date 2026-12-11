"use client";

import { motion } from "motion/react";
import { EASE_OUT_P3R } from "@/lib/motion";

const ROMAN_HOURS = [
  "XII",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
];

type ClockRingProps = {
  className?: string;
  draw?: boolean;
  reduceMotion?: boolean;
  delay?: number;
};

export default function ClockRing({
  className = "",
  draw = false,
  reduceMotion = false,
  delay = 0.6,
}: ClockRingProps) {
  const cx = 200;
  const cy = 200;
  const outerR = 186;
  const innerR = 148;
  const textR = 166;

  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <motion.circle
        cx={cx}
        cy={cy}
        r={outerR}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="1169"
        initial={
          draw && !reduceMotion
            ? { strokeDashoffset: 1169, opacity: 0.2 }
            : { strokeDashoffset: 0, opacity: 1 }
        }
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{
          duration: draw && !reduceMotion ? 1.15 : 0,
          delay: draw && !reduceMotion ? delay : 0,
          ease: EASE_OUT_P3R,
        }}
      />

      <motion.circle
        cx={cx}
        cy={cy}
        r={innerR}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="930"
        initial={
          draw && !reduceMotion
            ? { strokeDashoffset: 930, opacity: 0.15 }
            : { strokeDashoffset: 0, opacity: 0.7 }
        }
        animate={{ strokeDashoffset: 0, opacity: 0.7 }}
        transition={{
          duration: draw && !reduceMotion ? 1.05 : 0,
          delay: draw && !reduceMotion ? delay + 0.12 : 0,
          ease: EASE_OUT_P3R,
        }}
      />

      {Array.from({ length: 24 }, (_, idx) => {
        const angle = (idx * 15 - 90) * (Math.PI / 180);
        const isMajor = idx % 2 === 0;
        const r1 = isMajor ? outerR - 10 : outerR - 5;
        const r2 = outerR;
        const x1 = cx + Math.cos(angle) * r1;
        const y1 = cy + Math.sin(angle) * r1;
        const x2 = cx + Math.cos(angle) * r2;
        const y2 = cy + Math.sin(angle) * r2;
        return (
          <line
            key={idx}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            stroke="currentColor"
            strokeWidth={isMajor ? "2" : "1"}
            opacity={isMajor ? 0.9 : 0.45}
          />
        );
      })}

      {ROMAN_HOURS.map((num, idx) => {
        const deg = idx * 30;
        const rad = (deg - 90) * (Math.PI / 180);
        const x = cx + Math.cos(rad) * textR;
        const y = cy + Math.sin(rad) * textR;
        return (
          <text
            key={num}
            x={x.toFixed(2)}
            y={y.toFixed(2)}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            fontSize="12"
            fontWeight="800"
            letterSpacing="0.04em"
            transform={`rotate(${deg} ${x.toFixed(2)} ${y.toFixed(2)})`}
          >
            {num}
          </text>
        );
      })}

      <polygon
        points="200,26 194,38 206,38"
        fill="#5BD6FF"
        opacity="0.9"
      />
      <polygon
        points="200,374 194,362 206,362"
        fill="#E75A3C"
        opacity="0.85"
      />
    </svg>
  );
}
