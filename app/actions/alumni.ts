"use server";
import { createClient } from "@/lib/supabase-server";

export type AlumniFormState = { success: boolean; error?: string };

export async function submitAlumniProfile(
  _prevState: AlumniFormState,
  formData: FormData
): Promise<AlumniFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const fieldOrProfession = String(formData.get("field_or_profession") ?? "").trim();
  const bio = String(formData.get("bio") ?? "").trim();
  const photoUrl = String(formData.get("photo_url") ?? "").trim() || null;
  const consent = formData.get("consent") === "on";

  if (!name) return { success: false, error: "Name is required." };
  if (!bio) return { success: false, error: "A short bio is required." };
  if (!consent) return { success: false, error: "Consent is required to submit." };

  const supabase = await createClient();
  const { error } = await supabase.from("alumni_submissions").insert({
    name, field_or_profession: fieldOrProfession || null, bio,
    photo_url: photoUrl, consent: true, status: "pending",
  });

  if (error) { console.error(error); return { success: false, error: "Something went wrong." }; }
  return { success: true };
}
