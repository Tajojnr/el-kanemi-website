import Image from "next/image";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import ContactForm from "./components/ContactForm";

export default function ContactPage() {
  return (
    <main className="bg-white text-[#080C0A]">
      <NavBar />

      {/* ── Hero ── */}
      <section className="relative bg-[#080C0A] overflow-hidden">
        {/* Blurred background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/contact-background.png"
            alt=""
            fill
            className="object-cover opacity-30 blur-sm scale-105"
            priority
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080C0A]/70 via-[#080C0A]/60 to-[#080C0A]/90" />
        </div>

        {/* Gold top line */}
        <div className="relative z-10 h-1 w-full bg-gradient-to-r from-transparent via-[#C9A03D] to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32 ">
          <p className="text-[#C9A03D] tracking-[0.25em] uppercase text-xs sm:text-sm mb-5 font-medium">
            Contact Us
          </p>
          <h1
            className="text-[#F0EDE8] font-bold leading-tight mb-6 max-w-2xl"
            style={{ fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
          >
            We Would Love{" "}
            <span className="text-[#C9A03D]">to Hear From You</span>
          </h1>
          <p className="text-[#F0EDE8]/65 max-w-xl text-base sm:text-lg leading-relaxed mb-10">
            Whether you have questions about admissions, our programmes, or the College's 50-year history — our team is here to help.
          </p>

          {/* Quick-contact strip */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/2348035595881"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-[#1fba58] transition-colors"
            >
              {/* WhatsApp icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href="tel:+2348035595881"
              className="inline-flex items-center gap-3 border border-[#F0EDE8]/25 text-[#F0EDE8] font-semibold text-sm px-7 py-3.5 rounded-full hover:border-[#C9A03D] hover:text-[#C9A03D] transition-colors"
            >
              {/* Phone icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .99h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.83a16 16 0 006.08 6.08l1.21-1.21a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call Us
            </a>
          </div>
        </div>

        <div className="relative z-10 h-px w-full bg-[#C9A03D]/15" />
      </section>

      {/* ── Contact Info & Map ── */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Left: Contact cards */}
            <div className="flex flex-col gap-5">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Contact Information
              </h2>

              {/* Address */}
              <div className="rounded-2xl bg-[#F0EDE8] p-6 sm:p-7 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-[#0F5A42]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F5A42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1.5 text-[#080C0A]">Address</h3>
                  <p className="text-sm text-[#080C0A]/70 leading-relaxed">
                    El-Kanemi College of Islamic Theology<br />
                    Maiduguri, Borno State<br />
                    Nigeria
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="rounded-2xl bg-[#F0EDE8] p-6 sm:p-7 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-[#0F5A42]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F5A42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .99h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.83a16 16 0 006.08 6.08l1.21-1.21a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1.5 text-[#080C0A]">Phone</h3>
                  <a
                    href="tel:+2348035595881"
                    className="text-[#0F5A42] hover:text-[#0F5A42]/75 font-medium text-sm transition"
                  >
                    +234 803 559 5881
                  </a>
                  <p className="text-xs text-[#080C0A]/50 mt-1">
                    Mon–Fri, 8:00 AM – 4:00 PM WAT
                  </p>
                  {/* WhatsApp shortcut */}
                  <a
                    href="https://wa.me/2348035595881"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#25D366] hover:text-[#1fba58] transition"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Also available on WhatsApp
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-2xl bg-[#F0EDE8] p-6 sm:p-7 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-[#0F5A42]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F5A42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1.5 text-[#080C0A]">Email</h3>
                  <a
                    href="mailto:info@elkanemi.edu.ng"
                    className="text-[#0F5A42] hover:text-[#0F5A42]/75 font-medium text-sm transition break-all"
                  >
                    info@elkanemi.edu.ng
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Map */}
            <div className="rounded-2xl overflow-hidden shadow-sm h-96 md:h-auto md:min-h-[420px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15619.553228717346!2d13.1163744!3d11.8430914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11049ec266a82629%3A0xe9a3f7e9273a662f!2sEL-KANEMI%20COLLEGE%20OF%20ISLAMIC%20THEOLOGY%20MAIDUGURI!5e0!3m2!1sen!2sng!4v1786027981706!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Inquiry Form ── */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <div className="max-w-2xl mx-auto rounded-2xl bg-white shadow-sm p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
            Send Us a Message
          </h2>
          <p className="text-sm sm:text-base text-[#080C0A]/60 text-center mb-8">
            Fill out the form below and we'll get back to you as soon as possible.
          </p>

          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}