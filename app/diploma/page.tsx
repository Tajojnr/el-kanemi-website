import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

const sectionHeads = [
  { name: "Dr. Sulaiman Uthman al-Sudani", era: "1993", note: "First section head, at founding" },
  { name: "Doctor Zakariya jimoh", era: "1993 – 2001", note: "Helped consolidate the section's administrative and academic structure" },
  { name: "Sheikh Imad Mahmud al-Rashid", era: "2001 – 2003", note: "" },
  { name: "Professor Mahmud Asim al-Baghdadi", era: "2003 – late 2004", note: "" },
  { name: "Dr. Al-Sha'ir Lanfana Abdul-Aziz", era: "2005 – 2008", note: "" },
  { name: "Doctor Zakariya jimoh", era: "Later term", note: "Returned to the headship in recognition of his experience" },
];

const objectives = [
  {
    title: "Preparing scholars, not just graduates",
    body: "Training students in Islamic and Arabic sciences to a standard that equips them to teach, research, and serve their communities.",
  },
  {
    title: "A bridge to university study",
    body: "Giving students who might otherwise have felt their prospects were limited a genuine path to continue at the university of their choice.",
  },
  {
    title: "Strong Arabic language grounding",
    body: "Teaching Arabic to the level needed to properly understand the Qur'an and Sunnah — and to study anywhere it's taught.",
  },
  {
    title: "Research and preservation",
    body: "Encouraging research in Islamic and Arabic sciences, and contributing to the preservation of Islamic scholarly heritage.",
  },
];

const achievements = [
  "Graduates have gone on to teach Arabic, Islamic studies, and general subjects in primary and secondary schools across the region — both private and government.",
  "The section has been a genuine second chance for students who doubted their own academic prospects, opening a path into full university study.",
  "Decades of research, translation, and publication work in Islamic and Arabic sciences.",
];

export default function DiplomaProgrammePage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#080C0A] px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 md:pt-28 md:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 27px, #C9A03D 28px)",
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D] sm:text-sm">
            Established 1993
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl md:text-6xl">
            The Diploma Section
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            For over thirty years, the Diploma Section has given students a
            genuine path from secondary school into full university study —
            grounded in Arabic language and Islamic scholarship.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
            <a
              href="/admissions"
              className="w-full rounded-full bg-[#C9A03D] px-8 py-3.5 text-center text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90 sm:w-auto"
            >
              See admission requirements
            </a>
            <a
              href="#history"
              className="w-full rounded-full border border-[#F0EDE8]/25 px-8 py-3.5 text-center text-sm font-semibold text-[#F0EDE8] transition hover:border-[#F0EDE8]/50 sm:w-auto"
            >
              Read the section's history
            </a>
          </div>
        </div>
      </section>

      {/* HISTORY & AFFILIATION */}
      <section id="history" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            How it began
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Three decades of the Diploma Section
          </h2>
          <div className="mx-auto mt-8 max-w-2xl space-y-5 text-[#080C0A]/70 sm:text-lg">
            <p>
              The Diploma Section was established at El-Kanemi College in
              1993, on the suggestion of several professors keen to raise
              the College's academic standing. Professor Mu'ayyad al-Rashid
              played a leading role in getting it off the ground.
            </p>
            <p>
              The programme runs two academic years. Admission requires a
              secondary certificate in Arabic language and Islamic studies,
              along with a personal interview and an admission examination.
            </p>
            <p>
              Academically, the section originally followed the curricula
              and examinations of Ahmadu Bello University, Zaria, while
              remaining under El-Kanemi College's local administration and
              supervision. As part of later operational changes, that
              academic affiliation moved to the University of Maiduguri,
              where it remains today.
            </p>
          </div>
        </div>
      </section>

      {/* LEADERSHIP TIMELINE */}
      <section className="bg-[#F0EDE8] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            Who has led it
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Section Heads since 1993
          </h2>

          <div className="relative mt-14">
            <div
              aria-hidden
              className="absolute left-4 top-0 h-full w-px bg-[#C9A03D]/40 sm:left-1/2 sm:-translate-x-1/2"
            />
            <ol className="space-y-10 sm:space-y-12">
              {sectionHeads.map((head, i) => (
                <li
                  key={head.name + head.era}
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
                      {head.era}
                    </p>
                    <h3 className="mt-1 font-serif text-lg text-[#080C0A] sm:text-xl">
                      {head.name}
                    </h3>
                    {head.note && (
                      <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                        {head.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* WHAT THE SECTION AIMS TO DO */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            Why it exists
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            What the Diploma Section aims to do
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {objectives.map((item) => (
              <div key={item.title} className="rounded-2xl bg-[#F0EDE8] p-6 shadow-sm sm:p-7">
                <h3 className="font-serif text-lg text-[#080C0A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="bg-[#0F5A42] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D]">
            Three decades of impact
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
            What the section has achieved
          </h2>
          <ul className="mx-auto mt-10 max-w-2xl space-y-5">
            {achievements.map((point) => (
              <li key={point} className="flex gap-3 text-[#F0EDE8]/85 sm:text-lg">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A03D]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ADMISSION SNAPSHOT */}
      <section className="bg-[#F0EDE8] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
              Admission at a glance
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#080C0A] sm:text-3xl">
              Two years, three requirements
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Duration", value: "2 academic years" },
                { label: "Certificate", value: "Secondary certificate in Arabic & Islamic studies" },
                { label: "Assessment", value: "Personal interview and admission examination" },
              ].map((row) => (
                <div key={row.label} className="rounded-xl bg-[#F0EDE8] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5A42]">
                    {row.label}
                  </p>
                  <p className="mt-1.5 text-sm text-[#080C0A]/75">{row.value}</p>
                </div>
              ))}
            </div>
            <a
              href="/admissions"
              className="mt-8 inline-block rounded-full bg-[#0F5A42] px-8 py-3.5 text-sm font-semibold text-[#F0EDE8] transition hover:bg-[#0F5A42]/90"
            >
              Full admissions process
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}