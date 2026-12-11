"use client";

import { useEffect, useState } from "react";

const PHASES = [
  "New moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full moon",
  "Waning gibbous",
  "Last quarter",
  "Waning crescent",
];
const CYCLE = 29.530588853;

function moonPhase(d: Date) {
  const days = (d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  const age = ((days % CYCLE) + CYCLE) % CYCLE;
  return PHASES[Math.floor((age / CYCLE) * 8 + 0.5) % 8];
}

const tz = "Asia/Jakarta";
const dateFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: tz,
  weekday: "short",
  day: "2-digit",
  month: "short",
});
const timeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: tz,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export default function HUD({ size = "sm" }: { size?: "sm" | "lg" }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  if (size === "lg") {
    return (
      <div
        className="min-h-[4.75rem] border-r-4 border-ice bg-navy/95 px-5 py-3 text-right text-ivory"
        aria-hidden={!now}
      >
        {now && (
          <>
            <p className="menu-label text-xs tracking-[0.2em] text-ice">
              {dateFmt.format(now).toUpperCase()} · WIB
            </p>
            <p className="display mt-0.5 text-3xl leading-none text-ivory sm:text-4xl">
              {timeFmt.format(now)}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-mute">
              {moonPhase(now)}
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className="min-h-[3.75rem] border-l-4 border-ice pl-3 text-sm leading-5 text-ivory"
      aria-hidden={!now}
    >
      {now && (
        <>
          <p className="font-bold">
            {dateFmt.format(now)}, {timeFmt.format(now)} WIB
          </p>
          <p className="text-mute">{moonPhase(now)}</p>
        </>
      )}
    </div>
  );
}
