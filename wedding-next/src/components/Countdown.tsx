"use client";

import { useEffect, useState } from "react";

const UNITS = [
  { key: "d", label: "Days" },
  { key: "h", label: "Hours" },
  { key: "m", label: "Minutes" },
  { key: "s", label: "Seconds" },
] as const;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Countdown({ target }: { target: string }) {
  // null on the server render, filled in after mount (avoids hydration mismatch)
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setLeft(t - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (left !== null && left <= 0) {
    return <p className="countdown__done">The auspicious moment has arrived – thank you for your blessings</p>;
  }

  const parts = left === null ? null : split(left);
  return (
    <div className="countdown" role="timer" aria-label="Time until the Dhaara Muhurtha">
      {UNITS.map((u) => (
        <div className="countdown__cell" key={u.key}>
          <span className="countdown__num">{parts ? String(parts[u.key]).padStart(2, "0") : "--"}</span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
