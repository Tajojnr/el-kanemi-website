"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createNewsPost(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const body = formData.get("body") as string;
  const category = formData.get("category") as string;
  const photo = formData.get("photo") as File | null;

  let imageUrl: string | null = null;

  if (photo && photo.size > 0) {
    const fileExt = photo.name.split(".").pop();
    const fileName = `${crypto.randomUUID()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("news-images")
      .upload(fileName, photo);

    if (uploadError) throw new Error(uploadError.message);

    const {
      data: { publicUrl },
    } = supabase.storage.from("news-images").getPublicUrl(fileName);

    imageUrl = publicUrl;
  }

  // RLS enforces admin-only on the database side — this isn't just a UI gate.
  const { error } = await supabase.from("news_events").insert({
    title,
    excerpt,
    body,
    category,
    image_url: imageUrl,
    published: false, // starts as a draft; toggle published from the list
  });

  if (error) throw new Error(error.message);

  revalidatePath("/admin/news");
  revalidatePath("/news-events");
}

export async function togglePublished(id: string, currentlyPublished: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("news_events")
    .update({ published: !currentlyPublished })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/news");
  revalidatePath("/news-events");
}

export async function deleteNewsPost(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("news_events").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/news");
  revalidatePath("/news-events");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}