import Link from "next/link";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import PrayerTimesWidget from "./components/PrayerTimesWidget";
import HeroSlideshow from "./components/HeroSlideshow";

const quickLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/leadership-legacy", label: "Leadership & Legacy" },
  { href: "/academics", label: "Academics" },
  { href: "/diploma", label: "Diploma Section" },
  { href: "/alumni", label: "Alumni" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/admissions", label: "Admissions" },
];

const heroStats = [
  { value: "1974", label: "Founded in Maiduguri" },
  { value: "11", label: "General Directors since 1975" },
  { value: "1993", label: "Diploma Section established" },
  { value: "2014", label: "Named Nigeria's best private secondary school" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      <section className="relative overflow-hidden px-4 py-20 text-center sm:px-6 md:py-36">
        <HeroSlideshow />

        <div className="relative z-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A03D] sm:text-sm">
            El-Kanemi College of Islamic Theology
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight text-[#F0EDE8] sm:text-4xl md:text-6xl">
            Fifty Years of Islamic Scholarship,
            <br className="hidden md:block" /> Now Building Tomorrow
          </h1>
          <p className="mx-auto mb-10 max-w-2xl px-2 text-base text-[#F0EDE8]/80 sm:text-lg">
            From nursery through secondary school, and now the Diploma
            Section affiliated with the University of Maiduguri, El-Kanemi
            College has spent over fifty years producing huffaz, scholars,
            and leaders across Nigeria and beyond.
          </p>

          <div className="mb-12 flex flex-col flex-wrap justify-center gap-3 px-4 sm:flex-row sm:gap-4">
            <Link
              href="/admissions"
              className="rounded-full bg-[#C9A03D] px-8 py-3.5 text-center font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90"
            >
              Admissions
            </Link>
            <Link
              href="/our-story"
              className="rounded-full border border-[#F0EDE8]/30 px-8 py-3.5 text-center font-semibold text-[#F0EDE8] transition hover:border-[#F0EDE8]/60"
            >
              Our Story
            </Link>
          </div>

          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-[#C9A03D] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#F0EDE8]/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex justify-center px-4 pb-16 sm:px-6">
        <div className="w-full max-w-md">
          <PrayerTimesWidget />
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-center text-xl font-bold text-[#0F5A42] sm:mb-10 sm:text-2xl md:text-3xl">
          Explore El-Kanemi
        </h2>
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[#C9A03D]/40 bg-[#F0EDE8] px-6 py-3 text-sm font-medium text-[#080C0A] transition-all hover:border-[#C9A03D] hover:bg-[#C9A03D]/10 sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
