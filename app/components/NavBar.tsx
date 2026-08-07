import Link from "next/link";
import Image from "next/image";

// Mobile-first: keep this collapsed behind a menu button on small screens once Design
// delivers the mobile nav pattern. Desktop layout is secondary per the team brief.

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
  return (
    // Fixed + transparent so it floats over whatever's beneath it (hero, page content, etc).
    // bg-ink/30 + backdrop-blur keeps labels legible on both light and dark sections without
    // needing a solid fill — true transparency alone would wash out on the cream pages.
    <nav
      className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-fit -translate-x-1/2
                 items-center gap-1 rounded-full border border-cream/15 bg-ink/30 px-2 py-2 shadow-lg backdrop-blur-md"
    >
      <Link href="/" className="flex-shrink-0 pl-1">
        <Image
          src="/logo.png"
          alt="El-Kanemi College of Islamic Theology"
          width={32}
          height={32}
          priority
          className="h-8 w-8"
        />
      </Link>

      <div className="flex gap-1 overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
    </nav>
  );
}