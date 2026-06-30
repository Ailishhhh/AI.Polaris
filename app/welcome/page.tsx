"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { track } from "@/lib/analytics";

const SUGGESTIONS = [
  "A landing page for my SaaS",
  "A portfolio site",
  "A waitlist for my startup",
  "A product launch page",
];

export default function WelcomePage() {
  const router = useRouter();
  const [idea, setIdea] = useState("");

  async function go(value?: string) {
    const text = (value ?? idea).trim();
    if (!text) return;

    // Mark the profile onboarded (best-effort, non-blocking).
    if (isSupabaseConfigured) {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          await supabase.from("profiles").update({ onboarded: true }).eq("id", user.id);
        }
      } catch {
        /* ignore */
      }
    }

    track("onboarding_completed", {});
    track("prompt_submitted", { source: "onboarding", length: text.length });
    router.push(`/studio?prompt=${encodeURIComponent(text)}`);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#06070d] px-6 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[#b06dff]/12 blur-[120px]"
      />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xl text-center"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-[#b06dff]">
          Welcome to Polaris
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
          What are you building?
        </h1>
        <p className="mt-3 text-zinc-400">
          Tell us in one line. We&apos;ll have your first page ready in seconds.
        </p>

        <div className="mt-8 rounded-2xl border border-white/12 bg-[#0b0d16] p-2 focus-within:border-[#7c8cff]/60">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") go();
            }}
            rows={3}
            placeholder="e.g. A landing page for my AI fitness coach app…"
            className="w-full resize-none bg-transparent px-4 py-3 text-[15px] text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
          <div className="flex justify-end px-2 pb-1">
            <button
              onClick={() => go()}
              disabled={!idea.trim()}
              className="rounded-xl bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40"
            >
              Build my first page ✦
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => go(s)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-400 transition hover:border-white/25 hover:text-white"
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
