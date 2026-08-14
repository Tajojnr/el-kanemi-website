New-Item -ItemType Directory -Path "lib\supabase" -Force | Out-Null
New-Item -ItemType Directory -Path "app\admin\login" -Force | Out-Null
New-Item -ItemType Directory -Path "app\admin\news" -Force | Out-Null

# ── Supabase browser client ──
$clientTs = @'
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
'@
Set-Content -Path "lib\supabase\client.ts" -Value $clientTs -Encoding UTF8

# ── Supabase server client (reads/writes the user's session via cookies) ──
$serverTs = @'
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component that can't set cookies — safe to ignore,
            // middleware/route handlers cover the actual session refresh.
          }
        },
      },
    }
  );
}
'@
Set-Content -Path "lib\supabase\server.ts" -Value $serverTs -Encoding UTF8

# ── Login page ──
$loginTsx = @'
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/admin/news");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-sm p-8">
        <h1 className="font-display text-2xl font-semibold text-ink mb-1 text-center">
          Admin Login
        </h1>
        <p className="text-sm text-ink/50 text-center mb-6">
          El-Kanemi College — News admin
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-gold text-ink font-semibold px-6 py-3 text-sm hover:bg-[#A67C2E] transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
'@
Set-Content -Path "app\admin\login\page.tsx" -Value $loginTsx -Encoding UTF8

# ── Server actions for the news editor ──
$actionsTs = @'
"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createNewsPost(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const excerpt = formData.get("excerpt") as string;
  const body = formData.get("body") as string;
  const category = formData.get("category") as string;

  // RLS enforces admin-only on the database side — this isn't just a UI gate.
  const { error } = await supabase.from("news_events").insert({
    title,
    excerpt,
    body,
    category,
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
'@
Set-Content -Path "app\admin\news\actions.ts" -Value $actionsTs -Encoding UTF8

# ── Admin news list/editor page ──
$newsPageTsx = @'
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createNewsPost, togglePublished, deleteNewsPost, signOut } from "./actions";

export default async function AdminNewsPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }

  // RLS already restricts what a non-admin session could see/do — this check
  // just gives a clean redirect instead of an empty/broken page for the wrong user.
  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("email")
    .eq("email", user!.email)
    .maybeSingle();

  if (!adminRow) {
    redirect("/admin/login");
  }

  const { data: posts } = await supabase
    .from("news_events")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-2xl font-semibold">News admin</h1>
          <form action={signOut}>
            <button
              type="submit"
              className="text-sm text-ink/50 hover:text-ink underline"
            >
              Sign out
            </button>
          </form>
        </div>

        {/* New post form */}
        <form
          action={createNewsPost}
          className="rounded-2xl bg-white shadow-sm p-6 mb-10 flex flex-col gap-4"
        >
          <h2 className="font-semibold text-lg mb-1">New post</h2>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Title</label>
            <input
              name="title"
              required
              className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Category</label>
            <input
              name="category"
              placeholder="Academics, Community, Announcement, Campus…"
              required
              className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Excerpt (shown in the news list)</label>
            <textarea
              name="excerpt"
              rows={2}
              required
              className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Full body</label>
            <textarea
              name="body"
              rows={5}
              required
              className="rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          <button
            type="submit"
            className="self-start rounded-full bg-gold text-ink font-semibold px-6 py-2.5 text-sm hover:bg-[#A67C2E] transition-colors"
          >
            Save as draft
          </button>
        </form>

        {/* Existing posts */}
        <h2 className="font-semibold text-lg mb-4">All posts</h2>
        <div className="flex flex-col gap-3">
          {(posts ?? []).map((post) => (
            <div
              key={post.id}
              className="rounded-2xl bg-white shadow-sm p-5 flex items-start justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={
                      "text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full " +
                      (post.published
                        ? "bg-emerald/10 text-emerald"
                        : "bg-ink/10 text-ink/50")
                    }
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="text-xs text-ink/40">{post.category}</span>
                </div>
                <h3 className="font-semibold">{post.title}</h3>
                <p className="text-sm text-ink/60 mt-1">{post.excerpt}</p>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <form action={togglePublished.bind(null, post.id, post.published)}>
                  <button
                    type="submit"
                    className="text-xs rounded-full border border-ink/15 px-3 py-1.5 hover:border-emerald hover:text-emerald transition-colors"
                  >
                    {post.published ? "Unpublish" : "Publish"}
                  </button>
                </form>
                <form action={deleteNewsPost.bind(null, post.id)}>
                  <button
                    type="submit"
                    className="text-xs rounded-full border border-ink/15 px-3 py-1.5 hover:border-red-500 hover:text-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
'@
Set-Content -Path "app\admin\news\page.tsx" -Value $newsPageTsx -Encoding UTF8

Write-Host "Created: lib/supabase/client.ts, lib/supabase/server.ts, app/admin/login/page.tsx, app/admin/news/actions.ts, app/admin/news/page.tsx"
Write-Host ""
Write-Host "Run: npm install @supabase/ssr @supabase/supabase-js  (if not already installed)"
