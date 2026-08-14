"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

// ═══════════════════════════════════════════════════════════════
// METADATA - For SEO and Social Sharing
// ═══════════════════════════════════════════════════════════════
// NOTE: Since this is a "use client" component, we need to handle metadata differently.
// Create a separate file called "layout.js" or add metadata via Next.js Head component.

// For now, we'll add it via next/head since this is a client component:
import Head from "next/head";

// ═══════════════════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════════════════
const CAROUSEL_INTERVAL = 6000;
const CAROUSEL_TRANSITION = 1000;

const PAGE_METADATA = {
  title: "Academic Programmes | El Kanemi College, Maiduguri",
  description: "Islamic education from nursery to secondary school. Hifzul Quran memorisation, Arabic studies, and Nigerian national curriculum. WAEC, NECO, and JAMB preparation in Maiduguri, Borno State.",
  keywords: "El Kanemi College, Islamic school Nigeria, Hifz programme, Arabic studies, Quranic memorisation, WAEC preparation, NECO, Islamic education Maiduguri, Borno State schools, nursery to secondary school",
  ogImage: "/og-academics.jpg", // Make sure this image exists in /public
  url: "https://elkanemicollege.edu.ng/academics", // Replace with your actual domain
};

const heroSlides = [
  { src: "/slide1.jpg", alt: "El Kanemi College main campus building and entrance" },
  { src: "/slide2.jpg", alt: "Students engaged in Islamic studies classroom" },
  { src: "/slide3.jpg", alt: "Modern science laboratory facilities" },
  { src: "/slide4.jpg", alt: "Quran memorisation session with students and teacher" },
  { src: "/slide5.jpg", alt: "Secondary school graduation ceremony celebration" },
];

const sections = [
  {
    level: "Nursery & Early Years",
    arabic: "مرحلة الروضة",
    age: "Ages 3 to 5",
    color: "from-[#0F5A42]/10 to-[#0F5A42]/5",
    accent: "#0F5A42",
    icon: (
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 32 32" 
        fill="none"
        role="img"
        aria-label="Nursery and Early Years icon"
      >
        <title>Nursery and Early Years</title>
        <circle cx="16" cy="10" r="5" stroke="#0F5A42" strokeWidth="1.8" />
        <path d="M6 26c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#0F5A42" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    description:
      "The foundation of a lifelong love for learning and faith. Our nursery environment is designed to awaken curiosity in young minds through structured play, early Arabic letters, Quranic recitation, and the gentle rhythms of Islamic daily life.",
    subjects: [
      "Quranic Recitation & Tajweed Basics",
      "Arabic Alphabet & Phonics",
      "Islamic Manners & Etiquette",
      "English Language Foundation",
      "Mathematics & Numeracy",
      "Creative Arts & Play",
    ],
  },
  {
    level: "Primary School",
    arabic: "المرحلة الابتدائية",
    age: "Primary 1 to 6",
    color: "from-[#C9A03D]/10 to-[#C9A03D]/5",
    accent: "#C9A03D",
    icon: (
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 32 32" 
        fill="none"
        role="img"
        aria-label="Primary School icon"
      >
        <title>Primary School</title>
        <rect x="5" y="7" width="22" height="18" rx="2" stroke="#C9A03D" strokeWidth="1.8" />
        <path d="M5 12h22" stroke="#C9A03D" strokeWidth="1.8" />
        <path d="M11 7V5M21 7V5" stroke="#C9A03D" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M10 17h5M10 21h8" stroke="#C9A03D" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    description:
      "Where knowledge takes root. Our primary programme blends the Nigerian national curriculum with a robust Islamic and Arabic studies track, ensuring students excel in both secular subjects and their religious identity.",
    subjects: [
      "Hifzul Quran (Quranic Memorisation)",
      "Arabic Language & Grammar",
      "Islamic Studies & Fiqh",
      "English Language & Literature",
      "Mathematics & Basic Sciences",
      "Social Studies & Civic Education",
      "Hausa Language",
    ],
  },
  {
    level: "Secondary School",
    arabic: "المرحلة الثانوية",
    age: "JSS 1 to SSS 3",
    color: "from-[#080C0A]/8 to-[#080C0A]/3",
    accent: "#080C0A",
    icon: (
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 32 32" 
        fill="none"
        role="img"
        aria-label="Secondary School icon"
      >
        <title>Secondary School</title>
        <path d="M16 4L4 10l12 6 12-6-12-6z" stroke="#080C0A" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M4 10v8M28 10v8" stroke="#080C0A" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 18.5c0 3.866 3.582 7 8 7s8-3.134 8-7" stroke="#080C0A" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    description:
      "Six years of rigorous scholarship. Our secondary school prepares students for WAEC/NECO examinations while deepening their mastery of Islamic sciences, producing graduates who are equally at home in university lecture halls and the masjid.",
    subjects: [
      "Advanced Arabic Language & Literature",
      "Islamic Studies, Tafsir & Hadith",
      "Continued Hifz Programme (for enrolled students)",
      "English Language & Literature",
      "Mathematics & Further Mathematics",
      "Physics, Chemistry & Biology",
      "Economics & Commerce",
      "Government & Civic Education",
    ],
  },
];

const hifzHighlights = [
  {
    stat: "50+",
    label: "Years of Quranic Education",
  },
  {
    stat: "Huffaz",
    label: "Graduates who completed full memorisation",
  },
  {
    stat: "Integrated",
    label: "Hifz woven into every school level",
  },
];

export default function AcademicsPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // ═══════════════════════════════════════════════════════════════
  // Carousel auto-advance
  // ═══════════════════════════════════════════════════════════════
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, CAROUSEL_INTERVAL);

    return () => clearInterval(interval);
  }, [isPaused]);

  // ═══════════════════════════════════════════════════════════════
  // Keyboard navigation
  // ═══════════════════════════════════════════════════════════════
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      } else if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % heroSlides.length);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* SEO METADATA - Added here for client components */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <Head>
        {/* Primary Meta Tags */}
        <title>{PAGE_METADATA.title}</title>
        <meta name="title" content={PAGE_METADATA.title} />
        <meta name="description" content={PAGE_METADATA.description} />
        <meta name="keywords" content={PAGE_METADATA.keywords} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={PAGE_METADATA.url} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_METADATA.url} />
        <meta property="og:title" content={PAGE_METADATA.title} />
        <meta property="og:description" content={PAGE_METADATA.description} />
        <meta property="og:image" content={PAGE_METADATA.ogImage} />
        <meta property="og:site_name" content="El Kanemi College" />
        <meta property="og:locale" content="en_NG" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={PAGE_METADATA.url} />
        <meta name="twitter:title" content={PAGE_METADATA.title} />
        <meta name="twitter:description" content={PAGE_METADATA.description} />
        <meta name="twitter:image" content={PAGE_METADATA.ogImage} />

        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="author" content="El Kanemi College" />
        
        {/* Geo Targeting */}
        <meta name="geo.region" content="NG-BO" />
        <meta name="geo.placename" content="Maiduguri" />
        <meta name="geo.position" content="11.8333;13.1500" />
        <meta name="ICBM" content="11.8333, 13.1500" />

        {/* Mobile Optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0F5A42" />

        {/* Structured Data - School Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "El Kanemi College",
              "description": PAGE_METADATA.description,
              "url": PAGE_METADATA.url,
              "logo": "https://elkanemicollege.edu.ng/logo.png",
              "image": PAGE_METADATA.ogImage,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Shehu Laminu Way",
                "addressLocality": "Maiduguri",
                "addressRegion": "Borno State",
                "postalCode": "600001",
                "addressCountry": "NG"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "11.8333",
                "longitude": "13.1500"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+234-XXX-XXX-XXXX",
                "contactType": "Admissions",
                "areaServed": "NG",
                "availableLanguage": ["en", "ar", "ha"]
              },
              "sameAs": [
                "https://facebook.com/elkanemicollege",
                "https://twitter.com/elkanemicollege",
                "https://instagram.com/elkanemicollege"
              ],
              "foundingDate": "1974",
              "alumni": {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Secondary School Certificate"
              }
            })
          }}
        />

        {/* Structured Data - Breadcrumb */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://elkanemicollege.edu.ng"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Academic Programmes",
                  "item": PAGE_METADATA.url
                }
              ]
            })
          }}
        />
      </Head>

      <main className="min-h-screen bg-[#F0EDE8] font-sans">
        <NavBar />

        {/* ══════════════════════════════════════════════════════════ */}
        {/* Hero Section with Carousel */}
        {/* ══════════════════════════════════════════════════════════ */}
        <section className="relative bg-[#080C0A] overflow-hidden" aria-label="Hero carousel">
          {/* Rotating background slideshow */}
          <div className="absolute inset-0" aria-hidden="true">
            {heroSlides.map((slide, i) => (
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                loading={i <= 1 ? "eager" : "lazy"}
                quality={85}
                sizes="100vw"
                className={`object-cover transition-opacity ease-in-out ${
                  i === activeSlide ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDuration: `${CAROUSEL_TRANSITION}ms` }}
              />
            ))}
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#080C0A]/80 backdrop-blur-sm" />
          </div>

          {/* Carousel controls */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
            <button
              onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
              aria-label="Previous slide"
              className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A03D]"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 4L6 10l6 6" stroke="#F0EDE8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
              className="bg-white/20 hover:bg-white/40 px-4 py-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A03D] text-[#F0EDE8] text-sm font-medium"
            >
              {isPaused ? '▶ Play' : '⏸ Pause'}
            </button>

            <button
              onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
              aria-label="Next slide"
              className="bg-white/20 hover:bg-white/40 p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A03D]"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 4l6 6-6 6" stroke="#F0EDE8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 flex gap-2" role="tablist" aria-label="Slide navigation">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                role="tab"
                aria-selected={i === activeSlide}
                className={`h-2 rounded-full transition-all ${
                  i === activeSlide 
                    ? 'w-8 bg-[#C9A03D]' 
                    : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {/* Arabic calligraphy watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05] select-none"
          >
            <span
              className="text-[#F0EDE8] font-bold leading-none"
              style={{ fontSize: "clamp(120px, 30vw, 320px)", fontFamily: "serif" }}
            >
              علم
            </span>
          </div>

          {/* Decorative top border */}
          <div className="relative h-1 w-full bg-gradient-to-r from-transparent via-[#C9A03D] to-transparent" />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
            <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs sm:text-sm mb-5 font-medium">
              Academic Programmes
            </p>
            <h1
              className="text-[#F0EDE8] font-bold leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
            >
              Learning Rooted in{" "}
              <span className="text-[#C9A03D]">Faith & Excellence</span>
            </h1>
            <p className="text-[#F0EDE8]/90 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              From the first Arabic letters a child traces to the final examinations of secondary school, El Kanemi shapes scholars who carry both knowledge and character into the world.
            </p>

            <p className="mt-6 text-[#F0EDE8]/70 text-sm">
              Part of a legacy that began in 1974.{" "}
              <a href="/our-story" className="underline hover:text-[#C9A03D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A03D] rounded">
                Read the full story
              </a>
            </p>

            {/* Decorative divider */}
            <div className="mt-10 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-[#C9A03D]/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#C9A03D]" />
              <div className="h-px w-12 bg-[#C9A03D]/40" />
            </div>
          </div>

          <div className="relative h-1 w-full bg-gradient-to-r from-transparent via-[#0F5A42]/60 to-transparent" />
        </section>

        {/* ══════════════════════════════════════════════════════════ */}
        {/* Hifz Banner Section */}
        {/* ══════════════════════════════════════════════════════════ */}
        <section className="bg-[#0F5A42]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
              <div className="flex-1">
                <p className="text-[#C9A03D] tracking-widest uppercase text-xs font-semibold mb-3">
                  Our Distinction
                </p>
                <h2 className="text-[#F0EDE8] text-2xl sm:text-3xl font-bold leading-snug mb-4">
                  Hifzul Quran{" "}
                  <span className="text-[#C9A03D]">Memorisation of the Noble Quran</span>
                </h2>
                <p className="text-[#F0EDE8]/80 text-sm sm:text-base leading-relaxed">
                  At El Kanemi, Hifz is not an extracurricular. It is woven into the fabric of school life at every level. Students begin with short surahs in the nursery and, for those who commit to the full programme, graduate as Huffaz: young men and women who carry the entire Quran by heart. This is the legacy that has defined El Kanemi for half a century.
                </p>
              </div>
              <div className="flex flex-row md:flex-col gap-6 md:gap-5 flex-shrink-0">
                {hifzHighlights.map((h) => (
                  <div key={h.label} className="text-center">
                    <p className="text-[#C9A03D] font-bold text-2xl sm:text-3xl">{h.stat}</p>
                    <p className="text-[#F0EDE8]/70 text-xs mt-1 max-w-[100px] mx-auto leading-snug">
                      {h.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════ */}
        {/* Three School Levels */}
        {/* ══════════════════════════════════════════════════════════ */}
        <section className="bg-[#F0EDE8] py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="text-[#0F5A42] tracking-[0.2em] uppercase text-xs font-semibold mb-3">
                School Structure
              </p>
              <h2 className="text-[#080C0A] text-2xl sm:text-3xl font-bold">
                Three Levels, One Unbroken Journey
              </h2>
            </div>

            <div className="flex flex-col gap-10">
              {sections.map((s, i) => (
                <article
                  key={s.level}
                  className={`rounded-2xl bg-white shadow-sm overflow-hidden flex flex-col md:flex-row ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Accent panel */}
                  <div
                    className={`bg-gradient-to-br ${s.color} flex flex-col items-center justify-center py-10 px-8 md:w-56 flex-shrink-0 border-b md:border-b-0 ${
                      i % 2 === 1 ? "md:border-l" : "md:border-r"
                    } border-[#080C0A]/8`}
                  >
                    <div className="mb-4">{s.icon}</div>
                    <h3
                      className="font-bold text-lg text-center"
                      style={{ color: s.accent }}
                    >
                      {s.level}
                    </h3>
                    <p
                      className="text-sm mt-1 font-medium opacity-70 text-center"
                      style={{ color: s.accent, fontFamily: "serif" }}
                      lang="ar"
                    >
                      {s.arabic}
                    </p>
                    <span
                      className="mt-3 text-xs px-3 py-1 rounded-full font-medium"
                      style={{
                        background: `${s.accent}18`,
                        color: s.accent,
                      }}
                    >
                      {s.age}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-7 sm:p-9">
                    <p className="text-[#080C0A]/70 text-sm sm:text-base leading-relaxed mb-6">
                      {s.description}
                    </p>
                    <p className="text-[#080C0A] font-semibold text-xs tracking-widest uppercase mb-4">
                      Subjects Taught
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
                      {s.subjects.map((sub) => (
                        <li key={sub} className="flex items-start gap-2.5 text-sm text-[#080C0A]/80">
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: s.accent }}
                            aria-hidden="true"
                          />
                          {sub}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════ */}
        {/* Islamic & Arabic Studies */}
        {/* ══════════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
              {/* Left: heading */}
              <div className="md:w-80 flex-shrink-0">
                <p className="text-[#C9A03D] tracking-[0.2em] uppercase text-xs font-semibold mb-3">
                  Curriculum Pillar
                </p>
                <h2 className="text-[#080C0A] text-2xl sm:text-3xl font-bold leading-snug mb-5">
                  Islamic & Arabic Studies
                </h2>
                <div className="h-1 w-12 bg-[#0F5A42] rounded-full" aria-hidden="true" />
              </div>

              {/* Right: pillars grid */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    title: "Tafsir & Hadith",
                    body:
                      "Students study the exegesis of the Quran and the authenticated sayings of the Prophet ﷺ, learning to understand scripture in its full scholarly tradition.",
                  },
                  {
                    title: "Fiqh & Islamic Law",
                    body:
                      "Jurisprudence is taught progressively, from basic acts of worship in early years to the principles of Islamic legal reasoning in secondary school.",
                  },
                  {
                    title: "Arabic Language",
                    body:
                      "Classical Arabic is taught from nursery through secondary: reading, writing, grammar (Nahw & Sarf), and composition, enabling students to engage directly with primary Islamic texts.",
                  },
                  {
                    title: "Islamic History & Civilisation",
                    body:
                      "From the Prophetic era through the great Islamic empires, students learn to see themselves as inheritors of a profound and enduring civilisation.",
                  },
                  {
                    title: "Aqeedah & Spiritual Formation",
                    body:
                      "Sound creed and character development run through every year group, integrated into school life, not confined to a single classroom hour.",
                  },
                  {
                    title: "Hifz Programme",
                    body:
                      "For students enrolled in the full memorisation track, daily recitation sessions with qualified Huffaz teachers are built into the school timetable across all levels.",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl bg-[#F0EDE8] p-6"
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="w-1 h-5 rounded-full bg-[#0F5A42]" aria-hidden="true" />
                      <h3 className="font-semibold text-[#080C0A] text-sm sm:text-base">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[#080C0A]/65 text-sm leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════ */}
        {/* National Curriculum & Examinations */}
        {/* ══════════════════════════════════════════════════════════ */}
        <section className="bg-[#F0EDE8] py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <p className="text-[#0F5A42] tracking-[0.2em] uppercase text-xs font-semibold mb-3">
                External Qualifications
              </p>
              <h2 className="text-[#080C0A] text-2xl sm:text-3xl font-bold mb-4">
                Recognised Nationally, Competitive Globally
              </h2>
              <p className="text-[#080C0A]/65 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
                El Kanemi students sit national examinations and consistently earn results that open doors to universities across Nigeria and beyond.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  body: "West African Senior School Certificate Examination",
                  shortName: "WAEC",
                  detail: "Sat by SSS 3 students. El Kanemi graduates have a strong record of credit passes across core subjects.",
                },
                {
                  body: "National Examinations Council",
                  shortName: "NECO",
                  detail: "An alternative qualification accepted by all Nigerian universities and many institutions abroad.",
                },
                {
                  body: "Unified Tertiary Matriculation Examination",
                  shortName: "UTME / JAMB",
                  detail: "Secondary students are prepared for UTME alongside their spiritual and moral formation.",
                },
              ].map((ex) => (
                <article key={ex.shortName} className="rounded-2xl bg-white shadow-sm p-7 flex flex-col">
                  <p className="text-[#C9A03D] font-bold text-3xl mb-1">{ex.shortName}</p>
                  <p className="text-[#080C0A]/50 text-xs mb-4 leading-snug">{ex.body}</p>
                  <div className="h-px bg-[#080C0A]/8 mb-4" aria-hidden="true" />
                  <p className="text-[#080C0A]/70 text-sm leading-relaxed flex-1">{ex.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════ */}
        {/* Call to Action */}
        {/* ══════════════════════════════════════════════════════════ */}
        <section className="bg-[#080C0A] py-16 sm:py-20 text-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.035] select-none"
          >
            <span
              className="text-[#C9A03D] font-bold"
              style={{ fontSize: "clamp(80px, 20vw, 200px)", fontFamily: "serif" }}
              lang="ar"
            >
              بسم الله
            </span>
          </div>
          <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-6">
            <p className="text-[#C9A03D] tracking-widest uppercase text-xs font-semibold mb-4">
              Take the Next Step
            </p>
            <h2 className="text-[#F0EDE8] text-2xl sm:text-3xl font-bold mb-5 leading-snug">
              Enrol Your Child in a Legacy of Learning
            </h2>
            <p className="text-[#F0EDE8]/70 text-sm sm:text-base leading-relaxed mb-8">
              Applications are open for all levels from nursery through secondary. Our admissions team is happy to answer your questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/admissions"
                className="inline-block bg-[#C9A03D] text-[#080C0A] font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-[#d4aa47] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A03D] focus:ring-offset-2 focus:ring-offset-[#080C0A]"
              >
                Apply Now
              </a>
              <a
                href="/contact"
                className="inline-block border border-[#F0EDE8]/30 text-[#F0EDE8] font-semibold text-sm px-8 py-3.5 rounded-full hover:border-[#C9A03D] hover:text-[#C9A03D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A03D]"
              >
                Contact Admissions
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
