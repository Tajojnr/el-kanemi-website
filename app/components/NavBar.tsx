"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/leadership-legacy", label: "Leadership & Legacy" },
  { href: "/academics", label: "Academics" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/alumni", label: "Alumni" },
  { href: "/admissions", label: "Admissions" },
  { href: "/news-events", label: "News & Events" },
  { href: "/contact", label: "Contact" },
  { href: "/diploma", label: "Diploma Programme" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-fit -translate-x-1/2
                   items-center gap-1 rounded-full border border-cream/15 bg-ink/30 px-2 py-2 shadow-lg backdrop-blur-md"
      >
        <Link href="/" className="flex-shrink-0 pl-1" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="El-Kanemi College of Islamic Theology"
            width={32}
            height={32}
            priority
            className="h-8 w-8"
          />
        </Link>

        {/* Desktop: full link list */}
        <div className="hidden sm:flex gap-1 overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-4 py-2 text-sm text-cream/90 transition hover:bg-cream/10 hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile: hamburger toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex sm:hidden items-center justify-center rounded-full p-2 text-cream/90 hover:bg-cream/10 hover:text-gold transition"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 z-40 sm:hidden bg-ink/95 backdrop-blur-md flex flex-col items-center justify-center gap-2 px-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="w-full max-w-xs text-center rounded-full px-6 py-3 text-base text-cream/90 transition hover:bg-cream/10 hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
