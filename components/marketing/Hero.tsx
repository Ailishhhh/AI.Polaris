"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ease } from "@/lib/design/motion";
import { track } from "@/lib/analytics";

const CHIPS = [
  "A landing page for an AI note app",
  "A portfolio for a product designer",
  "A pricing page for a SaaS tool",
  "A waitlist page for a fintech startup",
];

export function Hero() {
  const router = useRouter();
  const [value, setValue] = useState("");

  function start(prompt?: string) {
    const idea = (prompt ?? value).trim();
    if (!idea) return;
    track("prompt_submitted", { source: "hero", length: idea.length });
    router.push(`/studio?prompt=${encodeURIComponent(idea)}`);
  }

  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-6 pt-28 text-center">
      {/* One calm radial glow — restraint over flash */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[18%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#7c8cff]/12 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: ease.expoOut }}
        className="relative z-10 w-full max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Now in early access
        </span>

        <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl">
          Build something{" "}
          <span className="bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] bg-clip-text text-transparent">
            beautiful
          </span>
          .
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400 md:text-lg">
          Describe your idea. Polaris designs and builds the page — in seconds.
        </p>

        {/* The prompt box IS the hero (Lovable's move) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: ease.expoOut }}
          className="mx-auto mt-9 max-w-2xl"
        >
          <div className="group rounded-2xl border border-white/12 bg-[#0b0d16] p-2 shadow-[0_30px_80px_-30px_rgba(124,140,255,0.4)] transition focus-within:border-[#7c8cff]/60">
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") start();
              }}
              rows={3}
              placeholder="Ask Polaris to build a landing page for…"
              className="w-full resize-none bg-transparent px-4 py-3 text-[15px] text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
            />
            <div className="flex items-center justify-between px-2 pb-1">
              <span className="text-[11px] text-zinc-600">No credit card required</span>
              <button
                onClick={() => start()}
                disabled={!value.trim()}
                className="rounded-xl bg-gradient-to-r from-[#7c8cff] to-[#ff7eb6] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Build it ✦
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {CHIPS.map((c) => (
              <button
                key={c}
                onClick={() => start(c)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-400 transition hover:border-white/25 hover:text-white"
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
