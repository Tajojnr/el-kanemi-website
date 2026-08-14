"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/admin/news");
    router.refresh();
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080C0A] px-4 py-16">
      {/* Manuscript-line texture, same treatment as other dark heroes on the site */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 27px, #C9A03D 28px)",
        }}
      />
      {/* Faint Arabic watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none opacity-[0.04]"
      >
        <span
          className="font-bold leading-none text-[#C9A03D]"
          style={{ fontSize: "clamp(140px, 30vw, 320px)", fontFamily: "serif" }}
        >
          دخول
        </span>
      </div>
      {/* Soft radial glow behind the card for depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0F5A42]/30 blur-3xl"
      />

      {/* Frosted glass card */}
      <div className="relative w-full max-w-sm rounded-3xl border border-[#F0EDE8]/10 bg-[#F0EDE8]/[0.07] p-8 shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="mb-7 flex justify-center">
          <div className="relative h-16 w-16 overflow-hidden rounded-full bg-[#F0EDE8]/10 ring-1 ring-[#C9A03D]/30">
            <Image
              src="/logo.png"
              alt="El-Kanemi College"
              fill
              sizes="64px"
              className="object-contain p-2"
            />
          </div>
        </div>

        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D]">
          Admin
        </p>
        <h1 className="mt-2 text-center font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
          Sign in to continue
        </h1>
        <p className="mt-1.5 text-center text-sm text-[#F0EDE8]/50">
          El-Kanemi College &middot; News Admin
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-[#F0EDE8]/80">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@elkanemi.edu.ng"
              className="rounded-full border border-[#F0EDE8]/15 bg-[#F0EDE8]/5 px-5 py-3 text-sm text-[#F0EDE8] placeholder:text-[#F0EDE8]/30 transition focus:border-[#C9A03D] focus:outline-none focus:ring-2 focus:ring-[#C9A03D]/25"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-[#F0EDE8]/80">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-full border border-[#F0EDE8]/15 bg-[#F0EDE8]/5 px-5 py-3 text-sm text-[#F0EDE8] placeholder:text-[#F0EDE8]/30 transition focus:border-[#C9A03D] focus:outline-none focus:ring-2 focus:ring-[#C9A03D]/25"
            />
          </div>

          {error && (
            <p className="rounded-full border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-center text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-[#C9A03D] px-6 py-3.5 text-sm font-semibold text-[#080C0A] transition-colors hover:bg-[#d4aa47] disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <Link
          href="/"
          className="mt-7 block text-center text-xs text-[#F0EDE8]/40 transition hover:text-[#F0EDE8]/70"
        >
          ← Return to the main site
        </Link>
      </div>
    </main>
  );
}