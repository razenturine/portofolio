"use client";
import { useEffect, useState } from "react";

const PHASES = [
  "New moon", "Waxing crescent", "First quarter", "Waxing gibbous",
  "Full moon", "Waning gibbous", "Last quarter", "Waning crescent",
];
const CYCLE = 29.530588853;

function moonPhase(d: Date) {
  const days = (d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  const age = ((days % CYCLE) + CYCLE) % CYCLE;
  return PHASES[Math.floor((age / CYCLE) * 8 + 0.5) % 8];
}

const tz = "Asia/Jakarta";
const dateFmt = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "2-digit", month: "short" });
const timeFmt = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false });

export default function HUD() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-[3.75rem] border-l-4 border-ice pl-3 text-sm leading-5 text-ivory" aria-hidden={!now}>
      {now && (
        <>
          <p className="font-bold">{dateFmt.format(now)}, {timeFmt.format(now)} WIB</p>
          <p>{moonPhase(now)}</p>
        </>
      )}
    </div>
  );
}
