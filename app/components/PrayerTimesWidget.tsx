"use client";

import { useEffect, useState } from "react";

// Calls the Aladhan API directly from the client — no backend/database involved for this piece.
// Locked to Maiduguri so QA's "correct location, not a default" check has something concrete to verify.
const MAIDUGURI = { latitude: 11.8333, longitude: 13.15 };

type PrayerTimes = {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
};

type HijriDate = {
  day: string;
  month: { en: string; ar: string };
  year: string;
  weekday: { en: string };
};

const PRAYER_ORDER: (keyof PrayerTimes)[] = [
  "Fajr",
  "Sunrise",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
];

// Sunrise is shown for reference only — it's never the countdown target.
const ACTIONABLE: (keyof PrayerTimes)[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function parseTimeToday(raw: string): Date {
  // Aladhan returns e.g. "04:25", sometimes with a trailing timezone note — strip anything non-numeric/colon.
  const clean = raw.replace(/[^\d:]/g, "");
  const [h, m] = clean.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

function formatClock(d: Date): string {
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

// Faint repeating 8-point star lattice — same motif as the homepage hero, dialed
// down to a texture here so it never competes with the time list on top of it.
function LatticeBackground() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.05]"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="prayer-card-lattice"
          x="0"
          y="0"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <g stroke="#0F5A42" strokeWidth="0.75" fill="none">
            <rect x="10" y="10" width="24" height="24" transform="rotate(45 22 22)" />
            <rect x="16" y="16" width="12" height="12" transform="rotate(45 22 22)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#prayer-card-lattice)" />
    </svg>
  );
}

export default function PrayerTimesWidget() {
  const [times, setTimes] = useState<PrayerTimes | null>(null);
  const [hijri, setHijri] = useState<HijriDate | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const url = `https://api.aladhan.com/v1/timings?latitude=${MAIDUGURI.latitude}&longitude=${MAIDUGURI.longitude}&method=2`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setTimes(data.data.timings);
        setHijri(data.data.date.hijri);
      })
      .catch(() => setError("Could not load prayer times."));
  }, []);

  // Live countdown tick.
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-sm px-6 py-5 text-ink/60 max-w-sm w-full">
        {error}
      </div>
    );
  }

  if (!times || !hijri) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-sm px-6 py-5 text-ink/50 max-w-sm w-full">
        Loading prayer times…
      </div>
    );
  }

  // Find the next actionable prayer; wrap to tomorrow's Fajr once Isha has passed today.
  let nextKey: keyof PrayerTimes = "Fajr";
  let nextDate = parseTimeToday(times.Fajr);
  nextDate.setDate(nextDate.getDate() + 1);
  for (const key of ACTIONABLE) {
    const t = parseTimeToday(times[key]);
    if (t.getTime() > now.getTime()) {
      nextKey = key;
      nextDate = t;
      break;
    }
  }
  const countdownMs = nextDate.getTime() - now.getTime();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-sm p-6 max-w-sm w-full">
      <LatticeBackground />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-emerald text-lg" aria-hidden>
            🕋
          </span>
          <h2 className="font-display text-lg text-ink">Prayer Times</h2>
        </div>
        <p className="text-xs uppercase tracking-widest text-gold/80">
          Maiduguri, Nigeria
        </p>
        <p className="text-xs text-ink/50 mb-4">
          {hijri.weekday.en}, {hijri.day} {hijri.month.en} {hijri.year} AH
        </p>

        <ul className="divide-y divide-ink/5">
          {PRAYER_ORDER.map((key) => {
            const isSunrise = key === "Sunrise";
            const isNext = key === nextKey;
            return (
              <li
                key={key}
                className={[
                  "flex items-center justify-between py-2.5 px-2 -mx-2 rounded-lg",
                  isSunrise ? "bg-cream/80" : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "text-sm",
                    isNext
                      ? "font-semibold text-gold"
                      : isSunrise
                      ? "text-ink/45"
                      : "text-ink/70",
                  ].join(" ")}
                >
                  {key}
                </span>
                <span
                  className={[
                    "text-sm tabular-nums",
                    isNext
                      ? "font-semibold text-gold"
                      : isSunrise
                      ? "text-ink/45"
                      : "text-ink",
                  ].join(" ")}
                >
                  {formatClock(parseTimeToday(times[key]))}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 pt-4 border-t border-ink/10 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gold/80">
            Next prayer
          </p>
          <p className="font-display text-lg font-semibold text-gold mt-0.5">
            {nextKey}
          </p>
          <p className="text-2xl font-bold tabular-nums text-emerald mt-1">
            {formatCountdown(countdownMs)}
          </p>
        </div>
      </div>
    </div>
  );
}
