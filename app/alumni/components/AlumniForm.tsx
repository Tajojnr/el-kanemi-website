"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitAlumniProfile, type AlumniFormState } from "@/app/actions/alumni";

const initialState: AlumniFormState = { success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-6 w-full rounded-full bg-[#C9A03D] px-8 py-3.5 text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90 disabled:opacity-60 sm:w-auto"
    >
      {pending ? "Submitting..." : "Submit your profile"}
    </button>
  );
}

export default function AlumniForm() {
  const [state, formAction] = useFormState(submitAlumniProfile, initialState);

  if (state.success) {
    return (
      <div className="mt-10 rounded-2xl bg-white p-8 text-center shadow-sm sm:p-10">
        <p className="font-serif text-lg text-[#080C0A]">
          Thank you for sharing your story.
        </p>
        <p className="mt-2 text-sm text-[#080C0A]/60">
          Your submission is under review and will appear on this page once
          approved.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="mt-10 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
    >
      {state.error && (
        <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-[#080C0A]">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-xl border border-[#080C0A]/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5A42]"
          />
        </div>
        <div>
          <label htmlFor="field_or_profession" className="mb-1.5 block text-sm font-semibold text-[#080C0A]">
            Field or profession
          </label>
          <input
            id="field_or_profession"
            name="field_or_profession"
            type="text"
            placeholder="e.g. Medicine, Law, Education"
            className="w-full rounded-xl border border-[#080C0A]/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5A42]"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="bio" className="mb-1.5 block text-sm font-semibold text-[#080C0A]">
          Your story
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          required
          placeholder="What did El-Kanemi mean for where you are today?"
          className="w-full resize-none rounded-xl border border-[#080C0A]/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5A42]"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="photo_url" className="mb-1.5 block text-sm font-semibold text-[#080C0A]">
          Photo link <span className="font-normal text-[#080C0A]/50">(optional)</span>
        </label>
        <input
          id="photo_url"
          name="photo_url"
          type="url"
          placeholder="A link to a photo of you, if you have one hosted online"
          className="w-full rounded-xl border border-[#080C0A]/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5A42]"
        />
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-[#080C0A]/70">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-4 w-4 rounded border-[#080C0A]/25 text-[#0F5A42] focus:ring-[#0F5A42]"
        />
        I consent to El-Kanemi College publishing my name, photo, and story
        on this page and in College materials.
      </label>

      <SubmitButton />
    </form>
  );
}