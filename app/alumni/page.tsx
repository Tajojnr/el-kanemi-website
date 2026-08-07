import NavBar from "../components/NavBar";
import { submitAlumniProfile } from "@/app/actions/alumni";

const spotlights = [
  {
    name: "Aisha Mohammed",
    field: "Physician",
    quote:
      "El-Kanemi gave me the foundation to pursue medicine with purpose.",
  },
  {
    name: "Ibrahim Yusuf",
    field: "Islamic Scholar & Educator",
    quote:
      "The hifz programme here shaped how I still approach learning today.",
  },
  {
    name: "Fatima Bello",
    field: "Civil Engineer",
    quote:
      "I carry the discipline I learned at El-Kanemi into everything I build.",
  },
];

const stats = [
  { field: "Education", count: "120+" },
  { field: "Medicine & Health", count: "85+" },
  { field: "Engineering", count: "60+" },
  { field: "Islamic Scholarship", count: "200+" },
  { field: "Business", count: "70+" },
  { field: "Public Service", count: "40+" },
];

export default function AlumniPage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* Hero */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#0F5A42] text-[#F0EDE8] text-center">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A03D] mb-3">
          Alumni
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold mb-4">
          Where our graduates are
        </h1>
        <p className="max-w-xl mx-auto text-sm sm:text-base text-[#F0EDE8]/85">
          Fifty years of El-Kanemi College have sent graduates into medicine,
          scholarship, engineering, and public life across Nigeria and
          beyond.
        </p>
      </section>

      {/* Alumni Spotlight */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-10">
          Alumni Spotlight
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto">
          {spotlights.map((person) => (
            <div
              key={person.name}
              className="rounded-2xl bg-white shadow-sm p-6 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-[#F0EDE8] mb-4" />
              <h3 className="font-semibold text-lg">{person.name}</h3>
              <p className="text-[#0F5A42] text-sm mb-3">{person.field}</p>
              <p className="text-sm text-[#080C0A]/70 italic">
                &ldquo;{person.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Where Our Graduates Are */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-10">
          Where Our Graduates Are
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {stats.map((s) => (
            <div
              key={s.field}
              className="rounded-2xl bg-white shadow-sm p-5 text-center"
            >
              <p className="text-2xl font-semibold text-[#0F5A42]">
                {s.count}
              </p>
              <p className="text-xs uppercase tracking-wide text-[#080C0A]/60 mt-1">
                {s.field}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp community */}
      <section className="px-4 sm:px-6 py-10 bg-white text-center">
        <a
          href="https://chat.whatsapp.com/REPLACE_WITH_INVITE_LINK"
          className="inline-block rounded-full border border-[#0F5A42] text-[#0F5A42] px-8 py-3.5 text-sm font-semibold hover:bg-[#0F5A42] hover:text-white transition-colors"
        >
          Join the Alumni WhatsApp community
        </a>
      </section>

      {/* Submission form */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <div className="max-w-xl mx-auto rounded-2xl bg-white shadow-sm p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-2 text-center">
            Add your profile
          </h2>
          <p className="text-sm text-[#080C0A]/60 mb-8 text-center">
            Share where you are today and inspire the next generation of
            El-Kanemi students.
          </p>

          <form action={submitAlumniProfile} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="field" className="text-sm font-medium">
                Field / profession
              </label>
              <input
                id="field"
                name="field"
                type="text"
                required
                className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="bio" className="text-sm font-medium">
                Short bio / quote
              </label>
              <textarea
                id="bio"
                name="bio"
                required
                rows={4}
                className="rounded-2xl border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="photo" className="text-sm font-medium">
                Photo (optional)
              </label>
              <input
                id="photo"
                name="photo"
                type="file"
                accept="image/*"
                className="text-sm file:mr-4 file:rounded-full file:border-0 file:bg-[#F0EDE8] file:px-4 file:py-2 file:text-sm"
              />
            </div>

            <label className="flex items-start gap-3 text-sm text-[#080C0A]/70">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-1"
              />
              I consent to my name, field, and quote being displayed publicly
              on this page.
            </label>

            <button
              type="submit"
              className="rounded-full bg-[#C9A03D] text-[#080C0A] font-semibold px-8 py-3.5 text-sm hover:bg-[#A67C2E] transition-colors self-start"
            >
              Submit profile
            </button>
          </form>
        </div>
      </section>

      </main>
  );
}

