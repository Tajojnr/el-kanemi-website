import NavBar from "../components/NavBar";

const milestones = [
  {
    year: "1976",
    title: "A single classroom",
    text: "El-Kanemi College is founded in Maiduguri with one classroom and a small group of students studying under its founder.",
  },
  {
    year: "1983",
    title: "First graduating class",
    text: "The College sends out its first cohort of graduates, several of whom go on to become teachers and Islamic scholars themselves.",
  },
  {
    year: "1990s",
    title: "Growth across levels",
    text: "Nursery and Primary sections are established alongside Secondary, formalizing the College's structure across age groups.",
  },
  {
    year: "2020s",
    title: "Fifty years, and a new chapter",
    text: "As the College marks five decades, plans begin for a diploma programme affiliated with the University of Maiduguri.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* Quiet hero */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#080C0A] text-[#F0EDE8] text-center">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A03D] mb-3">
          Est. 1976 &middot; Maiduguri
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold">Our story</h1>
      </section>

      {/* Founding narrative */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white">
        <div className="max-w-2xl mx-auto flex flex-col gap-5 text-sm sm:text-base leading-relaxed text-[#080C0A]/80">
          <p>
            El-Kanemi College of Islamic Theology began with a conviction:
            that a single classroom, a dedicated teacher, and a small group
            of willing students were enough to start something lasting. Its
            founder set out not to build an institution for its own sake,
            but to give the community of Maiduguri a place where faith and
            learning could grow together.
          </p>
          <p>
            In the years that followed, that first classroom became a
            school, and that school became a College — one that has now
            taught, and shaped, several generations of students across
            Nursery, Primary, and Secondary levels.
          </p>
          <p>
            What has stayed constant across fifty years is the emphasis on
            Islamic and Arabic Studies as the heart of a student&rsquo;s
            education, not an addition to it. That emphasis is part of what
            alumni describe, decades later, as the thing that set their time
            at El-Kanemi apart.
          </p>
          <p>
            Today, as the College begins a new chapter with a diploma
            programme in higher education, that same founding conviction —
            that real learning starts small and grows through care — is
            still what guides it forward.
          </p>
        </div>

        <blockquote className="max-w-xl mx-auto mt-12 border-l-4 border-[#C9A03D] pl-6 italic text-lg sm:text-xl text-[#080C0A]/80">
          &ldquo;We did not set out to build something large. We set out to
          teach well, and to keep teaching well.&rdquo;
          </blockquote>
      </section>

      {/* Archival image block — flexible aspect ratios for scanned/restored photos */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-10">
          From the archives
        </h2>
        <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
          <div className="rounded-2xl bg-white shadow-sm p-3 flex items-center justify-center aspect-[3/4]">
            <div className="w-full h-full rounded-xl bg-[#080C0A]/10 flex items-center justify-center text-xs text-[#080C0A]/40">
              Archival photo — placeholder
            </div>
          </div>
          <div className="rounded-2xl bg-white shadow-sm p-3 flex items-center justify-center aspect-square">
            <div className="w-full h-full rounded-xl bg-[#080C0A]/10 flex items-center justify-center text-xs text-[#080C0A]/40">
              Archival photo — placeholder
            </div>
          </div>
          <div className="rounded-2xl bg-white shadow-sm p-3 flex items-center justify-center aspect-[4/3]">
            <div className="w-full h-full rounded-xl bg-[#080C0A]/10 flex items-center justify-center text-xs text-[#080C0A]/40">
              Archival photo — placeholder
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-[#080C0A]/40 mt-4">
          Images shown here use flexible frames — real scans will vary in
          quality and aspect ratio, and won&rsquo;t be force-cropped.
        </p>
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

      </main>
  );
}

