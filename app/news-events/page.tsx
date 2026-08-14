import Image from "next/image";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { createClient } from "@/lib/supabase/server";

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

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function NewsEventsPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("news_events")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  const newsPosts = posts ?? [];
  const featured = newsPosts[0];
  const rest = newsPosts.slice(1);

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
            What&rsquo;s happening across El-Kanemi College — announcements,
            student achievements, and dates worth marking on the calendar.
          </p>
        </div>
      </section>

      {/* IN MEMORIAM — a permanent tribute, not part of the dated news feed */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-[#F0EDE8] p-6 shadow-sm sm:p-10">
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full shadow-sm sm:h-32 sm:w-32">
                <Image
                  src="/directors/bisola-zakariyya.png"
                  alt="Hajjiya Bisola Rahama Zakariyya"
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D]">
                  In memoriam
                </p>
                <h2 className="mt-2 font-serif text-xl text-[#080C0A] sm:text-2xl">
                  Hajjiya Bisola Rahama Zakariyya
                </h2>
                <p className="mt-1 text-sm text-[#080C0A]/50">
                  Principal, Girls&rsquo; Section &middot; 2020
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#080C0A]/70 sm:text-base">
                  For over a decade, Hajjiya Bisola Rahama Zakariyya led the
                  girls&rsquo; section of El-Kanemi College with warmth and
                  quiet dedication. Students remember her as a mother
                  figure as much as a principal, always ready with counsel,
                  whether in the classroom or in private conversation. Her
                  passing in November 2020 was felt deeply across the
                  College and the wider community she served.
                </p>
                <p className="mt-4 text-sm italic leading-relaxed text-[#0F5A42]">
                  May Allah grant her Jannatul Firdaus and forgive her
                  shortcomings. Inna lillahi wa inna ilayhi raji&rsquo;un.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS — date-led, since events are inherently chronological */}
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

      {/* LATEST NEWS — live from Supabase */}
      <section className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Latest News
          </h2>

          {newsPosts.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow-sm">
              <p className="text-[#080C0A]/60">
                No news posts yet — check back soon.
              </p>
            </div>
          ) : (
            <>
              {/* Featured post */}
              {featured && (
                <a
                  href={`/news-events/${featured.id}`}
                  className="mt-8 block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
                >
                  {featured.image_url && (
                    <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
                      <img
                        src={featured.image_url}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-7 sm:p-10">
                    <span className="inline-block rounded-full bg-[#0F5A42]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0F5A42]">
                      {featured.category}
                    </span>
                    <h3 className="mt-4 font-serif text-xl leading-snug text-[#080C0A] sm:text-2xl">
                      {featured.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#080C0A]/65 sm:text-base">
                      {featured.excerpt}
                    </p>
                    <p className="mt-4 text-xs text-[#080C0A]/45 sm:text-sm">
                      {formatDate(featured.created_at)}
                    </p>
                  </div>
                </a>
              )}

              {/* Remaining posts */}
              {rest.length > 0 && (
                <div className="mt-6 grid gap-6 sm:grid-cols-3">
                  {rest.map((post) => (
                    <a
                      key={post.id}
                      href={`/news-events/${post.id}`}
                      className="block overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
                    >
                      {post.image_url && (
                        <div className="relative aspect-[16/10] w-full">
                          <img
                            src={post.image_url}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <span className="inline-block rounded-full bg-[#C9A03D]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8a6d24]">
                          {post.category}
                        </span>
                        <h3 className="mt-3 font-serif text-base leading-snug text-[#080C0A]">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                          {post.excerpt}
                        </p>
                        <p className="mt-3 text-xs text-[#080C0A]/45">
                          {formatDate(post.created_at)}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}