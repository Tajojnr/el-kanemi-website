import Image from "next/image";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

const milestones = [
  {
    year: "1974",
    title: "A bequest fulfilled",
    text: "Alhaji Muhammad Arif Zabadneh founds El-Kanemi College in Maiduguri, fulfilling his late father's instruction to build a school that would carry Islam and the Arabic language forward.",
  },
  {
    year: "1975",
    title: "Officially opened",
    text: "Sheikh Ma'mun al-Juwayjati completes the College's construction and serves as its first Director. The College is officially opened by General Muhammad Buhari, then Governor of Nigeria's North-Eastern Region, who later served as the nation's President.",
  },
  {
    year: "1981",
    title: "First graduating class",
    text: "El-Kanemi sends out its first cohort of secondary graduates, many of whom go on to further study, teaching, and Islamic scholarship of their own.",
  },
  {
    year: "1985 to 1990",
    title: "A growing campus",
    text: "Sheikh Ma'mun al-Juwayjati returns for a second term as Director, expanding the Primary School and the wider campus, and beginning construction of the Abdul Latif Mosque.",
  },
  {
    year: "1993",
    title: "Diploma and Girls' Secondary Sections founded",
    text: "Under Director Mu'ayyad al-Rashid, the College opens its Diploma Section and its Girls' Secondary Section, known as Hajjah Umm Arif Zabadneh Girls' College, widening what El-Kanemi offers and to whom.",
  },
  {
    year: "2003 to 2024",
    title: "Two decades under one Director",
    text: "Dr. Muhammad Sani Idris al-Blatori, the College's first Nigerian Director General, leads a period of major growth. In 2014, El-Kanemi is named Nigeria's best private secondary school.",
  },
  {
    year: "2024",
    title: "A new Director General",
    text: "Sheikh Judge Zubair Muhammad Wasagu becomes the College's eleventh Director General, continuing a line of leadership stretching back half a century.",
  },
];

// The rest of the archive, shown around the featured photo
const archivePhotos = [
  { src: "/archives/old-students-teachers.jpg", caption: "One of the earliest known photographs of El-Kanemi's students and teachers", aspect: "aspect-[3/2]" },
  { src: "/archives/founder-rashid-2003.jpg", caption: "The founder with Director Mu'ayyad al-Rashid, 25th June 2003", aspect: "aspect-[3/4]" },
  { src: "/archives/diploma-certificate-presentation.jpg", caption: "The founder presenting a certificate to a Diploma Section graduate", aspect: "aspect-square" },
  { src: "/archives/founder-diploma-students.jpg", caption: "The founder with Diploma Section students", aspect: "aspect-[4/5]" },
  { src: "/archives/founder-with-students.jpg", caption: "The founder with students", aspect: "aspect-[3/4]" },
  { src: "/archives/founder-archive-1.jpg", caption: "The founder, from the archives", aspect: "aspect-[3/4]" },
  { src: "/archives/founder-archive-2.jpg", caption: "The founder, from the archives", aspect: "aspect-square" },
  { src: "/archives/founder-2017.jpg", caption: "The founder, 2017", aspect: "aspect-[4/5]" },
  { src: "/archives/founder-archive-3.jpg", caption: "The founder", aspect: "aspect-[3/4]" },
  { src: "/archives/gate-old-look.jpg", caption: "The original gate", aspect: "aspect-[3/2]" },
  { src: "/archives/gate-new-look.jpg", caption: "The gate today", aspect: "aspect-[3/2]" },
  { src: "/archives/old-staff-1.jpg", caption: "Early staff", aspect: "aspect-square" },
  { src: "/archives/old-staff-2.jpg", caption: "Staff, from the archives", aspect: "aspect-[4/5]" },
  { src: "/archives/principal-former.jpg", caption: "A former principal", aspect: "aspect-[3/4]" },
  { src: "/archives/old-photo-1.jpg", caption: "From the archives", aspect: "aspect-square" },
  { src: "/archives/old-photo-2.jpg", caption: "From the archives", aspect: "aspect-[3/2]" },
  { src: "/archives/old-photo-3.jpg", caption: "From the archives", aspect: "aspect-[4/5]" },
];

export default function OurStoryPage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* Quiet hero */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#080C0A] text-[#F0EDE8] text-center">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A03D] mb-3">
          Est. 1974 &middot; Maiduguri
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold">Our story</h1>
      </section>

      {/* Founding narrative */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white">
        <div className="max-w-2xl mx-auto flex flex-col gap-5 text-sm sm:text-base leading-relaxed text-[#080C0A]/80">
          <p>
            The story of El-Kanemi College begins before its founding, with
            a Syrian preacher named Sheikh Abdul Latif Zabadneh. In 1937 he
            left his homeland for Nigeria, teaching Arabic and calling
            people to Islam across Lagos, Ibadan, and Abeokuta before
            settling in the north, first in Jos, and later in Maiduguri.
            Before his death in Damascus in 1963, he gave his son one
            instruction: build an Islamic school to carry that work
            forward.
          </p>
          <p>
            That son, Alhaji Muhammad Arif Zabadneh, a successful
            businessman, honoured the instruction in 1974, founding
            El-Kanemi College of Islamic Theology in Maiduguri. It was
            officially opened the following year by General Muhammad
            Buhari, then Governor of Nigeria's North Eastern Region, who
            would later serve as the nation's President.
          </p>
          <p>
            Alhaji Muhammad Arif personally financed the College for its
            first thirty years, until it became self sufficient. He
            continues, to this day, to be the sole financial supporter of
            the College's orphan care section, established for children who
            lost parents and relatives in the region's conflict with Boko
            Haram.
          </p>
          <p>
            What has stayed constant across fifty years is the emphasis on
            Islamic and Arabic studies as the heart of a student's
            education, not an addition to it. El-Kanemi has since graduated
            thousands of alumni, among them professors, judges, doctors,
            and engineers, who carry that grounding into every field they
            enter.
          </p>
        </div>

        {/* Mission, not a quote — the College's founding objectives, in brief */}
        <div className="max-w-xl mx-auto mt-12 border-l-4 border-[#C9A03D] pl-6">
          <p className="text-xs uppercase tracking-widest text-[#0F5A42] font-semibold mb-2">
            Our mission
          </p>
          <p className="text-lg sm:text-xl text-[#080C0A]/80 leading-relaxed">
            To teach Arabic and Islamic studies in service of Islam, and to
            form students of sound character equipped to guide their
            families, their communities, and the wider Ummah.
          </p>
        </div>
      </section>

      {/* Archival gallery — the presidential visit photo featured, the rest in a grid */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-4">
          From the archives
        </h2>
        <p className="text-center text-sm text-[#080C0A]/60 max-w-xl mx-auto mb-10">
          A small window into fifty years of El-Kanemi, drawn from the
          College's own photo records.
        </p>

        {/* Featured photo */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-sm bg-[#080C0A]/10">
            <Image
              src="/archives/buhari-welcome-1975.jpg"
              alt="Students in uniform welcome President Muhammadu Buhari to El-Kanemi College"
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080C0A]/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 sm:p-6">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#C9A03D] mb-1">
                Presidential visit
              </p>
              <p className="font-serif text-base sm:text-xl text-[#F0EDE8] leading-snug max-w-md">
                Students in uniform welcome President Muhammadu Buhari
                during a visit to Borno State.
              </p>
            </div>
          </div>
        </div>

        {/* Supporting grid */}
        <div className="columns-2 gap-4 sm:columns-3 sm:gap-5 md:columns-4 max-w-5xl mx-auto">
          {archivePhotos.map((photo) => (
            <div
              key={photo.src}
              className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-[#080C0A]/10 shadow-sm sm:mb-5 ${photo.aspect}`}
              title={photo.caption}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080C0A]/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-xs text-[#F0EDE8] leading-snug">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Milestone timeline */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-12">
          Milestones
        </h2>
        <div className="max-w-2xl mx-auto flex flex-col">
          {milestones.map((m, i) => (
            <div key={m.year} className="flex gap-5 sm:gap-8">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-[#C9A03D] mt-1.5 shrink-0" />
                {i < milestones.length - 1 && (
                  <div className="w-px flex-1 bg-[#080C0A]/10 my-1" />
                )}
              </div>
              <div className="pb-10">
                <p className="text-sm font-semibold text-[#0F5A42] mb-1">
                  {m.year}
                </p>
                <h3 className="font-semibold text-lg mb-1.5">{m.title}</h3>
                <p className="text-sm text-[#080C0A]/70 leading-relaxed">
                  {m.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Campus */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            The campus today
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#080C0A]/70">
            El-Kanemi College sits on more than forty hectares along
            Maiduguri's Kano Jos Road. The main gate opens onto the
            College's central mosque, its administrative offices, the boys'
            preparatory and secondary sections, a library, laboratories,
            staff housing, student dormitories, and the Abdul Latif
            Zabadneh Orphan Care Complex. A second entrance serves the
            primary and kindergarten sections, and a third leads to Hajjah
            Umm Arif Zabadneh Girls' College, home to the girls'
            secondary, preparatory, and boarding sections.
          </p>
        </div>
      </section>

      {/* Close — link onward to Leadership */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#0F5A42] text-[#F0EDE8] text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
          Meet the people behind the story
        </h2>
        <p className="max-w-md mx-auto text-sm sm:text-base text-[#F0EDE8]/80 mb-8">
          From the founder to today&rsquo;s leadership, the College has been
          shaped by those who led it.
        </p>
        <a
          href="/leadership-legacy"
          className="inline-block rounded-full bg-[#C9A03D] text-[#080C0A] font-semibold px-8 py-3.5 text-sm hover:bg-[#A67C2E] transition-colors"
        >
          Leadership & Legacy
        </a>
      </section>

      <Footer />
    </main>
  );
}