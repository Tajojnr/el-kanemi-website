import Link from "next/link";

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
    <nav className="flex flex-wrap gap-4 bg-ink px-6 py-4 text-cream">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="hover:text-gold">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
