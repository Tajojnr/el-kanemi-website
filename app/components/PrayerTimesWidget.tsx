"use client";

import { useEffect, useState } from "react";

// Calls the Aladhan API directly from the client — no backend/database involved for this piece.
// Locked to Maiduguri so QA's "correct location, not a default" check has something concrete to verify.
const MAIDUGURI = { latitude: 11.8333, longitude: 13.15 };

type PrayerTimes = {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Sunrise: string;
};

export default function PrayerTimesWidget() {
  const [times, setTimes] = useState<PrayerTimes | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = `https://api.aladhan.com/v1/timings?latitude=${MAIDUGURI.latitude}&longitude=${MAIDUGURI.longitude}&method=2`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setTimes(data.data.timings))
      .catch(() => setError("Could not load prayer times."));
  }, []);

  // TODO(design): swap this list layout for the six-times + countdown visual once delivered.
  if (error) return <p className="text-ink/60">{error}</p>;
  if (!times) return <p className="text-ink/60">Loading prayer times…</p>;

  return (
    <div className="rounded-lg border border-emerald/20 bg-cream p-4">
      <h2 className="font-display text-lg text-emerald">Maiduguri Prayer Times</h2>
      <ul className="mt-2 space-y-1 text-sm text-ink">
        <li>Fajr: {times.Fajr}</li>
        <li>Sunrise: {times.Sunrise}</li>
        <li>Dhuhr: {times.Dhuhr}</li>
        <li>Asr: {times.Asr}</li>
        <li>Maghrib: {times.Maghrib}</li>
        <li>Isha: {times.Isha}</li>
      </ul>
    </div>
  );
}
