import NavBar from "../components/NavBar";

export default function DiplomaProgrammePage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#080C0A] px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 md:pt-28 md:pb-32">
        {/* faint manuscript-line texture, signature motif echoed here in miniature */}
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
            A new chapter, fifty years in the making
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl md:text-6xl">
            The El-Kanemi Diploma Programme
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            For half a century, El-Kanemi College has carried students from
            their first letters through secondary school. Now that same
            foundation opens onto higher learning â€” a diploma programme
            affiliated with the University of Maiduguri.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
            <a
              href="#stay-updated"
              className="w-full rounded-full bg-[#C9A03D] px-8 py-3.5 text-center text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90 sm:w-auto"
            >
              Register your interest
            </a>
            <a
              href="#about"
              className="w-full rounded-full border border-[#F0EDE8]/25 px-8 py-3.5 text-center text-sm font-semibold text-[#F0EDE8] transition hover:border-[#F0EDE8]/50 sm:w-auto"
            >
              Learn more below
            </a>
          </div>
        </div>
      </section>

      {/* FROM SCHOOL TO INSTITUTION â€” the lineage strip (signature element) */}
      <section id="about" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
              How we got here
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#080C0A] sm:text-4xl">
              One institution, growing forward
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[#080C0A]/70">
              The diploma programme is not a departure from El-Kanemi's
              history â€” it is the next line in it. The full story of that
              growth, drawn from the Deputy Director&rsquo;s own account of
              the College and the school&rsquo;s archives, has its own home
              on our{" "}
              <a href="/our-story" className="text-[#0F5A42] underline underline-offset-2">
                Our Story
              </a>{" "}
              page. Here is the short version.
            </p>
          </div>

          {/* lineage timeline â€” a real sequence, so numbering/markers earn their place */}
          <div className="relative mt-14">
            <div
              aria-hidden
              className="absolute left-4 top-0 h-full w-px bg-[#C9A03D]/40 sm:left-1/2 sm:-translate-x-1/2"
            />
            <ol className="space-y-10 sm:space-y-14">
              {[
                {
                  year: "1976",
                  title: "A school is founded",
                  body: "El-Kanemi College opens its doors in Maiduguri, built on Islamic scholarship alongside a conventional curriculum.",
                },
                {
                  year: "1976 â€“ 2026",
                  title: "Nursery to secondary, five decades running",
                  body: "Generations of students pass through the same gates, many going on to lead in education, government, and the professions.",
                },
                {
                  year: "2026",
                  title: "A higher institution takes shape",
                  body: "The College begins its expansion beyond secondary education, in partnership with the University of Maiduguri.",
                },
                {
                  year: "Coming soon",
                  title: "The Diploma Programme opens",
                  body: "Full admission details, courses of study, and entry requirements will be published as they are finalised.",
                },
              ].map((item, i) => (
                <li
                  key={item.year}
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
                      {item.year}
                    </p>
                    <h3 className="mt-1 font-serif text-lg text-[#080C0A] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* AFFILIATION */}
      <section className="bg-[#F0EDE8] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-white p-8 shadow-sm sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
              Affiliation
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#080C0A] sm:text-3xl">
              Affiliated with the University of Maiduguri
            </h2>
            <p className="mt-4 text-[#080C0A]/70 sm:text-lg">
              The diploma programme is being developed in affiliation with
              the University of Maiduguri, giving graduates a recognised
              pathway from El-Kanemi College into further study or directly
              into the workplace. Programme structure, accreditation
              details, and course offerings are being finalised alongside
              the University and will be shared here as they are confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            Who it&rsquo;s for
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Built for El-Kanemi graduates â€” and open beyond them
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Our own graduates",
                body: "Secondary leavers from El-Kanemi College who want to continue their studies without leaving the community they grew up in.",
              },
              {
                title: "Students from other schools",
                body: "Applicants from other secondary schools seeking a diploma grounded in both Islamic scholarship and academic rigour.",
              },
              {
                title: "Working adults returning to study",
                body: "Those who paused their education and are ready to pursue a recognised diploma alongside other responsibilities.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-[#F0EDE8] p-6 shadow-sm sm:p-7"
              >
                <h3 className="font-serif text-lg text-[#080C0A]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAY UPDATED */}
      <section
        id="stay-updated"
        className="bg-[#0F5A42] px-4 py-16 text-center sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
            More details are coming soon
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#F0EDE8]/80">
            Admission requirements, course structure, and start dates are
            still being finalised. Leave your details and we&rsquo;ll let you
            know as soon as applications open.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="diploma-email" className="sr-only">
              Email address
            </label>
            <input
              id="diploma-email"
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded-full border-0 bg-white px-6 py-3.5 text-sm text-[#080C0A] shadow-sm placeholder:text-[#080C0A]/40 focus:outline-none focus:ring-2 focus:ring-[#C9A03D]"
            />
            <button
              type="submit"
              className="w-full shrink-0 rounded-full bg-[#C9A03D] px-8 py-3.5 text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90 sm:w-auto"
            >
              Notify me
            </button>
          </form>
          <p className="mt-4 text-xs text-[#F0EDE8]/50">
            We&rsquo;ll only write to you about the diploma programme.
          </p>
        </div>
      </section>

      </main>
  );
}
