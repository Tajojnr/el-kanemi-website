import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

export default async function NewsArticlePage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  
  const { data: post } = await supabase
    .from("news_events")
    .select("*")
    .eq("id", params.id)
    .eq("published", true)
    .single();

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[#F0EDE8]">
      <NavBar />
      <section className="bg-[#080C0A] px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-[#C9A03D]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#C9A03D] mb-4">
            {post.category}
          </span>
          <h1 className="text-[#F0EDE8] font-bold text-3xl sm:text-4xl leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-[#F0EDE8]/40 text-sm">
            {new Date(post.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-2xl bg-white shadow-sm p-7 sm:p-12">
          {post.body.split("\n\n").map((para: string, i: number) => (
            <p key={i} className="text-[#080C0A]/75 text-base leading-relaxed mb-5">
              {para}
            </p>
          ))}
        </div>
        <a href="/news-events" className="inline-block mt-8 text-sm text-[#0F5A42] font-semibold hover:underline">
          ← Back to News
        </a>
      </section>
      <Footer />
    </main>
  );
}