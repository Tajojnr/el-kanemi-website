import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

const steps = [
  {
    label: "Obtain the application form",
    body: "Pick up a form at the College admissions office, or download and print the digital version once it's available on this site.",
  },
  {
    label: "Submit required documents",
    body: "Return the completed form along with birth certificate, passport photographs, and previous school results or a transfer certificate.",
  },
  {
    label: "Sit the entrance assessment",
    body: "Applicants for Primary and Secondary sections take a short written assessment in core subjects and Qur'an recitation.",
  },
  {
    label: "Attend the interview",
    body: "A brief interview with the applicant and a parent or guardian, held on campus, to complete the admissions review.",
  },
  {
    label: "Receive your admission offer",
    body: "Successful applicants are notified directly and given a resumption date along with a list of what to bring.",
  },
];

const requirementsByLevel = [
  {
    level: "Nursery",
    points: [
      "Minimum age as set by the admissions office",
      "Birth certificate or age declaration",
      "Two recent passport photographs",
    ],
  },
  {
    level: "Primary",
    points: [
      "Completed application form",
      "Birth certificate",
      "Transfer certificate, if moving from another school",
    ],
  },
  {
    level: "Secondary",
    points: [
      "Completed application form",
      "Primary school leaving certificate",
      "Most recent academic results",
      "Entrance assessment and interview",
    ],
  },
];

export default function AdmissionsPage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* HERO */}
      <section className="bg-[#080C0A] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D] sm:text-sm">
            Join the College
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl">
            Admissions
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            Everything a prospective family or a prospective diploma
            applicant needs to know about applying to El-Kanemi College.
          </p>
        </div>
      </section>

      {/* TWO TRACKS */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-2">
            <a
              href="#school-admissions"
              className="rounded-2xl bg-[#F0EDE8] p-7 shadow-sm transition hover:shadow-md sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5A42]">
                Nursery – Secondary
              </p>
              <h2 className="mt-2 font-serif text-xl text-[#080C0A] sm:text-2xl">
                School Admissions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                For families applying to any level from Nursery through
                Secondary school.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#0F5A42]">
                See requirements ↓
              </span>
            </a>

            <a
              href="/diploma"
              className="rounded-2xl bg-[#F0EDE8] p-7 shadow-sm transition hover:shadow-md sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5A42]">
                Higher Institution
              </p>
              <h2 className="mt-2 font-serif text-xl text-[#080C0A] sm:text-2xl">
                Diploma Programme
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                Affiliated with the University of Maiduguri. Full admission
                details are still being finalised.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#0F5A42]">
                Visit the diploma page ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* APPLICATION STEPS — genuine sequence, numbered */}
      <section id="school-admissions" className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            The process
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            How to apply
          </h2>

          <ol className="mt-12 space-y-8">
            {steps.map((step, i) => (
              <li key={step.label} className="flex gap-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F5A42] font-serif text-sm text-[#F0EDE8]">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-serif text-lg text-[#080C0A]">
                    {step.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REQUIREMENTS BY LEVEL */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            What you'll need
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Requirements by level
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {requirementsByLevel.map((group) => (
              <div
                key={group.level}
                className="rounded-2xl bg-[#F0EDE8] p-6 shadow-sm sm:p-7"
              >
                <h3 className="font-serif text-lg text-[#080C0A]">
                  {group.level}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-sm leading-relaxed text-[#080C0A]/70"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A03D]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEES */}
      <section className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
              Fees
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#080C0A] sm:text-3xl">
              School fees and payment
            </h2>
            <p className="mt-4 text-[#080C0A]/70 sm:text-lg">
              Fees vary by level and are reviewed each academic session. For
              the current fee schedule, payment plan options, and any
              available support for families, please contact the
              admissions office directly, our staff will walk you through
              what applies to your child's level.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block rounded-full bg-[#0F5A42] px-8 py-3.5 text-sm font-semibold text-[#F0EDE8] transition hover:bg-[#0F5A42]/90"
            >
              Contact admissions
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#080C0A] px-4 py-14 text-center sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
            Ready to begin?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#F0EDE8]/75">
            Reach out to the admissions office with any questions, or start
            your application whenever you're ready.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#C9A03D] px-8 py-3.5 text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90"
          >
            Get in touch
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}