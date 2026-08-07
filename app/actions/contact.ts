"use server";
import { createClient } from "@/lib/supabase-server";

export type ContactFormState = { success: boolean; error?: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactInquiry(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name) return { success: false, error: "Name is required." };
  if (!EMAIL_RE.test(email)) return { success: false, error: "Enter a valid email." };
  if (!message) return { success: false, error: "Message cannot be empty." };

  const supabase = await createClient();
  const { error } = await supabase.from("contact_inquiries").insert({ name, email, message });

  if (error) { console.error(error); return { success: false, error: "Something went wrong." }; }
  return { success: true };
}
