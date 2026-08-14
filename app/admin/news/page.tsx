import { redirect } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import {
  createNewsPost,
  togglePublished,
  deleteNewsPost,
  signOut,
} from "./actions";

export default async function AdminNewsPage() {
  const supabase = await createClient();

  // Just check if the user is logged in — no admin_users table needed
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: posts, error: postsError } = await supabase
    .from("news_events")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-[#F0EDE8] text-[#080C0A]">
      {/* Branded header band — compact, not a full hero, since this is a working tool */}
      <div className="bg-[#080C0A]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#F0EDE8]/10 ring-1 ring-[#C9A03D]/30">
              <Image
                src="/logo.png"
                alt="El-Kanemi College"
                fill
                sizes="36px"
                className="object-contain p-1"
              />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A03D] sm:text-xs">
                El-Kanemi College
              </p>
              <h1 className="font-serif text-lg text-[#F0EDE8] sm:text-xl">
                News Admin
              </h1>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <p className="hidden text-xs text-[#F0EDE8]/40 sm:block">
              {user.email}
            </p>
            <form action={signOut}>
              <button
                type="submit"
                className="text-xs font-medium text-[#F0EDE8]/60 underline underline-offset-2 transition-colors hover:text-[#F0EDE8]"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
        <div className="h-px w-full bg-[#C9A03D]/15" />
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {/* New post form */}
        <form
          action={createNewsPost}
          encType="multipart/form-data"
          className="mb-10 flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-1 flex items-center gap-3">
            <div className="h-6 w-1 rounded-full bg-[#0F5A42]" />
            <h2 className="font-serif text-lg text-[#080C0A]">New Post</h2>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#080C0A]">
              Title <span className="text-[#C9A03D]">*</span>
            </label>
            <input
              name="title"
              required
              placeholder="Post title"
              className="rounded-full border border-[#080C0A]/15 px-5 py-3 text-sm transition focus:border-[#0F5A42] focus:outline-none focus:ring-2 focus:ring-[#0F5A42]/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#080C0A]">
              Category <span className="text-[#C9A03D]">*</span>
            </label>
            <select
              name="category"
              required
              defaultValue=""
              className="rounded-full border border-[#080C0A]/15 bg-white px-5 py-3 text-sm transition focus:border-[#0F5A42] focus:outline-none focus:ring-2 focus:ring-[#0F5A42]/20"
            >
              <option value="" disabled>Select a category</option>
              <option value="Academics">Academics</option>
              <option value="Announcement">Announcement</option>
              <option value="Community">Community</option>
              <option value="Campus">Campus</option>
              <option value="Achievement">Achievement</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#080C0A]">
              Excerpt{" "}
              <span className="font-normal text-[#080C0A]/40">
                — shown in the news list
              </span>
              <span className="text-[#C9A03D]"> *</span>
            </label>
            <textarea
              name="excerpt"
              rows={2}
              required
              placeholder="Short summary (1–2 sentences)"
              className="resize-none rounded-2xl border border-[#080C0A]/15 px-5 py-3 text-sm transition focus:border-[#0F5A42] focus:outline-none focus:ring-2 focus:ring-[#0F5A42]/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#080C0A]">
              Full Body <span className="text-[#C9A03D]">*</span>
            </label>
            <textarea
              name="body"
              rows={7}
              required
              placeholder="Full article content…"
              className="resize-none rounded-2xl border border-[#080C0A]/15 px-5 py-3 text-sm transition focus:border-[#0F5A42] focus:outline-none focus:ring-2 focus:ring-[#0F5A42]/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-[#080C0A]">
              Photo{" "}
              <span className="font-normal text-[#080C0A]/40">
                (optional)
              </span>
            </label>
            <input
              type="file"
              name="photo"
              accept="image/*"
              className="rounded-xl border border-dashed border-[#080C0A]/25 px-4 py-3 text-sm text-[#080C0A]/60 file:mr-4 file:rounded-full file:border-0 file:bg-[#0F5A42] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
          </div>

          <button
            type="submit"
            className="self-start rounded-full bg-[#C9A03D] px-7 py-3 text-sm font-semibold text-[#080C0A] transition-colors hover:bg-[#d4aa47]"
          >
            Save as Draft
          </button>
        </form>

        {/* Posts error */}
        {postsError && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-sm font-medium text-red-600">Error loading posts:</p>
            <p className="mt-1 text-xs text-red-500">{postsError.message}</p>
          </div>
        )}

        {/* All posts */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-lg text-[#080C0A]">All Posts</h2>
          <span className="text-xs text-[#080C0A]/40">
            {(posts ?? []).length} total
          </span>
        </div>

        {(posts ?? []).length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#080C0A]/15 p-10 text-center">
            <p className="text-sm text-[#080C0A]/35">No posts yet. Create one above.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {(posts ?? []).map((post) => (
              <div
                key={post.id}
                className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between sm:p-6"
              >
                <div className="flex flex-1 gap-4">
                  {post.image_url && (
                    <img
                      src={post.image_url}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                          post.published
                            ? "bg-[#0F5A42]/10 text-[#0F5A42]"
                            : "bg-[#080C0A]/8 text-[#080C0A]/50"
                        }`}
                      >
                        {post.published ? "Published" : "Draft"}
                      </span>
                      <span className="text-xs text-[#080C0A]/40">{post.category}</span>
                      <span className="text-xs text-[#080C0A]/30">
                        {new Date(post.created_at).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="font-serif text-base leading-snug text-[#080C0A]">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#080C0A]/55">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
                  <form action={togglePublished.bind(null, post.id, post.published)} className="flex-1 sm:flex-none">
                    <button
                      type="submit"
                      className={`w-full rounded-full border px-4 py-2 text-xs transition-colors ${
                        post.published
                          ? "border-[#080C0A]/15 text-[#080C0A]/60 hover:border-[#080C0A]/40"
                          : "border-[#0F5A42]/30 text-[#0F5A42] hover:bg-[#0F5A42] hover:text-white"
                      }`}
                    >
                      {post.published ? "Unpublish" : "Publish"}
                    </button>
                  </form>
                  <form action={deleteNewsPost.bind(null, post.id)} className="flex-1 sm:flex-none">
                    <button
                      type="submit"
                      className="w-full rounded-full border border-[#080C0A]/15 px-4 py-2 text-xs text-[#080C0A]/50 transition-colors hover:border-red-400 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}