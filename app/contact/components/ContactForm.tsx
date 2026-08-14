"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitContactInquiry, type ContactFormState } from "@/app/actions/contact";

const initialState: ContactFormState = { success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-[#0F5A42] text-[#F0EDE8] font-semibold px-8 py-3.5 text-sm hover:bg-[#0d4e3a] transition-colors self-start mt-1 disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send Message"}
    </button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useFormState(submitContactInquiry, initialState);

  if (state.success) {
    return (
      <div className="rounded-2xl bg-[#F0EDE8] p-8 text-center">
        <p className="font-semibold text-[#080C0A]">
          Thank you for reaching out.
        </p>
        <p className="mt-2 text-sm text-[#080C0A]/60">
          We've received your message and will get back to you as soon as
          possible.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {state.error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium">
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
        <label htmlFor="email" className="text-sm font-medium">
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
        <label htmlFor="phone" className="text-sm font-medium">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition"
          placeholder="+234 803 000 0000"
        />
      </div>

      {/* Subject */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-sm font-medium">
          Subject <span className="text-[#C9A03D]">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          defaultValue=""
          className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm focus:outline-none focus:border-[#0F5A42] focus:ring-2 focus:ring-[#0F5A42]/20 transition bg-white"
        >
          <option value="" disabled>Select a subject</option>
          <option value="admissions">Admissions Inquiry</option>
          <option value="diploma">Diploma Programme</option>
          <option value="general">General Question</option>
          <option value="partnership">Partnership Opportunity</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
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

      {/* Consent */}
      <label className="flex items-start gap-3 text-sm text-[#080C0A]/65 cursor-pointer">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          required
          className="mt-1 accent-[#0F5A42]"
        />
        I consent to El-Kanemi College contacting me via email or phone to
        respond to my inquiry.
      </label>

      <SubmitButton />
    </form>
  );
}