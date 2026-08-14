"use server";

export type AlumniFormState = {
  success: boolean;
  error?: string;
};

export async function submitAlumniProfile(
  prevState: AlumniFormState,
  formData: FormData
): Promise<AlumniFormState> {
  try {
    const name = formData.get("name") as string;
    const field = formData.get("field_or_profession") as string;
    const bio = formData.get("bio") as string;
    const photoUrl = formData.get("photo_url") as string | null;

    console.log("✅ Alumni submission received:", { name, field, bio, photoUrl });

    // TODO: Later we will save this to a real database and add approval flow

    return { success: true };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  }
}