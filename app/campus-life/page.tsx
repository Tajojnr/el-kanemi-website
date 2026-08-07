import NavBar from "../components/NavBar";

type PlaceholderPhoto = {
  caption: string;
  category: string;
  aspect: string;
  tone: "dark" | "emerald" | "gold" | "warm";
};

const tones: Record<PlaceholderPhoto["tone"], string> = {
  dark: "bg-[#080C0A]",
  emerald: "bg-[#0F5A42]",
  gold: "bg-[#C9A03D]",
  warm: "bg-[#080C0A]/80",
};

const photos: PlaceholderPhoto[] = [
  { caption: "Morning assembly", category: "Campus grounds", aspect: "aspect-[3/4]", tone: "dark" },
  { caption: "Hifz class in session", category: "Classrooms", aspect: "aspect-square", tone: "emerald" },
  { caption: "Hostel courtyard", category: "Hostel life", aspect: "aspect-[4/5]", tone: "gold" },
  { caption: "Secondary science lab", category: "Classrooms", aspect: "aspect-[3/2]", tone: "warm" },
  { caption: "Evening Qur'an circle", category: "Hostel life", aspect: "aspect-square", tone: "dark" },
  { caption: "Primary section playground", category: "Campus grounds", aspect: "aspect-[3/4]", tone: "gold" },
  { caption: "Inter-house sports day", category: "Student activities", aspect: "aspect-[4/5]", tone: "emerald" },
  { caption: "Arabic language club", category: "Student activities", aspect: "aspect-[3/2]", tone: "warm" },
  { caption: "Library and study hall", category: "Classrooms", aspect: "aspect-square", tone: "gold" },
  { caption: "Boarding students at breakfast", category: "Hostel life", aspect: "aspect-[3/4]", tone: "dark" },
  { caption: "Main gate and entrance", category: "Campus grounds", aspect: "aspect-[3/2]", tone: "emerald" },
  { caption: "Debate and public speaking club", category: "Student activities", aspect: "aspect-square", tone: "warm" },
];

const categories = ["All", "Classrooms", "Hostel life", "Student activities", "Campus grounds"];

export default function CampusLifePage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* HERO */}
      <section className="bg-[#080C0A] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D] sm:text-sm">
            A day at El-Kanemi
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl">
            Campus Life
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            Classrooms and hostels, morning assembly and evening recitation
            â€” a look at what daily life on campus actually looks like.
          </p>
        </div>
      </section>

      {/* CATEGORY LABELS */}
      <section className="bg-white px-4 pt-10 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, i) => (
              <span
                key={cat}
                className={
                  i === 0
                    ? "rounded-full bg-[#0F5A42] px-5 py-2 text-xs font-semibold text-[#F0EDE8] sm:text-sm"
                    : "rounded-full border border-[#080C0A]/15 px-5 py-2 text-xs font-semibold text-[#080C0A]/60 sm:text-sm"
                }
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MASONRY GALLERY â€” placeholder blocks, ready to swap for real photography */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="columns-2 gap-4 sm:columns-3 sm:gap-5 md:columns-4">
            {photos.map((photo) => (
              <div
                key={photo.caption}
                className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl shadow-sm sm:mb-5 ${photo.aspect} ${tones[photo.tone]}`}
              >
                {/* placeholder texture */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, #F0EDE8 0, #F0EDE8 1px, transparent 1px, transparent 14px)",
                  }}
                />
                <div className="absolute inset-0 flex items-end p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F0EDE8]/60">
                      {photo.category}
                    </p>
                    <p className="mt-1 font-serif text-sm leading-snug text-[#F0EDE8] sm:text-base">
                      {photo.caption}
                    </p>
                  </div>
                </div>
                {/* camera icon marks this as an image placeholder */}
                <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#F0EDE8]/15">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-3.5 w-3.5 text-[#F0EDE8]/70"
                  >
                    <path
                      d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A DAY IN THE LIFE â€” brief narrative strip */}
      <section className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            A typical day
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            From Fajr to lights out
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                time: "Early morning",
                body: "Boarding students rise for Fajr prayer and Qur'an recitation before breakfast and the start of classes.",
              },
              {
                time: "Through the day",
                body: "Academic classes run alongside Islamic and Arabic studies, with breaks for prayer woven into the schedule.",
              },
              {
                time: "Evening",
                body: "Prep time, hostel activities, and evening recitation close out the day before lights out.",
              },
            ].map((block) => (
              <div key={block.time} className="rounded-2xl bg-white p-6 shadow-sm sm:p-7">
                <h3 className="font-serif text-lg text-[#080C0A]">{block.time}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F5A42] px-4 py-14 text-center sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
            See it for yourself
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#F0EDE8]/80">
            The best way to understand campus life is to visit. Get in touch
            to arrange a tour with the admissions office.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#C9A03D] px-8 py-3.5 text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90"
          >
            Arrange a visit
          </a>
        </div>
      </section>

      </main>
  );
}
