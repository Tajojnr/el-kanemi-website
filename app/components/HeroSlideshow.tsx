"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Swap these for real campus photography saved at these paths under public/
const slides = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg", "/hero-4.jpg"];

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  // Only slides that have actually been shown (or are about to be) get
  // mounted -- this keeps the initial page load down to one image instead
  // of downloading all four up front.
  const [mounted, setMounted] = useState<Set<number>>(new Set([0]));

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % slides.length;
        setMounted((m) => (m.has(next) ? m : new Set(m).add(next)));
        return next;
      });
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {slides.map((src, i) =>
        mounted.has(i) ? (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              quality={40}
              className="scale-105 object-cover blur-[2px]"
            />
          </div>
        ) : null
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080C0A]/85 via-[#080C0A]/70 to-[#080C0A]/90" />
    </div>
  );
}
