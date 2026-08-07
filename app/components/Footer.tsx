import Link from "next/link";
import Image from "next/image";

const aboutLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/leadership-legacy", label: "Leadership & Legacy" },
  { href: "/alumni", label: "Alumni" },
];

const exploreLinks = [
  { href: "/academics", label: "Academics" },
  { href: "/diploma", label: "Diploma Programme" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/admissions", label: "Admissions" },
  { href: "/news-events", label: "News & Events" },
];

// TODO: replace with the real alumni WhatsApp Community invite link once created
const ALUMNI_WHATSAPP_LINK = "https://chat.whatsapp.com/REPLACE_ME";

// TODO: replace all four with real handles once collected from the College
const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com/REPLACE_ME",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/REPLACE_ME",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.55.55.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44 2.53c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.25A3.25 3.25 0 1 1 12 8.75a3.25 3.25 0 0 1 0 6.5ZM17.5 6.5a1.19 1.19 0 1 1-2.38 0 1.19 1.19 0 0 1 2.38 0Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/REPLACE_ME",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M18.9 2H22l-7.5 8.57L23 22h-6.9l-5.4-6.9L4.4 22H1.3l8.06-9.2L1 2h7.06l4.9 6.4L18.9 2Zm-1.2 18h1.7L7.1 4H5.3l12.4 16Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/REPLACE_ME",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.15 5.6 12 5.6 12 5.6s-6.15 0-7.86.46A2.75 2.75 0 0 0 2.2 8.001 28.7 28.7 0 0 0 1.74 12a28.7 28.7 0 0 0 .46 4c.24.98.97 1.7 1.94 1.94C5.85 18.4 12 18.4 12 18.4s6.15 0 7.86-.46a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22.26 12a28.7 28.7 0 0 0-.46-3.999ZM9.98 15.02V8.98L15.4 12l-5.42 3.02Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink px-6 py-12 text-cream/80">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left md:grid-cols-4">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <Image src="/logo.png" alt="El-Kanemi College of Islamic Theology" width={40} height={40} />
          <p className="max-w-xs text-sm text-cream/60">
            El-Kanemi College of Islamic Theology — Maiduguri
          </p>
          
            href={ALUMNI_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/90 transition-colors hover:border-gold hover:text-gold"
          >
            Join Alumni WhatsApp
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="mb-1 text-xs uppercase tracking-widest text-gold">About</h4>
          {aboutLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="mb-1 text-xs uppercase tracking-widest text-gold">Explore</h4>
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-start">
          <h4 className="mb-1 text-xs uppercase tracking-widest text-gold">Contact</h4>
          {/* TODO: replace with real address/phone/email once collected from the College */}
          <p className="text-sm text-cream/60">Maiduguri, Borno State, Nigeria</p>
          <Link href="/contact" className="text-sm text-cream/70 transition-colors hover:text-gold">
            Contact Us
          </Link>
          <div className="mt-2 flex gap-3">
            {socialLinks.map((social) => (
              
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-cream/60 transition-colors hover:text-gold"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-gold/20 pt-6 text-center">
        <p className="text-xs text-cream/50">© 2026 El-Kanemi College of Islamic Theology</p>
        <p className="mt-1 text-xs text-cream/50">
          Proudly designed and developed by Al-Firdaus Technologies — founded by a former student of El-Kanemi College.
        </p>
      </div>
    </footer>
  );
}
