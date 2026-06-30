"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { track, identifyUser } from "@/lib/analytics";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const isSignup = mode === "signup";

  function redirectTarget() {
    if (typeof window === "undefined") return "/dashboard";
    const params = new URLSearchParams(window.location.search);
    return params.get("redirect") || "/dashboard";
  }

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    if (!isSupabaseConfigured) {
      setError("Supabase isn't configured yet. Add your keys to .env.local.");
      return;
    }
    setLoading(true);
    setError(null);
    setNotice(null);

    const supabase = createClient();

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        // If email confirmation is ON, there's no session yet.
        if (!data.session) {
          track("signed_up", { method: "email", status: "pending_confirmation" });
          setNotice("Check your email to confirm your account, then log in.");
          setLoading(false);
          return;
        }
        if (data.user) identifyUser(data.user.id, { email: data.user.email });
        track("signed_up", { method: "email", status: "active" });
        router.push("/welcome");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        if (data.user) identifyUser(data.user.id, { email: data.user.email });
        track("logged_in", { method: "email" });
        router.push(redirectTarget());
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
      setLoading(false);
    }
  }

  async function handleGoogle() {
    if (!isSupabaseConfigured) {
      setError("Supabase isn't configured yet. Add your keys to .env.local.");
      return;
    }
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(
          redirectTarget()
        )}`,
      },
    });
    if (error) setError(error.message);
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-[#7c8cff]/12 blur-[120px]"
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-sm"
      >
        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-2 text-lg font-semibold tracking-tight text-white"
        >
          <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-[#7c8cff] to-[#ff7eb6]" />
          Polaris
        </Link>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d16] p-7">
          <h1 className="text-xl font-semibold text-white">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {isSignup
              ? "Start building beautiful pages in seconds."
              : "Log in to your Polaris workspace."}
          </p>

          <button
            onClick={handleGoogle}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
          >
            Continue with Google
          </button>

          <div className="my-5 flex items-center gap-3 text-[11px] text-zinc-600">
            <span className="h-px flex-1 bg-white/8" />
            or
            <span className="h-px flex-1 bg-white/8" />
          </div>

          <form onSubmit={handleEmail} className="space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-xl border border-white/10 bg-[#06070d] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#7c8cff]/60 focus:outline-none"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 characters)"
              className="w-full rounded-xl border border-white/10 bg-[#06070d] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#7c8cff]/60 focus:outline-none"
            />

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                {error}
              </p>
            )}
            {notice && (
              <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                {notice}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : isSignup ? (
                "Create account"
              ) : (
                "Log in"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-zinc-500">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <Link href="/login" className="text-[#9aa6ff] hover:underline">
                  Log in
                </Link>
              </>
            ) : (
              <>
                New to Polaris?{" "}
                <Link href="/signup" className="text-[#9aa6ff] hover:underline">
                  Sign up
                </Link>
              </>
            )}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
