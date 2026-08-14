"use client";
import Image from "next/image";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const founder = {
  name: "Alhaji Muhammad Arif Zabadneh",
  title: "Founder, El-Kanemi College of Islamic Theology",
  era: "Est. 1974",
  vision:
    "The College was founded to fulfil a bequest from the founder's father, Sheikh Abdul-Latif Zabadneh, a Syrian-born Islamic preacher who settled in Nigeria to spread Islam and the Arabic language. His instruction to his son was simple: establish an Islamic school to carry that call forward.",
  bio: "Alhaji Muhammad Arif Zabadneh founded El-Kanemi College in Maiduguri in 1974; it was officially opened in 1975 by General Muhammad Buhari, then Governor of Nigeria's North-Eastern Region, who would later serve as the nation's President. A successful businessman, Alhaji Muhammad Arif personally financed the College from its founding until it reached thirty years of age and became self-sufficient. He continues, to this day, to be the sole financial supporter of the College's orphan care section, established for children who lost parents and relatives in the region's conflict with Boko Haram. His name is still spoken with reverence by every generation of alumni.",
};

// Full Director-General lineage, 1975 – present
const directorGeneral = [
  {
    name: "Sheikh Engineer Ma'mun al-Juwayjati",
    era: "1975 – 1976",
    note: "Arrived from Damascus in 1974 to complete the College's construction; served as its first Director, briefly, before returning to Syria.",
  },
  {
    name: "Professor Dr. Ahmad Khan",
    era: "Following Sheikh Ma'mun's first term",
    note: "Pakistani academic who took the reins with Sheikh Ma'mun serving as his deputy.",
  },
  {
    name: "Dr. Nafis al-Din al-Siddiq",
    era: "Brief tenure, before 1978",
    note: "Pakistani academic; moved on to Maiduguri University after a short period, with Sheikh Muwaffaq al-Jaza'iri serving as assistant and teacher throughout.",
  },
  {
    name: "Sheikh Muwaffaq al-Jaza'iri",
    era: "1978 – 1980",
    note: "",
  },
  {
    name: "Sheikh Jamal al-Din al-Shuqayr",
    era: "1980 – 1983",
    note: "Oversaw the founding of El-Kanemi Primary School before returning to Damascus.",
  },
  {
    name: "Sheikh Nizar al-Halabi",
    era: "1984 – 1985",
    note: "First of two terms leading the College. May Allah have mercy on him.",
  },
  {
    name: "Sheikh Engineer Ma'mun al-Juwayjati",
    era: "1985 – 1990",
    note: "Returned for a second term. Expanded the Primary School (completed 1989), expanded the College further in 1990, and began construction of Abdul-Latif Mosque on campus.",
  },
  {
    name: "Sheikh Nizar al-Halabi",
    era: "1990 – 1991",
    note: "Second term. Sheikh Zakariya jimoh served as deputy Director-General in 1991.",
  },
  {
    name: "Sheikh Dr. Mu'ayyad al-Rashid",
    era: "1992 – 2003",
    note: "Founded the Diploma Section and the Girls' Secondary Section (both 1993), and the Educational Center for Teaching Mothers (2001).",
  },
  {
    name: "Dr. Muhammad Sani Idris al-Blatori",
    era: "2003 – 2024",
    note: "The College's first Nigerian Director-General, and its longest-serving. Oversaw major infrastructure growth and El-Kanemi's 2014 recognition as Nigeria's best private secondary school.",
  },
  {
    name: "Sheikh Judge Zubair Muhammad Wasagu",
    era: "2024 – present",
    note: "The College's current Director-General — and himself a graduate of El-Kanemi's founding Cohort 1, 1981.",
  },
];

// Directors with detailed biographical records
const featuredDirectors = [
  {
    name: "Sheikh Engineer Ma'mun al-Juwayjati",
    years: "Director, 1975–76 and 1985–90",
    bio: "Born in Damascus in 1946, Sheikh Ma'mun trained as an architectural engineer, graduating from Damascus University in 1967, while pursuing Shari'ah studies alongside his father, Sheikh Arif al-Juwayjati, a noted Hanafi jurist. He came to Nigeria in 1974 at the request of the College's founder, who was seeking a religious engineer to build the school. He personally completed the College's original construction, served briefly as its first Director, and returned a second time in 1985 for a five-year term, during which he expanded the Primary School, grew the campus further, and began construction of the Abdul-Latif Mosque. He now serves as imam of al-Hussein Congregational Mosque in Damascus, where he continues to teach Shari'ah sciences.",
    photo: "/directors/juwayjati.png",
  },
  {
    name: "Sheikh Dr. Mu'ayyad Mahmud al-Rashid",
    years: "Director, 1992–2003",
    bio: "Born in Fiq, in the Syrian Golan Heights, in 1963, his family was displaced when Fiq fell in 1967. He studied in Aleppo, Damascus, and Saudi Arabia, trained at Al-Furqan Institute for Shari'ah Studies, and completed a university degree and postgraduate diploma at Damascus University in 1987. He arrived in Jos, Nigeria in 1988 to direct Al-Iman School, before moving to Maiduguri in 1992 to lead El-Kanemi College. During his eleven years as Director, he founded the Diploma Section, the Girls' Secondary Section, and the Educational Center for Teaching Mothers, reformed the College's Arabic curriculum, and co-authored Arabic textbooks still used in Islamic schools today.",
    photo: "/directors/rashid.png",
  },
  {
    name: "Dr. Muhammad Sani Idris al-Blatori",
    years: "Director, 2003–2024",
    bio: "Born in Inguru, Yobe State, in 1970, Dr. Muhammad Sani Idris, known by his birthplace as al-Blatori, is himself an El-Kanemi graduate, going on to earn further degrees in Niger, Maiduguri, and Keffi before completing a doctorate in Islamic Studies in 2017. He became the College's first Nigerian Director-General in 2003, serving until 2024. He has the longest tenure in its history, and later serving as Commissioner for Education, Yobe State. Under his leadership the College grew to over 250 classrooms, added new laboratories, computer centers, and dormitories, and was named Nigeria's best private secondary school in 2014, having also won the Desert Herald prize for NECO administration three years running (2012–2014). His tenure drew visits from prominent figures including the Sultan of Kano and the Sultan of Muslims in Nigeria, Abubakar Sa'ad, and saw satellite schools founded in Kwara, Nasarawa, Borno, Katsina, and Sokoto States.",
    photo: "/directors/sani.png",
  },
];

const currentLeadership = [
  {
    name: "Sheikh Judge Zubair Muhammad Wasagu",
    title: "General Director",
    credential: "In office since 2024",
    bio: "The current and eleventh Director-General in the College's history and fittingly, the College's own top graduate, having led Cohort 1 to a distinction in 1981. His tenure continues a lineage of leadership stretching back to the College's founding in 1975.",
    isGeneral: true,
    photo: "/directors/zubair.jpg",
  },
  {
    name: "Dr. Zakariya Jimoh",
    title: "Deputy Director",
    credential: "Serving El-Kanemi College since 1991",
    bio: "The institutional memory of El-Kanemi. Dr. Zakariya Jimoh has served the college across multiple decades including as Deputy Director-General as early as 1991. And he is the author of the definitive account of the college's history. His daily presence in the school is a living link between the founding generation and the students of today.",
    isGeneral: false,
    photo: null,
  },
];

const legacyStats = [
  { value: "50+", label: "Years of continuous education" },
  { value: "11", label: "Directors-General since founding" },
  { value: "1000s", label: "Alumni across Nigeria & beyond" },
  { value: "1", label: "Unbroken founding vision" },
];

/* ─────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────── */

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
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" aria-hidden>
        <filter id={`grain-${name.replace(/\s/g, "")}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${name.replace(/\s/g, "")})`} />
      </svg>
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

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */

export default function LeadershipLegacyPage() {
  return (
    <main className="min-h-screen bg-[#F0EDE8] font-sans">
      <NavBar />

      {/* ── Hero ── */}
      <section className="relative bg-[#080C0A] overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 bottom-0 flex items-center opacity-[0.035] select-none pr-4"
        >
          <span
            className="text-[#C9A03D] font-bold leading-none"
            style={{ fontSize: "clamp(100px, 22vw, 280px)", fontFamily: "serif" }}
          >
            قيادة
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
            El-Kanemi College has been shaped by eleven Directors-General across five decades, united by one belief: that Islamic education and academic excellence belong together.
          </p>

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

      {/* ── The Founder ── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs font-semibold whitespace-nowrap">
              The Founder
            </p>
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
          </div>

          <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start">
            <div className="w-full md:w-72 flex-shrink-0">
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#1a150e]">
                <Image
                  src="/founder.png"
                  alt={founder.name}
                  fill
                  sizes="(min-width: 768px) 288px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
              <p className="text-center text-[#080C0A]/40 text-xs mt-3 italic">
                {founder.era}
              </p>
            </div>

            <div className="flex-1">
              <div className="relative mb-8 pl-4 border-l-2 border-[#C9A03D]">
                <p className="text-[#080C0A]/70 text-xs uppercase tracking-widest font-semibold mb-2">
                  The founding vision
                </p>
                <p className="text-[#080C0A] text-base sm:text-lg italic leading-relaxed font-medium">
                  {founder.vision}
                </p>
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

      {/* ── Director-General Timeline ── */}
      <section className="bg-[#F0EDE8] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs font-semibold whitespace-nowrap">
              Directors-General, 1975 – Present
            </p>
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute left-4 top-0 h-full w-px bg-[#C9A03D]/30 sm:left-1/2 sm:-translate-x-1/2"
            />
            <ol className="space-y-9 sm:space-y-11">
              {directorGeneral.map((d, i) => (
                <li
                  key={d.name + d.era}
                  className="relative pl-12 sm:grid sm:grid-cols-2 sm:gap-10 sm:pl-0"
                >
                  <div
                    aria-hidden
                    className="absolute left-2.5 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#C9A03D] bg-white sm:left-1/2"
                  />
                  <div
                    className={
                      i % 2 === 0
                        ? "sm:col-start-1 sm:pr-10 sm:text-right"
                        : "sm:col-start-2 sm:pl-10"
                    }
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A03D]">
                      {d.era}
                    </p>
                    <h3 className="mt-1 font-serif text-lg text-[#080C0A]">
                      {d.name}
                    </h3>
                    {d.note && (
                      <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                        {d.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Featured Directors: three full profiles ── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs font-semibold whitespace-nowrap">
              Those Who Shaped the College
            </p>
            <div className="h-px flex-1 bg-[#C9A03D]/25" />
          </div>

          <div className="flex flex-col gap-10">
            {featuredDirectors.map((d, i) => (
              <div
                key={d.name}
                className="rounded-2xl overflow-hidden flex flex-col sm:flex-row shadow-sm bg-[#F0EDE8]"
              >
                <div className="sm:w-56 md:w-64 flex-shrink-0 p-5 sm:p-6">
                  {d.photo ? (
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#1a150e]">
                      <Image
                        src={d.photo}
                        alt={d.name}
                        fill
                        sizes="(min-width: 768px) 256px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <PhotoBlock name={d.name} large={false} archival />
                  )}
                </div>
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
                  <h3 className="text-[#080C0A] font-bold text-xl sm:text-2xl mb-1">
                    {d.name}
                  </h3>
                  <p className="text-[#0F5A42] text-sm font-semibold mb-5">{d.years}</p>
                  <div className="h-px bg-[#080C0A]/10 mb-5" />
                  <p className="text-[#080C0A]/65 text-sm leading-relaxed">{d.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Current Leadership ── */}
      <section className="bg-[#F0EDE8] py-16 sm:py-24">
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
                  leader.isGeneral ? "bg-[#080C0A]" : "bg-white"
                }`}
              >
                <div className="sm:w-56 md:w-64 flex-shrink-0 p-5 sm:p-6">
                  {leader.photo ? (
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#1a150e]">
                      <Image
                        src={leader.photo}
                        alt={leader.name}
                        fill
                        sizes="(min-width: 768px) 256px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <PhotoBlock name={leader.name} large={false} archival={false} />
                  )}
                </div>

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

      {/* ── Values banner ── */}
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
                arabic: "أمانة",
                english: "Amanah",
                meaning: "Trustworthiness",
                desc: "Every director has treated the institution as a trust — not their own achievement, but a responsibility held on behalf of the community and the generation yet to come.",
              },
              {
                arabic: "علم",
                english: "Ilm",
                meaning: "Knowledge",
                desc: "The college has never separated worldly learning from Islamic scholarship. This integration was the founder's original insight and remains the compass of every leader after him.",
              },
              {
                arabic: "صبر",
                english: "Sabr",
                meaning: "Perseverance",
                desc: "Through eleven changes of leadership and a changing educational landscape, El-Kanemi's leadership has kept the institution open and its mission undiluted.",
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

      {/* ── CTA ── */}
      <section className="bg-[#080C0A] py-16 sm:py-20 text-center relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.03] select-none"
        >
          <span
            className="text-[#C9A03D] font-bold"
            style={{ fontSize: "clamp(80px, 18vw, 200px)", fontFamily: "serif" }}
          >
            إرث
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

      <Footer />
    </main>
  );
}