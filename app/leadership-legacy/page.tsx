"use client";

import NavBar from "../components/NavBar";

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   DATA
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const founder = {
  name: "Malam [Founder's Full Name]",
  title: "Founder, El-Kanemi College of Islamic Theology",
  era: "Est. 1974",
  photoPlaceholder: true,
  quote:
    "He envisioned a school where a child could memorise the Quran, master the Arabic sciences, and still sit the national examinations on equal footing with any student in Nigeria.",
  bio: "In the early 1970s, Maiduguri lacked an institution that could nurture both the Islamic scholar and the modern citizen within the same child. Malam [Founder's Name] changed that. Drawing on his own education in the classical Islamic tradition, he established El-Kanemi College with a handful of students, a clear vision, and an unshakeable belief that faith and formal learning were not in competition â€” they were companions. His name is still spoken with reverence by every generation of alumni.",
};

const pastDirectors = [
  {
    name: "Alhaji [Name]",
    title: "Director, 1st Generation",
    era: "197X â€“ 198X",
    note: "Steered the college through its founding decade, overseeing the construction of the first permanent classrooms and the formalisation of the Hifz programme.",
  },
  {
    name: "Alhaji [Name]",
    title: "Director, 2nd Generation",
    era: "198X â€“ 199X",
    note: "Expanded enrolment to include a primary section and strengthened ties with the Borno State Ministry of Education, earning the college full government recognition.",
  },
  {
    name: "Alhaji [Name]",
    title: "Director, 3rd Generation",
    era: "199X â€“ 200X",
    note: "Oversaw the construction of the secondary school block and introduced the sciences and commerce streams, ensuring graduates could pursue any tertiary pathway.",
  },
  {
    name: "Alhaji [Name]",
    title: "Director, 4th Generation",
    era: "200X â€“ 201X",
    note: "Led the college through a period of significant growth, doubling student enrolment and inaugurating the hostel facilities that serve students from across the North-East.",
  },
];

const currentLeadership = [
  {
    name: "Alhaji [General Director's Full Name]",
    title: "General Director",
    credential: "[Academic & Islamic credentials â€” e.g. PhD, Al-Azhar / BUK]",
    bio: "Under his stewardship, El-Kanemi has entered a new era â€” launching the diploma programme affiliated with the University of Maiduguri and deepening the college's academic partnerships while preserving the founding spirit. He combines decades of administrative experience with a scholar's commitment to the college's Islamic identity.",
    photoPlaceholder: true,
    isGeneral: true,
  },
  {
    name: "Alhaji [Deputy Director's Full Name]",
    title: "Deputy Director",
    credential: "[Academic credentials â€” e.g. MA Islamic Studies, UNIMAID]",
    bio: "The institutional memory of El-Kanemi. The Deputy Director has served the college across multiple roles over [X] years and is the author of the definitive account of the college's history. His daily presence in the school is a living link between the founding generation and the students of today.",
    photoPlaceholder: true,
    isGeneral: false,
  },
];

const legacyStats = [
  { value: "50+", label: "Years of continuous education" },
  { value: "4", label: "Generations of Directors" },
  { value: "1000s", label: "Alumni across Nigeria & beyond" },
  { value: "1", label: "Unbroken founding vision" },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   COMPONENTS
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

/** Square photo placeholder with archival-feel styling */
function PhotoBlock({
  name,
  large = false,
  archival = false,
}: {
  name: string;
  large?: boolean;
  archival?: boolean;
}) {
  const size = large ? "w-full aspect-[3/4]" : "w-full aspect-square";
  return (
    <div
      className={`${size} rounded-2xl flex flex-col items-center justify-center relative overflow-hidden`}
      style={{
        background: archival
          ? "linear-gradient(135deg, #2a2418 0%, #1a150e 100%)"
          : "linear-gradient(135deg, #0F5A42 0%, #0a3d2d 100%)",
      }}
    >
      {/* Grain texture via SVG filter */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" aria-hidden>
        <filter id={`grain-${name.replace(/\s/g, "")}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter={`url(#grain-${name.replace(/\s/g, "")})`}
        />
      </svg>

      {/* Placeholder icon */}
      <svg
        width={large ? "56" : "40"}
        height={large ? "56" : "40"}
        viewBox="0 0 40 40"
        fill="none"
        className="opacity-30 mb-3"
      >
        <circle cx="20" cy="14" r="7" stroke="#F0EDE8" strokeWidth="1.5" />
        <path
          d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14"
          stroke="#F0EDE8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <p
        className="text-[#F0EDE8]/30 text-xs text-center px-4 leading-snug"
        style={{ fontFamily: "serif" }}
      >
        {archival ? "Archival photo" : "Photo"}
        <br />
        {name}
      </p>
    </div>
  );
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   PAGE
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export default function LeadershipLegacyPage() {
  return (
    <main className="min-h-screen bg-[#F0EDE8] font-sans">
      <NavBar />

      {/* â”€â”€ Hero â”€â”€ */}
      <section className="relative bg-[#080C0A] overflow-hidden">
        {/* Decorative Arabic text */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 bottom-0 flex items-center opacity-[0.035] select-none pr-4"
        >
          <span
            className="text-[#C9A03D] font-bold leading-none"
            style={{ fontSize: "clamp(100px, 22vw, 280px)", fontFamily: "serif" }}
          >
            Ù‚ÙŠØ§Ø¯Ø©
          </span>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#C9A03D] to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs sm:text-sm mb-5 font-medium">
            Leadership &amp; Legacy
          </p>
          <h1
            className="text-[#F0EDE8] font-bold leading-tight mb-6 max-w-3xl"
            style={{ fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
          >
            Fifty Years of{" "}
            <span className="text-[#C9A03D]">Steadfast Guardianship</span>
          </h1>
          <p className="text-[#F0EDE8]/65 max-w-2xl text-base sm:text-lg leading-relaxed">
            El-Kanemi College has been shaped by a succession of scholars and administrators who held one thing constant across five decades: the belief that Islamic education and academic excellence belong together.
          </p>

          {/* Legacy stats strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
            {legacyStats.map((s) => (
              <div key={s.label}>
                <p className="text-[#C9A03D] font-bold text-2xl sm:text-3xl">{s.value}</p>
                <p className="text-[#F0EDE8]/45 text-xs mt-1 leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px w-full bg-[#C9A03D]/15" />
      </section>

      {/* â”€â”€ The Founder â”€â”€ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs font-semibold whitespace-nowrap">
              The Founder
            </p>
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
          </div>

          <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start">
            {/* Photo */}
            <div className="w-full md:w-72 flex-shrink-0">
              <PhotoBlock name={founder.name} large archival />
              <p className="text-center text-[#080C0A]/40 text-xs mt-3 italic">
                {founder.era} â€” [Archival photography pending]
              </p>
            </div>

            {/* Text */}
            <div className="flex-1">
              {/* Pull quote */}
              <div className="relative mb-8">
                <span
                  aria-hidden
                  className="absolute -top-4 -left-2 text-[#C9A03D] opacity-20 font-serif leading-none select-none"
                  style={{ fontSize: "5rem" }}
                >
                  "
                </span>
                <blockquote className="relative z-10 text-[#080C0A] text-base sm:text-lg italic leading-relaxed font-medium pl-4 border-l-2 border-[#C9A03D]">
                  {founder.quote}
                </blockquote>
              </div>

              <h2 className="text-[#080C0A] text-xl sm:text-2xl font-bold mb-1">
                {founder.name}
              </h2>
              <p className="text-[#0F5A42] text-sm font-medium mb-5">{founder.title}</p>
              <p className="text-[#080C0A]/65 text-sm sm:text-base leading-relaxed">
                {founder.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ Past Directors â”€â”€ */}
      <section className="bg-[#F0EDE8] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs font-semibold whitespace-nowrap">
              Past Directors
            </p>
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
          </div>

          {/* Vertical timeline on mobile, horizontal on desktop */}
          <div className="relative">
            {/* Connecting spine â€” visible on md+ */}
            <div
              aria-hidden
              className="hidden md:block absolute top-[72px] left-0 right-0 h-px bg-[#C9A03D]/25"
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {pastDirectors.map((d, i) => (
                <div key={d.name} className="flex md:flex-col gap-5 md:gap-0 items-start md:items-center relative">
                  {/* Mobile: vertical connector */}
                  {i < pastDirectors.length - 1 && (
                    <div
                      aria-hidden
                      className="md:hidden absolute left-[19px] top-10 bottom-0 w-px bg-[#C9A03D]/25"
                      style={{ top: "2.5rem" }}
                    />
                  )}

                  {/* Photo + era node */}
                  <div className="flex-shrink-0 md:mb-5 relative">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#0F5A42]/10 border border-[#C9A03D]/40 flex items-center justify-center z-10 relative">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="7" r="3" stroke="#C9A03D" strokeWidth="1.4" />
                        <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="#C9A03D" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 md:flex-none md:w-full">
                    <div className="rounded-2xl bg-white shadow-sm p-5 md:mt-0">
                      <p className="text-[#C9A03D] text-xs font-semibold tracking-wider mb-1">
                        {d.era}
                      </p>
                      <h3 className="text-[#080C0A] font-bold text-sm sm:text-base mb-0.5">
                        {d.name}
                      </h3>
                      <p className="text-[#0F5A42] text-xs font-medium mb-3">{d.title}</p>
                      <p className="text-[#080C0A]/60 text-xs sm:text-sm leading-relaxed">
                        {d.note}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-[#080C0A]/35 text-xs mt-10 italic">
            Names, dates, and archival photographs will be sourced from the Deputy Director's personal records and the college archives.
          </p>
        </div>
      </section>

      {/* â”€â”€ Current Leadership â”€â”€ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs font-semibold whitespace-nowrap">
              Current Leadership
            </p>
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
          </div>

          <div className="flex flex-col gap-10">
            {currentLeadership.map((leader) => (
              <div
                key={leader.name}
                className={`rounded-2xl overflow-hidden flex flex-col sm:flex-row shadow-sm ${
                  leader.isGeneral
                    ? "bg-[#080C0A]"
                    : "bg-[#F0EDE8]"
                }`}
              >
                {/* Photo column */}
                <div className="sm:w-56 md:w-64 flex-shrink-0 p-5 sm:p-6">
                  <PhotoBlock name={leader.name} large={false} archival={false} />
                </div>

                {/* Content */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
                  {leader.isGeneral && (
                    <span className="inline-block mb-4 text-[#C9A03D] bg-[#C9A03D]/10 border border-[#C9A03D]/30 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full w-fit">
                      Current Leadership
                    </span>
                  )}
                  <h3
                    className={`font-bold text-xl sm:text-2xl mb-1 ${
                      leader.isGeneral ? "text-[#F0EDE8]" : "text-[#080C0A]"
                    }`}
                  >
                    {leader.name}
                  </h3>
                  <p
                    className={`text-sm font-semibold mb-1 ${
                      leader.isGeneral ? "text-[#C9A03D]" : "text-[#0F5A42]"
                    }`}
                  >
                    {leader.title}
                  </p>
                  <p
                    className={`text-xs mb-5 ${
                      leader.isGeneral ? "text-[#F0EDE8]/40" : "text-[#080C0A]/40"
                    }`}
                  >
                    {leader.credential}
                  </p>

                  {/* Thin divider */}
                  <div
                    className={`h-px mb-5 ${
                      leader.isGeneral ? "bg-[#F0EDE8]/10" : "bg-[#080C0A]/10"
                    }`}
                  />

                  <p
                    className={`text-sm leading-relaxed ${
                      leader.isGeneral ? "text-[#F0EDE8]/65" : "text-[#080C0A]/65"
                    }`}
                  >
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ Values banner â”€â”€ */}
      <section className="bg-[#0F5A42] py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-[#C9A03D] tracking-[0.2em] uppercase text-xs font-semibold mb-3">
              What They Passed Down
            </p>
            <h2 className="text-[#F0EDE8] text-2xl sm:text-3xl font-bold">
              The Values That Outlast Any Title
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                arabic: "Ø£Ù…Ø§Ù†Ø©",
                english: "Amanah",
                meaning: "Trustworthiness",
                desc: "Every director has treated the institution as a trust â€” not their own achievement, but a responsibility held on behalf of the community and the generation yet to come.",
              },
              {
                arabic: "Ø¹Ù„Ù…",
                english: "Ilm",
                meaning: "Knowledge",
                desc: "The college has never separated worldly learning from Islamic scholarship. This integration was the founder's original insight and remains the compass of every leader after him.",
              },
              {
                arabic: "ØµØ¨Ø±",
                english: "Sabr",
                meaning: "Perseverance",
                desc: "Through security challenges, funding shortfalls, and a changing educational landscape, El-Kanemi's leadership has kept the institution open and its mission undiluted.",
              },
            ].map((v) => (
              <div key={v.english} className="rounded-2xl bg-white/10 p-7 text-center">
                <p
                  className="text-[#C9A03D] font-bold mb-1"
                  style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", fontFamily: "serif" }}
                >
                  {v.arabic}
                </p>
                <p className="text-[#F0EDE8] font-semibold text-sm tracking-wider uppercase mb-0.5">
                  {v.english}
                </p>
                <p className="text-[#F0EDE8]/45 text-xs mb-4 italic">{v.meaning}</p>
                <div className="h-px bg-[#F0EDE8]/15 mb-4" />
                <p className="text-[#F0EDE8]/65 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ CTA â”€â”€ */}
      <section className="bg-[#080C0A] py-16 sm:py-20 text-center relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.03] select-none"
        >
          <span
            className="text-[#C9A03D] font-bold"
            style={{ fontSize: "clamp(80px, 18vw, 200px)", fontFamily: "serif" }}
          >
            Ø¥Ø±Ø«
          </span>
        </div>
        <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-6">
          <p className="text-[#C9A03D] tracking-widest uppercase text-xs font-semibold mb-4">
            Continue the Story
          </p>
          <h2 className="text-[#F0EDE8] text-2xl sm:text-3xl font-bold mb-5 leading-snug">
            Every Student Enrolled Is Part of This Legacy
          </h2>
          <p className="text-[#F0EDE8]/55 text-sm sm:text-base leading-relaxed mb-8">
            The people who built El-Kanemi did so for the children of this community. Enrol your child, or learn about our history, and become part of something that will outlast all of us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/our-story"
              className="inline-block bg-[#C9A03D] text-[#080C0A] font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-[#d4aa47] transition-colors"
            >
              Read Our Full Story
            </a>
            <a
              href="/admissions"
              className="inline-block border border-[#F0EDE8]/25 text-[#F0EDE8] font-semibold text-sm px-8 py-3.5 rounded-full hover:border-[#C9A03D] hover:text-[#C9A03D] transition-colors"
            >
              Admissions
            </a>
          </div>
        </div>
      </section>

      {/* â”€â”€ Footer â”€â”€ */}
      </main>
  );
}
