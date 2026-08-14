import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import AlumniForm from "./components/AlumniForm";

const notableAlumni = [
  {
    name: "Ibrahim Barkindo",
    field: "Judiciary",
    note: "Chief Judge of Adamawa State.",
  },
  {
    name: "Ramad Mikail",
    field: "Judiciary",
    note: "Chief Judge of Borno State.",
  },
  {
    name: "Professor Thani Isa AbdulMu'min",
    field: "Academia",
    note: "University lecturer, University of Maiduguri, among several El-Kanemi graduates now teaching at the university level.",
  },
  {
    name: "Sheikh Judge Zubair Muhammad Wasagu",
    field: "Leadership",
    note: "An El-Kanemi graduate himself, now the College's own Director General.",
  },
  {
    name: "Dr. Muhammad sani Idris al-Blatori",
    field: "Leadership & Politics",
    note: "Graduated from El-Kanemi in 1986, later returning as the College's longest serving Director General and, more recently, Commissioner for Education, Yobe State.",
  },
];

const graduateSectors = [
  { sector: "Military", names: "Bashir Zakariya; Rabi' Salah al-Din Ibrahim" },
  { sector: "Judiciary", names: "Ibrahim Barkindo, Chief Judge of Adamawa State; Ramad Mikail, Chief Judge of Borno State; Judge Umar Abdullah, Borno State; Omar Gambo Abubakar" },
  { sector: "Police", names: "Murtada Sa'id; Dawud Muhammad; Thalith Shaykhu; Adam Angbdu" },
  { sector: "Intelligence", names: "Sanusi Musa; Salih Umar Salih; Yaghna Kashla" },
  { sector: "Customs", names: "Ahmad Hasan; Ibrahim Abd al-Jalil; Abubakar Ahmad" },
  { sector: "Immigration & Passports", names: "Abubakar Ahmad Sa'id; Ahmad Hasan" },
  { sector: "Diplomacy", names: "Wada'a al-Hasiba; Bashir Ibrahim Salih; Musa Jibril Musa; Ibrahim Abd al-Qadir" },
  { sector: "Politics & Public Service", names: "Al-Hajj Ghanna Mustafa; Dr. Muhammad sani Idris al-Blatori; Engineer Ibrahim Umar Abah" },
  {
    sector: "Medicine",
    names: "Kiyari Angmdu; Dr. Jibril Khalil al-Rahman; Mustafa Lawan; Muhammad Ghuni; Abdullah Muhammad Abubakar; Abubakar M. Askari; Mustafa Ali Mangula; Muhammad Abubakar Muhammad; Ahmad Saghir Mustafa; Babagana Bakr Kamshi; Fatima Mala Mustafa; Firdaws Muhammad Sulayman; Usama Sulayman Baraya; Fatima Bakr Adam; Sa'ada Muhammad Abd al-Karim; A'isha Bakr Ashghar; Muhammad Adu; Nabila Zakariya; Idris Umar Hanbali (Veterinary); Abd al-Hamid Muhammad; Ahmad Zakariya, practicing in Nigeria and abroad across many specialties",
  },
  {
    sector: "Academia",
    names: "Prof. Dr. Thani Isa AbdulMu'min; Prof. Dr. Ahmad Ammah Kharsa; Prof. Dr. Muhammad Salih Jamal; Prof. Dr. Jidda Hasan; Prof. Dr. Malam Mi Muhammad; Prof. Dr. Ali Qamar al-Sulayk (King Faisal University, Chad); Prof. Dr. al-Amin (Academy of Sports Excellence, Saudi Arabia); Dr. Abd al-Rahman Jidda Bakhit and Dr. Abd al-Qadir Abd al-Karim in the Faculty of Sharia and Law",
  },
];

const spotlightPlaceholders = [
  { name: "Your name here", field: "Your field", quote: "Share what El-Kanemi meant for where you are today." },
  { name: "Your name here", field: "Your field", quote: "Be one of the first alumni featured on this page." },
  { name: "Your name here", field: "Your field", quote: "Submit your story using the form below." },
];

export default function AlumniPage() {
  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      <section className="bg-[#080C0A] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D] sm:text-sm">
            Where they are now
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl">
            Alumni
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            Since El-Kanemi's first graduating class in 1981, thousands of
            alumni have carried what they learned here into medicine, law,
            academia, and public service across Nigeria and beyond.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            A few names among thousands
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Notable Alumni
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {notableAlumni.map((alum) => (
              <div key={alum.name} className="rounded-2xl bg-[#F0EDE8] p-6 shadow-sm sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A03D]">
                  {alum.field}
                </p>
                <h3 className="mt-1 font-serif text-lg text-[#080C0A]">{alum.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                  {alum.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            Fifty years of graduates
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Where Our Graduates Are
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-[#080C0A]/60">
            El-Kanemi graduates have gone on to reduce illiteracy, spread
            Arabic and Islamic culture, and serve across nearly every
            sector. The list below is a small, selected sample, not a full
            record.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {graduateSectors.map((g) => (
              <div key={g.sector} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-serif text-base text-[#080C0A]">{g.sector}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/60">{g.names}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            In their own words
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            Alumni Spotlight
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {spotlightPlaceholders.map((s, i) => (
              <div key={i} className="rounded-2xl bg-[#F0EDE8] p-6 shadow-sm">
                <div className="mb-4 aspect-square w-16 rounded-full bg-[#080C0A]/10" />
                <p className="text-sm italic leading-relaxed text-[#080C0A]/70">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <p className="mt-4 font-serif text-sm text-[#080C0A]">{s.name}</p>
                <p className="text-xs text-[#080C0A]/50">{s.field}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0F5A42] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D]">
              Are you an El-Kanemi graduate?
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
              Tell us your story
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#F0EDE8]/75 sm:text-base">
              Submit your profile to be featured on this page, and join the
              alumni community to stay connected with fellow graduates.
            </p>
          </div>

          <AlumniForm />

          <div className="mt-8 text-center">
            <p className="text-sm text-[#F0EDE8]/70">
              Prefer to connect directly with other graduates?
            </p>
            <a
              href="#"
              className="mt-3 inline-block rounded-full border border-[#F0EDE8]/30 px-8 py-3.5 text-sm font-semibold text-[#F0EDE8] transition hover:border-[#F0EDE8]/60"
            >
              Join the Alumni WhatsApp community
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

