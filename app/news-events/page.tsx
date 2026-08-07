import NavBar from "../components/NavBar";

const upcomingEvents = [
  {
    day: "14",
    month: "Sep",
    title: "Annual Qur'an Recitation Competition",
    detail: "Main hall, open to students across all sections. Guardians welcome to attend.",
  },
  {
    day: "22",
    month: "Sep",
    title: "First Term Resumption",
    detail: "Nursery, Primary and Secondary sections return for the new academic term.",
  },
  {
    day: "03",
    month: "Oct",
    title: "Diploma Programme Information Session",
    detail: "An open session on the new diploma programme and its affiliation with the University of Maiduguri.",
  },
];

const newsPosts = [
  {
    category: "Academics",
    date: "August 2, 2026",
    title: "El-Kanemi students place first in state-wide Arabic essay contest",
    excerpt:
      "Three secondary students represented the College at this year's inter-school Arabic essay competition, bringing home the top prize for the second year running.",
  },
  {
    category: "Community",
    date: "July 21, 2026",
    title: "Old students return for the 2026 homecoming weekend",
    excerpt:
      "Alumni from as far back as the College's earliest graduating classes gathered on campus for a weekend of reunion, reflection, and mentorship sessions with current students.",
  },
  {
    category: "Announcement",
    date: "July 9, 2026",
    title: "Applications open for the new higher-institution diploma",
    excerpt:
      "The College begins accepting expressions of interest for its diploma programme, affiliated with the University of Maiduguri, ahead of full admissions opening later this year.",
  },
  {
    category: "Campus",
    date: "June 30, 2026",
    title: "New hostel block nears completion ahead of next term",
    excerpt:
      "Construction on the College's newest boarding facility is in its final stages, expanding capacity for students joining from outside Maiduguri.",
  },
];

export default function NewsEventsPage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* HERO */}
      <section className="bg-[#080C0A] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D] sm:text-sm">
            From the College
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl">
            News &amp; Events
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            What&rsquo;s happening across El-Kanemi College â€” announcements,
            student achievements, and dates worth marking on the calendar.
          </p>
        </div>
      </section>

      {/* UPCOMING EVENTS â€” date-led, since events are inherently chronological */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-2xl text-[#080C0A] sm:text-3xl">
              Upcoming Events
            </h2>
            <span className="hidden text-sm text-[#080C0A]/50 sm:inline">
              {upcomingEvents.length} scheduled
            </span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {upcomingEvents.map((event) => (
              <div
                key={event.title}
                className="flex gap-4 rounded-2xl bg-[#F0EDE8] p-5 shadow-sm sm:flex-col sm:gap-0"
              >
                <div className="flex shrink-0 flex-col items-center justify-center rounded-xl bg-[#0F5A42] px-4 py-2 text-[#F0EDE8] sm:mb-4 sm:w-fit sm:px-5 sm:py-3">
                  <span className="font-serif text-2xl leading-none sm:text-3xl">
                    {event.day}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest sm:text-xs">
                    {event.month}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-base leading-snug text-[#080C0A] sm:text-lg">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#080C0A]/65">
                    {event.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Latest News
          </h2>

          {/* Featured post */}
          <a
            href="#"
            className="mt-8 block rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-md sm:p-10"
          >
            <span className="inline-block rounded-full bg-[#0F5A42]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0F5A42]">
              {newsPosts[0].category}
            </span>
            <h3 className="mt-4 font-serif text-xl leading-snug text-[#080C0A] sm:text-2xl">
              {newsPosts[0].title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
              {newsPosts[0].excerpt}
            </p>
            <p className="mt-4 text-xs text-[#080C0A]/45 sm:text-sm">
              {newsPosts[0].date}
            </p>
          </a>

          {/* Remaining posts */}
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {newsPosts.slice(1).map((post) => (
              <a
                key={post.title}
                href="#"
                className="block rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-[#C9A03D]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8a6d24]">
                  {post.category}
                </span>
                <h3 className="mt-3 font-serif text-base leading-snug text-[#080C0A]">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                  {post.excerpt}
                </p>
                <p className="mt-3 text-xs text-[#080C0A]/45">{post.date}</p>
              </a>
            ))}
          </div>

          {/* Load more â€” placeholder for future volume of posts */}
          <div className="mt-10 text-center">
            <button
              type="button"
              className="rounded-full border border-[#080C0A]/15 px-8 py-3.5 text-sm font-semibold text-[#080C0A] transition hover:border-[#080C0A]/30"
            >
              Load more news
            </button>
          </div>
        </div>
      </section>

      </main>
  );
}
