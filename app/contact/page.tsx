import NavBar from "../components/NavBar";
import { submitContactInquiry } from "@/app/actions/contact";

export default function ContactPage() {
  return (
    <main className="bg-white text-[#080C0A]">
      <NavBar />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#080C0A] text-[#F0EDE8] text-center">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#C9A03D] mb-3">
          Contact us
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold mb-4">
          Get in Touch
        </h1>
        <p className="max-w-xl mx-auto text-sm sm:text-base text-[#F0EDE8]/85">
          Have questions about admissions, our programmes, or the College? 
          We'd love to hear from you.
        </p>
      </section>

      {/* Contact Info & Map Section */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
                  Contact Information
                </h2>
              </div>

              {/* Address */}
              <div className="rounded-2xl bg-[#F0EDE8] p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-semibold mb-3">
                  Address
                </h3>
                <p className="text-sm sm:text-base text-[#080C0A]/75 leading-relaxed">
                  El-Kanemi College of Islamic Theology
                  <br />
                  Maiduguri
                  <br />
                  Borno State, Nigeria
                </p>
              </div>

              {/* Phone */}
              <div className="rounded-2xl bg-[#F0EDE8] p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-semibold mb-3">
                  Phone
                </h3>
                <p className="text-sm sm:text-base text-[#080C0A]/75 leading-relaxed">
                  <a
                    href="tel:+234"
                    className="text-[#0F5A42] hover:text-[#0F5A42]/80 font-medium transition"
                  >
                    +234 (phone number)
                  </a>
                  <br />
                  <span className="text-xs sm:text-sm text-[#080C0A]/60">
                    Monâ€“Fri, 8:00 AM â€“ 4:00 PM WAT
                  </span>
                </p>
              </div>

              {/* Email */}
              <div className="rounded-2xl bg-[#F0EDE8] p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-semibold mb-3">
                  Email
                </h3>
                <p className="text-sm sm:text-base text-[#080C0A]/75 leading-relaxed">
                  <a
                    href="mailto:info@elkanemi.edu.ng"
                    className="text-[#0F5A42] hover:text-[#0F5A42]/80 font-medium transition break-all"
                  >
                    info@elkanemi.edu.ng
                  </a>
                </p>
              </div>
            </div>

            {/* Right: Map */}
            <div className="rounded-2xl overflow-hidden shadow-sm h-96 md:h-auto md:min-h-96">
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

      {/* Inquiry Form Section */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 bg-[#F0EDE8]">
        <div className="max-w-2xl mx-auto rounded-2xl bg-white shadow-sm p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-2 text-center">
            Send Us a Message
          </h2>
          <p className="text-sm sm:text-base text-[#080C0A]/70 text-center mb-8">
            Fill out the form below and we'll respond as soon as possible.
          </p>

          <form
            action={submitContactInquiry}
            className="flex flex-col gap-5"
          >
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="name"
                className="text-sm font-medium"
              >
                Full Name <span className="text-[#C9A03D]">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition"
                placeholder="Your full name"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium"
              >
                Email Address <span className="text-[#C9A03D]">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="phone"
                className="text-sm font-medium"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition"
                placeholder="+234 (your number)"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="subject"
                className="text-sm font-medium"
              >
                Subject <span className="text-[#C9A03D]">*</span>
              </label>
              <select
                id="subject"
                name="subject"
                required
                defaultValue=""
                className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition"
              >
                <option value="">Select a subject</option>
                <option value="admissions">Admissions Inquiry</option>
                <option value="diploma">Diploma Programme</option>
                <option value="general">General Question</option>
                <option value="partnership">Partnership Opportunity</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="text-sm font-medium"
              >
                Message <span className="text-[#C9A03D]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="rounded-2xl border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition resize-none"
                placeholder="Please share your inquiry or question..."
              />
            </div>

            {/* Consent Checkbox */}
            <label className="flex items-start gap-3 text-sm text-[#080C0A]/70">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="mt-1"
              />
              I consent to El-Kanemi College contacting me via email or phone 
              to respond to my inquiry.
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className="rounded-full bg-[#0F5A42] text-[#F0EDE8] font-semibold px-8 py-3.5 text-sm hover:bg-[#0F5A42]/90 transition self-start"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      </main>
  );
}
