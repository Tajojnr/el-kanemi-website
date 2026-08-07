import NavBar from "./components/NavBar";
import PrayerTimesWidget from "./components/PrayerTimesWidget";
import Link from "next/link";

const quickLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/academics", label: "Academics" },
  { href: "/alumni", label: "Alumni" },
  { href: "/admissions", label: "Admissions" },
  { href: "/campus-life", label: "Campus Life" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      <section className="relative overflow-hidden px-4 sm:px-6 py-16 md:py-32 text-center">
        <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#C9A03D] font-semibold mb-4">
          El-Kanemi College of Islamic Theology
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-[#0F5A42] mb-6 leading-tight">
          Fifty Years of Islamic Scholarship,
          <br className="hidden md:block" /> Now Building Tomorrow
        </h1>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#080C0A]/80 mb-10 px-2">
          From nursery through secondary, and now a higher institution offering
          diploma-level study affiliated with the University of Maiduguri —
          El-Kanemi College continues a legacy of producing huffaz, scholars,
          and leaders.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
          <Link href="/admissions" className="rounded-full bg-[#0F5A42] px-8 py-3.5 text-white font-semibold hover:bg-[#0c4735] transition-colors text-center">
            Admissions
          </Link>
          <Link href="/our-story" className="rounded-full border-2 border-[#0F5A42] px-8 py-3.5 text-[#0F5A42] font-semibold hover:bg-[#0F5A42]/5 transition-colors text-center">
            Our Story
          </Link>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-16 flex justify-center">
        <div className="w-full max-w-md">
          <PrayerTimesWidget />
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16 bg-white">
        <h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-[#0F5A42] mb-8 sm:mb-10">
          Explore El-Kanemi
        </h2>
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full border border-[#C9A03D]/40 bg-[#F0EDE8] px-6 py-3 text-sm sm:text-base font-medium text-[#080C0A] hover:border-[#C9A03D] hover:bg-[#C9A03D]/10 transition-all">
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      </main>
  );
}

