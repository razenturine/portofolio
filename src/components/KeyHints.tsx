"use client";

import { useEffect, useState } from "react";

type KeyHintItem = {
  keys: string;
  action: string;
};

const MENU_HINTS: KeyHintItem[] = [
  { keys: "Up/Down", action: "Select" },
  { keys: "Enter", action: "Confirm" },
  { keys: "Esc", action: "Back" },
  { keys: "M", action: "Music" },
];

const INNER_HINTS: KeyHintItem[] = [
  { keys: "Esc", action: "Back" },
  { keys: "M", action: "Music" },
  { keys: "N", action: "Next Track" },
];

export default function KeyHints({ mode = "inner" }: { mode?: "menu" | "work" | "inner" }) {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const items = mode === "inner" ? INNER_HINTS : MENU_HINTS;

  return (
    <div
      aria-label="Controls"
      className="pointer-events-none fixed bottom-14 left-4 right-4 z-30 flex justify-start md:left-10 md:right-auto lg:bottom-5 lg:left-auto lg:right-10 lg:justify-end"
    >
      <div className="pointer-events-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-l-4 border-ice bg-navy px-3.5 py-2 text-xs text-ivory">
        {isTouch ? (
          <span className="font-semibold tracking-wide text-mute">
            {mode === "inner"
              ? "Tap Back to return · Audio control bottom-left"
              : "Tap item to open · Audio control bottom-left"}
          </span>
        ) : (
          items.map((item) => (
            <span key={item.keys} className="flex items-center gap-1.5">
              <kbd className="menu-label bg-ivory px-1.5 py-0.5 text-[11px] text-void">
                {item.keys}
              </kbd>
              <span className="font-semibold text-mute">{item.action}</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
